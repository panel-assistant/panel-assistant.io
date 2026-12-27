// Copies the rendered hero candidates into the site: videos into public/hero/ under stable names,
// posters resized to WebP at the sizes the stage shows them, and src/hero/media.json, which the
// home page reads to know what exists and how big it is.
//
// Usage: node tools/hero/import.mjs <directory of rendered videos>
//
// For each candidate in src/hero/variants.json with source stem S, it reads, where present:
//   S-<theme>.mp4 and S-<theme>-poster.png              the desktop cut (16:9)
//   S-phone-<theme>.mp4 and S-phone-<theme>-poster.png  the phone cut (4:5)
// for both themes, dark and light. A cut is imported only when both themes are present.
// Running it again replaces the files of each cut it imports. Files of other candidates stay: the
// integration's README shows four of candidate a's posters by address.
import { copyFile, mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { format } from 'prettier';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const variants = JSON.parse(readFileSync(join(root, 'src/hero/variants.json'), 'utf8'));
const OUT = join(root, 'public/hero');
const MANIFEST = join(root, 'src/hero/media.json');
const THEMES = ['dark', 'light'];
// Poster widths in pixels: a 1x size at least as wide as the stage is shown (the desktop stage is
// up to about 1500 CSS pixels wide, the phone stage about 360) and a 2x size, capped at the source.
const CUTS = {
  desktop: { suffix: '', widths: [1600, 2400] },
  phone: { suffix: '-phone', widths: [540, 1080] },
};

const source = process.argv[2];
if (!source || !existsSync(source)) {
  console.error('Usage: node tools/hero/import.mjs <directory of rendered videos>');
  process.exit(2);
}

await mkdir(OUT, { recursive: true });

const manifest = {};
for (const [id, { source: stem }] of Object.entries(variants.candidates)) {
  for (const [cut, { suffix, widths }] of Object.entries(CUTS)) {
    const files = THEMES.map((theme) => ({
      theme,
      video: join(source, `${stem}${suffix}-${theme}.mp4`),
      poster: join(source, `${stem}${suffix}-${theme}-poster.png`),
    }));
    const missing = files.flatMap((f) => [f.video, f.poster]).filter((p) => !existsSync(p));
    if (missing.length) {
      console.log(
        `${id} ${cut}: skipped, missing ${missing.map((p) => p.slice(source.length + 1)).join(', ')}`,
      );
      continue;
    }
    const owned = new RegExp(`^${id}-${cut}-(dark|light)(-\\d+)?\\.(mp4|webp)$`);
    for (const name of await readdir(OUT)) if (owned.test(name)) await rm(join(OUT, name));
    const entry = {};
    for (const f of files) {
      const base = `${id}-${cut}-${f.theme}`;
      await copyFile(f.video, join(OUT, `${base}.mp4`));
      const meta = await sharp(f.poster).metadata();
      entry.width ??= meta.width;
      entry.height ??= meta.height;
      const posters = [];
      // Never upscale: a 2x size larger than the source becomes the source's own width.
      const sizes = [...new Set(widths.map((w) => Math.min(w, meta.width)))];
      for (const width of sizes) {
        const name = `${base}-${width}.webp`;
        await sharp(f.poster).resize({ width }).webp({ quality: 78 }).toFile(join(OUT, name));
        posters.push({ src: `/hero/${name}`, width });
      }
      const bytes = (await stat(join(OUT, `${base}.mp4`))).size;
      entry[f.theme] = { video: `/hero/${base}.mp4`, bytes, posters };
    }
    manifest[id] ??= {};
    manifest[id][cut] = entry;
    console.log(`${id} ${cut}: imported (${entry.width} x ${entry.height} poster)`);
  }
}

const text = await format(JSON.stringify(manifest), { parser: 'json' });
await writeFile(MANIFEST, text);
// The link-preview card is a crop of a poster written above, so it follows every import.
console.log(
  `wrote ${MANIFEST.slice(root.length + 1)} with ${Object.keys(manifest).length} candidate(s)`,
);
