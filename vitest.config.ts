import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Claude Code puts each agent worktree, a full copy of the repo, under .claude/worktrees/: without this a
    // root `vitest run` runs every copy's tests too.
    exclude: [...configDefaults.exclude, '**/.claude/**'],
    setupFiles: ['./tests/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
    },
  },
});
