// The server's MCP `instructions`: sent to the client once, at initialize
// (mcp-utils' `instructions` option on runMcp, 3.11). They say how the tools fit
// together — the cache-first "have I had it?" tools, the one-call picks, and the
// ~100 calls/hour budget — so a model can pick the right entry point without
// reading all 56 descriptions. Every rule that binds a single call (confirm
// flows, local-only favorites, rate-limit stops) stays on that tool's
// description too, because a client that drops server instructions (mcp-host's
// aggregate connector sends its own) must still see it.
// tests/server-boot.test.ts checks the built server sends these and that every
// tool named here is registered.
export const SERVER_INSTRUCTIONS = [
  'Untappd beer check-ins, beers, breweries and venues. Omit username to mean the signed-in user.',
  'The Untappd API allows about 100 calls an hour. Prefer the one-call tools, and the local cache, which answers without an API call:',
  '- At a bar: untappd_menu_pick takes menu lines read from a photo; untappd_venue_pick takes an Untappd venue; untappd_top_not_had takes beer ids. Each returns the best beers the user has not had.',
  '- Planning a crawl: untappd_trip_check says, for each place, whether the user has been there.',
  '- A pasted untappd.com link: untappd_open_url (or untappd_resolve for the id alone).',
  '- "Have I had / been to …?": untappd_cache_has_had, untappd_cache_has_had_many, untappd_cache_not_had and untappd_cache_has_visited read the cache only. Fill it first with untappd_sync_user_beers (beers; the cheapest full coverage) or untappd_sync_user_venues (venues); untappd_cache_status shows what is cached and how many calls are left. Syncs resume: re-run while another_run_needed is true, and after rate_limit.resume_at when one stops for the limit.',
  'Writes to the Untappd account (check-ins, toasts, comments, wishlist, friends) ask the user to confirm first. Favorites are local to the cache and never reach Untappd. On the hosted connector a check-in photo goes through untappd_upload_slots.',
].join('\n');
