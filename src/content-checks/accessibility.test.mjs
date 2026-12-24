// One page of each kind in light and dark against WCAG 2.2 level A and AA: text contrast, names on controls and touch
// target size, as axe-core measures them. Runs over the built dist/, so run it after `npm run build`.
// CHROME may name the Chromium binary.
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const AXE = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const RULES = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const PAGES = [
  '/',
  '/de/',
  '/404.html',
  '/install/installing-ha-paneld/',
  '/install/supported-panels/',
  '/manage/troubleshooting/',
  '/hardware/',
  '/hardware/panels/sonoff/nspanel-pro-86p/',
  '/reference/api/',
  '/reference/settings/',
];
const TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};

const server = createServer((request, response) => {
  let file = join(dist, decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
  if (file.endsWith('/')) file += 'index.html';
  if (!existsSync(file)) return response.writeHead(404).end();
  response.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
  response.end(readFileSync(file));
});
await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({
  executablePath: [process.env.CHROME, '/usr/bin/google-chrome', '/usr/bin/chromium'].find(
    (file) => file && existsSync(file),
  ),
  args: ['--no-sandbox'],
});
after(async () => {
  await browser.close();
  server.close();
});

/** The page's failures, one line per rule, element and measured value. */
async function failures(path, theme, prepare) {
  // Reduced motion stops a transition from being measured half way through its colours.
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    colorScheme: theme,
    reducedMotion: 'reduce',
  });
  try {
    await page.route('**/*', (route) =>
      route.request().url().startsWith(origin) ? route.continue() : route.abort(),
    );
    await page.goto(origin + path, { waitUntil: 'load' });
    if (prepare) await page.evaluate(prepare);
    await page.evaluate(AXE);
    // The search button also shows its shortcut keys, which aria-keyshortcuts already announces.
    await page.evaluate(() => document.querySelector('[data-open-modal] kbd')?.remove());
    return await page.evaluate(async (runOnly) => {
      // The hero draws a Home Assistant dashboard in its own colours; it is a picture, not something to read.
      const { violations } = await axe.run(
        { exclude: ['.scene [role=img]'] },
        { runOnly, resultTypes: ['violations'] },
      );
      return violations.flatMap((rule) =>
        rule.nodes.map((node) => {
          const seen = node.any[0]?.data;
          const measured = seen?.contrastRatio
            ? ` ${seen.contrastRatio}:1, ${seen.fgColor} on ${seen.bgColor}`
            : '';
          return `${rule.id} ${node.target.flat().join(' ')}${measured}`;
        }),
      );
    }, RULES);
  } finally {
    await page.close();
  }
}

for (const path of PAGES) {
  test(`${path} meets WCAG 2.2 AA in light and dark`, { timeout: 60_000 }, async () => {
    const html = await (await fetch(origin + path)).text();
    assert.ok(
      !html.includes('http-equiv="refresh"'),
      `${path} redirects; list the page it leads to`,
    );
    const [light, dark] = await Promise.all(['light', 'dark'].map((t) => failures(path, t)));
    assert.deepEqual({ light, dark }, { light: [], dark: [] });
  });
}

test('the check fails on faint text and an unnamed control', { timeout: 60_000 }, async () => {
  const found = await failures('/404.html', 'light', () => {
    document.body.insertAdjacentHTML(
      'beforeend',
      '<p id="t-faint" style="color:#999;background:#fff">Faint text</p><select id="t-unnamed"><option>One</option></select>',
    );
  });
  for (const expected of ['color-contrast #t-faint', 'select-name #t-unnamed']) {
    assert.ok(
      found.some((line) => line.startsWith(expected)),
      `${expected} is reported: ${found.join('; ')}`,
    );
  }
});
