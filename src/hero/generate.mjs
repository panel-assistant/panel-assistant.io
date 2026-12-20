// Only the imported stage posters have a density suffix. Keep animated README art intact.
import { globSync } from 'tinyglobby';
import sharp from 'sharp';

for (const file of globSync('public/hero/*-{desktop,phone}-{dark,light}-[0-9]*.webp')) {
  await sharp(file)
    .avif({ quality: 55 })
    .toFile(file.replace(/\.webp$/, '.avif'));
}
