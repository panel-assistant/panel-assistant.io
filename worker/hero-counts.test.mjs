import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HERO_COUNT_PATH, handleHeroCount, heroEvent } from './hero-counts.js';
import worker from './index.js';
import { heroSetup } from '../src/hero/setup.mjs';

const live = ['a', 'b'];
const sink = () => {
  const points = [];
  return { points, writeDataPoint: (p) => points.push(p) };
};
const body = (o) =>
  JSON.stringify({ id: 'a', event: 'shown', cut: 'desktop', theme: 'dark', ...o });
const post = (text, headers = {}) =>
  new Request(`https://panel-assistant.io${HERO_COUNT_PATH}`, {
    method: 'POST',
    headers: { 'content-type': 'text/plain;charset=UTF-8', ...headers },
    body: text,
  });

test('a valid event is recorded as candidate, event, cut and theme, nothing else', async () => {
  const s = sink();
  const r = await handleHeroCount(
    post(body({ event: 'pressed', cut: 'phone' })),
    { HERO_COUNTS: s },
    live,
  );
  assert.equal(r.status, 204);
  assert.deepEqual(s.points, [
    { indexes: ['a'], blobs: ['a', 'pressed', 'phone', 'dark'], doubles: [1] },
  ]);
});

test('every field is checked against its allowed values', () => {
  assert.ok(heroEvent(body(), live));
  assert.equal(heroEvent(body({ id: 'c' }), live), null);
  assert.equal(heroEvent(body({ event: 'clicked' }), live), null);
  assert.equal(heroEvent(body({ cut: 'tablet' }), live), null);
  assert.equal(heroEvent(body({ theme: 'blue' }), live), null);
  assert.equal(heroEvent('not json', live), null);
  assert.equal(heroEvent('null', live), null);
  assert.equal(heroEvent(body({ pad: 'x'.repeat(300) }), live), null);
});

test('extra fields are never stored', async () => {
  const s = sink();
  await handleHeroCount(post(body({ visitor: 'abc', ua: 'x' })), { HERO_COUNTS: s }, live);
  assert.deepEqual(s.points[0].blobs, ['a', 'shown', 'desktop', 'dark']);
});

test('nothing is recorded unless two or more candidates are compared', async () => {
  const s = sink();
  await handleHeroCount(post(body()), { HERO_COUNTS: s }, ['a']);
  await handleHeroCount(post(body()), { HERO_COUNTS: s }, []);
  assert.deepEqual(s.points, []);
});

test('Global Privacy Control and Do Not Track are honoured', async () => {
  const s = sink();
  assert.equal(
    (await handleHeroCount(post(body(), { 'sec-gpc': '1' }), { HERO_COUNTS: s }, live)).status,
    204,
  );
  await handleHeroCount(post(body(), { dnt: '1' }), { HERO_COUNTS: s }, live);
  assert.deepEqual(s.points, []);
});

test('only POST is accepted', async () => {
  const r = await handleHeroCount(
    new Request(`https://panel-assistant.io${HERO_COUNT_PATH}`),
    {},
    live,
  );
  assert.equal(r.status, 405);
});

test('a recording failure still answers 204', async () => {
  const broken = {
    writeDataPoint: () => {
      throw new Error('down');
    },
  };
  assert.equal((await handleHeroCount(post(body()), { HERO_COUNTS: broken }, live)).status, 204);
});

test('the Worker answers the count path itself, not the static site', async () => {
  const r = await worker.fetch(post(body()), {
    HERO_COUNTS: sink(),
    ASSETS: { fetch: async () => new Response('site') },
  });
  assert.equal(r.status, 204);
});

test('the count path is routed to the Worker before static assets, and has its own dataset', () => {
  const config = readFileSync(new URL('./wrangler.jsonc', import.meta.url), 'utf8');
  assert.ok(config.includes(`"${HERO_COUNT_PATH}"`), 'run_worker_first lacks the count path');
  assert.match(config, /"binding": "HERO_COUNTS", "dataset": "panel_assistant_hero"/);
});

test('the page sends its counts to the path the Worker answers', () => {
  const media = {
    a: {
      desktop: {
        dark: { video: 'x', posters: [{ src: 'x' }] },
        light: { video: 'x', posters: [{ src: 'x' }] },
      },
    },
  };
  const both = { a: media.a, b: media.a };
  const setup = heroSetup({
    variants: { live: ['a', 'b'], candidates: { a: {}, b: {} } },
    media: both,
    label: () => 'x',
  });
  assert.equal(setup.count.endpoint, HERO_COUNT_PATH);
});
