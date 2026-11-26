import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { stringify } from 'yaml';
import { editorConfig } from '../editor/config.mjs';
import { panelsSidebar, readPages, supportedPanels } from './catalogue.mjs';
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
  // No evidence list means no evidence yet; a blank optional fact is the same as none.
  assert.deepEqual(checkPanelPage({ ...sound, evidence: undefined }), []);
  assert.deepEqual(checkPanelPage({ ...sound, evidence: [], android: '', screen: '' }), []);
  // Only `panelIndex: true` makes a family page; `false` is an ordinary panel.
  assert.deepEqual(checkPanelPage({ ...sound, panelIndex: false }), []);
  assert.deepEqual(checkPanelPage({ title: 'Big', vendor: 'Big', panelIndex: true }), []);
});

test('a malformed panel page is refused, naming the field', () => {
  const cases = [
    [{ ...sound, android: 'eight' }, /^android: /],
    [{ ...sound, android: 8.1 }, /^android: /],
    [{ ...sound, evidence: ['bench', 'benchh'] }, /^evidence\.1: /],
    [{ ...sound, evidence: ['bench', 'bench'] }, /^evidence: each kind of evidence is listed once/],
    [{ ...sound, panelIndex: false, model: undefined }, /^model: /],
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

test('a panel page the editor creates builds, and the editor asks for every fact the build needs', () => {
  const settings = {
    repo: 'o/r',
    branch: 'main',
    siteOrigin: 'https://example.org',
    authBase: '/oauth',
    scope: 'public_repo',
    panelsFolder: 'src/content/docs/hardware/panels',
  };
  const { fields } = editorConfig(
    readPages().map((p) => p.data),
    settings,
  ).collections[0];
  const required = fields.filter((f) => f.required !== false && f.name !== 'body');
  // The form filled in only where it insists, every other field left blank as the editor saves it.
  const blank = { string: '', text: '', list: [], boolean: false, number: undefined };
  const created = Object.fromEntries(
    fields
      .filter((f) => f.name !== 'body')
      .map((f) => [f.name, required.includes(f) ? 'Filled' : blank[f.widget]]),
  );
  assert.deepEqual(checkPanelPage(created), []);
  // Leaving out any field the form insists on is the only way it could produce a refused page.
  for (const f of required) {
    if (f.name === 'title') continue;
    assert.notDeepEqual(checkPanelPage({ ...created, [f.name]: undefined }), [], f.name);
  }
  assert.deepEqual(
    required.map((f) => f.name),
    ['title', 'vendor', 'model'],
  );

  const dir = mkdtempSync(join(tmpdir(), 'panels-'));
  try {
    mkdirSync(join(dir, 'filled'));
    writeFileSync(join(dir, 'filled', 'filled.md'), `---\n${stringify(created)}---\n\nBody.\n`);
    const pages = readPages(dir);
    assert.equal(supportedPanels(pages).shelves[0].cards[0].name, 'Filled');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
