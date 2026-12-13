import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyTocLangs, syncMobileTocCurrentLang } from './toc-lang.mjs';

test('applyTocLangs stamps lang on matching TOC links including nested items and leaves others untouched', () => {
  const html =
    '<ul><li><a href="#overview"><span>Übersicht</span></a></li>' +
    '<li><a href="#owner-prepared-panels" data-astro-cid-x><span>Requires owner-prepared Android</span></a>' +
    '<ul><li><a href="#nested-fallback"><span>Fallback child</span></a></li></ul></li></ul>';
  const items = [
    { depth: 2, slug: 'overview', text: 'Übersicht', children: [] },
    {
      depth: 2,
      slug: 'owner-prepared-panels',
      text: 'Requires owner-prepared Android',
      lang: 'en',
      children: [
        { depth: 3, slug: 'nested-fallback', text: 'Fallback child', lang: 'en', children: [] },
      ],
    },
  ];
  const out = applyTocLangs(html, items);
  assert.match(out, /<a href="#overview"><span>Übersicht<\/span><\/a>/);
  assert.match(out, /<a href="#owner-prepared-panels" data-astro-cid-x lang="en">/);
  assert.match(out, /<a href="#nested-fallback" lang="en">/);
  // Idempotent and leaves HTML untouched when no item carries a lang override.
  assert.equal(applyTocLangs(out, items), out);
  assert.equal(
    applyTocLangs(html, [{ depth: 2, slug: 'overview', text: 'Übersicht', children: [] }]),
    html,
  );
});

test('syncMobileTocCurrentLang copies active link lang onto .display-current and clears it on native links', () => {
  const attrs = new Map();
  const display = {
    setAttribute: (k, v) => attrs.set(k, v),
    removeAttribute: (k) => attrs.delete(k),
  };
  let activeLang = 'en';
  const toc = {
    querySelector: (sel) => {
      if (sel === '.display-current') return display;
      if (sel === 'a[aria-current="true"]')
        return { getAttribute: (k) => (k === 'lang' ? activeLang : null) };
      return null;
    },
  };
  syncMobileTocCurrentLang(toc);
  assert.equal(attrs.get('lang'), 'en');
  activeLang = null;
  syncMobileTocCurrentLang(toc);
  assert.equal(attrs.has('lang'), false);
});
