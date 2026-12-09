import { test } from 'node:test';
import assert from 'node:assert/strict';
import { heroSetup, inlineJson, posterCss } from './setup.mjs';

const cut = (id, kind) => ({
  width: 2400,
  height: 1350,
  dark: {
    video: `/hero/${id}-${kind}-dark.mp4`,
    posters: [
      { src: `/hero/${id}-${kind}-dark-1200.webp`, width: 1200 },
      { src: `/hero/${id}-${kind}-dark-2400.webp`, width: 2400 },
    ],
  },
  light: {
    video: `/hero/${id}-${kind}-light.mp4`,
    posters: [{ src: `/hero/${id}-${kind}-light-1200.webp`, width: 1200 }],
  },
});
const variants = (live) => ({ live, candidates: { a: {}, b: {}, c: {} } });
const media = {
  a: { desktop: cut('a', 'desktop'), phone: cut('a', 'phone') },
  b: { desktop: cut('b', 'desktop'), phone: cut('b', 'phone') },
  c: { desktop: cut('c', 'desktop') },
};
const label = (id) => `Scene ${id}`;

test('an empty list keeps the two-column hero', () => {
  assert.equal(heroSetup({ variants: variants([]), media: {}, label }), null);
});

test('a listed candidate without media fails the build with a way out', () => {
  assert.throws(
    () => heroSetup({ variants: variants(['a', 'b']), media: { a: media.a }, label }),
    /b has no imported media.*tools\/hero\/import\.mjs/,
  );
});

test('a listed id that is not a candidate fails the build', () => {
  assert.throws(
    () => heroSetup({ variants: variants(['z']), media, label }),
    /z is not a candidate/,
  );
});

test('a listed candidate without a description fails the build', () => {
  assert.throws(
    () => heroSetup({ variants: variants(['a']), media, label: () => undefined }),
    /hero\.stage\.a/,
  );
});

test('the phone cut is used only when every live candidate has one', () => {
  assert.equal(heroSetup({ variants: variants(['a', 'b']), media, label }).usePhone, true);
  assert.equal(heroSetup({ variants: variants(['a', 'c']), media, label }).usePhone, false);
});

test('every candidate with media can be previewed, live or not', () => {
  const s = heroSetup({ variants: variants(['a']), media, label });
  assert.deepEqual(s.choose, { live: ['a'], available: ['a', 'b', 'c'] });
  assert.deepEqual(Object.keys(s.play.videos), ['a', 'b', 'c']);
  assert.equal(s.label, 'Scene a');
});

test('without script the first live candidate shows its dark poster; with it, the chosen one', () => {
  const css = posterCss({ live: ['b', 'a'], available: ['a', 'b'], media, usePhone: true });
  const first = css.split('\n')[0];
  assert.match(first, /^\.hero-stage\{/);
  assert.match(first, /b-desktop-dark-1200\.webp.*1x.*b-desktop-dark-2400\.webp.*2x/);
  assert.match(
    css,
    /:root\[data-hero="a"\]\[data-theme="light"\] \.hero-stage\{[^}]*a-desktop-light/,
  );
  assert.match(css, /@media \(max-width: 40rem\)\{\.hero-stage\{[^}]*b-phone-dark/);
});

test('without phone cuts there is no phone rule', () => {
  const css = posterCss({ live: ['c'], available: ['c'], media, usePhone: false });
  assert.doesNotMatch(css, /@media/);
  assert.doesNotMatch(css, /phone/);
});

test('inline configuration cannot close its script element', () => {
  assert.equal(inlineJson({ x: '</script>' }), '{"x":"\\u003c/script>"}');
});

test('counting is switched on only while two or more candidates are compared', () => {
  assert.equal(heroSetup({ variants: variants(['a']), media, label }).count, null);
  assert.deepEqual(heroSetup({ variants: variants(['a', 'b']), media, label }).count, {
    endpoint: '/count/hero',
    phoneQuery: '(max-width: 40rem)',
  });
});
