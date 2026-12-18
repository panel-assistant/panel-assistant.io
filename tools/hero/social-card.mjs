// Cuts the picture that link previews show for every page (og:image in src/components/Head.astro)
// from the first live hero candidate's light desktop poster: a real frame of the home page film,
// cropped from the centre to the 1200 x 630 that link cards use, as a JPEG because some preview
// fetchers still refuse WebP. Run by tools/hero/import.mjs, or alone after changing which
// candidate is first in src/hero/variants.json:
//   node tools/hero/social-card.mjs
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { SOCIAL_CARD } from '../../src/hero/social-card.mjs';

export async function writeSocialCard(root) {
  const variants = JSON.parse(readFileSync(join(root, 'src/hero/variants.json'), 'utf8'));
  const media = JSON.parse(readFileSync(join(root, 'src/hero/media.json'), 'utf8'));
  const id = variants.live[0] ?? Object.keys(media)[0];
  const poster = media[id]?.desktop?.light.posters.at(-1);
  if (!poster) throw new Error('No imported desktop poster to cut the link-preview card from.');
  const { width, height } = SOCIAL_CARD;
  await sharp(join(root, 'public', poster.src))
    .resize({ width, height, fit: 'cover', position: 'centre' })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(join(root, 'public', SOCIAL_CARD.src));
  return id;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
  console.log(`wrote public${SOCIAL_CARD.src} from candidate ${await writeSocialCard(root)}`);
}
