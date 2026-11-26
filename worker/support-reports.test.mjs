import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { MARKER, MAX_BYTES, reportId } from './support-reports.js';

const URL_ = 'https://panel-assistant.io/api/support-report';
const ID = /^PA-[1-9][0-9]{5}$/;
const REPORT = `${MARKER}\n\nPanel: kitchen\n`;

// A rate limiter with the binding's shape: the first `limit` calls per key succeed.
const limiter = (limit = 6) => {
  const seen = new Map();
  return {
    keys: seen,
    async limit({ key }) {
      seen.set(key, (seen.get(key) ?? 0) + 1);
      return { success: seen.get(key) <= limit };
    },
  };
};

// An in-memory R2 bucket honouring `onlyIf: { etagDoesNotMatch: '*' }`: the put returns null when
// the key already exists, as R2 does when a conditional put's precondition fails.
const bucket = ({ fail = false } = {}) => {
  const objects = new Map();
  return {
    objects,
    puts: [],
    async put(key, value, options = {}) {
      this.puts.push(key);
      if (fail) throw new Error('bucket down');
      if (options.onlyIf?.etagDoesNotMatch === '*' && objects.has(key)) return null;
      const body = new TextDecoder().decode(value);
      objects.set(key, { body, ...options });
      return { key };
    },
  };
};

const env = (over = {}) => ({
  SUPPORT_REPORTS: bucket(),
  SUPPORT_REPORT_RATE: limiter(),
  ...over,
});

const post = (body = REPORT, headers = {}, extra = {}) =>
  new Request(URL_, {
    method: 'POST',
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      'cf-connecting-ip': '198.51.100.7',
      ...headers,
    },
    body,
    ...extra,
  });

const call = async (request, e = env()) => {
  const response = await worker.fetch(request, e);
  return { response, status: response.status, body: await response.json() };
};

test('a report is stored under its reference with the version headers and country', async () => {
  const e = env();
  const request = post(REPORT, {
    'x-panel-assistant-version': ' 1.0.5 ',
    'x-panel-assistant-build': 'b'.repeat(80),
    'x-home-assistant-version': '2026.11.2',
  });
  Object.defineProperty(request, 'cf', { value: { country: 'GB' } });
  const { response, status, body } = await call(request, e);

  assert.equal(status, 201);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.match(response.headers.get('content-type'), /^application\/json/);
  assert.equal(response.headers.get('access-control-allow-origin'), null);
  assert.match(body.id, ID);
  assert.ok(!Number.isNaN(Date.parse(body.received)));

  const key = `reports/${body.id}.md`;
  const stored = e.SUPPORT_REPORTS.objects.get(key);
  assert.ok(stored, `stored at ${key}`);
  assert.equal(stored.body, REPORT);
  assert.equal(stored.httpMetadata.contentType, 'text/markdown; charset=utf-8');
  assert.deepEqual(stored.customMetadata, {
    received: body.received,
    panel_assistant_version: '1.0.5',
    panel_assistant_build: 'b'.repeat(64),
    home_assistant_version: '2026.11.2',
    country: 'GB',
  });
  assert.ok(!JSON.stringify(stored).includes('198.51.100.7'), 'the address is not stored');
});

test('absent version headers and country are omitted', async () => {
  const e = env();
  const { status, body } = await call(post(), e);
  assert.equal(status, 201);
  const [stored] = e.SUPPORT_REPORTS.objects.values();
  assert.deepEqual(stored.customMetadata, { received: body.received });
});

test('the reference is PA- and six digits', () => {
  for (let i = 0; i < 500; i++) assert.match(reportId(), ID);
});

test('a draw past the last whole span of numbers is drawn again', () => {
  const real = crypto.getRandomValues.bind(crypto);
  const draws = [0xffffffff, 5];
  crypto.getRandomValues = (array) => {
    array[0] = draws.shift();
    return array;
  };
  try {
    assert.equal(reportId(), 'PA-100005');
    assert.equal(draws.length, 0);
  } finally {
    crypto.getRandomValues = real;
  }
});

test('a taken id is retried with a new one', async () => {
  const e = env();
  const real = e.SUPPORT_REPORTS.put.bind(e.SUPPORT_REPORTS);
  let calls = 0;
  e.SUPPORT_REPORTS.put = async (key, value, options) => {
    // The first two keys already exist.
    if (calls++ < 2) e.SUPPORT_REPORTS.objects.set(key, { body: 'earlier' });
    return real(key, value, options);
  };
  const { status, body } = await call(post(), e);
  assert.equal(status, 201);
  assert.equal(e.SUPPORT_REPORTS.puts.length, 3);
  assert.equal(new Set(e.SUPPORT_REPORTS.puts).size, 3, 'each attempt uses a new id');
  assert.ok(e.SUPPORT_REPORTS.puts[2].endsWith(`/${body.id}.md`));
  for (const key of e.SUPPORT_REPORTS.puts.slice(0, 2)) {
    assert.equal(e.SUPPORT_REPORTS.objects.get(key).body, 'earlier', 'an existing report is kept');
  }
});

