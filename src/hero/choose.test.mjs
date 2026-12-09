import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chooseHero } from './choose.mjs';
import { pickHero } from './pick.mjs';

const KEY = 'panel-assistant-hero';
const fakeWindow = ({
  url = 'https://example.test/',
  storage = new Map(),
  throws = false,
  r = 0,
}) => ({
  location: { href: url },
  Math: { random: () => r },
  localStorage: {
    getItem(k) {
      if (throws) throw new Error('blocked');
      return storage.has(k) ? storage.get(k) : null;
    },
    setItem(k, v) {
      if (throws) throw new Error('blocked');
      storage.set(k, v);
    },
  },
  document: { documentElement: { dataset: {} } },
});
const config = { live: ['a', 'b'], available: ['a', 'b', 'c'] };

test('a first visit is drawn, kept and marked on the document', () => {
  const storage = new Map();
  const win = fakeWindow({ storage, r: 0.7 });
  assert.equal(chooseHero(win, config, pickHero).id, 'b');
  assert.equal(storage.get(KEY), 'b');
  assert.deepEqual(win.document.documentElement.dataset, { hero: 'b' });
});

test('the kept choice is used on the next visit', () => {
  const storage = new Map([[KEY, 'a']]);
  const win = fakeWindow({ storage, r: 0.9 });
  assert.equal(chooseHero(win, config, pickHero).id, 'a');
});

test('?hero= previews without touching the kept choice', () => {
  const storage = new Map([[KEY, 'a']]);
  const win = fakeWindow({ url: 'https://example.test/?hero=c', storage });
  assert.equal(chooseHero(win, config, pickHero).id, 'c');
  assert.equal(storage.get(KEY), 'a');
  assert.deepEqual(win.document.documentElement.dataset, { hero: 'c', heroPreview: '' });
});

test('blocked storage still shows a candidate', () => {
  const win = fakeWindow({ throws: true, r: 0 });
  assert.equal(chooseHero(win, config, pickHero).id, 'a');
  assert.equal(win.document.documentElement.dataset.hero, 'a');
});

test('nothing to show leaves the document unmarked', () => {
  const win = fakeWindow({});
  assert.equal(chooseHero(win, { live: [], available: [] }, pickHero), null);
  assert.deepEqual(win.document.documentElement.dataset, {});
});
