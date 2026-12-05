// Publication state, image-role coverage and multi-panel publishing, kept free of the DOM so the
// Worker tests drive the same code the editor runs.
export const ROLES = ['heroImageId', 'heroDarkImageId', 'iconImageId', 'iconDarkImageId'];
// A panel needs a hero and an icon; a dark-background version of each is preferred.
export const REQUIRED_ROLES = ['heroImageId', 'iconImageId'];

// A dark id equal to its light id (older drafts and snapshots) is one image, so no dark version.
const LIGHT = { heroDarkImageId: 'heroImageId', iconDarkImageId: 'iconImageId' };
const lacks = (entry, role) => entry[role] == null || entry[role] === entry[LIGHT[role]];
// A role is missing when the draft lacks it or, for a published panel, the website lacks it.
export const missingRoles = (entry, published) =>
  ROLES.filter((role) => lacks(entry, role) || (published && lacks(published, role)));

// Every saved panel, judged against its published entry, then every published panel the draft no
// longer holds, so the website's gaps stay listed even after its draft entry is removed.
export function coveragePanels(models, snapshot) {
  const live = snapshot?.models ?? [];
  return [
    ...models.map((entry) => ({
      entry,
      missing: missingRoles(
        entry,
        live.find((published) => published.id === entry.id),
      ),
      websiteOnly: false,
    })),
    ...live
      .filter((published) => !models.some((entry) => entry.id === published.id))
      .map((entry) => ({ entry, missing: missingRoles(entry), websiteOnly: true })),
  ];
}

export function sourceUrl(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}

// Asset identity is immutable for saved image IDs. Uploading a replacement creates
// a new ID, so only gallery membership/order and these public fields can change.
function publicFields(entry, published = false) {
  return JSON.stringify({
    title: entry.title,
    hero: entry.heroImageId ?? null,
    heroDark: entry.heroDarkImageId ?? null,
    icon: entry.iconImageId ?? null,
    iconDark: entry.iconDarkImageId ?? null,
    images: entry.images
      .filter((image) => published || !image.archiveOnly)
      .map((image) => ({
        id: image.id,
        alt: image.alt,
        credit: image.credit,
        source: sourceUrl(published ? image.source : image.source?.page),
      })),
  });
}

// `saved` is the model in the saved draft, `published` its entry in the public snapshot.
export function publicationState(saved, published) {
  if (!published)
    return saved.images.some((image) => !image.archiveOnly)
      ? 'Awaiting publication'
      : 'Private sources only';
  return publicFields(saved) === publicFields(published, true)
    ? 'Published'
    : 'Awaiting publication';
}

// Publishes each chosen panel through its own per-model request and check, in order, skipping
// panels with nothing to publish. Stops at the first failure; earlier panels stay published.
export async function publishPanels(library, snapshot, ids, post) {
  const result = { snapshot, published: [], skipped: [], remaining: [] };
  for (const [index, id] of ids.entries()) {
    const saved = library.models.find((entry) => entry.id === id);
    const published = result.snapshot.models.find((entry) => entry.id === id);
    if (!saved || publicationState(saved, published) !== 'Awaiting publication') {
      result.skipped.push(id);
      continue;
    }
    try {
      const next = await post({
        modelId: id,
        draftRevision: library.revision,
        publishedRevision: result.snapshot.revision,
      });
      if (!next?.revision || !Array.isArray(next.models))
        throw new Error('The publication response was incomplete.');
      result.snapshot = next;
      result.published.push(id);
    } catch (error) {
      result.failed = id;
      result.error = error;
      result.remaining = ids.slice(index + 1);
      break;
    }
  }
  return result;
}
