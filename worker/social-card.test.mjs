import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import sharp from 'sharp';
import worker from './index.js';
import { SOCIAL_CARD } from '../src/hero/social-card.mjs';

const served = [];
const env = {
  ASSETS: {
    fetch: async (request) => {
      served.push(new URL(request.url).pathname);
      return new Response('jpeg', {
        headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=0' },
      });
    },
  },
};

test('the link-preview address answers with every wording in turn and is never remembered', async () => {
  for (let i = 0; i < 200; i++) {
    const response = await worker.fetch(
      new Request(`https://panel-assistant.io${SOCIAL_CARD.src}`),
      env,
    );
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('content-type'), 'image/jpeg');
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }
  assert.deepEqual([...new Set(served)].sort(), [...SOCIAL_CARD.variants].sort());
});

test('every wording is a card of the stated size that the site publishes', async () => {
  assert.equal(SOCIAL_CARD.variants[0], SOCIAL_CARD.src);
  for (const path of SOCIAL_CARD.variants) {
    const file = new URL(`../public${path}`, import.meta.url);
    assert.deepEqual([...readFileSync(file).subarray(0, 3)], [0xff, 0xd8, 0xff], path);
    const { width, height } = await sharp(readFileSync(file)).metadata();
    assert.deepEqual(
      { width, height },
      { width: SOCIAL_CARD.width, height: SOCIAL_CARD.height },
      path,
    );
  }
});
