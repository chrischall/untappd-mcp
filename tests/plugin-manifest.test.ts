// Publish-time packaging invariants (the fleet /test kit): package.json files,
// the plugin manifest's `mcpServers` key (Claude Code ignores `mcp`), .mcp.json
// launching via npx, server.json's description limit and schema, manifest.json's
// mcpb schema, and every version-bearing file registered with release-please.
import { describe, it, expect } from 'vitest';
import { join } from 'node:path';
import { checkPackaging, checkReleaseFiles } from '@chrischall/mcp-utils/test';

const ROOT = join(import.meta.dirname, '..');

describe('packaging', () => {
  it('meets the fleet packaging checks', () => {
    expect(checkPackaging({ root: ROOT })).toEqual([]);
  });

  it('registers every version-bearing file with release-please', () => {
    expect(checkReleaseFiles({ root: ROOT, versionFiles: ['src/version.ts'] })).toEqual([]);
  });
});
