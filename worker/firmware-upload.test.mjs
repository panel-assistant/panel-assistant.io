import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, createHmac } from 'node:crypto';
import worker, {
  HARD_MAX_BYTES,
  MAX_EXPIRES_SECONDS,
  MIN_EXPIRES_SECONDS,
  handlePresign,
  presignS3Url,
  sanitizeFilename,
} from './firmware-upload.js';

const ENDPOINT = 'https://upload.panel-assistant.io/v1/presign';
const FIXED_NOW = Date.parse('2026-12-16T23:30:00Z');
const VALID_SHA = 'a'.repeat(64);

const limiter = (limit = 20) => {
  const seen = new Map();
  return {
    seen,
    async limit({ key }) {
      seen.set(key, (seen.get(key) ?? 0) + 1);
      return { success: seen.get(key) <= limit };
    },
  };
};

// In-memory R2 bucket honouring `onlyIf: { etagMatches }` so atomic counter increments and
// conflict retries are exercised against the same contract as real R2.
const createBucket = (
  initial = {},
  { failGet = false, failPut = false, conflictTimes = 0 } = {},
) => {
  const objects = new Map();
  let version = 1;
  let remainingConflicts = conflictTimes;
  for (const [key, value] of Object.entries(initial)) {
    const body = typeof value === 'string' ? value : JSON.stringify(value);
    objects.set(key, { body, etag: `v${version++}` });
  }
  return {
    objects,
    puts: [],
    async get(key) {
      if (failGet) throw new Error('r2 read failed');
      const entry = objects.get(key);
      if (!entry) return null;
      return {
        etag: entry.etag,
        async text() {
          return entry.body;
        },
      };
    },
    async put(key, value, options = {}) {
      this.puts.push({ key, options });
      if (failPut) throw new Error('r2 write failed');
      const existing = objects.get(key);
      if (remainingConflicts > 0) {
        remainingConflicts -= 1;
        return null;
      }
      if (options.onlyIf?.etagMatches && existing?.etag !== options.onlyIf.etagMatches) {
        return null;
      }
      const etag = `v${version++}`;
      objects.set(key, { body: String(value), etag, ...options });
      return { key, etag };
    },
  };
};

const activeKey = (over = {}) => ({
  expires_at: '2026-12-23T23:30:00Z',
  max_uploads: 5,
  used_uploads: 0,
  max_bytes: HARD_MAX_BYTES,
  label: 'test panel',
  revoked: false,
  ...over,
});

const makeEnv = (keys = { 'keys/PA-TEST-1234.json': activeKey() }, over = {}, bucketOpts = {}) => ({
  FIRMWARE_STAGING: createBucket(keys, bucketOpts),
  FIRMWARE_UPLOAD_RATE: limiter(),
  R2_ACCOUNT_ID: '09e0b799b3ea201b62f44269216a382b',
  R2_BUCKET: 'panel-assistant-firmware-staging',
  R2_ACCESS_KEY_ID: 'test-access-key',
  R2_SECRET_ACCESS_KEY: 'test-secret-key',
  PRESIGN_EXPIRES_SECONDS: '3600',
  ...over,
});

