#!/usr/bin/env node
import { runMcp } from '@chrischall/mcp-utils';
import { VERSION } from './version.js';
import { SERVER_INSTRUCTIONS } from './instructions.js';
import { UntappdClient } from './client.js';
import { createTokenCache } from './token-cache.js';
import { registerBeerTools } from './tools/beer.js';
import { registerBreweryTools } from './tools/brewery.js';
import { registerVenueTools } from './tools/venue.js';
import { registerUserTools } from './tools/user.js';
import { registerFeedTools } from './tools/feed.js';
import { registerResolveTools } from './tools/resolve.js';
import { registerDiscoverTools } from './tools/discover.js';
import { registerFriendActionTools } from './tools/friends.js';
import { registerWishlistTools } from './tools/wishlist.js';
import { registerCheckinTools } from './tools/checkin.js';
import { registerUtilityTools } from './tools/utilities.js';
import { registerCacheTools } from './tools/cache.js';
import { registerFavoriteTools } from './tools/favorites.js';
import { registerTripTools } from './tools/trip.js';
import { registerMenuTools } from './tools/menu.js';
import { logRegisteredTools } from './tools/diagnostics.js';
import { CheckinCache, defaultCachePath, describeCachePath } from './cache/db.js';
import type { CacheStore } from './cache/store.js';

// Build the env-based client once and inject it into each registrar. The
// constructor defers its config error, so the server still boots (and answers
// the host's install-time tools/list probe) when credentials are absent.
// A token it mints by logging in is saved across restarts (UNTAPPD_SESSION_CACHE
// =false turns that off), so a cold start spends no call on a login.
const client = new UntappdClient({ tokenCache: createTokenCache() });

// The stdio server backs the cache with a local `node:sqlite` file, opened lazily
// on first cache-tool use so the server still boots when no path is configured.
// The path is resolved (and logged) once at startup, so it can't drift with the
// working directory a host happens to launch from.
const cachePath = defaultCachePath();
console.error(describeCachePath(cachePath));
let nodeCache: CacheStore | undefined;
const nodeCacheProvider = (): CacheStore => {
  if (!nodeCache) {
    nodeCache = CheckinCache.open(cachePath);
    // Hand the shared call log what this process already spent before the cache opened.
    void nodeCache.recordApiCalls?.(client.rateLimit.observations()).catch(() => {});
  }
  return nodeCache;
};
// Persist every API response's rate-limit observation into the shared cache file
// (once it is open), so a second process — or the next one — counts this hour's
// calls too (src/ratelimit.ts). Recording never fails an API call.
client.onApiCall((o) => {
  void nodeCache?.recordApiCalls?.([o]).catch(() => {});
});

await runMcp({
  name: 'untappd-mcp',
  version: VERSION,
  // How the tools fit together, sent at initialize (src/instructions.ts).
  instructions: SERVER_INSTRUCTIONS,
  banner:
    '[untappd-mcp] This project was developed and is maintained by AI (Claude Opus 4.8). Use at your own discretion.',
  tools: [
    (s) => registerBeerTools(s, client, nodeCacheProvider),
    (s) => registerBreweryTools(s, client, nodeCacheProvider),
    (s) => registerVenueTools(s, client, nodeCacheProvider),
    (s) => registerUserTools(s, client),
    (s) => registerFeedTools(s, client),
    (s) => registerResolveTools(s, client),
    (s) => registerDiscoverTools(s, client),
    (s) => registerFriendActionTools(s, client),
    (s) => registerWishlistTools(s, client),
    (s) => registerCheckinTools(s, client),
    (s) => registerUtilityTools(s, client),
    // The cache is backed by a local `node:sqlite` file here; the provider is
    // injectable, so another deployment can back the same tools differently.
    (s) => registerCacheTools(s, client, nodeCacheProvider),
    (s) => registerFavoriteTools(s, client, nodeCacheProvider),
    (s) => registerTripTools(s, client, nodeCacheProvider),
    (s) => registerMenuTools(s, client, nodeCacheProvider),
    // Keep last: logs the full registered toolset (count + names) at startup.
    (s) => logRegisteredTools(s, 'stdio'),
  ],
});
