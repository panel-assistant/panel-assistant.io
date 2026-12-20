import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseNote, readNotes, render } from './notes.mjs';

const note = (v, date, extra = '') =>
  `---\nversion: ${v}\ndate: ${date}\nprerelease: ${v.includes('-')}\n${extra}---\n### New\n\n- Thing in ${v}.\n`;

function fixture(files) {
  const dir = mkdtempSync(join(tmpdir(), 'notes-'));
  for (const c of ['panel-assistant', 'panel-app']) mkdirSync(join(dir, c));
  for (const [path, text] of Object.entries(files)) writeFileSync(join(dir, path), text);
  return dir;
}

test('the published notes all parse and every pairing resolves', () => {
  const notes = readNotes(fileURLToPath(new URL('./notes', import.meta.url)));
  assert.ok(notes['panel-assistant'].has('1.0.0'));
  const page = render(notes);
  assert.match(page, /id="panel-app-1-0-0"/);
  for (const section of page.split('<section class="release"').slice(1)) {
    const version = section.match(/data-version="([^"]+)"/)[1];
    assert.deepEqual(section.match(/<a href="[^"]+">Discuss this release<\/a>/g), [
      `<a href="https://panel-assistant.io/go/discuss?v=${version}">Discuss this release</a>`,
    ]);
  }
});

test('releases are newest first and app notes sit inside their Panel Assistant release, marked', () => {
  const page = render(
    readNotes(
      fixture({
        'panel-assistant/1.0.0.md': note('1.0.0', '2026-11-06', 'app: [1.0.0]\n'),
        'panel-assistant/1.0.1-rc1.md': note('1.0.1-rc1', '2026-11-20', 'app: [1.0.1-rc1]\n'),
        'panel-app/1.0.0.md': note('1.0.0', '2026-11-06'),
        'panel-app/1.0.1-rc1.md': note('1.0.1-rc1', '2026-11-20'),
      }),
    ),
  );
  const rc = page.indexOf('id="panel-assistant-1-0-1-rc1"');
  const stable = page.indexOf('id="panel-assistant-1-0-0"');
  assert.ok(rc > 0 && stable > rc);
  assert.ok(page.indexOf('(panel app 1.0.0)') > stable);
  assert.match(page, /data-prerelease="true"/);
  assert.match(page, /#### New/);
  assert.match(page, /^## Panel Assistant 1\.0\.0$/m);
  // Stable releases link their GitHub page; pre-releases, deleted there at the promote, do not.
  assert.match(
    page,
    /href="https:\/\/github\.com\/panel-assistant\/ha-integration\/releases\/tag\/1\.0\.0"/,
  );
  assert.match(
    page,
    /href="https:\/\/github\.com\/panel-assistant\/android\/releases\/tag\/v1\.0\.0"/,
  );
  assert.doesNotMatch(page, /releases\/tag\/v?1\.0\.1-rc1/);
  // Without JavaScript the controls stay hidden and every release is open.
  assert.match(page, /<form class="release-controls" hidden>/);
  assert.equal(page.match(/<details open>/g).length, 2);
});

test('only Panel Assistant release-candidate notes link to the store for pre-release updates', () => {
  const page = render(
    readNotes(
      fixture({
        'panel-assistant/1.0.0.md': note('1.0.0', '2026-11-06'),
        'panel-assistant/1.0.1-rc1.md': note('1.0.1-rc1', '2026-11-20', 'app: [1.0.1-rc1]\n'),
        'panel-app/1.0.1-rc1.md': note('1.0.1-rc1', '2026-11-20'),
        'panel-app/1.0.1-rc2.md': note('1.0.1-rc2', '2026-11-21'),
      }),
    ),
  );
  const store =
    'https://my.home-assistant.io/redirect/hacs_repository/?owner=panel-assistant&repository=ha-integration';
  const integrationNotes = page.match(
    /id="panel-assistant-1-0-1-rc1"[\s\S]*?<div data-component="panel-assistant">([\s\S]*?)<\/div>/,
  )?.[1];
  assert.ok(integrationNotes?.includes(`[open Panel Assistant in Marketplace or HACS](${store})`));
  assert.match(integrationNotes, /enable pre-releases for the repository/);
  assert.equal(page.split(store).length - 1, 1);
});

test('a pairing with missing app notes, a misnamed file or a wrong prerelease flag fails the build', () => {
  assert.throws(
    () =>
      readNotes(
        fixture({ 'panel-assistant/1.0.0.md': note('1.0.0', '2026-11-06', 'app: [1.0.0]\n') }),
      ),
    /no notes/,
  );
  assert.throws(
    () => readNotes(fixture({ 'panel-app/1.0.1.md': note('1.0.0', '2026-11-06') })),
    /must match/,
  );
  assert.throws(
    () => parseNote('---\nversion: 1.0.0-rc1\ndate: 2026-01-01\nprerelease: false\n---\nx', 'f'),
    /prerelease must be true/,
  );
});

test('an app release no Panel Assistant release pairs with gets its own section', () => {
  const page = render(readNotes(fixture({ 'panel-app/1.0.2.md': note('1.0.2', '2026-12-01') })));
  assert.match(page, /id="panel-app-1-0-2"/);
});
