import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickHero } from './pick.mjs';

const all = ['a', 'b', 'c', 'd'];
const pick = (o) =>
  pickHero({ live: [], available: all, forced: null, stored: null, random: () => 0, ...o });

test('an empty list shows nothing', () => {
  assert.equal(pick({ live: [] }), null);
});

test('a listed id without media is never shown', () => {
  assert.equal(pick({ live: ['e'] }), null);
  assert.deepEqual(pick({ live: ['e', 'b'] }), { id: 'b', store: false, preview: false });
});

test('one id is shown to everyone and nothing is kept', () => {
  assert.deepEqual(pick({ live: ['c'], stored: 'a' }), { id: 'c', store: false, preview: false });
});

test('with several ids, a first visit draws one at random and keeps it', () => {
  const live = ['a', 'b', 'c'];
  assert.deepEqual(pick({ live, random: () => 0 }), { id: 'a', store: true, preview: false });
  assert.deepEqual(pick({ live, random: () => 0.5 }), { id: 'b', store: true, preview: false });
  assert.deepEqual(pick({ live, random: () => 0.9999 }), { id: 'c', store: true, preview: false });
});

test('every listed id can be drawn, and no other', () => {
  const live = ['a', 'c', 'd'];
  const seen = new Set();
  for (let i = 0; i < 300; i += 1) seen.add(pick({ live, random: Math.random }).id);
  assert.deepEqual([...seen].sort(), live);
});

test('a returning visitor keeps their candidate', () => {
  assert.deepEqual(pick({ live: ['a', 'b'], stored: 'b', random: () => 0 }), {
    id: 'b',
    store: false,
    preview: false,
  });
});

test('a kept candidate that is no longer listed is replaced and the new one kept', () => {
  assert.deepEqual(pick({ live: ['a', 'b'], stored: 'd', random: () => 0.9 }), {
    id: 'b',
    store: true,
    preview: false,
  });
});

test('?hero= forces any candidate with media, as a preview that is not kept', () => {
  assert.deepEqual(pick({ live: ['a', 'b'], forced: 'd', stored: 'a' }), {
    id: 'd',
    store: false,
    preview: true,
  });
  assert.deepEqual(pick({ live: [], forced: 'c' }), { id: 'c', store: false, preview: true });
});

test('an unknown ?hero= value is ignored', () => {
  assert.deepEqual(pick({ live: ['a', 'b'], forced: 'zz', stored: 'b' }), {
    id: 'b',
    store: false,
    preview: false,
  });
});

test('a random source out of range still lands on a listed id', () => {
  assert.equal(pick({ live: ['a', 'b'], random: () => 1 }).id, 'b');
  assert.equal(pick({ live: ['a', 'b'], random: () => -0.5 }).id, 'a');
});

test('the function survives serialisation into an inline script', () => {
  const revived = new Function(`return (${pickHero.toString()})`)();
  assert.deepEqual(
    revived({ live: ['a', 'b'], available: all, forced: null, stored: 'a', random: () => 0.9 }),
    { id: 'a', store: false, preview: false },
  );
});
