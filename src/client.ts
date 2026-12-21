import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import {
  loadDotenvSafely,
  readEnvVar,
  buildQueryString,
  formatApiError,
  createHelpfulError,
  McpToolError,
  RateLimitError,
  UnreachableError,
} from '@chrischall/mcp-utils';
import {
  RateLimitTracker,
  computeRateLimitStatus,
  configuredHourlyLimit,
  observeResponse,
  type ApiCallObservation,
} from './ratelimit.js';
import type { PersistedCookieSession, SyncStatePersistence } from '@chrischall/mcp-utils/session';
import { reportCacheWriteFailure, type StoredToken } from './token-cache.js';

// Load .env for local (Node) dev; silently skip if dotenv is unavailable (e.g.
// the mcpb bundle). `loadDotenvSafely` swallows a missing dotenv module and
// never lets .env override a host-provided value. Guard on `import.meta.url`:
// in a non-Node runtime (Cloudflare Workers) it is undefined and there is no
// local .env — secrets arrive via the platform's env bindings instead.
if (import.meta.url) {
  const __dirname = dirname(fileURLToPath(import.meta.url));
  await loadDotenvSafely({ path: join(__dirname, '..', '.env'), override: false });
}

const BASE_URL = 'https://api.untappd.com/v4';
const SERVICE = 'Untappd';
const REQUEST_TIMEOUT_MS = 30_000;

// Non-secret client constants that mimic the Untappd iPad app (v4.7.13). The
// API accepts requests carrying these; NONE are user secrets (the secrets are
// UNTAPPD_CLIENT_ID / UNTAPPD_CLIENT_SECRET / UNTAPPD_USERNAME / _PASSWORD,
// which come from the environment). All overridable via env for forward-compat
// when the app version bumps.
const DEFAULTS = {
  utv: '4.0.0',
  appVersion: '4.7.13',
  deviceName: 'iPad',
  deviceVersion: '26.5',
  devicePlatform: 'iPadOS',
  userAgent: 'Untappd/4.7.13 (ios; iPadOS 26.5)',
  // Untappd keys the returned access token to this device id; any stable UUID
  // works. Override with UNTAPPD_DEVICE_ID to pin your own.
  deviceUdid: 'A1B2C3D4-0000-4000-8000-0000000000AA',
};

/** Query params; undefined/null members are dropped by buildQueryString. */
export type Query = Record<string, string | number | boolean | undefined | null>;

export interface ClientOptions {
  /** Injectable fetch (for tests). Defaults to the global `fetch`. */
  fetchImpl?: typeof fetch;
  /** Pre-seed the access token so no xauth login is performed. */
  token?: string;
  /** App credentials (xauth + write-path query). Default to env. */
  clientId?: string;
  clientSecret?: string;
  /** User login (xauth only). Default to env. */
  username?: string;
  password?: string;
  /** Default username for user-scoped tools; defaults to `username`. */
  loginName?: string;
  /**
   * Where a token this client MINTS is kept between restarts (`createTokenCache`),
   * or `null`/absent to keep it in memory only. Ignored when a token is supplied.
   */
  tokenCache?: SyncStatePersistence<PersistedCookieSession<StoredToken>> | null;
}

// Statuses whose Response may not carry a body (the constructor rejects one).
const NULL_BODY_STATUSES = new Set([101, 103, 204, 205, 304]);

// One HTTP attempt with a hard timeout, shared by the instance `send()` method
// and the standalone `xauthLogin()` helper below. The timeout covers reading
// the BODY too, not just the headers: the body is buffered here, under the same
// abort timer, so a server that sends headers and then stalls can't hang the
// call (or, via the coalesced login, every call waiting on it). Network/timeout
// failures become an UnreachableError; HTTP status handling is left to the caller.
async function sendRequest(
  fetchImpl: typeof fetch,
  method: string,
  url: string,
  init: { headers: Record<string, string>; body?: BodyInit },
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetchImpl(url, {
      method,
      headers: init.headers,
      ...(init.body !== undefined ? { body: init.body } : {}),
      signal: controller.signal,
    });
    const body = NULL_BODY_STATUSES.has(res.status) ? null : await res.arrayBuffer();
    return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
  } catch {
    throw new UnreachableError(SERVICE);
  } finally {
    clearTimeout(timer);
  }
}

function xauthHeaders(userAgent: string): Record<string, string> {
  return {
    'User-Agent': userAgent,
    Accept: 'application/json',
    'x-untappd-app': 'ios',
    'x-untappd-app-version': DEFAULTS.appVersion,
  };
}

