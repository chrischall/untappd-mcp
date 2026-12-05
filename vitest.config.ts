import { defineFleetConfig } from '@chrischall/mcp-utils/test/vitest';

// The fleet preset excludes Claude Code's agent worktrees (.claude/**) so a root `vitest run` never collects
// their tests. No coverage threshold here (reporters only), as before.
export default defineFleetConfig({
  setupFiles: ['./tests/setup.ts'],
  test: { coverage: { provider: 'v8', reporter: ['text', 'html'] } },
});
