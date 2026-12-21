import { mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { PersistedCookieSession, SyncStatePersistence } from '@chrischall/mcp-utils/session';
import { UntappdClient } from '../src/client.js';
import { createTokenCache, type StoredToken } from '../src/token-cache.js';

const CREDS = { username: 'Chris', password: 'pw secret', clientId: 'CID', clientSecret: 'CSEC' };

let dir: string;
let file: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'untappd-token-'));
  file = join(dir, 'session.json');
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

/**
 * A fake Untappd: xauth mints TOK<n>; a read answers 401 for a token in
 * `revoked`, else the user. Counts the logins.
 */
function untappd(opts: { reject?: boolean } = {}) {
  let minted = 0;
  const revoked = new Set<string>();
  const seen: string[] = [];
  const fetchImpl = vi.fn(async (url: string | URL, init?: RequestInit) => {
    if (String(url).includes('/v4/xauth')) {
      if (opts.reject) return json({ meta: { code: 401 } }, 401);
      return json({ response: { access_token: `TOK${++minted}` } });
    }
    const auth = String((init?.headers as Record<string, string>).Authorization ?? '');
    seen.push(auth);
    if (revoked.has(auth.replace('Bearer ', ''))) return json({ meta: { code: 401 } }, 401);
    return json({ meta: { code: 200 }, response: { user: { uid: 1 } } });
  });
  return { fetchImpl: fetchImpl as unknown as typeof fetch, logins: () => minted, revoked, seen };
}

function cache(over: { password?: string; env?: Record<string, string> } = {}) {
  return createTokenCache({
    ...CREDS,
    password: over.password ?? CREDS.password,
    env: { UNTAPPD_SESSION_FILE: file, ...over.env },
  });
}

function client(u: ReturnType<typeof untappd>, over: { password?: string; token?: string } = {}) {
  return new UntappdClient({
    ...CREDS,
    password: over.password ?? CREDS.password,
    fetchImpl: u.fetchImpl,
    tokenCache: cache(over),
    ...(over.token ? { token: over.token } : {}),
  });
}

