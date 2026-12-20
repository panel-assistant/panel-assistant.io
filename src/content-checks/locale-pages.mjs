import { globSync } from 'tinyglobby';
import { locales } from '../locales.mjs';

const translations = Object.keys(locales).filter((key) => key !== 'root');
// Compare authored routes only. The shared 404 shell has no article text.
const files = globSync('**/[^_]*.{md,mdx}', {
  cwd: 'src/content/docs',
  ignore: ['404.md', 'release-notes.md', 'hardware/firmware/builds/**', 'reference/settings/**'],
});
const routes = new Set(files.map((file) => file.replace(/\.mdx?$/, '')));

for (const route of [...routes].sort()) {
  if (translations.includes(route.split('/')[0])) continue;
  const missing = translations.filter((locale) => !routes.has(`${locale}/${route}`));
  if (missing.length) console.warn(`Missing translations for ${route}: ${missing.join(', ')}`);
}
