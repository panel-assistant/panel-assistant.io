// Only this sanitized snapshot and verified web renditions cross the publication boundary.
export const PUBLICATION_KEY = 'published-images/current.json';
export const MAX_PUBLISH_IMAGES = 100;
const ASSET_ORIGIN = 'https://assets.panel-assistant.io';
const encoder = new TextEncoder();
const hashPattern = /^[a-f0-9]{64}$/;
const idPattern = /^[a-z0-9-]{1,100}$/;
const digest = async (bytes) =>
  [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))]
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');

export class PublicationError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}
const check = (condition, message, status) => {
  if (!condition) throw new PublicationError(message, status);
};

// The UI hashes the saved model with the same JSON.stringify + UTF-8 + SHA-256 recipe.
// heroImageId is the default hero (light backgrounds); heroDarkImageId is an optional hero for
// dark backgrounds. Readers that know only heroImageId keep working.
export const HERO_ROLES = ['heroImageId', 'heroDarkImageId'];
// The same pair for the square icon (iconImageId on light backgrounds, iconDarkImageId on dark).
// An icon-role image carries an `icon` derivative: a square of at most ICON_SIZE pixels.
export const ICON_ROLES = ['iconImageId', 'iconDarkImageId'];
export const ICON_SIZE = 512;
export const ROLES = [...HERO_ROLES, ...ICON_ROLES];
export const pictureRoles = (model) =>
  Object.fromEntries(
    ROLES.filter((role) => model[role] !== undefined).map((role) => [role, model[role]]),
  );
export const iconKey = (sha256) => new RegExp(`^derivatives/${sha256}/v1/icon\\.(webp|png)$`);
export const modelHash = (model) => digest(encoder.encode(JSON.stringify(model)));

export async function publicationObject(store) {
  check(store, 'Public image storage is not configured.', 503);
  const object = await store.get(PUBLICATION_KEY);
  if (!object) return { object: null, snapshot: { revision: null, models: [] } };
  const snapshot = JSON.parse(await object.text());
  check(
    typeof snapshot.revision === 'string' && Array.isArray(snapshot.models),
    'The published image snapshot is invalid.',
    503,
  );
  return { object, snapshot };
}

// Check the static container and dimensions; preserve colour profiles and alpha, reject EXIF/XMP.
function webpDimensions(bytes) {
  const ascii = (at, length) => String.fromCharCode(...bytes.subarray(at, at + length));
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  check(
    bytes.length >= 30 &&
      ascii(0, 4) === 'RIFF' &&
      ascii(8, 4) === 'WEBP' &&
      view.getUint32(4, true) + 8 === bytes.length,
    'Invalid public WebP container.',
  );
  let position = 12,
    frame,
    canvas,
    flags = 0,
    profile = false;
  while (position + 8 <= bytes.length) {
    const type = ascii(position, 4);
    const size = view.getUint32(position + 4, true);
    const at = position + 8;
    check(at + size + (size % 2) <= bytes.length, 'Truncated public WebP.');
    check(
      ['VP8X', 'ICCP', 'ALPH', 'VP8 ', 'VP8L'].includes(type),
      'Public WebP must be static and contain no EXIF/XMP metadata.',
    );
    if (type === 'VP8X') {
      check(position === 12 && size === 10 && !(bytes[at] & ~0x30), 'Invalid public WebP flags.');
      flags = bytes[at];
      canvas = {
        width: 1 + bytes[at + 4] + (bytes[at + 5] << 8) + (bytes[at + 6] << 16),
        height: 1 + bytes[at + 7] + (bytes[at + 8] << 8) + (bytes[at + 9] << 16),
      };
    } else if (type === 'ICCP') {
      check(
        canvas &&
          flags & 0x20 &&
          !profile &&
          !frame &&
          size >= 128 &&
          size <= 256 * 1024 &&
          view.getUint32(at, false) === size &&
          ascii(at + 36, 4) === 'acsp',
        'Invalid public WebP colour profile.',
      );
      profile = true;
    } else if (type === 'VP8 ' || type === 'VP8L') {
      check(!frame, 'Public WebP must have one frame.');
      if (type === 'VP8 ') {
        check(size >= 10 && ascii(at + 3, 3) === '\x9d\x01\x2a', 'Invalid public WebP frame.');
        frame = {
          width: view.getUint16(at + 6, true) & 0x3fff,
          height: view.getUint16(at + 8, true) & 0x3fff,
        };
      } else {
        check(size >= 5 && bytes[at] === 0x2f, 'Invalid lossless WebP frame.');
        const bits = view.getUint32(at + 1, true);
        check(bits >>> 29 === 0, 'Invalid lossless WebP version.');
        frame = { width: 1 + (bits & 0x3fff), height: 1 + ((bits >>> 14) & 0x3fff) };
      }
    }
    position = at + size + (size % 2);
  }
  check(
    position === bytes.length &&
      frame?.width > 0 &&
      frame?.height > 0 &&
      Boolean(flags & 0x20) === profile &&
      (!canvas || (canvas.width === frame.width && canvas.height === frame.height)),
    'Incomplete public WebP or inconsistent dimensions.',
  );
  return frame;
}

