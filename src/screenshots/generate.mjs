// Publish tracked screenshots at stable paths through the website's normal build.
// Encodes only sources whose output is missing or whose source or encoder settings changed since
// the last run, and removes outputs whose source is gone, so the result matches a clean full build.
import { createHash } from 'node:crypto';
import {
  lstat,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rename,
  rm,
  rmdir,
  stat,
  writeFile,
} from 'node:fs/promises';
import { dirname, extname, join, resolve } from 'node:path';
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
  await image.toFile(to);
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
  let previous = new Map();
  try {
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
    if (manifest.settings === SETTINGS && manifest.output === resolve(output))
      previous = new Map(Object.entries(manifest.sources));
  } catch {
    // No usable manifest: every output is re-encoded.
  }

  // A missing source directory throws here, before anything published is touched.
  const sources = new Map();
  for (const { path, directory } of await list(source)) {
    if (directory || !IMAGE.test(extname(path))) continue;
    const { size, mtimeMs } = await stat(join(source, path));
    sources.set(path, { size, mtimeMs });
  }

  // Sweep first: anything that is not the output of a current source goes, so a
  // file left where a directory of outputs now belongs (or the reverse) is cleared before writing.
  // An output root that is not a real directory (a symbolic link, a file) is replaced, never
  // followed, so cleanup stays inside the generated tree, as the full rebuild's rm did.
  const removed = [];
  const root = await lstat(output).catch(() => null);
  if (root && !root.isDirectory()) await rm(output, { force: true });
  await mkdir(output, { recursive: true });
  // Depth first, so emptied directories go after their contents. Symbolic links are entries, never
  // followed.
  async function sweep(relative) {
    // A subdirectory another run removed fails here and is caught by the caller's entry.
    for (const entry of await readdir(join(output, relative), { withFileTypes: true })) {
      const path = join(relative, entry.name);
      try {
        if (entry.isDirectory()) {
          await sweep(path);
          if ((await readdir(join(output, path))).length === 0) {
            await rmdir(join(output, path));
            removed.push(`${path}/`);
          }
        } else if (!sources.has(path)) {
          await rm(join(output, path), { force: true });
          removed.push(path);
        }
      } catch (error) {
        // Another run sharing the output removed this orphan first, which is what we wanted.
        if (error.code !== 'ENOENT') throw error;
      }
    }
  }
  await sweep('');

  // Encode into this run's own scratch directory beside the manifest, under short names (sharp picks
  // the format from the extension), then rename into place: an interrupted run never leaves a
  // truncated file at a published path, and concurrent runs never touch each other's partial files.
  await mkdir(dirname(manifestPath), { recursive: true });
  const scratch = await mkdtemp(join(dirname(manifestPath), '.screenshots-'));
  const encoded = [];
  try {
    for (const [path, { size, mtimeMs }] of sources) {
      const target = join(output, path);
      const known = previous.get(path);
      const present = await lstat(target).then(
        (info) => info.isFile(),
        () => false,
      );
      if (present && known && known.size === size && known.mtimeMs === mtimeMs) continue;
      const temporary = join(scratch, `${encoded.length}${extname(path)}`);
      await encode(join(source, path), temporary);
      await mkdir(dirname(target), { recursive: true });
      await rename(temporary, target);
      encoded.push(path);
    }
    const temporary = join(scratch, 'manifest.json');
    await writeFile(
      temporary,
      `${JSON.stringify({ settings: SETTINGS, output: resolve(output), sources: Object.fromEntries(sources) }, null, 2)}\n`,
    );
    await rename(temporary, manifestPath);
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
  return { encoded, removed };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { encoded, removed } = await generateScreenshots();
  console.log(`screenshots: ${encoded.length} encoded, ${removed.length} removed`);
}
