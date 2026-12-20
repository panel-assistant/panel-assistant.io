import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test('missing pages are advisory even for an absent locale or equal file counts', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'locale-pages-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const file of [
    'index.mdx',
    'hardware/tools.md',
    'da/index.md',
    'da/other.md',
    'de/hardware/tools.mdx',
    '404.md',
    'release-notes.md',
    'hardware/firmware/builds/index.md',
    'reference/settings/v1.md',
  ]) {
    const path = join(cwd, 'src/content/docs', file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, '');
  }
  const script = fileURLToPath(new URL('./locale-pages.mjs', import.meta.url));
  const { status, stderr } = spawnSync(process.execPath, [script], { cwd, encoding: 'utf8' });
  assert.equal(status, 0, stderr);
  const lines = stderr.trim().split('\n');
  assert.equal(lines.length, 2);
  assert.match(lines[0], /hardware\/tools: .*\bda\b/);
  assert.doesNotMatch(lines[0], /\bde\b/);
  assert.match(lines[1], /index: .*\bde\b/);
  assert.doesNotMatch(lines[1], /\bda\b/);
  for (const line of lines) assert.match(line, /\bfi\b/);
});