describe('the access token survives a restart', () => {
  it('a second client reuses the saved token without logging in', async () => {
    const u = untappd();
    await client(u).get('/user/info/chris');
    expect(u.logins()).toBe(1);

    // A restart: a fresh client over the same file. No xauth call, no rate budget spent on it.
    await client(u).get('/user/info/chris');
    expect(u.logins()).toBe(1);
    expect(u.seen.at(-1)).toBe('Bearer TOK1');
  });

  it('writes the file 0600 with neither the password nor the app secret', async () => {
    await client(untappd()).get('/user/info/chris');
    const raw = readFileSync(file, 'utf8');
    expect(raw).not.toContain(CREDS.password);
    expect(raw).not.toContain(CREDS.clientSecret);
    expect(statSync(file).mode & 0o777).toBe(0o600);
  });

  it('logs in again when the saved token is refused, and saves the new one', async () => {
    const u = untappd();
    await client(u).get('/user/info/chris');
    u.revoked.add('TOK1');
    await client(u).get('/user/info/chris');
    expect(u.logins()).toBe(2);
    await client(u).get('/user/info/chris');
    expect(u.logins()).toBe(2);
    expect(u.seen.at(-1)).toBe('Bearer TOK2');
  });

  it('never restores a token minted with a different password', async () => {
    const u = untappd();
    await client(u).get('/user/info/chris');
    await client(u, { password: 'another one' }).get('/user/info/chris');
    expect(u.logins()).toBe(2);
  });

  it('clears the file when the login is rejected', async () => {
    const u = untappd();
    await client(u).get('/user/info/chris');
    u.revoked.add('TOK1');
    const bad = untappd({ reject: true });
    bad.revoked.add('TOK1');
    await expect(client(bad).get('/user/info/chris')).rejects.toThrow(/login failed/);
    expect(() => readFileSync(file, 'utf8')).toThrow();
  });

  it('keeps the new token when a 401 for the old one arrives late', async () => {
    let minted = 0;
    let releaseSlow!: () => void;
    const slowGate = new Promise<void>((resolve) => (releaseSlow = resolve));
    const fetchImpl = (async (url: string | URL, init?: RequestInit) => {
      if (String(url).includes('/v4/xauth')) return json({ response: { access_token: `NEW${++minted}` } });
      const auth = (init?.headers as Record<string, string>).Authorization;
      if (auth === 'Bearer STALE') {
        if (String(url).includes('/slow')) await slowGate;
        return json({ meta: { code: 401 } }, 401);
      }
      return json({ meta: { code: 200 }, response: {} });
    }) as unknown as typeof fetch;
    cache()!.save({ session: { accessToken: 'STALE' }, sessionAt: 1 });
    const c = new UntappdClient({ ...CREDS, fetchImpl, tokenCache: cache() });

    const slow = c.get('/slow');
    await c.get('/fast'); // refused, logs in, saves NEW1
    releaseSlow();
    await slow;

    expect(minted).toBe(1);
    expect(cache()!.load()?.session.accessToken).toBe('NEW1');
  });

  // Another process sharing the file can log in and save while our own login is failing.
  const loginFailing = (respond: () => Response) => {
    const fetchImpl = (async () => {
      cache()!.save({ session: { accessToken: 'OTHER' }, sessionAt: 1 });
      return respond();
    }) as unknown as typeof fetch;
    return new UntappdClient({ ...CREDS, fetchImpl, tokenCache: cache() }).get('/user/info/chris');
  };

  it.each<[string, () => Response]>([
    ['a 500', () => json({}, 500)],
    ['a 429', () => json({}, 429)],
    ['a non-JSON answer', () => new Response('<html>', { status: 200 })],
    [
      'an unreachable service',
      () => {
        throw new TypeError('fetch failed');
      },
    ],
  ])('keeps the saved token when the login fails with %s', async (_what, respond) => {
    await expect(loginFailing(respond)).rejects.toThrow();
    expect(cache()!.load()?.session.accessToken).toBe('OTHER');
  });

  it.each<[string, () => Response]>([
    ['a 400', () => json({}, 400)],
    ['a 401', () => json({}, 401)],
    ['no token (two-factor)', () => json({ response: { two_factor_enabled: true } })],
  ])('clears the saved token when the login is refused with %s', async (_what, respond) => {
    await expect(loginFailing(respond)).rejects.toThrow(/login/);
    expect(cache()!.load()).toBeNull();
  });

  it('neither reads nor writes the file when UNTAPPD_ACCESS_TOKEN supplies the token', async () => {
    const u = untappd();
    await client(u).get('/user/info/chris'); // saves TOK1
    await client(u, { token: 'SUPPLIED' }).get('/user/info/chris');
    expect(u.seen.at(-1)).toBe('Bearer SUPPLIED');
    // The file still holds the minted token, untouched.
    await client(u).get('/user/info/chris');
    expect(u.seen.at(-1)).toBe('Bearer TOK1');
    expect(u.logins()).toBe(1);
  });

  it('keeps working when the file cannot be written or cleared', async () => {
    const report = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const broken: SyncStatePersistence<PersistedCookieSession<StoredToken>> = {
      load: () => null,
      save: () => {
        throw new Error('read-only data dir');
      },
      clear: () => {
        throw new Error('read-only data dir');
      },
    };
    const u = untappd();
    const c = new UntappdClient({ ...CREDS, fetchImpl: u.fetchImpl, tokenCache: broken });
    await c.get('/user/info/chris');
    u.revoked.add('TOK1');
    await c.get('/user/info/chris');
    expect(u.logins()).toBe(2);
    expect(report.mock.calls.some(([line]) => /could not cache the access token/.test(String(line)))).toBe(true);
    report.mockRestore();
  });

  it('is off with UNTAPPD_SESSION_CACHE=false, and without a login to bind to', () => {
    expect(cache({ env: { UNTAPPD_SESSION_CACHE: 'false' } })).toBeNull();
    expect(createTokenCache({ username: 'chris', env: {} })).toBeNull();
  });
});
