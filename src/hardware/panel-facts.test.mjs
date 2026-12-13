import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { stringify } from 'yaml';
import { editorConfig } from '../editor/config.mjs';
import {
  confidence,
  confidenceChecklist,
  panelsSidebar,
  readPages,
  soldAs,
  supportedPanels,
} from './catalogue.mjs';
import { checkPanelPage, panelFacts } from './panel-facts.mjs';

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
  // The model names the panel in search; the page's title and menu label name it everywhere else.
  assert.deepEqual(checkPanelPage({ ...sound, model: undefined }), []);
  // Only `panelIndex: true` makes a family page; `false` is an ordinary panel.
  assert.deepEqual(checkPanelPage({ ...sound, panelIndex: false }), []);
  assert.deepEqual(checkPanelPage({ ...sound, requires_custom_os: true }), []);
  assert.deepEqual(checkPanelPage({ ...sound, requires_custom_os: false }), []);
  assert.deepEqual(checkPanelPage({ title: 'Big', vendor: 'Big', panelIndex: true }), []);
});

test('a malformed panel page is refused, naming the field', () => {
  const cases = [
    [{ ...sound, android: 'eight' }, /^android: /],
    [{ ...sound, android: 8.1 }, /^android: /],
    [{ ...sound, evidence: ['bench', 'benchh'] }, /^evidence\.1: /],
    [{ ...sound, evidence: ['bench', 'bench'] }, /^evidence: each kind of evidence is listed once/],
    [{ ...sound, model: 4 }, /^model: /],
    [{ ...sound, vendor: undefined }, /^vendor: /],
    [{ ...sound, vendor: '' }, /^vendor: /],
    [{ ...sound, panelIndex: false, vendor: undefined }, /^vendor: /],
    [{ ...sound, requires_custom_os: 'yes' }, /^requires_custom_os: /],
    [
      { ...sound, requiresCustomOs: true },
      /^requiresCustomOs: unknown key; the catalogue reads "requires_custom_os"/,
    ],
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

// The editor's form, as Sveltia CMS judges it: an empty required field and a value outside a
// field's pattern are refused; an optional field left empty is saved as an empty value.
const formAccepts = (field, value) =>
  value === ''
    ? field.required === false
    : !field.pattern || new RegExp(field.pattern[0]).test(value);

test('the editor saves a panel or family page exactly when the build accepts it', () => {
  const pages = readPages();
  const { fields } = editorConfig(
    pages.map((p) => p.data),
    {
      repo: 'o/r',
      branch: 'main',
      siteOrigin: 'https://example.org',
      authBase: '/oauth',
      scope: 'public_repo',
      panelsFolder: 'src/content/docs/hardware/panels',
    },
  ).collections[0];
  const facts = fields.filter((f) => Object.hasOwn(panelFacts, f.name));
  assert.deepEqual(facts.map((f) => f.name).sort(), ['android', 'model', 'screen', 'vendor']);
  // Every string the form could hold for a fact: blank, sound, and wrong in each way the build knows.
  const values = ['', 'Big', '8.1', '14', '1.2.3', 'Not established', 'eight', 'Android 8.1', '8.'];
  const family = pages.find((p) => p.data.panelIndex === true).data;
  const panel = pages.find((p) => p.data.android === '8.1').data;
  for (const base of [panel, family]) {
    for (const field of facts) {
      for (const value of values) {
        const data = { ...base, [field.name]: value };
        assert.equal(
          checkPanelPage(data).length === 0,
          formAccepts(field, value),
          `${base.title}: ${field.name} = ${JSON.stringify(value)}`,
        );
      }
    }
  }
});

test('a page made in the editor with only its required fields filled builds', () => {
  const { fields } = editorConfig([sound, { title: 'Big', vendor: 'Big', panelIndex: true }], {
    repo: 'o/r',
    branch: 'main',
    siteOrigin: 'https://example.org',
    authBase: '/oauth',
    scope: 'public_repo',
    panelsFolder: 'src/content/docs/hardware/panels',
  }).collections[0];
  const blank = { string: '', text: '', list: [], boolean: false, number: undefined };
  // No evidence list: the editor offers none, and a panel without one has no evidence yet.
  const created = Object.fromEntries(
    fields
      .filter((f) => f.name !== 'body')
      .map((f) => [f.name, f.required === false ? blank[f.widget] : 'Filled']),
  );
  assert.deepEqual(
    Object.keys(created).filter((k) => created[k] === 'Filled'),
    ['title', 'vendor'],
  );
  assert.deepEqual(checkPanelPage(created), []);
  const dir = mkdtempSync(join(tmpdir(), 'panels-'));
  try {
    mkdirSync(join(dir, 'filled'));
    writeFileSync(join(dir, 'filled', 'filled.md'), `---\n${stringify(created)}---\n\nBody.\n`);
    const [card] = supportedPanels(readPages(dir)).shelves[0].cards;
    assert.equal(card.name, 'Filled');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('a valid page with no model, menu label or evidence still names itself and scores', () => {
  const page = {
    title: 'Big B',
    vendor: 'Big',
    model: '',
    sold_as: [{ brand: 'Relabel', name: 'R1' }],
  };
  assert.deepEqual(checkPanelPage(page), []);
  // The page's own name leads its list of other names, as its title leads the menu.
  assert.deepEqual(
    soldAs(page).map((n) => n.name),
    ['Big B', 'R1'],
  );
  assert.equal(soldAs({ ...page, model: undefined })[0].name, 'Big B');
  assert.equal(soldAs({ ...page, model: 'B' })[0].name, 'B');
  // No evidence yet: the research behind the page alone, and every kind of evidence marked missing.
  assert.equal(confidence(page).score, 4);
  assert.ok(confidenceChecklist(page).every((item) => item.state === 'miss'));
});
