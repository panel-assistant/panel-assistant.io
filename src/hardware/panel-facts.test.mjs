import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { panelsSidebar, readPages } from './catalogue.mjs';
import { checkPanelPage } from './panel-facts.mjs';

const sound = {
  title: 'Big B',
  vendor: 'Big',
  model: 'B',
  android: '8.1',
  screen: '4 in, 480 × 480',
  evidence: ['bench', 'open'],
  sold_as: [{ brand: 'Relabel', name: 'R1', note: 'white bezel' }],
  covers: [{ name: 'B Plus' }],
  // A key the catalogue does not read stays free: it becomes a hardware-table column.
  root: 'userdebug',
};

test('a sound panel page and a family page pass', () => {
  assert.deepEqual(checkPanelPage(sound), []);
  assert.deepEqual(checkPanelPage({ ...sound, android: 'Not established' }), []);
  assert.deepEqual(checkPanelPage({ ...sound, android: undefined, screen: undefined }), []);
  assert.deepEqual(checkPanelPage({ title: 'Big', vendor: 'Big', panelIndex: true }), []);
});

test('a malformed panel page is refused, naming the field', () => {
  const cases = [
    [{ ...sound, android: 'eight' }, /^android: /],
    [{ ...sound, android: 8.1 }, /^android: /],
    [{ ...sound, evidence: ['bench', 'benchh'] }, /^evidence\.1: /],
    [{ ...sound, evidence: ['bench', 'bench'] }, /^evidence: each kind of evidence is listed once/],
    [{ ...sound, evidence: undefined }, /^evidence: /],
    [{ ...sound, model: undefined }, /^model: /],
    [{ ...sound, model: '  ' }, /^model: /],
    [{ ...sound, vendor: undefined }, /^vendor: /],
    [{ ...sound, screen: 4 }, /^screen: /],
    [{ ...sound, sold_as: [{ brand: 'Relabel' }] }, /^sold_as\.0\.name: /],
    [{ ...sound, sold_as: [{ brand: 'Relabel', name: 'R1', nmae: 'x' }] }, /^sold_as\.0: /],
    [{ ...sound, covers: 'B Plus' }, /^covers: /],
    [{ ...sound, soldAs: [] }, /^soldAs: unknown key; the catalogue reads "sold_as"/],
    [{ ...sound, sreen: '4 in' }, /^sreen: unknown key; the catalogue reads "screen"/],
    [{ title: 'Big', panelIndex: true }, /^vendor: /],
  ];
  for (const [data, expected] of cases) {
    const problems = checkPanelPage(data);
    assert.ok(
      problems.some((p) => expected.test(p)),
      `${JSON.stringify(data)} gave ${JSON.stringify(problems)}`,
    );
  }
});

test('the catalogue refuses to build from a malformed page, naming the file and the field', () => {
  const dir = mkdtempSync(join(tmpdir(), 'panels-'));
  try {
    mkdirSync(join(dir, 'big'));
    const page = (data) => `---\n${data}\n---\n\nBody.\n`;
    writeFileSync(
      join(dir, 'big', 'b.md'),
      page('title: Big B\nvendor: Big\nmodel: B\nevidence: [bench]'),
    );
    writeFileSync(join(dir, 'big', '_partial.md'), 'Not a page.\n');
    assert.equal(readPages(dir).length, 1);
    assert.equal(panelsSidebar(dir)[0].label, 'Big');

    writeFileSync(
      join(dir, 'big', 'c.md'),
      page("title: Big C\nvendor: Big\nmodel: C\nandroid: 'eight'\nevidence: [bench, benchh]"),
    );
    assert.throws(
      () => panelsSidebar(dir),
      (error) =>
        /big\/c\.md: android: /.test(error.message) &&
        /big\/c\.md: evidence\.1: /.test(error.message) &&
        !/b\.md:/.test(error.message),
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
