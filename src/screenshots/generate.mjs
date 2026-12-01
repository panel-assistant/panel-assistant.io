// Publish tracked screenshots at stable paths through the website's normal build.
// Encodes only sources whose output is missing or whose source or encoder settings changed since
// the last run, and removes outputs whose source is gone, so the result matches a clean full build.
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, rename, rm, rmdir, stat, writeFile } from 'node:fs/promises';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const IMAGE = /^\.(png|gif|webp|jpe?g)$/i;
// Sharp strips metadata by default; animated input keeps every frame and its timing.
const ENCODER = {
  input: { animated: true },
  gif: { keepDuplicateFrames: true, interFrameMaxError: 0, interPaletteMaxError: 0 },
  webp: { lossless: true },
};
const SETTINGS = createHash('sha256')
  .update(
    JSON.stringify({
      encoder: ENCODER,
      libraries: sharp.versions, // includes sharp's own version
    }),
  )
  .digest('hex');

async function encode(from, to) {
  const image = sharp(from, ENCODER.input);
  if (/\.gif$/i.test(to)) image.gif(ENCODER.gif);
  if (/\.webp$/i.test(to)) image.webp(ENCODER.webp);
  // Sharp picks the format from the extension, so the temporary name keeps it; the rename means an
  // interrupted build never leaves a truncated file at the published path.
  const temporary = join(dirname(to), `.partial-${process.pid}-${basename(to)}`);
  await image.toFile(temporary);
  await rename(temporary, to);
}

async function list(root, relative = '') {
  const found = [];
  for (const entry of await readdir(join(root, relative), { withFileTypes: true })) {
    const path = join(relative, entry.name);
    if (entry.isDirectory()) found.push({ path, directory: true }, ...(await list(root, path)));
    else found.push({ path, directory: false });
  }
  return found;
}

const PUBLIC = resolve(fileURLToPath(new URL('../../public/screenshots/', import.meta.url)));
// The manifest stays out of public/, so it is never published; .astro/ is per checkout and ignored.
const MANIFEST = fileURLToPath(new URL('../../.astro/screenshots-manifest.json', import.meta.url));

export async function generateScreenshots(
  source = fileURLToPath(new URL('../assets/screenshots/', import.meta.url)),
  output = PUBLIC,
  manifestPath = resolve(output) === PUBLIC ? MANIFEST : `${resolve(output)}.manifest.json`,
) {
  let previous = {};
  try {
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
    if (manifest.settings === SETTINGS && manifest.output === resolve(output))
      previous = manifest.sources;
  } catch {
    // No usable manifest: every output is re-encoded.
  }

  const sources = {};
  const encoded = [];
  for (const { path, directory } of await list(source)) {
    if (directory || !IMAGE.test(extname(path))) continue;
    const { size, mtimeMs } = await stat(join(source, path));
    sources[path] = { size, mtimeMs };
    const target = join(output, path);
    const known = previous[path];
    const present = await stat(target).then(
      (info) => info.isFile(),
      () => false,
    );
    if (present && known && known.size === size && known.mtimeMs === mtimeMs) continue;
    await rm(target, { recursive: true, force: true });
    await mkdir(dirname(target), { recursive: true });
    await encode(join(source, path), target);
    encoded.push(path);
  }

  // Anything in the output that is not the output of a current source goes, deepest first so
  // emptied directories can be removed after their contents.
  const removed = [];
  // A missing source directory throws above; a missing output directory just has nothing to sweep.
  await mkdir(output, { recursive: true });
  for (const { path, directory } of (await list(output)).reverse()) {
    if (directory) {
      if ((await readdir(join(output, path))).length === 0) {
        await rmdir(join(output, path));
        removed.push(`${path}/`);
      }
    } else if (!(path in sources)) {
      await rm(join(output, path), { force: true });
      removed.push(path);
    }
  }

  await mkdir(dirname(manifestPath), { recursive: true });
  await writeFile(
    manifestPath,
    `${JSON.stringify({ settings: SETTINGS, output: resolve(output), sources }, null, 2)}\n`,
  );
  return { encoded, removed };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { encoded, removed } = await generateScreenshots();
  console.log(`screenshots: ${encoded.length} encoded, ${removed.length} removed`);
}
