import {
  createEnvSessionCache,
  credentialBinding,
  reportCacheWriteFailure as cacheWriteReporter,
  type PersistedCookieSession,
  type SyncStatePersistence,
} from '@chrischall/mcp-utils/session';
import { readEnvVar } from '@chrischall/mcp-utils';

/** What goes on disk: the access token an xauth login minted. */
export interface StoredToken {
  accessToken: string;
}

/** Guard the stored envelope: a non-empty token, and a login time. */
function isStored(raw: unknown): raw is PersistedCookieSession<StoredToken> {
  if (raw === null || typeof raw !== 'object') return false;
  const r = raw as Partial<PersistedCookieSession<StoredToken>>;
  if (typeof r.sessionAt !== 'number') return false;
  const s = r.session as Partial<StoredToken> | null | undefined;
  return s !== null && typeof s === 'object' && typeof s.accessToken === 'string' && s.accessToken !== '';
}

/** Options for {@link createTokenCache}. */
export interface TokenCacheOptions {
  /** The login actually in use; each falls back to its env var when omitted. */
  username?: string | null;
  password?: string | null;
  clientId?: string | null;
  env?: NodeJS.ProcessEnv;
}

/**
 * The cache for a token this server MINTS with an xauth login, or `null` when
 * it must not be used (`UNTAPPD_SESSION_CACHE=false`, or no username, password
 * and client id to bind to). The file is `UNTAPPD_SESSION_FILE`, else
 * `<MCP_DATA_DIR|HOME>/.untappd-mcp/session.json`, written 0600 in a 0700
 * directory, beside the check-in cache.
 *
 * Untappd allows about 100 calls an hour, and a server that restarts often (an
 * idle timeout, a scale-to-zero host) would otherwise log in on every start.
 * With the cache, a restart reuses the saved token at no cost; a refused one is
 * dropped (file included) and replaced by one login.
 *
 * A token supplied with UNTAPPD_ACCESS_TOKEN never touches this file: the
 * client holds it as given.
 *
 * The record is bound to the username (case-folded), password and the app's
 * client id, so changing any of them discards it. Only a salted digest of that
 * binding is written, never the password or the client secret. The token IS on
 * disk in plaintext; set `UNTAPPD_SESSION_CACHE=false` on a shared or backed-up
 * machine to keep it in memory only.
 */
export function createTokenCache(
  opts: TokenCacheOptions = {},
): SyncStatePersistence<PersistedCookieSession<StoredToken>> | null {
  const env = opts.env ?? process.env;
  const username = opts.username ?? readEnvVar('UNTAPPD_USERNAME', { env });
  const password = opts.password ?? readEnvVar('UNTAPPD_PASSWORD', { env });
  const clientId = opts.clientId ?? readEnvVar('UNTAPPD_CLIENT_ID', { env });
  return createEnvSessionCache<PersistedCookieSession<StoredToken>>({
    env,
    envPrefix: 'UNTAPPD',
    subdir: '.untappd-mcp',
    boundTo: credentialBinding('login', username, password, clientId),
    validate: (raw) => (isStored(raw) ? raw : null),
  });
}

/**
 * Report a cache write that failed. Not fatal: the token can be minted again,
 * so a lost write costs the next start one login rather than access. stderr
 * only; stdout is the JSON-RPC channel.
 */
export const reportCacheWriteFailure = cacheWriteReporter('untappd-mcp', {
  what: 'the access token',
  consequence: 'log in again',
});