const post = (body, { url = ENDPOINT, method = 'POST', headers = {} } = {}) =>
  new Request(url, {
    method,
    headers: {
      'content-type': 'application/json',
      'cf-connecting-ip': '198.51.100.42',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

const call = async (request, env, now = new Date(FIXED_NOW)) => {
  const response = await handlePresign(request, env, { now });
  return { response, status: response.status, body: await response.json() };
};

test('presignS3Url matches an independent node:crypto SigV4 reference calculation with signed content-length', async () => {
  const accessKeyId = 'TESTKEY0000000000001';
  const secretAccessKey = 'test-secret-for-sigv4-reference-check';
  const host = 'example-account.r2.cloudflarestorage.com';
  const bucket = 'test-bucket';
  const objectKey = 'staging/PA-TEST-1234/panel dump.tar';
  const region = 'auto';
  const expiresIn = 3600;
  const contentLength = 123456789;
  const now = new Date('2026-12-16T23:30:00Z');

  const signed = await presignS3Url({
    method: 'PUT',
    host,
    bucket,
    objectKey,
    accessKeyId,
    secretAccessKey,
    region,
    expiresIn,
    contentLength,
    now,
  });

  const dateStamp = '20261216';
  const amzDate = '20261216T233000Z';
  const scope = `${dateStamp}/${region}/s3/aws4_request`;
  const canonicalUri = '/test-bucket/staging/PA-TEST-1234/panel%20dump.tar';
  const canonicalQuery =
    'X-Amz-Algorithm=AWS4-HMAC-SHA256' +
    `&X-Amz-Credential=${encodeURIComponent(`${accessKeyId}/${scope}`)}` +
    `&X-Amz-Date=${amzDate}` +
    `&X-Amz-Expires=${expiresIn}` +
    `&X-Amz-SignedHeaders=${encodeURIComponent('content-length;host')}`;
  const canonicalRequest = [
    'PUT',
    canonicalUri,
    canonicalQuery,
    `content-length:${contentLength}\nhost:${host}\n`,
    'content-length;host',
    'UNSIGNED-PAYLOAD',
  ].join('\n');
  const reqHash = createHash('sha256').update(canonicalRequest).digest('hex');
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, reqHash].join('\n');
  const hmac = (key, msg) => createHmac('sha256', key).update(msg).digest();
  const kDate = hmac(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, 's3');
  const kSigning = hmac(kService, 'aws4_request');
  const expectedSig = createHmac('sha256', kSigning).update(stringToSign).digest('hex');

  assert.equal(
    signed,
    `https://${host}${canonicalUri}?${canonicalQuery}&X-Amz-Signature=${expectedSig}`,
  );
});

test('valid presign returns a direct R2 PUT URL with unsigned content-type and increments usage', async () => {
  const env = makeEnv();
  const { response, status, body } = await call(
    post({
      key: 'PA-TEST-1234',
      filename: 'panel-dump-20261216.tar',
      size_bytes: 123456789,
      sha256: VALID_SHA,
    }),
    env,
  );

  assert.equal(status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(body.object_key, 'staging/PA-TEST-1234/panel-dump-20261216.tar');
  assert.equal(body.expires_in, 3600);

  const parsed = new URL(body.upload_url);
  assert.equal(parsed.origin, 'https://09e0b799b3ea201b62f44269216a382b.r2.cloudflarestorage.com');
  assert.equal(
    parsed.pathname,
    '/panel-assistant-firmware-staging/staging/PA-TEST-1234/panel-dump-20261216.tar',
  );
  assert.equal(parsed.searchParams.get('X-Amz-Algorithm'), 'AWS4-HMAC-SHA256');
  assert.equal(
    parsed.searchParams.get('X-Amz-Credential'),
    'test-access-key/20261216/auto/s3/aws4_request',
  );
  assert.equal(parsed.searchParams.get('X-Amz-Date'), '20261216T233000Z');
  assert.equal(parsed.searchParams.get('X-Amz-Expires'), '3600');
  assert.equal(parsed.searchParams.get('X-Amz-SignedHeaders'), 'content-length;host');
  assert.match(parsed.searchParams.get('X-Amz-Signature'), /^[0-9a-f]{64}$/);

  const saved = JSON.parse(env.FIRMWARE_STAGING.objects.get('keys/PA-TEST-1234.json').body);
  assert.equal(saved.used_uploads, 1);
  assert.equal(saved.uploads.length, 1);
  assert.equal(saved.uploads[0].object_key, 'staging/PA-TEST-1234/panel-dump-20261216.tar');
  assert.equal(saved.uploads[0].sha256, VALID_SHA);
});

test('a reusable key succeeds on retries until max_uploads is exhausted, then returns 403', async () => {
  const env = makeEnv({ 'keys/PA-RETRY-0001.json': activeKey({ max_uploads: 2 }) });

  for (let i = 1; i <= 2; i++) {
    const { status } = await call(
      post({ key: 'PA-RETRY-0001', filename: 'dump.tar', size_bytes: 1024, sha256: VALID_SHA }),
      env,
    );
    assert.equal(status, 200, `attempt ${i} should succeed`);
  }

  const third = await call(
    post({ key: 'PA-RETRY-0001', filename: 'dump.tar', size_bytes: 1024, sha256: VALID_SHA }),
    env,
  );
  assert.equal(third.status, 403);
  assert.equal(third.body.error, 'key_exhausted');
});

test('unknown, malformed, revoked, and expired keys return 403 without writing to R2', async () => {
  const env = makeEnv({
    'keys/PA-REVOKED-01.json': activeKey({ revoked: true }),
    'keys/PA-EXPIRED-01.json': activeKey({ expires_at: '2026-12-16T23:29:59Z' }),
  });

  for (const [key, expectedError] of [
    ['PA-MISSING-99', 'invalid_key'],
    ['../escape', 'invalid_key'],
    ['PA-REVOKED-01', 'key_revoked'],
    ['PA-EXPIRED-01', 'key_expired'],
  ]) {
    const { status, body } = await call(
      post({ key, filename: 'dump.tar', size_bytes: 512, sha256: VALID_SHA }),
      env,
    );
    assert.equal(status, 403, `key ${key}`);
    assert.equal(body.error, expectedError);
  }

  assert.equal(env.FIRMWARE_STAGING.puts.length, 0);
});

test('size_bytes above 5 GiB minus 5 MiB or key max_bytes returns 413 without consuming an attempt', async () => {
  assert.equal(HARD_MAX_BYTES, 5363466240);
  const env = makeEnv({
    'keys/PA-TEST-1234.json': activeKey({ max_bytes: HARD_MAX_BYTES }),
  });

  const over = await call(
    post({
      key: 'PA-TEST-1234',
      filename: 'huge.tar',
      size_bytes: HARD_MAX_BYTES + 1,
      sha256: VALID_SHA,
    }),
    env,
  );
  assert.equal(over.status, 413);
  assert.equal(over.body.error, 'too_large');
  assert.equal(over.body.max_bytes, HARD_MAX_BYTES);
  assert.equal(env.FIRMWARE_STAGING.puts.length, 0);

  const exact = await call(
    post({
      key: 'PA-TEST-1234',
      filename: 'max.tar',
      size_bytes: HARD_MAX_BYTES,
      sha256: VALID_SHA,
    }),
    env,
  );
  assert.equal(exact.status, 200);
});

test('sanitizeFilename strips directories, unsafe characters, and leading dots', () => {
  assert.equal(sanitizeFilename('../../etc/passwd'), 'passwd');
  assert.equal(sanitizeFilename('C:\\Users\\bob\\my dump (1).tar'), 'my_dump__1_.tar');
  assert.equal(sanitizeFilename('...hidden.tar'), 'hidden.tar');
  assert.equal(sanitizeFilename('...'), null);
  assert.equal(sanitizeFilename('   '), null);
});

test('concurrent etag conflict retries and succeeds when the next conditional put wins', async () => {
  const env = makeEnv({ 'keys/PA-TEST-1234.json': activeKey() }, {}, { conflictTimes: 1 });
  const { status } = await call(
    post({ key: 'PA-TEST-1234', filename: 'dump.tar', size_bytes: 100, sha256: VALID_SHA }),
    env,
  );
  assert.equal(status, 200);
  assert.equal(env.FIRMWARE_STAGING.puts.length, 2);
});

test('invalid path, method, json, size, sha256, rate limit, and missing secrets fail closed', async () => {
  const env = makeEnv();

  assert.equal(
    (await call(post({}, { url: 'https://upload.panel-assistant.io/v1/other' }), env)).status,
    404,
  );
  assert.equal((await call(new Request(ENDPOINT, { method: 'GET' }), env)).status, 405);
  assert.equal((await call(post('{bad json'), env)).status, 400);
  assert.equal(
    (await call(post({ key: 'PA-TEST-1234', filename: 'a.tar', size_bytes: 0 }), env)).status,
    400,
  );
  assert.equal(
    (
      await call(
        post({ key: 'PA-TEST-1234', filename: 'a.tar', size_bytes: 10, sha256: 'not-hex' }),
        env,
      )
    ).status,
    400,
  );

  const noSecretEnv = makeEnv(undefined, { R2_SECRET_ACCESS_KEY: '' });
  assert.equal(
    (
      await call(
        post({ key: 'PA-TEST-1234', filename: 'a.tar', size_bytes: 10, sha256: VALID_SHA }),
        noSecretEnv,
      )
    ).status,
    503,
  );

  const tightLimitEnv = makeEnv(undefined, { FIRMWARE_UPLOAD_RATE: limiter(1) });
  assert.equal(
    (
      await call(
        post({ key: 'PA-TEST-1234', filename: 'a.tar', size_bytes: 10, sha256: VALID_SHA }),
        tightLimitEnv,
      )
    ).status,
    200,
  );
  assert.equal(
    (
      await call(
        post({ key: 'PA-TEST-1234', filename: 'a.tar', size_bytes: 10, sha256: VALID_SHA }),
        tightLimitEnv,
      )
    ).status,
    429,
  );
});

test('PRESIGN_EXPIRES_SECONDS is clamped to R2 bounds and production fetch ignores env.NOW_MS', async () => {
  const tooHigh = makeEnv(undefined, {
    PRESIGN_EXPIRES_SECONDS: String(MAX_EXPIRES_SECONDS + 999),
  });
  const rHigh = await call(
    post({ key: 'PA-TEST-1234', filename: 'a.tar', size_bytes: 10, sha256: VALID_SHA }),
    tooHigh,
  );
  assert.equal(rHigh.status, 200);
  assert.equal(rHigh.body.expires_in, MAX_EXPIRES_SECONDS);

  const tooLow = makeEnv(undefined, { PRESIGN_EXPIRES_SECONDS: '5' });
  const rLow = await call(
    post({ key: 'PA-TEST-1234', filename: 'a.tar', size_bytes: 10, sha256: VALID_SHA }),
    tooLow,
  );
  assert.equal(rLow.status, 200);
  assert.equal(rLow.body.expires_in, MIN_EXPIRES_SECONDS);

  // An expired key must still be rejected by worker.fetch even if a bogus env.NOW_MS is set.
  const prodEnv = makeEnv(
    { 'keys/PA-PAST-0001.json': activeKey({ expires_at: '2020-01-01T00:00:00Z' }) },
    { NOW_MS: Date.parse('2019-01-01T00:00:00Z') },
  );
  const prodResp = await worker.fetch(
    post({ key: 'PA-PAST-0001', filename: 'a.tar', size_bytes: 10, sha256: VALID_SHA }),
    prodEnv,
  );
  assert.equal(prodResp.status, 403);
  assert.equal((await prodResp.json()).error, 'key_expired');
});
