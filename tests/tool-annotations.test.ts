import { join } from 'node:path';
import { annotationProblems, checkManifestRoster, listRegisteredTools, type ListedTool } from '@chrischall/mcp-utils/test';
import { describe, it, expect } from 'vitest';
import { UntappdClient } from '../src/client.js';
import { registerBeerTools } from '../src/tools/beer.js';
import { registerBreweryTools } from '../src/tools/brewery.js';
import { registerVenueTools } from '../src/tools/venue.js';
import { registerUserTools } from '../src/tools/user.js';
import { registerFeedTools } from '../src/tools/feed.js';
import { registerResolveTools } from '../src/tools/resolve.js';
import { registerDiscoverTools } from '../src/tools/discover.js';
import { registerFriendActionTools } from '../src/tools/friends.js';
import { registerWishlistTools } from '../src/tools/wishlist.js';
import { registerCheckinTools } from '../src/tools/checkin.js';
import { registerUtilityTools } from '../src/tools/utilities.js';
import { registerCacheTools } from '../src/tools/cache.js';
import { registerFavoriteTools } from '../src/tools/favorites.js';
import { registerTripTools } from '../src/tools/trip.js';
import { registerMenuTools } from '../src/tools/menu.js';

const ROOT = join(import.meta.dirname, '..');

/**
 * The REGISTERED tools of every registrar `src/index.ts` wires up, read off a
 * real server's tools/list, so a loop-registered tool (the four friend actions)
 * is covered exactly like a literal one — a `registerTool('<name>'` scan cannot
 * see those, and they once shipped unannotated because of it.
 */
type Ann = NonNullable<ListedTool['annotations']>;
let listed: ListedTool[] | undefined;
async function registeredTools(): Promise<ListedTool[]> {
  if (listed) return listed;
  const client = new UntappdClient();
  const cache = (() => {
    throw new Error('cache is never opened at registration time');
  }) as never;
  listed = await listRegisteredTools((server) => {
    registerBeerTools(server, client, cache);
    registerBreweryTools(server, client);
    registerVenueTools(server, client);
    registerUserTools(server, client);
    registerFeedTools(server, client);
    registerResolveTools(server, client);
    registerDiscoverTools(server, client);
    registerFriendActionTools(server, client);
    registerWishlistTools(server, client);
    registerCheckinTools(server, client);
    registerUtilityTools(server, client);
    registerCacheTools(server, client, cache);
    registerFavoriteTools(server, client, cache);
    registerTripTools(server, client, cache);
    registerMenuTools(server, client, cache);
  });
  return listed;
}
async function registeredAnnotations(): Promise<Record<string, Ann | undefined>> {
  return Object.fromEntries((await registeredTools()).map((t) => [t.name, t.annotations]));
}

describe('tool annotations', () => {
  it('covers the full served surface (guards against a registrar being dropped here)', async () => {
    expect(await registeredTools()).toHaveLength(59);
  });

  it('meets the fleet annotation rules (explicit booleans; no destructive or non-idempotent read)', async () => {
    expect(annotationProblems(await registeredTools())).toEqual([]);
  });

  it('marks every write that reaches another person destructive, even with a delete inverse', async () => {
    // A check-in publishes to the public feed; a toast and a comment land in the
    // check-in owner's notifications (untappd_notifications lists "toasts,
    // comments, friend requests"). untappd_delete_checkin / untappd_delete_comment
    // / a second toast cannot un-notify anyone, so none of these has an inverse.
    const ann = await registeredAnnotations();
    for (const name of [
      'untappd_checkin',
      'untappd_toast',
      'untappd_add_comment',
      'untappd_add_friend',
      'untappd_accept_friend',
      'untappd_reject_friend',
      'untappd_remove_friend',
    ]) {
      expect(ann[name], name).toMatchObject({ readOnlyHint: false, destructiveHint: true });
    }
  });

  it('keeps the wishlist pair additive — each is the other\'s inverse', async () => {
    const ann = await registeredAnnotations();
    for (const name of ['untappd_wishlist_add', 'untappd_wishlist_remove']) {
      expect(ann[name], name).toMatchObject({ readOnlyHint: false, destructiveHint: false });
    }
  });

  it('holds the destructive set at its measured size', async () => {
    const destructive = Object.entries(await registeredAnnotations())
      .filter(([, a]) => a?.readOnlyHint === false && a?.destructiveHint === true)
      .map(([name]) => name)
      .sort();
    expect(destructive).toEqual(
      [
        'untappd_accept_friend',
        'untappd_add_comment',
        'untappd_add_friend',
        'untappd_cache_forget',
        'untappd_checkin',
        'untappd_delete_checkin',
        'untappd_delete_comment',
        'untappd_reject_friend',
        'untappd_remove_friend',
        'untappd_toast',
      ].sort(),
    );
  });

  it('lists exactly the served tools in manifest.json tools[]', async () => {
    expect(checkManifestRoster({ root: ROOT, registered: await registeredTools() })).toEqual([]);
  });
});
