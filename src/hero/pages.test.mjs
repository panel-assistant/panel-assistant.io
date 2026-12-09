// The built home pages carry the stage only where the list says: the English home page when
// src/hero/variants.json lists candidates, and no other page in any case. Reads dist/, so run
// after a build.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import variants from './variants.json' with { type: 'json' };

const page = (path) => readFileSync(new URL(`../../dist/${path}`, import.meta.url), 'utf8');

test('the English home page has the stage exactly when candidates are listed', () => {
  const html = page('index.html');
  if (variants.live.length) {
    assert.match(html, /class="hero-stage/);
    assert.match(html, /class="hero not-content one-column"/);
    assert.doesNotMatch(html, /class="scene/);
  } else {
    assert.doesNotMatch(html, /hero-stage|one-column|\/hero\//);
    assert.match(html, /<figure class="scene/);
  }
});

test('other languages keep the two-column hero', () => {
  for (const lang of ['de', 'zh-hans']) {
    const html = page(`${lang}/index.html`);
    assert.doesNotMatch(html, /hero-stage|one-column/, lang);
    assert.match(html, /<figure class="scene/, lang);
  }
});
