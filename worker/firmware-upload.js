// Mints short-lived direct R2 S3 SigV4 presigned PUT URLs for community Android firmware dumps.
// Deployed on its own, separately from the website (`wrangler deploy -c worker/wrangler.firmware-upload.jsonc`),
// behind `https://upload.panel-assistant.io/v1/presign`. Upload bodies stream directly from `curl -T`
// to Cloudflare R2 so multi-GiB dumps never pass through the Worker.
//
// Worker secrets (set with `wrangler secret put`):
//   R2_ACCESS_KEY_ID     - R2 S3 API access key scoped to the staging bucket
//   R2_SECRET_ACCESS_KEY - R2 S3 API secret key scoped to the staging bucket

export const PRESIGN_PATH = '/v1/presign';
export const DEFAULT_EXPIRES_SECONDS = 3600;
export const MIN_EXPIRES_SECONDS = 60;
export const MAX_EXPIRES_SECONDS = 7 * 24 * 60 * 60; // 7 days (R2 SigV4 maximum)
export const HARD_MAX_BYTES = 5 * 1024 * 1024 * 1024 - 5 * 1024 * 1024; // 5 GiB - 5 MiB (5,363,466,240 B, R2 single-PUT max)
export const MAX_JSON_BYTES = 8 * 1024;
export const MAX_FILENAME_LENGTH = 180;
const MAX_UPLOAD_HISTORY = 20;
const MAX_CONFLICT_RETRIES = 3;

const KEY_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]{3,63}$/;
const SHA256_PATTERN = /^[0-9a-f]{64}$/i;
const encoder = new TextEncoder();

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

export function encodeRfc3986(value) {
  return encodeURIComponent(value).replace(
    /[!'()*]/g,
    (ch) => '%' + ch.charCodeAt(0).toString(16).toUpperCase(),
  );
}

export function sanitizeFilename(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  // Strip any Unix or Windows directory prefix before sanitizing characters.
  const base = trimmed.split(/[/\\]/).pop() ?? '';
  const cleaned = base
    .replace(/[^A-Za-z0-9._-]/g, '_')
    .replace(/^\.+/, '')
    .slice(0, MAX_FILENAME_LENGTH);
  if (!cleaned || cleaned === '.' || cleaned === '..') return null;
  return cleaned;
}

function toHex(buffer) {
  const bytes = new Uint8Array(buffer);
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(text));
  return toHex(digest);
}

async function hmacSha256(keyBytes, message) {
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(message));
  return new Uint8Array(sig);
}

export function formatAmzDate(date) {
  const pad = (n) => String(n).padStart(2, '0');
  const y = date.getUTCFullYear();
  const m = pad(date.getUTCMonth() + 1);
  const d = pad(date.getUTCDate());
  const hh = pad(date.getUTCHours());
  const mm = pad(date.getUTCMinutes());
  const ss = pad(date.getUTCSeconds());
  return {
    dateStamp: `${y}${m}${d}`,
    amzDate: `${y}${m}${d}T${hh}${mm}${ss}Z`,
  };
}

/**
 * Signs an AWS/R2 S3 SigV4 query-string presigned URL using WebCrypto.
 * Signs `content-length;host` when `contentLength` is given (never `content-type`) so R2
 * enforces the exact declared upload size while plain `curl -X PUT -T <file> <url>` matches.
 */
