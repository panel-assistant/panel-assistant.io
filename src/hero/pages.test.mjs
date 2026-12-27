// The built home pages carry the stage only where the list says: the English home page when
// src/hero/variants.json lists candidates, and no other page in any case. Reads dist/, so run
// after a build.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { parseFragment } from 'parse5';
import sharp from 'sharp';
import variants from './variants.json' with { type: 'json' };

const page = (path) => readFileSync(new URL(`../../dist/${path}`, import.meta.url), 'utf8');

test('the English home page has the stage exactly when candidates are listed', () => {
  const html = page('index.html');
  if (variants.live.length) {
    assert.match(html, /class="hero-stage/);
    assert.match(html, /class="hero not-content one-column"/);
    assert.doesNotMatch(html, /class="scene/);
  } else {
    // The link-preview picture lives in /hero/ and is named on every page, stage or no stage.
    assert.doesNotMatch(html, /hero-stage|one-column|\/hero\/(?!link-preview\.jpg)/);
    assert.match(html, /<figure class="scene/);
  }
});

test('other languages keep the two-column hero', () => {
  for (const lang of ['de', 'zh-hans']) {
    const html = page(`${lang}/index.html`);
    assert.doesNotMatch(html, /class="[^"]*\b(?:hero-stage|one-column)\b/, lang);
    assert.match(html, /<figure\b[^>]*class="scene/, lang);
  }
});

test('every page names a link-preview picture that the site serves at the stated size', async () => {
  for (const path of ['index.html', 'de/index.html', 'start/getting-started/index.html']) {
    const html = page(path);
    const meta = (key) =>
      html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`))?.[1];
    const image = meta('og:image');
    assert.equal(html.match(/<meta property="og:image" /g)?.length, 1, path);
    assert.match(image ?? '', /^https:\/\/panel-assistant\.io\//, path);
    assert.equal(meta('twitter:image'), image, path);
    const file = new URL(`../../dist${new URL(image).pathname}`, import.meta.url);
    const { width, height, format } = await sharp(readFileSync(file)).metadata();
    assert.equal(format, 'jpeg', path);
    assert.deepEqual(
      [String(width), String(height)],
      [meta('og:image:width'), meta('og:image:height')],
      path,
    );
  }
});

test('link previews describe the picture in the site language even on untranslated pages', () => {
  const catalogues = new URL('../content/i18n/', import.meta.url);
  for (const file of readdirSync(catalogues)) {
    const lang = file.replace(/\.json$/, '');
    const route =
      { en: '', 'zh-CN': 'zh-hans/', 'zh-TW': 'zh-hant/' }[lang] ?? lang.toLowerCase() + '/';
    const alt = JSON.parse(readFileSync(new URL(file, catalogues), 'utf8'))['social.image_alt'];
    assert.ok(alt, lang);
    const paths = [route + 'index.html'];
    if (lang === 'de') {
      paths.push(
        'de/start/getting-started/index.html',
        'de/hardware/firmware/nspanel-pro/index.html',
      );
    }
    for (const path of paths) {
      const head = parseFragment(page(path).split('</head>')[0]);
      const descriptions = head.childNodes
        .filter((node) => node.tagName === 'meta')
        .map((node) => Object.fromEntries(node.attrs.map(({ name, value }) => [name, value])))
        .filter((meta) => meta.property === 'og:image:alt')
        .map((meta) => meta.content);
      assert.deepEqual(descriptions, [alt], path);
    }
  }
});

test('permanent addresses are each served in place from a file that exists', () => {
  const rules = page('_redirects')
    .split('\n')
    .map((line) => line.trim().split(/\s+/));
  for (const address of ['/tour.mp4', '/tour.webp', '/hero/social-card.jpg']) {
    const [, target, status] = rules.find(([from]) => from === address) ?? [];
    assert.equal(status, '200', address);
    assert.ok(existsSync(new URL(`../../dist${target}`, import.meta.url)), `${address} ${target}`);
  }
});