test('a reference issued on an earlier day is never issued again', async () => {
  // The key carries the reference alone, so the conditional put covers every date.
  const e = env();
  e.SUPPORT_REPORTS.objects.set('reports/PA-100000.md', { body: 'from an earlier day' });
  const realRandom = crypto.getRandomValues.bind(crypto);
  let first = true;
  crypto.getRandomValues = (array) => {
    if (first) {
      first = false;
      return array.fill(0);
    }
    return realRandom(array);
  };
  try {
    const { status, body } = await call(post(), e);
    assert.equal(status, 201);
    assert.notEqual(body.id, 'PA-100000');
    assert.deepEqual(e.SUPPORT_REPORTS.puts, ['reports/PA-100000.md', `reports/${body.id}.md`]);
    assert.equal(e.SUPPORT_REPORTS.objects.get('reports/PA-100000.md').body, 'from an earlier day');
  } finally {
    crypto.getRandomValues = realRandom;
  }
});

test('three taken ids give up as unavailable', async () => {
  const e = env();
  e.SUPPORT_REPORTS.put = async () => null;
  const { status, body } = await call(post(), e);
  assert.equal(status, 503);
  assert.deepEqual(body, { error: 'unavailable' });
});

test('a bucket failure is unavailable', async () => {
  const { status, body } = await call(post(), env({ SUPPORT_REPORTS: bucket({ fail: true }) }));
  assert.equal(status, 503);
  assert.deepEqual(body, { error: 'unavailable' });
});

test('anything but POST is refused, and there is no read route', async () => {
  for (const method of ['GET', 'HEAD', 'PUT', 'DELETE', 'OPTIONS']) {
    const response = await worker.fetch(new Request(URL_, { method }), env());
    assert.equal(response.status, 405, method);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    if (method !== 'HEAD') assert.deepEqual(await response.json(), { error: 'method_not_allowed' });
  }
});

test('more than six a minute from one address are rate limited', async () => {
  const e = env();
  for (let i = 0; i < 6; i++) assert.equal((await call(post(), e)).status, 201);
  const { status, body } = await call(post(), e);
  assert.equal(status, 429);
  assert.deepEqual(body, { error: 'rate_limited' });
  assert.equal(e.SUPPORT_REPORTS.objects.size, 6);
  assert.equal((await call(post(REPORT, { 'cf-connecting-ip': '203.0.113.9' }), e)).status, 201);
});

test('a declared length over 1 MiB is refused before the body is read', async () => {
  const e = env();
  let pulled = false;
  const body = new ReadableStream(
    {
      pull(controller) {
        pulled = true;
        controller.enqueue(new TextEncoder().encode(REPORT));
        controller.close();
      },
    },
    { highWaterMark: 0 },
  );
  const request = post(body, { 'content-length': String(MAX_BYTES + 1) }, { duplex: 'half' });
  const { status, body: reply } = await call(request, e);
  assert.equal(status, 413);
  assert.deepEqual(reply, { error: 'too_large' });
  assert.equal(pulled, false);
  assert.equal(e.SUPPORT_REPORTS.puts.length, 0);
});

test('a streamed body past 1 MiB is refused by counted bytes', async () => {
  const e = env();
  const chunk = new Uint8Array(64 * 1024).fill(0x61);
  let sent = 0;
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(`${MARKER}\n`));
    },
    pull(controller) {
      sent += chunk.byteLength;
      controller.enqueue(chunk);
      if (sent > 4 * MAX_BYTES) controller.close();
    },
  });
  const { status, body: reply } = await call(post(body, {}, { duplex: 'half' }), e);
  assert.equal(status, 413);
  assert.deepEqual(reply, { error: 'too_large' });
  assert.ok(sent < 2 * MAX_BYTES, 'reading stopped soon after the limit');
  assert.equal(e.SUPPORT_REPORTS.puts.length, 0);
});

test('a body of exactly 1 MiB is accepted', async () => {
  const padding = 'a'.repeat(MAX_BYTES - MARKER.length - 1);
  const { status } = await call(post(`${MARKER}\n${padding}`));
  assert.equal(status, 201);
});

test('an empty body, a missing marker or invalid UTF-8 is not a report', async () => {
  const bodies = [
    '',
    'hello',
    `## Panel Assistant support report\n`,
    ` ${MARKER}\n`,
    `${MARKER} extra\n`,
    `intro\n${MARKER}\n`,
    new Uint8Array([...new TextEncoder().encode(`${MARKER}\n`), 0xff, 0xfe]),
  ];
  for (const b of bodies) {
    const e = env();
    const { status, body } = await call(post(b), e);
    assert.equal(status, 400, JSON.stringify(String(b)));
    assert.deepEqual(body, { error: 'not_a_report' });
    assert.equal(e.SUPPORT_REPORTS.puts.length, 0);
  }
  assert.equal((await call(post(MARKER))).status, 201, 'the marker alone is a report');
  assert.equal((await call(post(`${MARKER}\r\nbody`))).status, 201, 'CRLF line ends');
});
