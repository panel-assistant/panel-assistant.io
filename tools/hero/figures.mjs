// Browser check of the home page's section pictures, in Chromium and WebKit, against a built dist/.
//
// Usage: node tools/hero/figures.mjs [--dist <dir>] [--engines chromium,webkit] [--out <dir>]
//
// Opens the English home page at five widths from 1280 down to 390 in both themes and checks, for every
// picture: exactly one theme's picture is shown and it is the theme asked for; it has loaded; a
// phone gets the phone cut and a laptop the desktop cut; its box is the same size before the file
// arrives as after, so nothing moves while it loads; it stays inside the page; the page does not
// scroll sideways; and the smallest type in the picture is no smaller than 11 CSS pixels as shown.
// It writes a screenshot of each picture to the output directory.
//
// Chromium is CHROME (default /usr/bin/chromium). WebKit is playwright-core's own build, found
// through PLAYWRIGHT_BROWSERS_PATH. Exits 1 on any failed check.
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, statSync } from 'node:fs';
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
const out = resolve(arg('out', join(root, '.astro/figures-check')));
mkdirSync(out, { recursive: true });

// The pictures the home page carries, in page order, with the smallest type each cut was drawn
// with, in the cut's own pixels (the files are rendered at twice the layout size).
const FIGURES = [
  { name: 'filter', small: { desktop: 13 * 2, phone: 27 * 2 } },
  { name: 'lineup', small: { desktop: 13 * 2, phone: 26 * 2 } },
  { name: 'race', small: { desktop: 15 * 2, phone: 27 * 2 }, href: '/manage/drag-race/' },
];
// The stacked cut is shown below 76rem (1216 px), so the sizes either side of that are checked too.
const VIEWPORTS = {
  laptop: [1280, 800],
  narrowLaptop: [1216, 800],
  tablet: [900, 1100],
  smallTablet: [700, 844],
  phone: [390, 844],
};
const DESKTOP_CUT_FROM = 1216;
const MIN_TYPE = 11;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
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
  res.writeHead(200, {
    'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
    'content-length': statSync(file).size,
  });
  createReadStream(file).pipe(res);
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const base = `http://127.0.0.1:${server.address().port}`;

const failures = [];
let passed = 0;
const check = (ok, where, what) => {
  if (ok) passed += 1;
  else failures.push(`${where}: ${what}`);
};

const launch = (engine) =>
  engine === 'chromium'
    ? chromium.launch({
        executablePath: process.env.CHROME ?? '/usr/bin/chromium',
        args: ['--no-sandbox'],
      })
    : webkit.launch();

// What the page shows for each picture, measured in the document.
const measure = () =>
  [...document.querySelectorAll('.home-figure')].map((figure) => {
    const shown = [...figure.querySelectorAll('picture')].filter(
      (p) => getComputedStyle(p).display !== 'none',
    );
    const img = shown[0]?.querySelector('img');
    const box = img?.getBoundingClientRect();
    return {
      shown: shown.length,
      theme: shown[0]?.classList.contains('light:sl-hidden') ? 'dark' : 'light',
      loaded: Boolean(img?.complete && img.naturalWidth),
      natural: img ? [img.naturalWidth, img.naturalHeight] : null,
      left: box ? box.left + scrollX : null,
      width: box?.width ?? null,
      height: box?.height ?? null,
      href: figure.querySelector('a.frame')?.getAttribute('href') ?? null,
    };
  });

for (const engine of engines) {
  const browser = await launch(engine);
  for (const [size, [width, height]] of Object.entries(VIEWPORTS)) {
    for (const theme of ['dark', 'light']) {
      const where = `${engine} ${size} ${theme}`;
      const context = await browser.newContext({ viewport: { width, height } });
      await context.addInitScript((t) => localStorage.setItem('starlight-theme', t), theme);

      // First with the picture files held back, to see the space the page keeps for them.
      const bare = await context.newPage();
      await bare.route(/\/_astro\/.*\.webp/, (route) => route.abort());
      await bare.goto(`${base}/`, { waitUntil: 'domcontentloaded' });
      const reserved = await bare.evaluate(measure);
      await bare.close();

      const page = await context.newPage();
      await page.goto(`${base}/`, { waitUntil: 'load' });
      const figures = page.locator('.home-figure');
      check((await figures.count()) === FIGURES.length, where, 'the number of pictures');
      for (let i = 0; i < FIGURES.length; i++) {
        await figures.nth(i).scrollIntoViewIfNeeded();
      }
      await page
        .waitForFunction(
          () =>
            [...document.querySelectorAll('.home-figure picture')]
              .filter((p) => getComputedStyle(p).display !== 'none')
              .every((p) => p.querySelector('img').complete && p.querySelector('img').naturalWidth),
          null,
          { timeout: 15000 },
        )
        .catch(() => {});
      const found = await page.evaluate(measure);
      const doc = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      check(doc.scroll <= doc.client, where, `sideways scroll ${doc.scroll} > ${doc.client}`);

      for (const [i, figure] of FIGURES.entries()) {
        const at = `${where} ${figure.name}`;
        const f = found[i];
        if (!f) {
          check(false, at, 'missing');
          continue;
        }
        check(f.shown === 1, at, `${f.shown} pictures shown`);
        check(f.theme === theme, at, `shows the ${f.theme} picture`);
        check(f.loaded, at, 'did not load');
        const wantCut = width < DESKTOP_CUT_FROM ? 'phone' : 'desktop';
        const tall = f.natural && f.natural[1] > f.natural[0];
        const cut = tall ? 'phone' : 'desktop';
        check(cut === wantCut, at, `got the ${cut} cut`);
        check(f.left >= 0 && f.left + f.width <= doc.client + 0.5, at, 'runs outside the page');
        const before = reserved[i];
        check(
          before &&
            Math.abs(before.height - f.height) <= 1 &&
            Math.abs(before.width - f.width) <= 1,
          at,
          `box ${before?.width}x${before?.height} before the file, ${f.width}x${f.height} after`,
        );
        // The file is twice the cut's layout width whichever size the browser fetched.
        const layoutWidth = wantCut === 'phone' ? 1440 : 2400;
        const type = (figure.small[wantCut] * f.width) / layoutWidth;
        check(type >= MIN_TYPE, at, `smallest type shows at ${type.toFixed(1)} px`);
        check((f.href ?? null) === (figure.href ?? null), at, `links to ${f.href}`);
        await figures
          .nth(i)
          .screenshot({ path: join(out, `${figure.name}-${engine}-${size}-${theme}.png`) });
      }
      await context.close();
    }
  }
  await browser.close();
}
server.close();

for (const line of failures) console.log(`FAIL ${line}`);
console.log(
  `${failures.length ? 'FAIL' : 'PASS'}: ${passed} checks passed, ${failures.length} failed`,
);
process.exit(failures.length ? 1 : 0);