export async function presignS3Url({
  method = 'PUT',
  host,
  bucket,
  objectKey,
  accessKeyId,
  secretAccessKey,
  region = 'auto',
  expiresIn = DEFAULT_EXPIRES_SECONDS,
  contentLength = null,
  now = new Date(),
  virtualHosted = false,
}) {
  const { dateStamp, amzDate } = formatAmzDate(now);
  const credentialScope = `${dateStamp}/${region}/s3/aws4_request`;
  const encodedKey = objectKey
    .split('/')
    .map((segment) => encodeRfc3986(segment))
    .join('/');
  const canonicalUri = virtualHosted ? `/${encodedKey}` : `/${encodeRfc3986(bucket)}/${encodedKey}`;

  const headerEntries = [['host', host]];
  if (Number.isSafeInteger(contentLength) && contentLength > 0) {
    headerEntries.push(['content-length', String(contentLength)]);
  }
  headerEntries.sort(([a], [b]) => a.localeCompare(b));
  const signedHeaders = headerEntries.map(([k]) => k).join(';');
  const canonicalHeaders = headerEntries.map(([k, v]) => `${k}:${v}\n`).join('');

  // Query parameters MUST be sorted lexicographically by parameter name.
  const queryParams = [
    ['X-Amz-Algorithm', 'AWS4-HMAC-SHA256'],
    ['X-Amz-Credential', `${accessKeyId}/${credentialScope}`],
    ['X-Amz-Date', amzDate],
    ['X-Amz-Expires', String(expiresIn)],
    ['X-Amz-SignedHeaders', signedHeaders],
  ];
  const canonicalQuery = queryParams
    .map(([k, v]) => `${encodeRfc3986(k)}=${encodeRfc3986(v)}`)
    .join('&');

  const canonicalRequest = [
    method,
    canonicalUri,
    canonicalQuery,
    canonicalHeaders,
    signedHeaders,
    'UNSIGNED-PAYLOAD',
  ].join('\n');

  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    await sha256Hex(canonicalRequest),
  ].join('\n');

  const kDate = await hmacSha256(encoder.encode(`AWS4${secretAccessKey}`), dateStamp);
  const kRegion = await hmacSha256(kDate, region);
  const kService = await hmacSha256(kRegion, 's3');
  const kSigning = await hmacSha256(kService, 'aws4_request');
  const signature = toHex(await hmacSha256(kSigning, stringToSign));

  return `https://${host}${canonicalUri}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}

async function readLimitedText(request, maxBytes) {
  if (!request.body) return '';
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => {});
      return null;
    }
    chunks.push(value);
  }
  const combined = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(combined);
}

function parsePositiveInt(value, fallback) {
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 ? n : fallback;
}

function clampExpiresSeconds(value) {
  const raw = parsePositiveInt(value, DEFAULT_EXPIRES_SECONDS);
  return Math.min(Math.max(raw, MIN_EXPIRES_SECONDS), MAX_EXPIRES_SECONDS);
}

export async function handlePresign(request, env, { now = new Date() } = {}) {
  const url = new URL(request.url);
  if (url.pathname !== PRESIGN_PATH) return json(404, { error: 'not_found' });
  if (request.method !== 'POST') return json(405, { error: 'method_not_allowed' });

  if (
    !env.FIRMWARE_STAGING ||
    !env.FIRMWARE_UPLOAD_RATE ||
    !env.R2_ACCOUNT_ID ||
    !env.R2_BUCKET ||
    !env.R2_ACCESS_KEY_ID ||
    !env.R2_SECRET_ACCESS_KEY
  ) {
    return json(503, { error: 'unavailable' });
  }

  const address = request.headers.get('cf-connecting-ip') ?? '';
  const { success: allowed } = await env.FIRMWARE_UPLOAD_RATE.limit({ key: address });
  if (!allowed) return json(429, { error: 'rate_limited' });

  const declared = Number(request.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > MAX_JSON_BYTES) {
    return json(413, { error: 'request_too_large' });
  }

  let rawText;
  try {
    rawText = await readLimitedText(request, MAX_JSON_BYTES);
  } catch {
    return json(400, { error: 'invalid_json' });
  }
  if (rawText === null) return json(413, { error: 'request_too_large' });

  let payload;
  try {
    payload = JSON.parse(rawText);
  } catch {
    return json(400, { error: 'invalid_json' });
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return json(400, { error: 'invalid_request' });
  }

  const key = typeof payload.key === 'string' ? payload.key.trim() : '';
  if (!KEY_PATTERN.test(key)) return json(403, { error: 'invalid_key' });

  const filename = sanitizeFilename(payload.filename);
  if (!filename) return json(400, { error: 'invalid_filename' });

  const sizeBytes = payload.size_bytes;
  if (!Number.isSafeInteger(sizeBytes) || sizeBytes <= 0) {
    return json(400, { error: 'invalid_size' });
  }

  let sha256 = null;
  if (payload.sha256 !== undefined && payload.sha256 !== null && payload.sha256 !== '') {
    if (typeof payload.sha256 !== 'string' || !SHA256_PATTERN.test(payload.sha256.trim())) {
      return json(400, { error: 'invalid_sha256' });
    }
    sha256 = payload.sha256.trim().toLowerCase();
  }

  const keyPath = `keys/${key}.json`;
  const objectKey = `staging/${key}/${filename}`;
  const nowMs = now.getTime();
  const expiresIn = clampExpiresSeconds(env.PRESIGN_EXPIRES_SECONDS);

  for (let attempt = 0; attempt < MAX_CONFLICT_RETRIES; attempt++) {
    let existing;
    try {
      existing = await env.FIRMWARE_STAGING.get(keyPath);
    } catch {
      return json(503, { error: 'unavailable' });
    }
    if (!existing) return json(403, { error: 'invalid_key' });

    let record;
    try {
      record = JSON.parse(await existing.text());
    } catch {
      return json(503, { error: 'unavailable' });
    }
    if (!record || typeof record !== 'object' || Array.isArray(record)) {
      return json(503, { error: 'unavailable' });
    }

    if (record.revoked === true) return json(403, { error: 'key_revoked' });

    const expiresAtMs = Date.parse(String(record.expires_at ?? ''));
    if (Number.isNaN(expiresAtMs) || expiresAtMs <= nowMs) {
      return json(403, { error: 'key_expired' });
    }

    const maxUploads = parsePositiveInt(record.max_uploads, 5);
    const usedUploads =
      Number.isSafeInteger(record.used_uploads) && record.used_uploads >= 0
        ? record.used_uploads
        : 0;
    if (usedUploads >= maxUploads) {
      return json(403, { error: 'key_exhausted' });
    }

    const maxBytes = Math.min(parsePositiveInt(record.max_bytes, HARD_MAX_BYTES), HARD_MAX_BYTES);
    if (sizeBytes > maxBytes) {
      return json(413, { error: 'too_large', max_bytes: maxBytes });
    }

    const history = Array.isArray(record.uploads)
      ? record.uploads.slice(-(MAX_UPLOAD_HISTORY - 1))
      : [];
    history.push({
      at: now.toISOString(),
      object_key: objectKey,
      size_bytes: sizeBytes,
      ...(sha256 ? { sha256 } : {}),
    });

    const updated = {
      ...record,
      used_uploads: usedUploads + 1,
      last_presign_at: now.toISOString(),
      uploads: history,
    };

    let saved;
    try {
      saved = await env.FIRMWARE_STAGING.put(keyPath, JSON.stringify(updated, null, 2) + '\n', {
        onlyIf: { etagMatches: existing.etag },
        httpMetadata: { contentType: 'application/json; charset=utf-8' },
      });
    } catch {
      return json(503, { error: 'unavailable' });
    }
    if (!saved) continue;

    const host = `${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`;
    const uploadUrl = await presignS3Url({
      method: 'PUT',
      host,
      bucket: env.R2_BUCKET,
      objectKey,
      accessKeyId: env.R2_ACCESS_KEY_ID,
      secretAccessKey: env.R2_SECRET_ACCESS_KEY,
      region: 'auto',
      expiresIn,
      contentLength: sizeBytes,
      now,
    });

    return json(200, {
      upload_url: uploadUrl,
      object_key: objectKey,
      expires_in: expiresIn,
    });
  }

  return json(409, { error: 'conflict_retry' });
}

export default {
  fetch(request, env) {
    return handlePresign(request, env);
  },
};