const PNG_DISPLAY_CHUNKS = [
  'IHDR',
  'PLTE',
  'tRNS',
  'IDAT',
  'IEND',
  'cHRM',
  'gAMA',
  'iCCP',
  'sRGB',
  'sBIT',
  'pHYs',
  'cICP',
  'mDCV',
  'cLLI',
];

function pngDimensions(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const ascii = (at, length) => String.fromCharCode(...bytes.subarray(at, at + length));
  check(bytes.length >= 45 && ascii(12, 4) === 'IHDR', 'Invalid public PNG container.');
  const width = view.getUint32(16),
    height = view.getUint32(20);
  const depths = { 0: [1, 2, 4, 8, 16], 2: [8, 16], 3: [1, 2, 4, 8], 4: [8, 16], 6: [8, 16] };
  check(
    width > 0 &&
      height > 0 &&
      depths[bytes[25]]?.includes(bytes[24]) &&
      bytes[26] === 0 &&
      bytes[27] === 0 &&
      bytes[28] <= 1,
    'Invalid public PNG header.',
  );
  let position = 8,
    data = false,
    palette = false;
  while (position + 12 <= bytes.length) {
    const length = view.getUint32(position),
      type = ascii(position + 4, 4);
    check(position + length + 12 <= bytes.length, 'Truncated public PNG.');
    check(
      PNG_DISPLAY_CHUNKS.includes(type),
      'Public PNG must be static and contain no EXIF/text metadata.',
    );
    if (type === 'IHDR') check(position === 8 && length === 13, 'Invalid public PNG header.');
    else if (type === 'IDAT') data = true;
    else if (type === 'IEND') {
      check(
        data && length === 0 && position + 12 === bytes.length && (bytes[25] !== 3 || palette),
        'Incomplete public PNG.',
      );
      return { width, height };
    } else {
      check(!data && length <= 256 * 1024, 'Invalid public PNG colour metadata.');
      if (type === 'PLTE') {
        check(
          !palette && length > 0 && length <= 768 && length % 3 === 0,
          'Invalid public PNG palette.',
        );
        palette = true;
      }
      if (type === 'tRNS') check(length > 0 && length <= 256, 'Invalid public PNG transparency.');
    }
    position += length + 12;
  }
  throw new PublicationError('Incomplete public PNG.');
}

// Browser canvas encoders may add metadata. Clean only display copies on the server;
// the private master remains byte-for-byte intact for subsequent editing.
export function sanitizeRendition(input) {
  const bytes = new Uint8Array(input);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const ascii = (at, length) => String.fromCharCode(...bytes.subarray(at, at + length));
  const chunks = [];
  let count = 0;
  if (bytes.length >= 8 && ascii(0, 8) === '\x89PNG\r\n\x1a\n') {
    chunks.push(bytes.subarray(0, 8));
    let position = 8;
    while (position + 12 <= bytes.length) {
      check(++count <= 4096, 'Too many PNG preview chunks.');
      const length = view.getUint32(position),
        type = ascii(position + 4, 4),
        end = position + length + 12;
      check(end <= bytes.length, 'Truncated PNG preview.');
      check(!['acTL', 'fcTL', 'fdAT'].includes(type), 'Image previews must be static.');
      if (PNG_DISPLAY_CHUNKS.includes(type)) chunks.push(bytes.subarray(position, end));
      else {
        check(/^[A-Za-z]{4}$/.test(type) && bytes[position + 4] & 32, 'Unknown PNG image chunk.');
      }
      position = end;
      if (type === 'IEND') break;
    }
    check(position === bytes.length, 'Incomplete PNG preview.');
  } else {
    check(
      bytes.length >= 30 &&
        ascii(0, 4) === 'RIFF' &&
        ascii(8, 4) === 'WEBP' &&
        view.getUint32(4, true) + 8 === bytes.length,
      'Invalid WebP preview container.',
    );
    chunks.push(bytes.subarray(0, 12));
    let position = 12;
    while (position + 8 <= bytes.length) {
      check(++count <= 4096, 'Too many WebP preview chunks.');
      const length = view.getUint32(position + 4, true),
        type = ascii(position, 4),
        end = position + 8 + length + (length % 2);
      check(end <= bytes.length, 'Truncated WebP preview.');
      if (!['EXIF', 'XMP '].includes(type)) {
        const chunk = bytes.subarray(position, end);
        if (type === 'VP8X' && length === 10) chunk[8] &= ~0x0c;
        chunks.push(chunk);
      }
      position = end;
    }
    check(position === bytes.length, 'Incomplete WebP preview.');
  }
  const clean = new Uint8Array(chunks.reduce((size, chunk) => size + chunk.length, 0));
  let at = 0;
  for (const chunk of chunks) {
    clean.set(chunk, at);
    at += chunk.length;
  }
  if (ascii(0, 4) === 'RIFF') new DataView(clean.buffer).setUint32(4, clean.length - 8, true);
  return { bytes: clean, ...renditionDetails(clean) };
}

