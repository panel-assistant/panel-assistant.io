// Browser check of the home page hero, in Chromium and WebKit, against a built dist/.
//
// Usage: node tools/hero/check.mjs [--dist <dir>] [--engines chromium,webkit] [--out <dir>]
//        [--baseline <geometry.json>] [--candidates a,b] [--viewports 1280x720,390x844]
//
// With candidates listed in src/hero/variants.json it opens the English home page for every
// candidate that has media (?hero=<id>) at 1280 x 720, 1440 x 900 and 390 x 844 in both themes
// and checks: the headline keeps one line at the desktop sizes; the stage starts above the fold
// with at least 30% showing at 1280 x 720; nothing scrolls sideways; nothing moves in the document
// while the media loads; only the shown candidate's media is fetched; the video plays and follows
// the theme; under reduced motion the poster shows and no video plays; without JavaScript the
// first candidate's poster shows; other languages keep the two-column hero; a random draw is kept;
// and, with two or more listed, "shown" and "pressed" are counted except for previews and opt-outs.
//
// With an empty list it records the two-column hero's geometry, and with --baseline compares it to
// one recorded from another build, so an empty list can be shown to leave the page unchanged.
//
// Chromium is CHROME (default /usr/bin/chromium). WebKit is playwright-core's own build, found
// through PLAYWRIGHT_BROWSERS_PATH. Exits 1 on any failed check.
import { createServer } from 'node:http';
import {
  createReadStream,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright-core';

const root = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const dist = resolve(arg('dist', join(root, 'dist')));
const engines = arg('engines', 'chromium,webkit').split(',');
const out = resolve(arg('out', join(root, '.astro/hero-check')));
const baselineFile = arg('baseline', null);
mkdirSync(out, { recursive: true });

const variants = JSON.parse(readFileSync(join(root, 'src/hero/variants.json'), 'utf8'));
const mediaFile = join(root, 'src/hero/media.json');
const media = existsSync(mediaFile) ? JSON.parse(readFileSync(mediaFile, 'utf8')) : {};
const only = arg('candidates', null)?.split(',');
const candidates = Object.keys(variants.candidates).filter(
  (id) => media[id]?.desktop && (!only || only.includes(id)),
);
const live = variants.live;
const strings = JSON.parse(readFileSync(join(root, 'src/content/i18n/en.json'), 'utf8'));
// The phone cut is used only when every live candidate has one (src/hero/setup.mjs).
const usePhone = live.length > 0 && live.every((id) => media[id]?.phone);
const ALL_VIEWPORTS = { '1280x720': [1280, 720], '1440x900': [1440, 900], '390x844': [390, 844] };
const VIEWPORTS = Object.fromEntries(
  arg('viewports', Object.keys(ALL_VIEWPORTS).join(','))
    .split(',')
    .filter((v) => ALL_VIEWPORTS[v])
    .map((v) => [v, ALL_VIEWPORTS[v]]),
);
const THEMES = ['dark', 'light'];

// A static server for dist/ that answers range requests, which WebKit needs before it plays video.
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
};
const server = createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path.endsWith('/')) path += 'index.html';
  let file = join(dist, path);
  if (!file.startsWith(dist) || !existsSync(file) || statSync(file).isDirectory()) {
    file = join(dist, path, 'index.html');
    if (!existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
  }
  const size = statSync(file).size;
  const type = TYPES[extname(file)] ?? 'application/octet-stream';
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
  if (range) {
    const start = range[1] ? Number(range[1]) : size - Number(range[2]);
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    res.writeHead(206, {
      'content-type': type,
      'accept-ranges': 'bytes',
      'content-range': `bytes ${start}-${end}/${size}`,
      'content-length': end - start + 1,
    });
    createReadStream(file, { start, end }).pipe(res);
    return;
  }
  res.writeHead(200, { 'content-type': type, 'accept-ranges': 'bytes', 'content-length': size });
  createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

const failures = [];
const results = {};
const check = (ok, what) => {
  if (!ok) failures.push(what);
  return ok;
};
const launch = (engine) =>
  engine === 'chromium'
    ? chromium.launch({
        executablePath: process.env.CHROME ?? '/usr/bin/chromium',
        args: ['--no-sandbox'],
      })
    : webkit.launch();

async function context(browser, { viewport, theme, ...rest }) {
  const [width, height] = ALL_VIEWPORTS[viewport];
  const ctx = await browser.newContext({
    viewport: { width, height },
    colorScheme: theme,
    deviceScaleFactor: 1,
    ...rest,
  });
  await ctx.addInitScript((t) => {
    try {
      localStorage.setItem('starlight-theme', t);
    } catch {
      // ignore
    }
  }, theme);
  return ctx;
}

// Geometry in document space: page-relative tops, so scrolling cannot fake a shift.
const geometry = () => {
  const box = (sel) => {
    const e = document.querySelector(sel);
    if (!e) return null;
    const b = e.getBoundingClientRect();
    return {
      top: b.top + scrollY,
      bottom: b.bottom + scrollY,
      left: b.left,
      width: b.width,
      height: b.height,
    };
  };
  const h1 = document.querySelector('.hero h1');
  const lh = parseFloat(getComputedStyle(h1).lineHeight);
  return {
    h1: box('.hero h1'),
    h1Lines: Math.round(h1.getBoundingClientRect().height / lh),
    actions: box('.hero .actions-row'),
    facts: box('.hero .facts'),
    stage: box('.hero .hero-stage'),
    scene: box('.hero .scene'),
    hero: box('.hero'),
    next: box('main h2'),
    scrollWidth: document.documentElement.scrollWidth,
    vw: innerWidth,
    vh: innerHeight,
  };
};
const moved = (a, b) => {
  const diffs = [];
  for (const k of ['h1', 'actions', 'facts', 'stage', 'hero', 'next']) {
    if (!a[k] && !b[k]) continue;
    for (const p of ['top', 'bottom', 'left', 'width', 'height']) {
      const d = Math.abs((a[k]?.[p] ?? NaN) - (b[k]?.[p] ?? NaN));
      if (!(d <= 0.5)) diffs.push(`${k}.${p} ${a[k]?.[p]} -> ${b[k]?.[p]}`);
    }
  }
  return diffs;
};
const heroRequests = (page) => {
  const seen = [];
  page.on('request', (r) => {
    const p = new URL(r.url()).pathname;
    if (p.startsWith('/hero/')) seen.push(p);
  });
  return seen;
};
const videoState = (page) =>
  page.evaluate(() => {
    const v = document.querySelector('.hero-video');
    return v
      ? {
          src: v.getAttribute('src'),
          time: v.currentTime,
          paused: v.paused,
          playing: v.hasAttribute('data-playing'),
          error: v.error?.code ?? null,
          muted: v.muted,
          loop: v.loop,
          inline: v.playsInline,
        }
      : null;
  });

async function candidateRun(browser, engine, viewport, theme, id) {
  const key = `${engine} ${viewport} ${theme} ${id}`;
  const ctx = await context(browser, { viewport, theme });
  const page = await ctx.newPage();
  const seen = heroRequests(page);
  // Hold the stage's media until the layout has been measured, so "before" is a real state.
  const held = [];
  let release;
  const gate = new Promise((r) => (release = r));
  await page.route('**/hero/**', async (route) => {
    held.push(route);
    await gate;
    await route.continue();
  });
  await page.goto(`${origin}/?hero=${id}`, { waitUntil: 'domcontentloaded' });
  // WebKit holds document.fonts.ready until the page's load event, which the held media delays,
  // so wait for the faces themselves instead.
  await page.waitForFunction(
    () => document.fonts.size > 0 && [...document.fonts].every((f) => f.status !== 'loading'),
  );
  await page.waitForTimeout(300);
  const before = await page.evaluate(geometry);
  release();
  const r = { viewport, theme, id };
  r.hero = await page.evaluate(() => document.documentElement.dataset.hero);
  check(r.hero === id, `${key}: data-hero is ${r.hero}`);
  // Wait for playback (or give up after 15 s and report it).
  let state = null;
  for (let i = 0; i < 60; i += 1) {
    state = await videoState(page);
    if (state?.playing && state.time > 0.3) break;
    await page.waitForTimeout(250);
  }
  r.video = state;
  r.plays = !!(state?.playing && state.time > 0.3 && !state.paused);
  check(r.plays, `${key}: the video does not play: ${JSON.stringify(state)}`);
  check(
    state?.muted && state.loop && state.inline,
    `${key}: the video is not muted, looping and inline: ${JSON.stringify(state)}`,
  );
  r.label = await page.evaluate(() =>
    document.querySelector('.hero-stage')?.getAttribute('aria-label'),
  );
  check(r.label === strings[`hero.stage.${id}`], `${key}: the stage is labelled "${r.label}"`);
  const after = await page.evaluate(geometry);
  r.shift = moved(before, after);
  check(!r.shift.length, `${key}: moved while media loaded: ${r.shift.join(', ')}`);
  const g = after;
  r.h1Lines = g.h1Lines;
  r.actionsBottom = Math.round(g.actions.bottom);
  r.stageTop = Math.round(g.stage.top);
  r.stageHeight = Math.round(g.stage.height);
  r.visible = Math.max(0, Math.min(g.stage.height, g.vh - g.stage.top));
  r.share = +(r.visible / g.stage.height).toFixed(3);
  r.overflow = g.scrollWidth > g.vw;
  const cut = viewport === '390x844' && usePhone && media[id].phone ? 'phone' : 'desktop';
  r.cut = cut;
  r.ratio = +(g.stage.width / g.stage.height).toFixed(3);
  const ratio = viewport === '390x844' && usePhone ? 4 / 5 : 16 / 9;
  check(
    Math.abs(r.ratio - ratio) < 0.01,
    `${key}: the stage is ${r.ratio}:1, not ${ratio.toFixed(3)}`,
  );
  check(!r.overflow, `${key}: page is ${g.scrollWidth} wide in a ${g.vw} viewport`);
  if (viewport !== '390x844') check(r.h1Lines === 1, `${key}: headline has ${r.h1Lines} lines`);
  if (viewport === '1280x720') {
    check(g.stage.top < g.vh, `${key}: stage starts below the fold at ${r.stageTop}`);
    check(r.share >= 0.3, `${key}: only ${Math.round(r.share * 100)}% of the stage shows`);
  }
  const posters = [...new Set(seen.filter((p) => p.endsWith('.webp')))];
  const videos = [...new Set(seen.filter((p) => p.endsWith('.mp4')))];
  r.posters = posters;
  r.videos = videos;
  const own = new RegExp(`^/hero/${id}-${cut}-${theme}[-.]`);
  check(posters.length === 1, `${key}: ${posters.length} posters fetched: ${posters.join(' ')}`);
  check(videos.length <= 1, `${key}: ${videos.length} videos fetched: ${videos.join(' ')}`);
  for (const p of [...posters, ...videos]) check(own.test(p), `${key}: fetched ${p}`);
  await page.screenshot({ path: join(out, `${engine}-${viewport}-${theme}-${id}.png`) });
  // Follow a theme change live: the video source switches to the other theme's cut.
  if (viewport === '1440x900' && r.plays) {
    await page.click('[data-theme-toggle]');
    await page.waitForTimeout(400);
    const other = theme === 'dark' ? 'light' : 'dark';
    const s = await videoState(page);
    r.themeFollow = s?.src ?? null;
    check(
      new RegExp(`/hero/${id}-desktop-${other}\\.mp4$`).test(s?.src ?? ''),
      `${key}: after the theme toggle the video is ${s?.src}`,
    );
    // Off screen, the video pauses.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(600);
    const off = await videoState(page);
    r.pausesOffScreen = off?.paused ?? null;
    check(off?.paused === true, `${key}: the video keeps playing off screen`);
  }
  await ctx.close();
  return r;
}

async function reducedRun(browser, engine, viewport, theme, id) {
  const key = `${engine} ${viewport} ${theme} ${id} reduced motion`;
  const ctx = await context(browser, { viewport, theme, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const seen = heroRequests(page);
  await page.goto(`${origin}/?hero=${id}`, { waitUntil: 'load' });
  await page.waitForTimeout(800);
  const r = await page.evaluate(() => ({
    videos: [...document.querySelectorAll('video')].map((v) => ({
      paused: v.paused,
      t: v.currentTime,
    })),
    background: getComputedStyle(document.querySelector('.hero-stage')).backgroundImage,
  }));
  check(
    r.videos.every((v) => v.paused && v.t === 0),
    `${key}: a video plays`,
  );
  check(r.videos.length === 0, `${key}: ${r.videos.length} video elements`);
  check(!seen.some((p) => p.endsWith('.mp4')), `${key}: a video was fetched`);
  check(
    new RegExp(`/hero/${id}-\\w+-${theme}-`).test(r.background),
    `${key}: poster ${r.background}`,
  );
  await ctx.close();
  return r;
}

async function noScriptRun(browser, engine) {
  const key = `${engine} without JavaScript`;
  const ctx = await context(browser, {
    viewport: '1280x720',
    theme: 'light',
    javaScriptEnabled: false,
  });
  const page = await ctx.newPage();
  const seen = heroRequests(page);
  await page.goto(`${origin}/`, { waitUntil: 'load' });
  const background = await page.evaluate(
    () => getComputedStyle(document.querySelector('.hero-stage')).backgroundImage,
  );
  check(
    new RegExp(`/hero/${live[0]}-desktop-dark-`).test(background),
    `${key}: poster ${background}`,
  );
  check(!seen.some((p) => p.endsWith('.mp4')), `${key}: a video was fetched`);
  await ctx.close();
  return { background, seen };
}

async function drawRun(browser, engine) {
  const key = `${engine} random draw`;
  const ctx = await context(browser, { viewport: '1280x720', theme: 'dark' });
  const page = await ctx.newPage();
  await page.goto(`${origin}/`, { waitUntil: 'domcontentloaded' });
  const first = await page.evaluate(() => document.documentElement.dataset.hero);
  const kept = await page.evaluate(() => localStorage.getItem('panel-assistant-hero'));
  await page.reload({ waitUntil: 'domcontentloaded' });
  const again = await page.evaluate(() => document.documentElement.dataset.hero);
  check(live.includes(first), `${key}: drew ${first}`);
  if (live.length > 1) check(kept === first, `${key}: kept ${kept} for ${first}`);
  else check(kept === null, `${key}: kept ${kept} with one candidate`);
  check(again === first, `${key}: reload showed ${again} after ${first}`);
  await page.goto(`${origin}/?hero=${candidates.find((c) => c !== first) ?? first}`);
  const stillKept = await page.evaluate(() => localStorage.getItem('panel-assistant-hero'));
  check(stillKept === kept, `${key}: a preview changed the kept choice to ${stillKept}`);
  await ctx.close();
  return { first, kept, again };
}

// While two or more candidates are compared: "shown" once the stage is half visible, once per
// page load; "pressed" for a hero button; nothing for a preview or a browser that opts out.
async function countRun(browser, engine) {
  const key = `${engine} counting`;
  const run = async ({ url = '/', optOut = null, press = false }) => {
    const ctx = await context(browser, { viewport: '1280x720', theme: 'dark' });
    if (optOut) {
      await ctx.addInitScript((name) => {
        if (name === 'gpc')
          Object.defineProperty(navigator, 'globalPrivacyControl', { get: () => true });
        else Object.defineProperty(navigator, 'doNotTrack', { get: () => '1' });
      }, optOut);
    }
    const beacons = [];
    await ctx.route('**/count/hero', async (route) => {
      beacons.push(JSON.parse(route.request().postData() ?? 'null'));
      await route.fulfill({ status: 204 });
    });
    const page = await ctx.newPage();
    await page.goto(`${origin}${url}`, { waitUntil: 'load' });
    await page.waitForTimeout(800);
    const atLoad = beacons.length;
    const id = await page.evaluate(() => document.documentElement.dataset.hero);
    // Into view, away and back: one page load still counts "shown" once.
    for (const where of ['center', 'away', 'center']) {
      await page.evaluate((w) => {
        if (w === 'away') window.scrollTo(0, document.body.scrollHeight);
        else document.querySelector('.hero-stage').scrollIntoView({ block: w });
      }, where);
      await page.waitForTimeout(500);
    }
    if (press) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.click('.hero .actions-row a');
      await page.waitForTimeout(800);
    }
    await ctx.close();
    return { id, atLoad, beacons };
  };
  const plain = await run({ press: true });
  check(plain.atLoad === 0, `${key}: counted at load with a third of the stage showing`);
  const shown = plain.beacons.filter((b) => b?.event === 'shown');
  const pressed = plain.beacons.filter((b) => b?.event === 'pressed');
  check(shown.length === 1, `${key}: ${shown.length} "shown" counts for one page load`);
  check(pressed.length === 1, `${key}: ${pressed.length} "pressed" counts for one press`);
  for (const b of plain.beacons) {
    check(
      JSON.stringify(Object.keys(b).sort()) === '["cut","event","id","theme"]' &&
        b.id === plain.id &&
        b.cut === 'desktop' &&
        b.theme === 'dark',
      `${key}: sent ${JSON.stringify(b)} for ${plain.id}`,
    );
  }
  const preview = await run({ url: `/?hero=${plain.id}` });
  check(!preview.beacons.length, `${key}: a preview was counted`);
  const gpc = await run({ optOut: 'gpc' });
  check(!gpc.beacons.length, `${key}: counted despite Global Privacy Control`);
  const dnt = await run({ optOut: 'dnt' });
  check(!dnt.beacons.length, `${key}: counted despite Do Not Track`);
  return {
    plain: plain.beacons,
    preview: preview.beacons.length,
    gpc: gpc.beacons.length,
    dnt: dnt.beacons.length,
  };
}

async function localeRun(browser, engine) {
  const ctx = await context(browser, { viewport: '1280x720', theme: 'dark' });
  const page = await ctx.newPage();
  await page.goto(`${origin}/de/`, { waitUntil: 'domcontentloaded' });
  const r = await page.evaluate(() => ({
    stage: !!document.querySelector('.hero-stage'),
    scene: !!document.querySelector('.hero .scene .panel'),
    hero: document.documentElement.dataset.hero ?? null,
  }));
  check(!r.stage && r.scene && !r.hero, `${engine} /de/: ${JSON.stringify(r)}`);
  await ctx.close();
  return r;
}

async function twoColumnRun(browser, engine, viewport, theme) {
  const ctx = await context(browser, { viewport, theme });
  const page = await ctx.newPage();
  await page.goto(`${origin}/`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const g = await page.evaluate(geometry);
  check(!g.stage && !!g.scene, `${engine} ${viewport} ${theme}: not the two-column hero`);
  await page.screenshot({ path: join(out, `${engine}-${viewport}-${theme}-two-column.png`) });
  await ctx.close();
  return g;
}

for (const engine of engines) {
  const browser = await launch(engine);
  results[engine] = {};
  if (live.length) {
    for (const viewport of Object.keys(VIEWPORTS)) {
      for (const theme of THEMES) {
        for (const id of candidates) {
          const r = await candidateRun(browser, engine, viewport, theme, id);
          results[engine][`${viewport} ${theme} ${id}`] = r;
          console.log(
            `${engine} ${viewport} ${theme} ${id}: h1 ${r.h1Lines} line(s), buttons end ${r.actionsBottom}, ` +
              `stage top ${r.stageTop} height ${r.stageHeight}, ${Math.round(r.share * 100)}% above the fold, ` +
              `shift ${r.shift.length ? r.shift.join('; ') : 'none'}, ` +
              `video ${r.plays ? `plays (t=${r.video.time.toFixed(2)})` : `does not play ${JSON.stringify(r.video)}`}, ` +
              `fetched ${r.posters.length} poster ${r.videos.length} video (${r.cut} cut, ${r.ratio}:1)${r.overflow ? ', OVERFLOW' : ''}` +
              (r.themeFollow
                ? `, theme toggle -> ${r.themeFollow}, paused off screen ${r.pausesOffScreen}`
                : ''),
          );
        }
      }
    }
    for (const viewport of ['1280x720', '390x844'].filter((v) => VIEWPORTS[v])) {
      for (const theme of THEMES) {
        for (const id of candidates) {
          const r = await reducedRun(browser, engine, viewport, theme, id);
          results[engine][`reduced ${viewport} ${theme} ${id}`] = r;
        }
      }
    }
    console.log(`${engine} reduced motion: ${2 * 2 * candidates.length} runs done`);
    const ns = await noScriptRun(browser, engine);
    console.log(`${engine} without JavaScript: ${ns.background.slice(0, 80)}`);
    const draw = await drawRun(browser, engine);
    console.log(`${engine} random draw: ${JSON.stringify(draw)}`);
    if (live.length > 1) {
      const counts = await countRun(browser, engine);
      console.log(`${engine} counting: ${JSON.stringify(counts)}`);
    }
    const locale = await localeRun(browser, engine);
    console.log(`${engine} /de/: ${JSON.stringify(locale)}`);
  } else {
    for (const viewport of Object.keys(VIEWPORTS)) {
      for (const theme of THEMES) {
        results[engine][`${viewport} ${theme}`] = await twoColumnRun(
          browser,
          engine,
          viewport,
          theme,
        );
      }
    }
    console.log(`${engine}: two-column hero recorded`);
  }
  await browser.close();
}
server.close();

if (!live.length) {
  writeFileSync(join(out, 'two-column-geometry.json'), JSON.stringify(results, null, 1));
  if (baselineFile) {
    const base = JSON.parse(readFileSync(baselineFile, 'utf8'));
    for (const engine of Object.keys(results)) {
      for (const [k, g] of Object.entries(results[engine])) {
        const b = base[engine]?.[k];
        if (!check(!!b, `${engine} ${k}: no baseline`)) continue;
        const d = moved({ ...b, stage: b.scene }, { ...g, stage: g.scene });
        check(!d.length, `${engine} ${k}: differs from the baseline: ${d.join(', ')}`);
      }
    }
    console.log(`compared with ${baselineFile}`);
  }
} else {
  writeFileSync(join(out, 'measurements.json'), JSON.stringify(results, null, 1));
}
if (failures.length) {
  console.log(`FAIL ${failures.length}:`);
  for (const f of failures) console.log(`  ${f}`);
  process.exit(1);
}
console.log('PASS');
