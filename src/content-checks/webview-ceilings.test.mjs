// Reader contracts against rendered English pages, including the buying comparisons.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { parseFragment } from 'parse5';
const text = (path) =>
  readFileSync(`dist/${path}/index.html`, 'utf8')
    .split('<main')[1]
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
// The choose-a-panel list leaves this to each panel's own page (maintainer, 2026-11-19).
for (const path of ['hardware', 'hardware/panels/shelly/wall-display-x2i']) {
  test(`${path}: reader can identify the vendor-only Chromium 131 limit`, () => {
    const page = text(path);
    assert.match(page, /Can reach/i);
    assert.match(page, /131[^.]*[\s\S]*vendor only/i);
    assert.match(page, /no longer receives (?:upstream )?Chromium security fixes/i);
  });
}
test("Portal reader sees Meta's November 2026 update to Chromium 138, still vendor only", () => {
  for (const path of ['hardware/panels/meta/portal-10-gen2', 'hardware/panels/meta']) {
    const page = text(path);
    assert.match(page, /131[^]*138/, path);
    assert.doesNotMatch(page, /no newer (?:qualified )?(?:provider|engine)/i, path);
  }
  assert.match(text('hardware/panels/meta/portal-10-gen2'), /Can reach[^]*138[^.]*vendor only/i);
});
test('Sonoff reader sees firmware-specific stock and the reachable Android 8/9 ceiling', () => {
  const page = text('hardware/panels/sonoff/nspanel-pro-86p');
  assert.match(page, /Ships with[^]*107[^]*131[^]*4\.0\.12/);
  assert.match(page, /Can reach[^]*138[^]*Android 8\/9/);
});
test('X2i reader sees the Chromium 131 limit scoped to firmware before 2.8.5', () => {
  for (const path of [
    'hardware/panels/shelly/wall-display-x2i',
    'hardware/guides/update-the-webview',
  ]) {
    assert.match(
      text(path),
      /before (firmware )?2\.8\.5[^]*2\.8\.5[^.]*selectable WebView[^.]*(?:unverified|not been verified)/i,
      path,
    );
  }
});
test('guide explains vendor eligibility independently of Android version', () => {
  const page = text('hardware/guides/update-the-webview');
  assert.match(page, /Android version alone does not establish/);
  assert.match(page, /X2i[^]*131[^]*Meta[^]*131[^]*138/);
  assert.doesNotMatch(page, /no newer vendor WebView is available/);
  assert.match(page, /120P[^]*129\.0\.6668\.70/);
});
test('unverified models keep their reachable engine unknown', () => {
  for (const panel of [
    'smatek/s9e',
    'shelly/wall-display-xl',
    'shelly/wall-display-x1i',
    'shelly/wall-display-x2',
    'meta/portal-go',
  ]) {
    assert.match(text(`hardware/panels/${panel}`), /Can reach[^]*Not established/);
  }
});
test('floor page shows the current floor from the monitor data, and the guide links to it', () => {
  const data = JSON.parse(readFileSync('tools/ha-frontend/frontend-floor.json', 'utf8'));
  const { core, frontend } = data.core[0];
  const { chromium, firefox } = data.frontends[frontend].modern;
  const page = text('hardware/guides/home-assistant-frontend-floor');
  assert.match(
    page,
    new RegExp(
      `Home Assistant ${core.replaceAll('.', '\\.')} gives the modern build to Chromium and Android WebView ${chromium} or newer, Firefox and GeckoView ${firefox} or newer`,
    ),
  );
  assert.match(page, /2026\.9\.0 129 129 114 27 130 /); // the history row where the 2026.9 jump began
  // A browser's own floor can change under one Chromium floor: each change gets its own row.
  // Samsung Internet 27 kept the modern build in 2026.9.1 and lost it in 2026.9.2.
  assert.match(page, /2026\.9\.1 129 129 114 27 131 /);
  assert.match(page, /2026\.9\.2( to [\d.]+)? 129 129 114 28 131 /);
  // Edge 131 kept it in 2026.11.2 and lost it in 2026.11.3.
  assert.match(page, /2026\.11\.2 132 131 115 28 /);
  assert.match(page, /2026\.11\.3( to [\d.]+)? 132 132 115 28 /);
  // Their own version tokens alone would mislead: their Chrome token also qualifies them.
  assert.match(
    page,
    /Edge, Opera and Samsung Internet[^.]*own version reaches their column[^.]*Chromium column/,
  );
  assert.match(page, /iPad desktop websites/);
  assert.match(
    readFileSync('dist/hardware/guides/update-the-webview/index.html', 'utf8'),
    /href="\/hardware\/guides\/home-assistant-frontend-floor\/"/,
  );
  // Panel Assistant's below-floor Repair opens a section that exists on the built page.
  const topics = JSON.parse(readFileSync('worker/topics.json', 'utf8'));
  const [path, section] = topics.repair.renderer_below_floor.split('#');
  assert.equal(path, '/hardware/guides/home-assistant-frontend-floor/');
  assert.match(readFileSync(`dist${path}index.html`, 'utf8'), new RegExp(`id="${section}"`));
});

test('localized floor pages render native dynamic copy and preserve the Repair anchor', () => {
  const translations = 'src/content/i18n';
  const chinesePaths = { 'zh-CN.json': 'zh-hans', 'zh-TW.json': 'zh-hant' };
  const topics = JSON.parse(readFileSync('worker/topics.json', 'utf8'));
  const [path, section] = topics.repair.renderer_below_floor.split('#');
  const data = JSON.parse(readFileSync('tools/ha-frontend/frontend-floor.json', 'utf8'));
  const { core, frontend } = data.core[0];
  const { chromium, firefox, safari } = data.frontends[frontend].modern;

  for (const file of readdirSync(translations).filter(
    (name) => name.endsWith('.json') && name !== 'en.json',
  )) {
    const locale = chinesePaths[file] ?? file.slice(0, -5).toLowerCase();
    const dictionary = JSON.parse(readFileSync(`${translations}/${file}`, 'utf8'));
    const page = readFileSync(`dist/${locale}${path}index.html`, 'utf8').split('<main')[1];
    const elements = [parseFragment(`<main${page}`)];
    for (const node of elements) elements.push(...(node.childNodes ?? []));
    const current = dictionary['floor.current']
      .replace('{core}', core)
      .replace('{chromium}', chromium)
      .replace('{firefox}', firefox)
      .replace('{safari}', safari);
    assert.ok(
      elements.some(
        (node) =>
          node.tagName === 'strong' &&
          node.childNodes.length === 1 &&
          node.childNodes[0].value === current,
      ),
      locale,
    );
    assert.ok(page.includes(`id="${section}"`), locale);
    assert.ok(page.includes(`href="/${locale}/hardware/guides/update-the-webview/"`), locale);
    assert.ok(page.includes(dictionary['floor.chromium']), locale);
    assert.doesNotMatch(page, /\{(?:core|chromium|firefox|safari|features|first|last)\}/, locale);
    const guide = readFileSync(
      `dist/${locale}/hardware/guides/update-the-webview/index.html`,
      'utf8',
    );
    assert.ok(guide.split('<main')[1].includes(`href="/${locale}${path}"`), locale);
  }
});
