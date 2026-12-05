import { describe, it, expect } from 'vitest';
import { join } from 'node:path';
import { defineServerBootSuite, stdioHandshake } from '@chrischall/mcp-utils/test';
import { SERVER_INSTRUCTIONS } from '../src/instructions.js';

// End-to-end boot guard (the fleet suite): spawns the REAL built artifacts — the
// npm bin with node_modules, and dist/bundle.js alone WITHOUT them — and confirms
// they answer tools/list and send the server instructions, with no credentials
// (the config error is deferred to the first tool call).

const ROOT = join(import.meta.dirname, '..');
const BLANK_ENV = ['UNTAPPD_USERNAME', 'UNTAPPD_PASSWORD', 'UNTAPPD_CLIENT_ID', 'UNTAPPD_CLIENT_SECRET'];

defineServerBootSuite({
  root: ROOT,
  // A floor, not an exact count: the PR is CI-tested merged with main.
  minTools: 18,
  mustInclude: ['untappd_healthcheck'],
  blankEnv: BLANK_ENV,
  instructions: SERVER_INSTRUCTIONS,
});

describe('server instructions', () => {
  it('name only tools the built server registers', async () => {
    const { names } = await stdioHandshake(join(ROOT, 'dist', 'index.js'), { cwd: ROOT, blankEnv: BLANK_ENV });
    const registered = new Set(names);
    const named = SERVER_INSTRUCTIONS.match(/untappd_[a-z_]+/g) ?? [];
    expect(named.length).toBeGreaterThan(0);
    for (const n of named) expect(registered.has(n), `${n} is not a registered tool`).toBe(true);
  }, 30_000);
});
