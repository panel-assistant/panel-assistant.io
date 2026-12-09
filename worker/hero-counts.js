// Counts how each home page hero candidate does while two or more are compared: "shown" when
// a visitor's stage became at least half visible, "pressed" when they pressed a hero button.
// A data point holds the candidate, the event, the cut (phone or desktop) and the theme, and
// nothing else: no address, no browser, no identifier. Browsers that send Global Privacy Control
// or Do Not Track are not counted. Read with `node worker/hero-report.mjs`.
import variants from '../src/hero/variants.json' with { type: 'json' };

export const HERO_COUNT_PATH = '/count/hero';
const EVENTS = new Set(['shown', 'pressed']);
const CUTS = new Set(['phone', 'desktop']);
const THEMES = new Set(['dark', 'light']);
const MAX_BODY = 200;

// The fields to record, or null when the request is not a countable event.
export function heroEvent(text, live = variants.live) {
  if (live.length < 2 || typeof text !== 'string' || text.length > MAX_BODY) return null;
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return null;
  }
  if (!body || typeof body !== 'object') return null;
  const { id, event, cut, theme } = body;
  if (!live.includes(id) || !EVENTS.has(event) || !CUTS.has(cut) || !THEMES.has(theme)) {
    return null;
  }
  return { id, event, cut, theme };
}

export const optedOut = (headers) => headers.get('sec-gpc') === '1' || headers.get('dnt') === '1';

export async function handleHeroCount(request, env, live = variants.live) {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { allow: 'POST' } });
  }
  // The answer is the same whether or not anything was recorded.
  const done = new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
  if (optedOut(request.headers)) return done;
  const length = Number(request.headers.get('content-length') ?? 0);
  if (length > MAX_BODY) return done;
  const point = heroEvent(await request.text(), live);
  if (!point || !env.HERO_COUNTS) return done;
  try {
    env.HERO_COUNTS.writeDataPoint({
      indexes: [point.id],
      blobs: [point.id, point.event, point.cut, point.theme],
      doubles: [1],
    });
  } catch {
    // A recording failure is never the visitor's problem.
  }
  return done;
}
