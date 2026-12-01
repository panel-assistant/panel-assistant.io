import assert from 'node:assert/strict';
import {
  lstat,
  mkdtemp,
  mkdir,
  readdir,
  readFile,
  rm,
  stat,
  symlink,
  utimes,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import test from 'node:test';
import sharp from 'sharp';
import { generateScreenshots } from './generate.mjs';

test('published screenshots retain nested paths, pixels and animation while dropping metadata', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'screenshots-'));
  try {
    const source = join(temp, 'source');
    const output = join(temp, 'public');
    await mkdir(join(source, 'de'), { recursive: true });
    const png = await sharp({ create: { width: 3, height: 2, channels: 3, background: 'red' } })
      .withMetadata()
      .png()
      .toBuffer();
    await writeFile(join(source, 'de', 'screen.png'), png);
    // Two differently coloured frames, with non-default timing and looping.
    const pixels = Buffer.from([
      ...Array(6).fill([255, 0, 0]).flat(),
      ...Array(6).fill([0, 0, 255]).flat(),
    ]);
    const gif = await sharp(pixels, { raw: { width: 3, height: 4, channels: 3, pageHeight: 2 } })
      .gif({ delay: [120, 230], loop: 3, keepDuplicateFrames: true })
      .toBuffer();
    await writeFile(join(source, 'motion.gif'), gif);
    await generateScreenshots(source, output);
    const published = await readFile(join(output, 'de', 'screen.png'));
    const metadata = await sharp(published).metadata();
    assert.equal(metadata.width, 3);
    assert.equal(metadata.height, 2);
    assert.equal(metadata.exif, undefined);
    assert.equal(metadata.icc, undefined);
    assert.deepEqual(await sharp(published).raw().toBuffer(), await sharp(png).raw().toBuffer());
    const motion = await readFile(join(output, 'motion.gif'));
    const animation = await sharp(motion, { animated: true }).metadata();
    assert.equal(animation.width, 3);
    assert.equal(animation.pageHeight, 2);
    assert.equal(animation.pages, 2);
    assert.deepEqual(animation.delay, [120, 230]);
    assert.equal(animation.loop, 3);
    assert.deepEqual(
      await sharp(motion, { animated: true }).raw().toBuffer(),
      await sharp(gif, { animated: true }).raw().toBuffer(),
    );
    await generateScreenshots(source, output);
    assert.deepEqual(await readFile(join(output, 'motion.gif')), motion);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

// Every entry under root, directories marked with a trailing slash, files with their bytes.
async function tree(root) {
  const found = {};
  for (const entry of await readdir(root, { withFileTypes: true, recursive: true })) {
    const path = relative(root, join(entry.parentPath, entry.name));
    found[entry.isDirectory() ? `${path}/` : path] = entry.isDirectory()
      ? null
      : await readFile(join(root, path));
  }
  return found;
}

async function stamps(root) {
  const found = {};
  for (const path of Object.keys(await tree(root)).filter((path) => !path.endsWith('/'))) {
    const { mtimeMs, ino } = await stat(join(root, path));
    found[path] = { mtimeMs, ino };
  }
  return found;
}

const colour = (background, width = 2) =>
  sharp({ create: { width, height: 2, channels: 3, background } })
    .png()
    .toBuffer();

test('a rebuild encodes only changed sources and matches a clean build', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'screenshots-'));
  try {
    const source = join(temp, 'source');
    const output = join(temp, 'public');
    await mkdir(join(source, 'de'), { recursive: true });
    await mkdir(join(source, 'es'), { recursive: true });
    await writeFile(join(source, 'de', 'screen.png'), await colour('red'));
    await writeFile(join(source, 'es', 'only.png'), await colour('green'));
    await writeFile(join(source, 'kept.png'), await colour('blue'));
    await writeFile(join(source, 'replaced.png'), await colour('white'));
    await writeFile(join(source, 'resized.png'), await colour('cyan'));
    await writeFile(
      join(source, 'motion.webp'),
      await sharp({ create: { width: 2, height: 2, channels: 3, background: 'black' } })
        .webp()
        .toBuffer(),
    );
    const past = new Date(Date.now() - 86_400_000);
    await utimes(join(source, 'replaced.png'), past, past);
    await utimes(join(source, 'resized.png'), past, past);

    const first = await generateScreenshots(source, output);
    assert.deepEqual(first.encoded.sort(), [
      'de/screen.png',
      'es/only.png',
      'kept.png',
      'motion.webp',
      'replaced.png',
      'resized.png',
    ]);

    // Unchanged sources: nothing is encoded and no published file is rewritten.
    const before = await stamps(output);
    assert.deepEqual(await generateScreenshots(source, output), { encoded: [], removed: [] });
    assert.deepEqual(await stamps(output), before);

    // Change, add, remove, replace with an older file, add a non-image, and leave stray outputs.
    const future = new Date(Date.now() + 86_400_000);
    await writeFile(join(source, 'de', 'screen.png'), await colour('yellow', 3));
    await utimes(join(source, 'de', 'screen.png'), future, future);
    await mkdir(join(source, 'fr'));
    await writeFile(join(source, 'fr', 'new.png'), await colour('purple'));
    await rm(join(source, 'es', 'only.png'));
    await rm(join(source, 'motion.webp'));
    const older = new Date(past.getTime() - 86_400_000);
    // Same byte size as the file it replaces, so only the mtime tells them apart.
    const replacement = await colour('gray');
    assert.equal(replacement.length, (await readFile(join(source, 'replaced.png'))).length);
    await writeFile(join(source, 'replaced.png'), replacement);
    await utimes(join(source, 'replaced.png'), older, older);
    // Same mtime as before (a coarse-clock filesystem edit), so only the size tells them apart.
    const resized = await colour('cyan', 40);
    assert.notEqual(resized.length, (await readFile(join(source, 'resized.png'))).length);
    await writeFile(join(source, 'resized.png'), resized);
    await utimes(join(source, 'resized.png'), past, past);
    await writeFile(join(source, 'notes.txt'), 'not an image');
    await writeFile(join(output, 'stray.png'), 'stray');
    await writeFile(join(output, '.partial-1-kept.png'), 'interrupted');

    const third = await generateScreenshots(source, output);
    assert.deepEqual(third.encoded.sort(), [
      'de/screen.png',
      'fr/new.png',
      'replaced.png',
      'resized.png',
    ]);
    const clean = join(temp, 'clean');
    await generateScreenshots(source, clean);
    assert.deepEqual(await tree(output), await tree(clean));
    assert.equal((await stamps(output))['kept.png'].ino, before['kept.png'].ino);

    // Changed encoder settings (a different manifest stamp) re-encode everything.
    const manifestPath = `${output}.manifest.json`;
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
    await writeFile(manifestPath, JSON.stringify({ ...manifest, settings: 'older encoder' }));
    const fourth = await generateScreenshots(source, output);
    assert.deepEqual(fourth.encoded.sort(), [
      'de/screen.png',
      'fr/new.png',
      'kept.png',
      'replaced.png',
      'resized.png',
    ]);
    assert.deepEqual(await tree(output), await tree(clean));
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

test('a missing source directory fails and leaves published screenshots alone', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'screenshots-'));
  try {
    const source = join(temp, 'source');
    const output = join(temp, 'public');
    await mkdir(source);
    await writeFile(join(source, 'kept.png'), await colour('blue'));
    await generateScreenshots(source, output);
    const published = await tree(output);
    await rm(source, { recursive: true });
    await assert.rejects(generateScreenshots(source, output), { code: 'ENOENT' });
    assert.deepEqual(await tree(output), published);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

test('file and directory swaps, inherited key names and maximum-length names match a clean build', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'screenshots-'));
  try {
    const source = join(temp, 'source');
    const output = join(temp, 'public');
    const longest = `${'a'.repeat(251)}.png`; // 255 bytes, the usual file name limit
    await mkdir(join(source, 'was-dir.png'), { recursive: true });
    await writeFile(join(source, 'was-dir.png', 'child.png'), await colour('red'));
    await writeFile(join(source, 'was-file.png'), await colour('blue'));
    await writeFile(join(source, longest), await colour('green'));
    await generateScreenshots(source, output);

    // was-file.png becomes a directory holding an image, was-dir.png becomes a file.
    await rm(join(source, 'was-file.png'));
    await mkdir(join(source, 'was-file.png'));
    await writeFile(join(source, 'was-file.png', 'child.png'), await colour('white'));
    await rm(join(source, 'was-dir.png'), { recursive: true });
    await writeFile(join(source, 'was-dir.png'), await colour('gray'));
    // Stray outputs named like inherited object properties are orphans too.
    for (const name of ['__proto__', 'constructor', 'toString', 'hasOwnProperty'])
      await writeFile(join(output, name), 'stray');

    const result = await generateScreenshots(source, output);
    assert.deepEqual(result.encoded.sort(), ['was-dir.png', 'was-file.png/child.png']);
    const clean = join(temp, 'clean');
    await generateScreenshots(source, clean);
    assert.deepEqual(await tree(output), await tree(clean));
    assert.ok(Object.hasOwn(await tree(output), longest));
    assert.deepEqual((await generateScreenshots(source, output)).encoded, []);
    assert.deepEqual(await readdir(temp), [
      'clean',
      'clean.manifest.json',
      'public',
      'public.manifest.json',
      'source',
    ]);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

test('cleanup never follows a symbolic link out of the generated tree', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'screenshots-'));
  try {
    const source = join(temp, 'source');
    const output = join(temp, 'public');
    const elsewhere = join(temp, 'elsewhere');
    const nested = join(temp, 'nested');
    await mkdir(source);
    await mkdir(elsewhere);
    await mkdir(nested);
    await writeFile(join(source, 'kept.png'), await colour('blue'));
    await writeFile(join(elsewhere, 'unrelated.txt'), 'keep me');
    await writeFile(join(nested, 'unrelated.txt'), 'keep me too');
    await symlink(elsewhere, output);
    await generateScreenshots(source, output);
    await symlink(nested, join(output, 'linked'));
    // A link standing at a current output's own path is replaced by the encoded image, not served.
    await writeFile(join(nested, 'wrong.png'), await colour('red'));
    await rm(join(output, 'kept.png'));
    await symlink(join(nested, 'wrong.png'), join(output, 'kept.png'));
    assert.deepEqual((await generateScreenshots(source, output)).encoded, ['kept.png']);
    assert.ok((await lstat(join(output, 'kept.png'))).isFile());

    assert.deepEqual(await readdir(elsewhere), ['unrelated.txt']);
    assert.deepEqual((await readdir(nested)).sort(), ['unrelated.txt', 'wrong.png']);
    assert.ok((await lstat(output)).isDirectory());
    const clean = join(temp, 'clean');
    await generateScreenshots(source, clean);
    assert.deepEqual(await tree(output), await tree(clean));
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

test('simultaneous runs sharing one output all succeed and match a clean build', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'screenshots-'));
  try {
    const source = join(temp, 'source');
    const output = join(temp, 'public');
    await mkdir(join(source, 'de'), { recursive: true });
    await writeFile(join(source, 'kept.png'), await colour('blue'));
    await writeFile(join(source, 'de', 'screen.png'), await colour('red'));
    const clean = join(temp, 'clean');
    await generateScreenshots(source, clean);
    for (let round = 0; round < 10; round++) {
      // Orphans of every kind, and one output missing, so each run both sweeps and encodes.
      await mkdir(join(output, 'orphan', 'deeper'), { recursive: true });
      await mkdir(join(output, 'empty'), { recursive: true });
      await writeFile(join(output, 'orphan', 'deeper', 'old.png'), 'old');
      await writeFile(join(output, 'stray.png'), 'stray');
      await rm(join(output, 'de'), { recursive: true, force: true });
      await Promise.all(Array.from({ length: 4 }, () => generateScreenshots(source, output)));
      assert.deepEqual(await tree(output), await tree(clean));
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});