export function renditionDetails(bytes) {
  const png =
    bytes.length >= 8 &&
    bytes[0] === 137 &&
    String.fromCharCode(...bytes.subarray(1, 8)) === 'PNG\r\n\x1a\n';
  return png
    ? { ...pngDimensions(bytes), extension: 'png' }
    : { ...webpDimensions(bytes), extension: 'webp' };
}

function sourcePage(value) {
  if (!value || value === 'unknown') return undefined;
  const url = new URL(value);
  check(
    ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password,
    'Invalid public source link.',
  );
  return url.href;
}

function validateModel(model) {
  check(
    typeof model.title === 'string' && model.title.trim() && model.title.length <= 300,
    'Invalid model title.',
  );
  check(
    Array.isArray(model.images) && model.images.length <= MAX_PUBLISH_IMAGES,
    `Publish at most ${MAX_PUBLISH_IMAGES} images per model.`,
    413,
  );
  const ids = new Set();
  for (const image of model.images) {
    check(
      image && typeof image.id === 'string' && idPattern.test(image.id) && !ids.has(image.id),
      'Invalid published image ID.',
    );
    ids.add(image.id);
    check(
      typeof image.alt === 'string' &&
        image.alt.trim() &&
        image.alt.length <= 2000 &&
        typeof image.credit === 'string' &&
        image.credit.length <= 4000,
      'Invalid published image text.',
    );
    check(
      hashPattern.test(image.original?.sha256 ?? '') &&
        Number.isSafeInteger(image.original.width) &&
        image.original.width > 0 &&
        Number.isSafeInteger(image.original.height) &&
        image.original.height > 0 &&
        ['thumb', 'large'].every((name) =>
          ['webp', 'png'].some(
            (extension) =>
              image.delivery?.[name] ===
              `derivatives/${image.original.sha256}/v1/${name}.${extension}`,
          ),
        ),
      'Invalid saved image identity.',
    );
    check(
      image.delivery.icon === undefined || iconKey(image.original.sha256).test(image.delivery.icon),
      'Invalid saved icon.',
    );
    sourcePage(image.source?.page);
  }
  for (const role of ROLES)
    check(
      model[role] === undefined ||
        model[role] === null ||
        (typeof model[role] === 'string' && ids.has(model[role])),
      'Hero and icon images must belong to this model.',
    );
  for (const role of ICON_ROLES)
    check(
      model[role] == null ||
        model.images.some((image) => image.id === model[role] && image.delivery.icon),
      'An icon image has no square icon.',
    );
  check(
    model.heroDarkImageId == null || model.heroImageId != null,
    'A dark-background hero needs a default hero.',
  );
  check(
    model.iconDarkImageId == null || model.iconImageId != null,
    'A dark-background icon needs a default icon.',
  );
}

async function copyDerivative(privateStore, publicStore, image, name) {
  const object = await privateStore.get(image.delivery[name]);
  check(
    object && object.size > 0 && object.size <= 5 * 1024 * 1024,
    'A saved derivative is missing or too large.',
  );
  const bytes = new Uint8Array(await object.arrayBuffer());
  const dimensions = renditionDetails(bytes);
  const contentType = `image/${dimensions.extension}`;
  const sha = await digest(bytes);
  check(
    object.size === bytes.length &&
      object.httpMetadata?.contentType === contentType &&
      object.customMetadata?.sha256 === sha &&
      object.customMetadata?.extension === dimensions.extension &&
      image.delivery[name].endsWith(`.${dimensions.extension}`) &&
      Number(object.customMetadata.width) === dimensions.width &&
      Number(object.customMetadata.height) === dimensions.height &&
      (name === 'icon'
        ? dimensions.width === dimensions.height && dimensions.width <= ICON_SIZE
        : Math.max(dimensions.width, dimensions.height) <= (name === 'thumb' ? 480 : 2400) &&
          Math.max(dimensions.width, dimensions.height) <=
            Math.max(image.original.width, image.original.height)) &&
      'A saved derivative does not match its verified metadata.',
  );
  const key = `published-images/${sha}.${dimensions.extension}`;
  const saved = await publicStore.put(key, bytes, {
    onlyIf: { etagDoesNotMatch: '*' },
    httpMetadata: {
      contentType,
      cacheControl: 'public, max-age=31536000, immutable',
    },
    customMetadata: { sha256: sha },
  });
  if (!saved) {
    const existing = await publicStore.get(key);
    check(
      existing &&
        existing.size === bytes.length &&
        existing.httpMetadata?.contentType === contentType &&
        existing.httpMetadata.cacheControl === 'public, max-age=31536000, immutable' &&
        (await digest(await existing.arrayBuffer())) === sha,
      'An immutable public rendition has inconsistent bytes or serving metadata.',
      409,
    );
  }
  return { url: `${ASSET_ORIGIN}/${key}`, ...dimensions };
}

