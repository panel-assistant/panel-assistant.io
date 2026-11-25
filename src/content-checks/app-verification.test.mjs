import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { checkAppVerification } from './app-verification.mjs';

const docsDir = fileURLToPath(new URL('./fixtures/app-verification/', import.meta.url));

function release(version, { prerelease = false, draft = false } = {}) {
  return { tag_name: `v${version}`, prerelease, draft };
}

function catalogue(extraReleases = []) {
  const latest = release('2.0.0');
  return {
    schema: 1,
    latest,
    releases: [
      latest,
      release('2.1.0-rc.1', { prerelease: true }),
      release('2.1.0', { draft: true }),
      release('1.1.0'),
      release('1.0.10'),
      release('1.0.3'),
      ...extraReleases,
    ],
  };
}

test('accepts a page exactly three distinct stable releases behind and hardware with no stamp', () => {
  assert.doesNotThrow(() => checkAppVerification(docsDir, catalogue([release('1.1.0')])));
});

test('reports the page, releases and limit when four stable releases are newer', () => {
  assert.throws(
    () => checkAppVerification(docsDir, catalogue([release('1.0.7')])),
    (error) => {
      assert.match(error.message, /app\/setup\.md/);
      assert.match(error.message, /\b1\.0\.3\b/);
      assert.match(error.message, /\b2\.0\.0\b/);
      assert.match(error.message, /\bmaximum 3\b/i);
      return true;
    },
  );
});

test('ignores stale stamps in Markdown files that Astro does not load', (t) => {
  const docsDir = mkdtempSync(join(tmpdir(), 'app-verification-'));
  t.after(() => rmSync(docsDir, { recursive: true, force: true }));
  for (const extension of ['markdown', 'mdown', 'mkdn', 'mkd', 'mdwn']) {
    writeFileSync(
      join(docsDir, `setup.${extension}`),
      '---\ntitle: App setup draft\nverifiedAppVersion: 1.0.3\n---\n',
    );
  }

  assert.doesNotThrow(() => checkAppVerification(docsDir, catalogue([release('1.0.7')])));
});

test('reports a stale stamp on an MDX page', () => {
  assert.throws(
    () => checkAppVerification(docsDir, catalogue([release('1.0.7')])),
    /app\/settings\.mdx:.*1\.0\.3 is 4 stable releases behind/,
  );
});

test('ignores pages nested under hidden directories', (t) => {
  const docsDir = mkdtempSync(join(tmpdir(), 'app-verification-'));
  t.after(() => rmSync(docsDir, { recursive: true, force: true }));
  mkdirSync(join(docsDir, '.drafts', 'app'), { recursive: true });
  writeFileSync(
    join(docsDir, '.drafts', 'app', 'setup.md'),
    '---\ntitle: App setup draft\nverifiedAppVersion: 3.0.0\n---\n',
  );

  assert.doesNotThrow(() => checkAppVerification(docsDir, catalogue()));
});

test('checks a symlinked page under its published path', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'app-verification-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const docsDir = join(root, 'docs');
  mkdirSync(join(docsDir, 'app'), { recursive: true });
  const source = join(root, 'setup.md');
  writeFileSync(source, '---\ntitle: App setup\nverifiedAppVersion: 3.0.0\n---\n');
  symlinkSync(source, join(docsDir, 'app', 'setup.md'));

  assert.throws(() => checkAppVerification(docsDir, catalogue()), /app\/setup\.md:.*3\.0\.0/);
});

for (const [description, stamp] of [
  ['a prefixed version', 'v1.0.3'],
  ['a prerelease version', '2.1.0-rc.1'],
  ['a version newer than the latest stable release', '3.0.0'],
  ['an unpublished version within the release window', '1.0.9'],
]) {
  test(`rejects ${description}`, (t) => {
    const docsDir = mkdtempSync(join(tmpdir(), 'app-verification-'));
    t.after(() => rmSync(docsDir, { recursive: true, force: true }));
    writeFileSync(
      join(docsDir, 'setup.md'),
      `---\ntitle: App setup\nverifiedAppVersion: ${stamp}\n---\n`,
    );

    assert.throws(() => checkAppVerification(docsDir, catalogue()), /setup\.md/);
  });
}
