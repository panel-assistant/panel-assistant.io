import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from './index.js';

const film = '0123456789';
// Static assets as Cloudflare serves them: the whole file, whatever Range asks for.
const env = {
  ASSETS: {
    fetch: async () =>
      new Response(film, {
        headers: { 'content-type': 'video/mp4', 'content-length': '10', etag: '"film"' },
      }),
  },
};
const ask = (headers) =>
  worker.fetch(new Request('https://panel-assistant.io/tour.mp4', { headers }), env);

test('the tour answers the byte ranges Safari asks for', async () => {
  for (const [range, body, contentRange] of [
    ['bytes=0-1', '01', 'bytes 0-1/10'],
    ['bytes=4-', '456789', 'bytes 4-9/10'],
    ['bytes=8-99', '89', 'bytes 8-9/10'],
    ['bytes=-3', '789', 'bytes 7-9/10'],
  ]) {
    const response = await ask({ range });
    assert.equal(response.status, 206, range);
    assert.equal(response.headers.get('content-range'), contentRange, range);
    assert.equal(response.headers.get('content-length'), String(body.length), range);
    assert.equal(await response.text(), body, range);
  }
});

test('the tour is sent whole without a usable range, or when the film changed meanwhile', async () => {
  for (const headers of [{}, { range: 'lines=1-2' }, { range: 'bytes=0-1', 'if-range': '"old"' }]) {
    const response = await ask(headers);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('accept-ranges'), 'bytes');
    assert.equal(await response.text(), film);
  }
});

test('a range past the end of the tour is refused with its size', async () => {
  const response = await ask({ range: 'bytes=10-' });
  assert.equal(response.status, 416);
  assert.equal(response.headers.get('content-range'), 'bytes */10');
});