export async function publishModel(input, privateStore, publicStore) {
  check(privateStore && publicStore, 'Image publication storage is not configured.', 503);
  check(
    input &&
      typeof input.modelId === 'string' &&
      /^[a-z0-9-]+\/[a-z0-9-]+$/.test(input.modelId) &&
      input.modelId.length <= 200,
    'Choose one model to publish.',
  );
  check(
    typeof input.draftRevision === 'string' &&
      input.draftRevision.length > 0 &&
      input.draftRevision.length <= 100,
    'Supply the saved draft revision.',
  );
  check(
    input.publishedRevision === null ||
      (typeof input.publishedRevision === 'string' &&
        input.publishedRevision.length > 0 &&
        input.publishedRevision.length <= 100),
    'Supply the current published revision.',
  );
  const libraryObject = await privateStore.get('library.json');
  check(libraryObject, 'Save a private draft before publishing.', 409);
  const library = JSON.parse(await libraryObject.text());
  check(
    library.revision === input.draftRevision,
    'The saved draft changed. Reload before publishing.',
    409,
  );
  const model = library.models?.find((model) => model.id === input.modelId);
  check(model, 'Model not found in the saved draft.', 404);
  check(Array.isArray(model.images), 'Invalid saved image list.');
  check(
    model.images.every(
      (image) =>
        image && (image.archiveOnly === undefined || typeof image.archiveOnly === 'boolean'),
    ),
    'Invalid source master status.',
  );
  const gallery = { ...model, images: model.images.filter((image) => !image.archiveOnly) };
  validateModel(gallery);
  const { object, snapshot } = await publicationObject(publicStore);
  check(
    snapshot.revision === input.publishedRevision,
    'Published images changed. Reload before publishing.',
    409,
  );
  const publishedModel = {
    id: model.id,
    title: model.title,
    draftRevision: library.revision,
    draftHash: await modelHash(model),
    ...pictureRoles(model),
    images: [],
  };
  // Only the (at most two) icon-role images publish their icon.
  const icons = new Set(ICON_ROLES.map((role) => model[role]).filter(Boolean));
  // Sequential processing keeps memory bounded to one derivative (at most 5 MiB) plus metadata.
  // At most 100 images and two icons use fewer than 620 R2 operations, including collisions.
  for (const image of gallery.images) {
    const thumb = await copyDerivative(privateStore, publicStore, image, 'thumb');
    const large = await copyDerivative(privateStore, publicStore, image, 'large');
    const icon = icons.has(image.id)
      ? await copyDerivative(privateStore, publicStore, image, 'icon')
      : null;
    const source = sourcePage(image.source?.page);
    publishedModel.images.push({
      id: image.id,
      alt: image.alt,
      credit: image.credit,
      ...(source ? { source } : {}),
      thumb: thumb.url,
      large: large.url,
      ...(icon ? { icon: icon.url } : {}),
      width: large.width,
      height: large.height,
    });
  }
  check(
    (await privateStore.head('library.json'))?.etag === libraryObject.etag,
    'The saved draft changed while preparing publication. Reload before publishing.',
    409,
  );
  const models = snapshot.models.map((existing) =>
    existing.id === model.id ? publishedModel : existing,
  );
  if (!models.some((existing) => existing.id === model.id)) models.push(publishedModel);
  const next = { revision: crypto.randomUUID(), publishedAt: new Date().toISOString(), models };
  const body = JSON.stringify(next);
  check(
    body.length <= 2 * 1024 * 1024,
    'Published image metadata exceeds the 2 MiB snapshot limit.',
    413,
  );
  const metadata = { httpMetadata: { contentType: 'application/json', cacheControl: 'no-store' } };
  const archived = await publicStore.put(`published-images/revisions/${next.revision}.json`, body, {
    ...metadata,
    onlyIf: { etagDoesNotMatch: '*' },
  });
  check(archived, 'Could not retain this publication revision.', 409);
  const activated = await publicStore.put(PUBLICATION_KEY, body, {
    ...metadata,
    onlyIf: object ? { etagMatches: object.etag } : { etagDoesNotMatch: '*' },
  });
  check(
    activated,
    'Published images changed while preparing publication. Reload before publishing.',
    409,
  );
  return next;
}
