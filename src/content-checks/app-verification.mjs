import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseFrontmatter } from 'astro/markdown';
import { compareVersions } from '../settings/extract.mjs';

export const APP_VERIFICATION_VERSION = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const MAX_RELEASES_BEHIND = 3;
// The same Markdown extensions and partial convention as the Starlight docs loader.
const DOC_PAGE = /^[^_.].*\.(?:markdown|mdown|mkdn|mkd|mdwn|md|mdx)$/;

export function checkAppVerification(docsDir, catalogue) {
  if (catalogue.schema !== 1 || !Array.isArray(catalogue.releases)) {
    throw new Error('Expected a v1 Android release catalogue');
  }
  const releases = new Set();
  for (const release of [catalogue.latest, ...catalogue.releases]) {
    if (release?.draft !== false || release.prerelease !== false) continue;
    const version = release.tag_name.replace(/^v/, '');
    if (APP_VERIFICATION_VERSION.test(version)) releases.add(version);
  }
  const latest = [...releases].sort(compareVersions).at(-1);
  const failures = [];
  for (const entry of readdirSync(docsDir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !DOC_PAGE.test(entry.name)) continue;
    const file = join(entry.parentPath, entry.name);
    const page = relative(docsDir, file);
    const { frontmatter } = parseFrontmatter(readFileSync(file, 'utf8'));
    if (!Object.hasOwn(frontmatter, 'verifiedAppVersion')) continue;

    const version = frontmatter.verifiedAppVersion;
    if (typeof version !== 'string' || !APP_VERIFICATION_VERSION.test(version)) {
      failures.push(
        `${page}: verifiedAppVersion must be a stable Android app version such as 1.0.3`,
      );
      continue;
    }
    const newer = [...releases].filter((release) => compareVersions(release, version) > 0).length;
    if (newer > MAX_RELEASES_BEHIND) {
      failures.push(
        `${page}: verifiedAppVersion ${version} is ${newer} stable releases behind ${latest} (maximum ${MAX_RELEASES_BEHIND}). Recheck the page's app behaviour before updating the stamp.`,
      );
    } else if (!releases.has(version)) {
      failures.push(
        `${page}: verifiedAppVersion ${version} is absent from the published stable Android releases (latest ${latest ?? 'unavailable'}).`,
      );
    }
  }
  if (failures.length > 0) throw new Error(failures.sort().join('\n'));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    checkAppVerification(
      fileURLToPath(new URL('../content/docs/', import.meta.url)),
      JSON.parse(readFileSync(new URL('../../public/releases/v1.json', import.meta.url), 'utf8')),
    );
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