export interface XauthCredentials {
  username: string;
  password: string;
  clientId: string;
  clientSecret: string;
}

export interface XauthOptions {
  /** Injectable fetch (for tests). Defaults to the global `fetch`. */
  fetchImpl?: typeof fetch;
  utv?: string;
  deviceUdid?: string;
  userAgent?: string;
}

/**
 * Untappd answered the login and refused it (bad credentials, or two-factor), as
 * opposed to a login that merely failed: a 5xx, a 429, a timeout.
 */
class LoginRefusedError extends McpToolError {}

/**
 * Performs the one-shot Untappd xauth login POST (username/password →
 * access token). Standalone so it can be reused both by `UntappdClient`'s
 * own on-demand login and by any login flow that authenticates a user before
 * a client even exists — without duplicating the request/parsing logic.
 */
export async function xauthLogin(creds: XauthCredentials, opts: XauthOptions = {}): Promise<string> {
  const fetchImpl = opts.fetchImpl ?? fetch;
  const utv = opts.utv ?? readEnvVar('UNTAPPD_UTV') ?? DEFAULTS.utv;
  const deviceUdid = opts.deviceUdid ?? readEnvVar('UNTAPPD_DEVICE_ID') ?? DEFAULTS.deviceUdid;
  const userAgent = opts.userAgent ?? readEnvVar('UNTAPPD_USER_AGENT') ?? DEFAULTS.userAgent;

  const qs = buildQueryString({ client_id: creds.clientId, client_secret: creds.clientSecret, utv });
  const form = new URLSearchParams({
    user_name: creds.username,
    user_password: creds.password,
    device_udid: deviceUdid,
    device_name: DEFAULTS.deviceName,
    device_version: DEFAULTS.deviceVersion,
    device_platform: DEFAULTS.devicePlatform,
    app_version: DEFAULTS.appVersion,
    multi_account: 'true',
  });
  const res = await sendRequest(fetchImpl, 'POST', `${BASE_URL}/xauth${qs}`, {
    headers: { ...xauthHeaders(userAgent), 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString(),
  });
  const text = await res.text();
  if (!res.ok) {
    if (res.status === 401 || res.status === 400) {
      throw new LoginRefusedError(`Untappd login failed (${res.status}).`, {
        hint: 'Check UNTAPPD_USERNAME / UNTAPPD_PASSWORD, and that UNTAPPD_CLIENT_ID / UNTAPPD_CLIENT_SECRET are the mobile app credentials.',
      });
    }
    throw new McpToolError(formatApiError(res.status, 'POST', '/xauth', text, { service: SERVICE }));
  }
  let data: { response?: { access_token?: string; two_factor_enabled?: boolean } } | undefined;
  try {
    data = JSON.parse(text);
  } catch {
    throw new McpToolError('Untappd login returned a non-JSON response.');
  }
  const token = data?.response?.access_token;
  if (!token) {
    throw new LoginRefusedError('Untappd login did not return an access token.', {
      hint: data?.response?.two_factor_enabled
        ? 'This account has two-factor authentication enabled, which xauth login cannot satisfy.'
        : 'The credentials may be incorrect.',
    });
  }
  return token;
}

/**
 * No token and no complete login set: nothing can be called. Names exactly what
 * is missing from the login set, because a token alone (no app creds) is a
 * complete read-only setup — the app creds are not "required either way".
 */
function missingCredsError(missing: readonly string[]): McpToolError {
  // Both paths in the MESSAGE, not only `hint`: MCP serialization surfaces the
  // message and drops the hint, so a token path mentioned only there is
  // invisible exactly when someone is deciding what to configure.
  const remedy =
    'Either set UNTAPPD_ACCESS_TOKEN (an access token you already hold — reads need nothing else; writes also ' +
    'need UNTAPPD_CLIENT_ID and UNTAPPD_CLIENT_SECRET), or set UNTAPPD_USERNAME, UNTAPPD_PASSWORD, ' +
    'UNTAPPD_CLIENT_ID and UNTAPPD_CLIENT_SECRET (the Untappd mobile app client credentials) to log in for one. ' +
    'See the README.';
  return createHelpfulError(
    `Untappd credentials are not configured — missing ${missing.join(', ') || 'credentials'}. ${remedy}`,
    { hint: remedy },
  );
}

/** A working token, but a write needs the app's client credentials too. */
function missingWriteCredsError(missing: readonly string[]): McpToolError {
  const remedy =
    'Untappd writes (check-ins, toasts, comments, wishlist and friend actions) carry the mobile app client ' +
    'credentials alongside the token; reads work without them. Set UNTAPPD_CLIENT_ID and UNTAPPD_CLIENT_SECRET ' +
    '(see the README).';
  return createHelpfulError(`This is a write, and it needs ${missing.join(' and ')}. ${remedy}`, { hint: remedy });
}

export class UntappdClient {
  private readonly fetchImpl: typeof fetch;
  private readonly clientId: string | null;
  private readonly clientSecret: string | null;
  private readonly username: string | null;
  private readonly password: string | null;
  private readonly _loginName: string | null;
  private readonly utv = readEnvVar('UNTAPPD_UTV') ?? DEFAULTS.utv;
  private readonly deviceUdid = readEnvVar('UNTAPPD_DEVICE_ID') ?? DEFAULTS.deviceUdid;
  private readonly userAgent = readEnvVar('UNTAPPD_USER_AGENT') ?? DEFAULTS.userAgent;

  private token: string | null;
  private loginInFlight: Promise<string> | null = null;
  /** Every response this process received within the rolling hour (see src/ratelimit.ts). */
  readonly rateLimit = new RateLimitTracker();
  private readonly apiCallListeners: Array<(o: ApiCallObservation) => void> = [];
  private tokenIsSupplied: boolean;
  private readonly tokenCache: SyncStatePersistence<PersistedCookieSession<StoredToken>> | null;
  /** The saved token is read once per process; after that memory is the truth. */
  private tokenRestored = false;

  /**
   * Defer the config error so the server can still start (and respond to the
   * host's install-time tools/list smoke test) when credentials aren't set yet.
   * Tool calls re-raise the error at request time.
   */
  constructor(opts: ClientOptions = {}) {
    this.fetchImpl = opts.fetchImpl ?? fetch;
    // Path 1 of the ladder: a token the consumer already holds. Reachable from
    // the environment, not just from code — otherwise the only configuration a
    // deployment can express is "hand over the password", which is the shape
    // this exists to avoid.
    this.token = opts.token ?? readEnvVar('UNTAPPD_ACCESS_TOKEN') ?? null;
    // Whether that token was GIVEN to us rather than minted by a login. It
    // decides what a later 401 means: a minted token can simply be re-minted,
    // a supplied one can only be replaced by whoever supplied it.
    this.tokenIsSupplied = this.token !== null;
    this.clientId = opts.clientId ?? readEnvVar('UNTAPPD_CLIENT_ID') ?? null;
    this.clientSecret = opts.clientSecret ?? readEnvVar('UNTAPPD_CLIENT_SECRET') ?? null;
    this.username = opts.username ?? readEnvVar('UNTAPPD_USERNAME') ?? null;
    this.password = opts.password ?? readEnvVar('UNTAPPD_PASSWORD') ?? null;
    this._loginName = opts.loginName ?? this.username;
    // A supplied token is held as given: the cache is only for one we mint.
    this.tokenCache = this.tokenIsSupplied ? null : (opts.tokenCache ?? null);
  }

  /**
   * True when authenticated READS can be made: a token is held (reads carry
   * only `access_token`), or the full login set can mint one. App creds alone
   * cannot make any call. Writes additionally need the app creds — `canWrite`.
   */
  get configured(): boolean {
    return Boolean(this.token) || this.loginMissing().length === 0;
  }

  /** True when writes can be made too: configured, plus the app's client credentials. */
  get canWrite(): boolean {
    return this.configured && this.appCredsMissing().length === 0;
  }

  private appCredsMissing(): string[] {
    const missing: string[] = [];
    if (!this.clientId) missing.push('UNTAPPD_CLIENT_ID');
    if (!this.clientSecret) missing.push('UNTAPPD_CLIENT_SECRET');
    return missing;
  }

  private loginMissing(): string[] {
    const missing: string[] = [];
    if (!this.username) missing.push('UNTAPPD_USERNAME');
    if (!this.password) missing.push('UNTAPPD_PASSWORD');
    return [...missing, ...this.appCredsMissing()];
  }

  /** The configured login name — the default `username` for user-scoped tools. */
  get loginName(): string | null {
    return this._loginName;
  }

  /**
   * Estimated calls left this hour, or null before this process has made any
   * call in the window. Rests on a LOCAL count of calls (the v4 API sends
   * `X-Ratelimit-Remaining: 0` on every success, so the header is only believed
   * once it has reported a live non-zero value, or on a 429) — see
   * src/ratelimit.ts. Consumers must still treat null as "unknown".
   */
  get quotaRemaining(): number | null {
    const obs = this.rateLimit.observations();
    if (obs.length === 0) return null;
    return computeRateLimitStatus(obs, Date.now(), { configuredLimit: configuredHourlyLimit() }).estimated_remaining;
  }

  /**
   * Subscribe to every API response (status + rate-limit headers). The stdio
   * server uses it to persist the call log into the shared cache file, so other
   * processes (and the next one) know what this hour has already spent.
   */
  onApiCall(listener: (o: ApiCallObservation) => void): void {
    this.apiCallListeners.push(listener);
  }

  private noteQuota(res: Response): void {
    const o = observeResponse(res.status, res.headers);
    this.rateLimit.record(o);
    for (const l of this.apiCallListeners) {
      try {
        l(o);
      } catch {
        /* a listener failure must never fail the API call */
      }
    }
  }

  /** App creds for a write; reached only once a token is in hand. */
  private requireAppCreds(): { clientId: string; clientSecret: string } {
    if (!this.clientId || !this.clientSecret) {
      throw missingWriteCredsError(this.appCredsMissing());
    }
    return { clientId: this.clientId, clientSecret: this.clientSecret };
  }

  private requireLogin(): { username: string; password: string; clientId: string; clientSecret: string } {
    if (!this.username || !this.password || !this.clientId || !this.clientSecret) {
      throw missingCredsError(this.loginMissing());
    }
    return { username: this.username, password: this.password, clientId: this.clientId, clientSecret: this.clientSecret };
  }

  private baseHeaders(): Record<string, string> {
    return {
      'User-Agent': this.userAgent,
      Accept: 'application/json',
      'x-untappd-app': 'ios',
      'x-untappd-app-version': DEFAULTS.appVersion,
    };
  }

  // One HTTP attempt with a hard timeout, delegating to the module-level
  // helper shared with `xauthLogin()`.
  private async send(
    method: string,
    url: string,
    init: { headers: Record<string, string>; body?: BodyInit },
  ): Promise<Response> {
    return sendRequest(this.fetchImpl, method, url, init);
  }

  /**
   * Obtain an access token, logging in via xauth (username/password) on demand.
   * A single shared in-flight promise coalesces concurrent tool calls so they
   * never trigger duplicate logins.
   */
  private async ensureToken(): Promise<string> {
    if (this.token) return this.token;
    // A token an earlier run minted costs no call: a restart reuses it until
    // Untappd refuses it (the 401 branch in request()).
    const saved = this.restoreToken();
    if (saved) return saved;
    if (!this.loginInFlight) {
      this.loginInFlight = this.login().finally(() => {
        this.loginInFlight = null;
      });
    }
    return this.loginInFlight;
  }

  private async login(): Promise<string> {
    const c = this.requireLogin();
    let token: string;
    try {
      token = await xauthLogin(c, {
        fetchImpl: this.fetchImpl,
        utv: this.utv,
        deviceUdid: this.deviceUdid,
        userAgent: this.userAgent,
      });
    } catch (err) {
      // Only a refusal says anything about the saved token. A 5xx, 429 or timeout
      // does not, and another process may have just saved a good one.
      if (err instanceof LoginRefusedError) this.forgetToken();
      throw err;
    }
    this.token = token;
    this.tokenIsSupplied = false;
    this.saveToken(token);
    return token;
  }

  /** The token an earlier run saved, read at most once per process. */
  private restoreToken(): string | null {
    if (this.tokenRestored || this.tokenCache === null) return null;
    this.tokenRestored = true;
    const rec = this.tokenCache.load();
    if (rec === null) return null;
    this.token = rec.session.accessToken;
    return this.token;
  }

  /** Save a freshly minted token. A failed write is reported, never fatal. */
  private saveToken(token: string): void {
    this.tokenRestored = true;
    try {
      this.tokenCache?.save({ session: { accessToken: token }, sessionAt: Date.now() });
    } catch (err) {
      reportCacheWriteFailure(err);
    }
  }

  /** Delete the saved token, so a refused one is never read back. */
  private forgetToken(): void {
    try {
      this.tokenCache?.clear();
    } catch (err) {
      reportCacheWriteFailure(err);
    }
  }

  private async parseJson<T>(res: Response, method: string, path: string): Promise<T> {
    if (res.status === 429) {
      const ra = Number(res.headers.get('retry-after'));
      throw new RateLimitError(SERVICE, ra > 0 ? ra : undefined);
    }
    const text = await res.text();
    let data: unknown;
    if (text.length) {
      try {
        data = JSON.parse(text);
      } catch {
        /* leave undefined; handled below */
      }
    }
    const meta = (data as { meta?: { code?: number; error_detail?: string; error_type?: string } } | undefined)?.meta;
    if (!res.ok) {
      const detail = meta?.error_detail || meta?.error_type;
      throw new McpToolError(formatApiError(res.status, method, path, detail ?? text, { service: SERVICE }));
    }
    if (typeof meta?.code === 'number' && meta.code >= 400) {
      const detail = meta.error_detail || meta.error_type || `code ${meta.code}`;
      throw new McpToolError(`Untappd ${method} ${path} failed (${meta.code}): ${detail}`);
    }
    return ((data as { response?: T } | undefined)?.response ?? (data as T)) as T;
  }

  private async request<T>(
    method: string,
    path: string,
    opts: { query?: Query; form?: Record<string, string | number | undefined | null>; auth: 'query' | 'bearer' },
    isRetry = false,
  ): Promise<T> {
    const token = await this.ensureToken();
    const headers = this.baseHeaders();
    // The token always travels in an `Authorization: Bearer` header, never the
    // URL, where proxy and server logs would record it. The Untappd app itself
    // puts it in the query on reads, but the API accepts the header for reads
    // too (live-verified 2026-10-09 on /user/info, /beer/info and /search/beer,
    // with no app creds). Writes also carry the client credentials in the
    // query, as the app's captured write requests do.
    headers['Authorization'] = `Bearer ${token}`;
    let query: Query;
    if (opts.auth === 'bearer') {
      const c = this.requireAppCreds();
      query = { ...opts.query, client_id: c.clientId, client_secret: c.clientSecret, utv: this.utv };
    } else {
      query = { ...opts.query, utv: this.utv };
    }
    const qs = buildQueryString(query);
    let body: string | undefined;
    if (opts.form) {
      headers['Content-Type'] = 'application/x-www-form-urlencoded';
      const f = new URLSearchParams();
      for (const [k, v] of Object.entries(opts.form)) {
        if (v !== undefined && v !== null) f.append(k, String(v));
      }
      body = f.toString();
    }
    const res = await this.send(method, `${BASE_URL}${path}${qs}`, { headers, body });
    this.noteQuota(res);
    // A 401 means the token went stale. Re-minting one needs a login, and a
    // deployment that SUPPLIED the token may have no username/password to log
    // in with — that fell through to `missingCredsError()` and told the
    // operator to set the very variable they had set (CLAUDE.md, "a pre-seeded
    // token is one-way"). Name what actually happened instead, and don't spend
    // a second request discovering there is nothing to retry with.
    if (res.status === 401 && !isRetry) {
      if (this.tokenIsSupplied && !(this.username && this.password)) {
        throw createHelpfulError(
          'Untappd rejected the access token (401) — UNTAPPD_ACCESS_TOKEN has expired or been revoked. ' +
            'Supply a fresh token, or set UNTAPPD_USERNAME and UNTAPPD_PASSWORD so a new one can be minted automatically.',
          {
            hint: 'The token is stale, not missing. A pre-seeded token cannot be refreshed without a login.',
          },
        );
      }
      // Drop only the token this request carried. A 401 can arrive after a
      // concurrent request already replaced it, and the new one is good.
      if (this.token === token) {
        this.token = null;
        this.forgetToken();
      }
      return this.request<T>(method, path, opts, true);
    }
    return this.parseJson<T>(res, method, path);
  }

  /** Authenticated read (token in a Bearer header; no app creds needed). */
  async get<T>(path: string, query: Query = {}): Promise<T> {
    return this.request<T>('GET', path, { query, auth: 'query' });
  }

  /**
   * Authenticated write. Attaches the `Authorization: Bearer` token and client
   * credentials centrally (the app's write shape); `form` is sent as
   * application/x-www-form-urlencoded. Every mutating tool routes through here.
   */
  async write<T>(
    method: 'POST' | 'GET',
    path: string,
    opts: { query?: Query; form?: Record<string, string | number | undefined | null> } = {},
  ): Promise<T> {
    return this.request<T>(method, path, { ...opts, auth: 'bearer' });
  }

  /**
   * Raw binary PUT to an arbitrary URL — used for the presigned-S3 photo upload,
   * whose URL already carries its own auth query params, so NO Untappd token is
   * attached. `body` should be a file-backed Blob (streamed, not heap-buffered).
   */
  async putBinary(url: string, body: Blob, contentType: string): Promise<void> {
    const res = await this.send('PUT', url, { headers: { 'Content-Type': contentType }, body });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new McpToolError(formatApiError(res.status, 'PUT', url.split('?')[0], text, { service: `${SERVICE} photo upload` }));
    }
  }
}
