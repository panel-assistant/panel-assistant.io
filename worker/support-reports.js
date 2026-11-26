// Accepts a Panel Assistant support report posted by a Home Assistant instance and keeps it in a
// private bucket only the developer can read. There is no read route: the caller gets back a
// reference to quote, and the submitter's address is used only for the rate limiter's counter,
// which Cloudflare holds and expires. Deployed on its own, separately from the site.

export const MARKER = '# Panel Assistant support report';
export const MAX_BYTES = 1024 * 1024;
const ATTEMPTS = 3;
const VERSION_HEADERS = {
  panel_assistant_version: 'x-panel-assistant-version',
  panel_assistant_build: 'x-panel-assistant-build',
  home_assistant_version: 'x-home-assistant-version',
};

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

// `PA-` plus six random digits, easy to read out and type. Only uniqueness matters, since nothing
// can be read by reference; the conditional put retries a number already used. Widen it to seven
// digits if reports ever number in the tens of thousands.
const SPAN = 900000;
const LIMIT = Math.floor(2 ** 32 / SPAN) * SPAN;

export function reportId() {
  for (;;) {
    const [value] = crypto.getRandomValues(new Uint32Array(1));
    // Values past the last whole span would favour low numbers, so draw again.
    if (value < LIMIT) return `PA-${100000 + (value % SPAN)}`;
  }
}

// Reads the body, counting bytes as they arrive so a missing or false Content-Length cannot get
// more than the limit past this point. Returns null when the body is over the limit.
async function readLimited(request) {
  if (!request.body) return new Uint8Array(0);
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BYTES) {
      await reader.cancel().catch(() => {});
      return null;
    }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

function isReport(bytes) {
  let text;
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return false;
  }
  const firstLine = text.split('\n', 1)[0].replace(/\r$/, '');
  return firstLine === MARKER;
}

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return json(405, { error: 'method_not_allowed' });
    if (!env.SUPPORT_REPORTS || !env.SUPPORT_REPORT_RATE)
      return json(503, { error: 'unavailable' });

    const address = request.headers.get('cf-connecting-ip') ?? '';
    const { success: allowed } = await env.SUPPORT_REPORT_RATE.limit({ key: address });
    if (!allowed) return json(429, { error: 'rate_limited' });

    const declared = Number(request.headers.get('content-length'));
    if (Number.isFinite(declared) && declared > MAX_BYTES) return json(413, { error: 'too_large' });

    const bytes = await readLimited(request);
    if (bytes === null) return json(413, { error: 'too_large' });
    if (!isReport(bytes)) return json(400, { error: 'not_a_report' });

    const received = new Date().toISOString();
    const customMetadata = { received };
    for (const [field, header] of Object.entries(VERSION_HEADERS)) {
      const value = request.headers.get(header);
      if (value !== null) customMetadata[field] = value.trim().slice(0, 64);
    }
    if (request.cf?.country) customMetadata.country = String(request.cf.country);

    for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
      const id = reportId();
      let stored;
      try {
        // Keyed by the reference alone, so "only if nothing is there yet" holds across every date:
        // a null result means the id was already taken.
        stored = await env.SUPPORT_REPORTS.put(`reports/${id}.md`, bytes, {
          onlyIf: { etagDoesNotMatch: '*' },
          httpMetadata: { contentType: 'text/markdown; charset=utf-8' },
          customMetadata,
        });
      } catch {
        return json(503, { error: 'unavailable' });
      }
      if (stored) return json(201, { id, received });
    }
    return json(503, { error: 'unavailable' });
  },
};
