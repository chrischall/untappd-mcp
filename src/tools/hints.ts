import type { CallToolResult } from '@modelcontextprotocol/server';
import { asRecord, asString, briefDate, briefLine, briefResult } from '@chrischall/mcp-utils';
import { mintMeta } from '@chrischall/mcp-utils/mint';

/**
 * Context-group hints, published on each tool as `_meta.mint` (the mcp-host
 * context-groups contract; the shape and builder live in
 * `@chrischall/mcp-utils/mint`).
 *
 * Every Untappd tool sits in the `food` group. `subject` and `when` would name
 * THIS tool's own argument names (never values), but Untappd has no listable
 * set of the person's subjects (children, properties, accounts) and its feeds
 * take no date range, so no tool here declares either. `aliases` are the words
 * a person says — lowercase, at most 8, each at most 40 chars.
 */
export const foodMeta = mintMeta('food');

const rec = (v: unknown) => asRecord(v) ?? {};

/** Untappd's RFC 2822 `created_at` as a Date, or undefined when unparseable. */
function createdAt(v: unknown): Date | undefined {
  const s = asString(v);
  const t = s === undefined ? Number.NaN : Date.parse(s);
  return Number.isNaN(t) ? undefined : new Date(t);
}

/**
 * One check-in as one brief line, `<user>: <beer> (<brewery>) at <venue> — <YYYY-MM-DD | no date> — <rated N | not rated>`
 * (the fleet `briefLine`: ≤ 120 chars, title cut first, a title that could read
 * as a note escaped). The date is the check-in's calendar day in the user's
 * zone (`MCP_USER_TZ`); a rating of 0 is Untappd's "no rating".
 */
export function briefCheckinLine(item: unknown): string {
  const c = rec(item);
  const who = asString(rec(c.user).user_name, { trim: true }) ?? 'someone';
  const beer = asString(rec(c.beer).beer_name, { trim: true }) ?? 'a beer';
  const brewery = asString(rec(c.brewery).brewery_name, { trim: true });
  const venue = asString(rec(c.venue).venue_name, { trim: true });
  const title = `${who}: ${beer}${brewery ? ` (${brewery})` : ''}${venue ? ` at ${venue}` : ''}`;
  const rating = typeof c.rating_score === 'number' && c.rating_score > 0 ? `rated ${c.rating_score}` : 'not rated';
  return briefLine({ title, date: briefDate(createdAt(c.created_at)), status: rating });
}

/** Who writes the brief lines' text — the head of the untrusted-data envelope's note. */
const BRIEF_WHO_WROTE =
  'Check-in user names and beer, brewery and venue names are written by other Untappd users and breweries.';

/**
 * A `{ checkins: { items, pagination } }` response as the brief answer: one
 * line per check-in inside the untrusted-data envelope, plus `-- ` notes —
 * `-- none` for an empty page, `-- more` when Untappd returned an older-page
 * cursor (`pagination.max_id`), and `-- error: …` for a shape this view does
 * not read.
 */
export function briefCheckins(resp: unknown): CallToolResult {
  const box = rec(rec(resp).checkins);
  if (!Array.isArray(box.items)) {
    return briefResult([], {
      whoWrote: BRIEF_WHO_WROTE,
      errors: ['Untappd answered in a shape this brief view does not read; ask with view "full"'],
    });
  }
  const next = rec(box.pagination).max_id;
  return briefResult(box.items.map(briefCheckinLine), {
    whoWrote: BRIEF_WHO_WROTE,
    more: typeof next === 'number' && next > 0,
  });
}
