import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import worker from './image-admin.js';

const ORIGIN = 'https://review.example';
const TOKEN = 'github-publication-test-token';
const originalFetch = globalThis.fetch;
beforeEach(() => {
  globalThis.fetch = async (url, options) => {
    assert.equal(new URL(url).origin, 'https://api.github.com', 'No external test requests');
    assert.equal(options.headers.authorization, `Bearer ${TOKEN}`);
    return Response.json(
      new URL(url).pathname === '/user'
        ? { id: 42, login: 'maintainer' }
        : { permissions: { push: true } },
    );
  };
});
afterEach(() => {
  globalThis.fetch = originalFetch;
});
const CURRENT = 'published-images/current.json';
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');

// Exercise the authenticated production handler with R2 conditional writes and exact bytes.
class Bucket {
  objects = new Map();
  serial = 0;
  beforePut;
  reads = [];
  operations = 0;
  async put(key, value, options = {}) {
    this.operations++;
    if (this.beforePut) await this.beforePut(key, value, options);
    const previous = this.objects.get(key);
    if (options.onlyIf?.etagMatches && previous?.etag !== options.onlyIf.etagMatches) return null;
    if (options.onlyIf?.etagDoesNotMatch === '*' && previous) return null;
    const bytes = typeof value === 'string' ? Buffer.from(value) : Buffer.from(value);
    const stored = { bytes, size: bytes.length, etag: String(++this.serial), ...options };
    this.objects.set(key, stored);
    return { etag: stored.etag };
  }
  async delete(key) {
    this.objects.delete(key);
  }
  async head(key) {
    this.operations++;
    return this.objects.get(key) ?? null;
  }
  async get(key) {
    this.operations++;
    this.reads.push(key);
    const stored = this.objects.get(key);
    if (!stored) return null;
    return {
      ...stored,
      text: async () => stored.bytes.toString(),
      arrayBuffer: async () => Uint8Array.from(stored.bytes).buffer,
      body: new Response(stored.bytes).body,
    };
  }
}

const png = await sharp({
  create: { width: 120, height: 80, channels: 4, background: '#12345688' },
})
  .png()
  .toBuffer();
const webp = await sharp(png).webp().toBuffer();
// Real Chromium Canvas.toBlob('image/webp', .82), 120×80 transparent sRGB image.
const canvasWebp = Buffer.from(
  'UklGRlYCAABXRUJQVlA4WAoAAAAwAAAAdwAATwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIEAAAAAEHUMSICAAJ4f9+IaL/qStWUDggUAAAADAFAJ0BKngAUAA+YTCWSKQjIiEgyACADAlpAHYAAAyXFgH1S1jahzjKAe6m+jahzgAAAP735J//UREFJal/9fAFPJuO8TSh6gLSEAAAAAAA',
  'base64',
);
// Real WebKit Canvas PNG fallback: transparency, sRGB and significant-bit colour metadata.
const canvasPng = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAHgAAABQCAYAAADSm7GJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADYSURBVHic7dEBCcAgAADBuQpWMYuZjL0UQ3juEjz8mGufh6z3dgD/MjjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4DiD4wyOMzjO4LgPohgBxVKe3AsAAAAASUVORK5CYII=',
  'base64',
);
const source = {
  page: 'http://vendor.example/product',
  url: 'https://private.example/original?token=private',
  licence: 'Private permission evidence',
  notes: 'PRIVATE OPERATOR NOTES',
  discovered: '2026-11-12',
};

function fixture() {
  const env = {
    IMAGE_STORE: new Bucket(),
    PUBLIC_IMAGES: new Bucket(),
  };
  let cookie;
  const send = (path, body, extra = {}) =>
    worker.fetch(
      new Request(`${ORIGIN}/images/api/${path}`, {
        method: body === undefined ? 'GET' : 'POST',
        headers: {
          ...(cookie ? { cookie } : {}),
          ...(body === undefined ? {} : { origin: ORIGIN, 'content-type': 'application/json' }),
          ...extra.headers,
        },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        ...extra,
      }),
      env,
    );
  const login = async () => {
    const response = await worker.fetch(
      new Request(`${ORIGIN}/images/session`, {
        method: 'POST',
        headers: { origin: ORIGIN, 'content-type': 'application/json' },
        body: JSON.stringify({ token: TOKEN, remember: false }),
      }),
      env,
    );
    assert.equal(response.status, 200);
    cookie = response.headers.get('set-cookie').split(';')[0];
  };
  const upload = async (id, derivative = webp, original = png) => {
    const form = new FormData();
    for (const [name, bytes] of [
      ['original', original],
      ['thumb', derivative],
      ['large', derivative],
    ])
      form.set(name, new Blob([bytes]), name);
    form.set('meta', JSON.stringify({ id, alt: `Panel ${id}`, credit: `Credit ${id}`, source }));
    const response = await worker.fetch(
      new Request(`${ORIGIN}/images/api/upload`, {
        method: 'POST',
        headers: { cookie, origin: ORIGIN },
        body: form,
      }),
      env,
    );
    assert.equal(response.status, 201, await response.clone().text());
    return response.json();
  };
  const uploadIcon = async (sha256, icon) => {
    const form = new FormData();
    form.set('sha256', sha256);
    form.set('icon', new Blob([icon]), 'icon.webp');
    const response = await worker.fetch(
      new Request(`${ORIGIN}/images/api/icon`, {
        method: 'POST',
        headers: { cookie, origin: ORIGIN },
        body: form,
      }),
      env,
    );
    assert.equal(response.status, 201, await response.clone().text());
    return (await response.json()).icon;
  };
  const save = async (library) => {
    const response = await send('library', library, { method: 'PUT' });
    assert.equal(response.status, 200, await response.clone().text());
    return response.json();
  };
  const prepare = async (derivative = webp, original = png) => {
    await login();
    const first = await upload('front', derivative, original),
      second = await upload('rear', derivative, original);
    return save({
      revision: null,
      models: [
        { id: 'vendor/panel', title: 'Panel', images: [second, first], heroImageId: first.id },
        { id: 'vendor/other', title: 'Other panel', images: [] },
      ],
    });
  };
  const publish = (library, publishedRevision = null, modelId = 'vendor/panel') =>
    send('publish', { modelId, draftRevision: library.revision, publishedRevision });
  return { env, send, login, upload, uploadIcon, save, prepare, publish };
}

test('selected publication preserves exact alpha renditions and exposes ordered credits without private masters or provenance', async () => {
  const f = fixture(),
    library = await f.prepare();
  assert.deepEqual(await (await f.send('publication')).json(), { revision: null, models: [] });
  const draftBefore = f.env.IMAGE_STORE.objects.get('library.json').bytes;
  f.env.IMAGE_STORE.reads.length = 0;
  const response = await f.publish(library);
  assert.equal(response.status, 200, await response.clone().text());
  const snapshot = await response.json(),
    model = snapshot.models[0];
  assert.equal(JSON.stringify(snapshot).includes(TOKEN), false);
  assert.deepEqual(
    snapshot.models.map((model) => model.id),
    ['vendor/panel'],
  );
  assert.deepEqual(
    model.images.map((image) => image.id),
    ['rear', 'front'],
  );
  assert.equal(model.heroImageId, 'front');
  assert.equal(model.draftRevision, library.revision);
  assert.equal(model.draftHash, sha(JSON.stringify(library.models[0])));
  assert.equal(model.images[0].credit, 'Credit rear');
  assert.equal(model.images[0].source, source.page);
  assert.equal(model.images[0].width, 120);
  assert.equal(model.images[0].height, 80);
  const key = `published-images/${sha(webp)}.webp`;
  assert.equal(model.images[0].thumb, `https://assets.panel-assistant.io/${key}`);
  assert.equal(model.images[0].large, model.images[0].thumb);
  assert.deepEqual(f.env.PUBLIC_IMAGES.objects.get(key).bytes, webp);
  assert.equal((await sharp(f.env.PUBLIC_IMAGES.objects.get(key).bytes).metadata()).hasAlpha, true);
  assert.equal(
    f.env.PUBLIC_IMAGES.objects.get(key).httpMetadata.cacheControl,
    'public, max-age=31536000, immutable',
  );
  assert.deepEqual(f.env.IMAGE_STORE.objects.get('library.json').bytes, draftBefore);
  assert.ok(f.env.IMAGE_STORE.reads.every((key) => !key.startsWith('originals/')));
  assert.ok(
    [...f.env.PUBLIC_IMAGES.objects.keys()].every((key) => key.startsWith('published-images/')),
  );
  const publicText = JSON.stringify(snapshot);
  for (const privateText of [
    'originals/',
    'derivatives/',
    'private.example',
    'PRIVATE OPERATOR NOTES',
    'Private permission evidence',
    '"history"',
    '"review"',
  ])
    assert.ok(!publicText.includes(privateText), privateText);
  assert.deepEqual(await (await f.send('publication')).json(), snapshot);
  assert.deepEqual(
    JSON.parse(
      f.env.PUBLIC_IMAGES.objects.get(`published-images/revisions/${snapshot.revision}.json`).bytes,
    ),
    snapshot,
  );
});

test('browser Canvas WebP colour profile and transparency survive publication with exact bytes', async () => {
  const f = fixture(),
    library = await f.prepare(canvasWebp);
  const response = await f.publish(library);
  assert.equal(response.status, 200, await response.clone().text());
  const snapshot = await response.json();
  const publicBytes = f.env.PUBLIC_IMAGES.objects.get(
    `published-images/${sha(canvasWebp)}.webp`,
  ).bytes;
  assert.deepEqual(publicBytes, canvasWebp);
  const decoded = await sharp(publicBytes).metadata();
  assert.equal(decoded.hasAlpha, true);
  assert.deepEqual(decoded.icc, (await sharp(canvasWebp).metadata()).icc);
  assert.equal(decoded.icc.length, 456);
  assert.equal(
    snapshot.models[0].images[0].large,
    `https://assets.panel-assistant.io/published-images/${sha(canvasWebp)}.webp`,
  );

  const derivative = f.env.IMAGE_STORE.objects.get(library.models[0].images[0].delivery.thumb);
  const profile = canvasWebp.subarray(30, 494);
  const variants = [
    Buffer.concat([canvasWebp.subarray(0, 494), profile, canvasWebp.subarray(494)]), // Duplicate profile.
    Buffer.concat([canvasWebp.subarray(0, 30), canvasWebp.subarray(494), profile]), // After frame.
    Buffer.concat([canvasWebp.subarray(0, 30), canvasWebp.subarray(494)]), // Missing flagged profile.
  ];
  const oversized = Buffer.alloc(256 * 1024 + 2);
  oversized.writeUInt32BE(oversized.length, 0);
  oversized.write('acsp', 36);
  const chunk = Buffer.alloc(8);
  chunk.write('ICCP');
  chunk.writeUInt32LE(oversized.length, 4);
  variants.push(
    Buffer.concat([canvasWebp.subarray(0, 30), chunk, oversized, canvasWebp.subarray(494)]),
  );
  for (const bytes of variants) {
    bytes.writeUInt32LE(bytes.length - 8, 4);
    derivative.bytes = bytes;
    derivative.size = bytes.length;
    derivative.customMetadata.sha256 = sha(bytes);
    assert.equal((await f.publish(library, snapshot.revision)).status, 400);
    assert.deepEqual(await (await f.send('publication')).json(), snapshot);
  }
});

test('PNG fallback previews publish exact transparent bytes and reject private PNG text and animation chunks', async () => {
  const f = fixture(),
    library = await f.prepare(canvasPng);
  const privateImage = library.models[0].images[0];
  assert.match(privateImage.delivery.thumb, /\/thumb\.png$/);
  assert.match(privateImage.delivery.large, /\/large\.png$/);
  const response = await f.publish(library);
  assert.equal(response.status, 200, await response.clone().text());
  const snapshot = await response.json();
  const publicKey = `published-images/${sha(canvasPng)}.png`;
  const publicObject = f.env.PUBLIC_IMAGES.objects.get(publicKey);
  assert.deepEqual(publicObject.bytes, canvasPng);
  assert.equal(publicObject.httpMetadata.contentType, 'image/png');
  assert.equal((await sharp(publicObject.bytes).metadata()).hasAlpha, true);
  assert.equal(
    snapshot.models[0].images[0].large,
    `https://assets.panel-assistant.io/${publicKey}`,
  );
  assert.ok(!JSON.stringify(snapshot).includes('originals/'));
  const derivative = f.env.IMAGE_STORE.objects.get(privateImage.delivery.thumb);
  for (const type of ['tEXt', 'iTXt', 'zTXt', 'eXIf', 'acTL']) {
    const chunk = Buffer.alloc(18);
    chunk.writeUInt32BE(6);
    chunk.write(type, 4);
    chunk.write('secret', 8);
    const bytes = Buffer.concat([canvasPng.subarray(0, 33), chunk, canvasPng.subarray(33)]);
    derivative.bytes = bytes;
    derivative.size = bytes.length;
    derivative.customMetadata.sha256 = sha(bytes);
    assert.equal((await f.publish(library, snapshot.revision)).status, 400);
    assert.deepEqual(await (await f.send('publication')).json(), snapshot);
  }
});

test('JPEG XL master stays private when its ordinary PNG previews are published', async () => {
  const original = Buffer.from(
    '/woTwUoICBAA9AErWZGCgsI9SwDnyq12CQpQ+3dK3quPeHfQwXCH4EloN/RpEo3rRQ/a1R8fD8aGY26+BJdHyP4hej1Ls9TX6bEOeejSE0fP/8VZSIH0jRtj8Loxbowx7u5CDAYACPTUAgAAdB54DsgdlRDt+Xb8KA5Y+EGAXcYoV9/uu8sYAA==',
    'base64',
  );
  const f = fixture(),
    library = await f.prepare(canvasPng, original);
  const master = library.models[0].images[0].original;
  assert.equal(master.extension, 'jxl');
  assert.deepEqual(f.env.IMAGE_STORE.objects.get(master.key).bytes, original);
  const response = await f.publish(library);
  assert.equal(response.status, 200, await response.clone().text());
  const snapshot = await response.json();
  assert.match(snapshot.models[0].images[0].thumb, /\.png$/);
  assert.match(snapshot.models[0].images[0].large, /\.png$/);
  assert.ok(!JSON.stringify(snapshot).includes('.jxl'));
  assert.ok(!JSON.stringify(snapshot).includes(master.sha256));
  assert.ok([...f.env.PUBLIC_IMAGES.objects.keys()].every((key) => !key.endsWith('.jxl')));
  assert.deepEqual(f.env.IMAGE_STORE.objects.get(master.key).bytes, original);
});

test('publishing another model preserves previous selections and an explicit empty list removes only the chosen gallery', async () => {
  const f = fixture(),
    library = await f.prepare();
  const first = await (await f.publish(library)).json();
  const second = await (await f.publish(library, first.revision, 'vendor/other')).json();
  assert.deepEqual(second.models[0], first.models[0]);
  const removed = structuredClone(library);
  removed.models[0].images = [];
  removed.models[0].heroImageId = null;
  const saved = await f.save(removed);
  const response = await f.publish(saved, second.revision);
  assert.equal(response.status, 200, await response.clone().text());
  const cleared = await response.json();
  assert.deepEqual(cleared.models[0].images, []);
  assert.equal(cleared.models[0].heroImageId, null);
  assert.deepEqual(cleared.models[1], second.models[1]);
  assert.ok(f.env.IMAGE_STORE.objects.has(library.models[0].images[0].original.key));
});

test('private canonical sources and their distinct renditions never cross the publication boundary', async () => {
  const f = fixture(),
    library = await f.prepare();
  const original = await f.upload('canonical-source', canvasPng, canvasPng);
  original.archiveOnly = true;
  original.alt = 'PRIVATE CANONICAL SOURCE CAPTION';
  original.credit = 'PRIVATE CANONICAL SOURCE CREDIT';
  original.source.page = 'https://private-source.example/canonical';
  library.models[0].images.splice(1, 0, original);
  const saved = await f.save(library);
  f.env.IMAGE_STORE.reads.length = 0;
  const response = await f.publish(saved);
  assert.equal(response.status, 200, await response.clone().text());
  const snapshot = await response.json();
  assert.deepEqual(
    snapshot.models[0].images.map((image) => image.id),
    ['rear', 'front'],
  );
  assert.equal(snapshot.models[0].heroImageId, 'front');
  const published = JSON.stringify(snapshot);
  for (const privateText of [original.id, original.alt, original.credit, original.source.page])
    assert.equal(published.includes(privateText), false, privateText);
  for (const key of Object.values(original.delivery))
    assert.equal(f.env.IMAGE_STORE.reads.includes(key), false, key);
  assert.equal(
    f.env.PUBLIC_IMAGES.objects.has(`published-images/${sha(canvasPng)}.png`),
    false,
    'the distinct private source rendition was never copied into public storage',
  );
  assert.deepEqual(f.env.IMAGE_STORE.objects.get(original.original.key).bytes, canvasPng);
  const reloaded = await (await f.send('library')).json();
  assert.equal(reloaded.models[0].images[1].archiveOnly, true);
});

test('a dark-background hero is published beside the hero and absent when unset', async () => {
  const f = fixture(),
    library = await f.prepare();
  const plain = await (await f.publish(library)).json();
  assert.equal('heroDarkImageId' in plain.models[0], false, 'older snapshots keep their shape');
  library.models[0].heroDarkImageId = 'rear';
  const saved = await f.save(library);
  const response = await f.publish(saved, plain.revision);
  assert.equal(response.status, 200, await response.clone().text());
  const snapshot = await response.json();
  assert.equal(snapshot.models[0].heroImageId, 'front');
  assert.equal(snapshot.models[0].heroDarkImageId, 'rear');
  // Publishing again over a snapshot that carries one works, and clearing it publishes.
  const reloaded = await (await f.send('library')).json();
  reloaded.models[0].heroDarkImageId = null;
  const again = await f.publish(await f.save(reloaded), snapshot.revision);
  assert.equal(again.status, 200, await again.clone().text());
  assert.equal((await again.json()).models[0].heroDarkImageId, null);
});

test('one image may be both the hero and the dark-background hero', async () => {
  const f = fixture(),
    library = await f.prepare();
  library.models[0].heroDarkImageId = library.models[0].heroImageId;
  const response = await f.publish(await f.save(library));
  assert.equal(response.status, 200, await response.clone().text());
  const model = (await response.json()).models[0];
  assert.equal(model.heroImageId, 'front');
  assert.equal(model.heroDarkImageId, 'front');
});

test('icon roles publish the square icon of their images only, and may share one image', async () => {
  const f = fixture(),
    library = await f.prepare();
  const square = await sharp({
    create: { width: 448, height: 448, channels: 4, background: '#0000' },
  })
    .webp()
    .toBuffer();
  const icon = await f.uploadIcon(library.models[0].images[1].original.sha256, square);
  // Both test images share one original, so both may carry its icon; only role holders publish it.
  library.models[0].images[0].delivery.icon = icon;
  library.models[0].images[1].delivery.icon = icon;
  library.models[0].iconImageId = 'front';
  library.models[0].iconDarkImageId = 'front';
  const response = await f.publish(await f.save(library));
  assert.equal(response.status, 200, await response.clone().text());
  const model = (await response.json()).models[0];
  assert.equal(model.iconImageId, 'front');
  assert.equal(model.iconDarkImageId, 'front');
  const [rear, front] = model.images;
  assert.equal(rear.icon, undefined, 'an image without an icon role publishes no icon');
  assert.match(
    front.icon,
    /^https:\/\/assets\.panel-assistant\.io\/published-images\/[0-9a-f]{64}\.webp$/,
  );
  const key = new URL(front.icon).pathname.slice(1);
  const published = await sharp(Buffer.from(f.env.PUBLIC_IMAGES.objects.get(key).bytes)).metadata();
  assert.deepEqual([published.width, published.height], [448, 448]);
});

test('publishing a source-only product clears its public gallery while retaining all private masters', async () => {
  const f = fixture(),
    library = await f.prepare();
  const active = await (await f.publish(library)).json();
  for (const image of library.models[0].images) image.archiveOnly = true;
  library.models[0].heroImageId = null;
  const saved = await f.save(library);
  f.env.IMAGE_STORE.reads.length = 0;
  const response = await f.publish(saved, active.revision);
  assert.equal(response.status, 200, await response.clone().text());
  const snapshot = await response.json();
  assert.deepEqual(snapshot.models[0].images, []);
  assert.equal(snapshot.models[0].heroImageId, null);
  assert.equal(
    f.env.IMAGE_STORE.reads.some((key) => key.startsWith('derivatives/')),
    false,
  );
  for (const image of saved.models[0].images)
    assert.deepEqual(f.env.IMAGE_STORE.objects.get(image.original.key).bytes, png);
  assert.equal((await (await f.send('library')).json()).models[0].images.length, 2);
});

test('private source masters do not consume the one hundred public image allowance', async () => {
  const f = fixture(),
    library = await f.prepare();
  const image = library.models[0].images[0];
  library.models[0].images = Array.from({ length: 200 }, (_, index) => ({
    ...image,
    id: `photo-${index}`,
    archiveOnly: index >= 100,
  }));
  library.models[0].heroImageId = 'photo-99';
  const saved = await f.save(library);
  const response = await f.publish(saved);
  assert.equal(response.status, 200, await response.clone().text());
  const snapshot = await response.json();
  assert.deepEqual(
    snapshot.models[0].images.map((image) => image.id),
    Array.from({ length: 100 }, (_, index) => `photo-${index}`),
  );
  assert.equal(snapshot.models[0].heroImageId, 'photo-99');
});

test('publication independently rejects malformed source flags', async () => {
  const f = fixture(),
    library = await f.prepare();
  for (const archiveOnly of [null, 0, 1, 'false', [], {}]) {
    const invalid = structuredClone(library);
    invalid.models[0].images[0].archiveOnly = archiveOnly;
    await f.env.IMAGE_STORE.put('library.json', JSON.stringify(invalid));
    const response = await f.publish(invalid);
    assert.equal(response.status, 400, JSON.stringify(archiveOnly));
    assert.equal(f.env.PUBLIC_IMAGES.objects.has(CURRENT), false);
  }
});

test('publication independently rejects a source-only hero', async () => {
  const f = fixture(),
    library = await f.prepare();
  const invalidHero = structuredClone(library);
  invalidHero.models[0].images.find(
    (image) => image.id === invalidHero.models[0].heroImageId,
  ).archiveOnly = true;
  await f.env.IMAGE_STORE.put('library.json', JSON.stringify(invalidHero));
  assert.equal((await f.publish(invalidHero)).status, 400);
  assert.equal(f.env.PUBLIC_IMAGES.objects.has(CURRENT), false);
});

test('stale draft/public revisions and requests without one explicit model cannot publish', async () => {
  const f = fixture(),
    library = await f.prepare();
  const first = await (await f.publish(library)).json();
  const before = f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes;
  for (const [body, status] of [
    [{ draftRevision: library.revision, publishedRevision: first.revision }, 400],
    [{ modelId: '*', draftRevision: library.revision, publishedRevision: first.revision }, 400],
    [
      {
        modelId: 'vendor/absent',
        draftRevision: library.revision,
        publishedRevision: first.revision,
      },
      404,
    ],
    [{ modelId: 'vendor/panel', draftRevision: 'stale', publishedRevision: first.revision }, 409],
    [{ modelId: 'vendor/panel', draftRevision: library.revision, publishedRevision: null }, 409],
  ])
    assert.equal((await f.send('publish', body)).status, status);
  assert.deepEqual(f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes, before);
});

test('one hundred images publish within the R2 request budget and larger batches preserve the active snapshot', async () => {
  const f = fixture(),
    library = await f.prepare();
  const image = library.models[0].images[0];
  library.models[0].images = Array.from({ length: 100 }, (_, index) => ({
    ...image,
    id: `photo-${index}`,
  }));
  library.models[0].heroImageId = 'photo-99';
  const saved = await f.save(library);
  f.env.IMAGE_STORE.operations = 0;
  f.env.PUBLIC_IMAGES.operations = 0;
  const response = await f.publish(saved);
  assert.equal(response.status, 200, await response.clone().text());
  const snapshot = await response.json();
  assert.equal(snapshot.models[0].images.length, 100);
  assert.equal(snapshot.models[0].heroImageId, 'photo-99');
  assert.ok(f.env.IMAGE_STORE.operations + f.env.PUBLIC_IMAGES.operations < 610);
  const before = f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes;
  saved.models[0].images.push({ ...image, id: 'photo-100' });
  const tooMany = await f.save(saved);
  assert.equal((await f.publish(tooMany, snapshot.revision)).status, 413);
  assert.deepEqual(f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes, before);
});

test('an intervening publication wins the activation CAS without being overwritten', async () => {
  const f = fixture(),
    library = await f.prepare();
  const first = await (await f.publish(library)).json();
  const winner = { ...first, revision: 'concurrent-publication' };
  f.env.PUBLIC_IMAGES.beforePut = async (key) => {
    if (key !== CURRENT) return;
    f.env.PUBLIC_IMAGES.beforePut = null;
    await f.env.PUBLIC_IMAGES.put(CURRENT, JSON.stringify(winner));
  };
  assert.equal((await f.publish(library, first.revision)).status, 409);
  assert.deepEqual(await (await f.send('publication')).json(), winner);
});

test('a selected model cannot activate a snapshot larger than the public reader accepts', async () => {
  const f = fixture(),
    library = await f.prepare();
  const first = await (await f.publish(library)).json();
  const example = first.models[0].images[0];
  for (let group = 0; group < 4; group++)
    first.models.push({
      id: `archive/model-${group}`,
      title: 'Previously published',
      images: Array.from({ length: 100 }, (_, index) => ({
        ...example,
        id: `archive-${group}-${index}`,
        credit: 'x'.repeat(4000),
      })),
    });
  const before = JSON.stringify(first);
  assert.ok(before.length < 2 * 1024 * 1024);
  await f.env.PUBLIC_IMAGES.put(CURRENT, before);
  library.models[0].images = Array.from({ length: 100 }, (_, index) => ({
    ...library.models[0].images[0],
    id: `expanded-${index}`,
    credit: 'y'.repeat(4000),
  }));
  library.models[0].heroImageId = null;
  const saved = await f.save(library);
  const histories = [...f.env.PUBLIC_IMAGES.objects.keys()].filter((key) =>
    key.startsWith('published-images/revisions/'),
  );
  const response = await f.publish(saved, first.revision);
  assert.equal(response.status, 413, await response.clone().text());
  assert.match((await response.json()).error, /2 MiB/);
  assert.equal(f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes.toString(), before);
  assert.deepEqual(
    [...f.env.PUBLIC_IMAGES.objects.keys()].filter((key) =>
      key.startsWith('published-images/revisions/'),
    ),
    histories,
  );
});

test('copy failures and draft changes during preparation leave the previous active publication untouched', async () => {
  const f = fixture(),
    library = await f.prepare();
  const first = await (await f.publish(library)).json();
  const before = f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes;
  f.env.PUBLIC_IMAGES.beforePut = async (key) => {
    if (key.endsWith('.webp')) throw new Error('simulated storage failure');
  };
  assert.equal((await f.publish(library, first.revision)).status, 500);
  assert.deepEqual(f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes, before);
  f.env.PUBLIC_IMAGES.beforePut = async (key) => {
    if (!key.endsWith('.webp')) return;
    f.env.PUBLIC_IMAGES.beforePut = null;
    await f.env.IMAGE_STORE.put(
      'library.json',
      JSON.stringify({ ...library, revision: 'newer-draft' }),
    );
  };
  assert.equal((await f.publish(library, first.revision)).status, 409);
  assert.deepEqual(f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes, before);
});

test('corrupt or private-metadata derivatives never activate, including preexisting mismatched public objects', async () => {
  const f = fixture(),
    library = await f.prepare();
  const first = await (await f.publish(library)).json();
  const before = f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes;
  const derivativeKey = library.models[0].images[0].delivery.thumb;
  const derivative = f.env.IMAGE_STORE.objects.get(derivativeKey);
  const originalBytes = derivative.bytes;
  derivative.bytes = Buffer.from('not an image');
  derivative.size = derivative.bytes.length;
  assert.equal((await f.publish(library, first.revision)).status, 400);
  assert.deepEqual(f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes, before);
  derivative.bytes = originalBytes;
  derivative.size = originalBytes.length;
  derivative.customMetadata.sha256 = '0'.repeat(64);
  assert.equal((await f.publish(library, first.revision)).status, 400);
  derivative.customMetadata.sha256 = sha(originalBytes);
  for (const type of ['EXIF', 'XMP ']) {
    const privateChunk = Buffer.concat([
      Buffer.from(type),
      Buffer.from([6, 0, 0, 0]),
      Buffer.from('secret'),
    ]);
    const metadataWebp = Buffer.concat([webp, privateChunk]);
    metadataWebp.writeUInt32LE(metadataWebp.length - 8, 4);
    derivative.bytes = metadataWebp;
    derivative.size = metadataWebp.length;
    derivative.customMetadata.sha256 = sha(metadataWebp);
    assert.equal(
      (await f.publish(library, first.revision)).status,
      400,
      `public derivatives must not contain private ${type} metadata`,
    );
    assert.deepEqual(f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes, before);
  }
  derivative.bytes = originalBytes;
  derivative.size = originalBytes.length;
  derivative.customMetadata.sha256 = sha(originalBytes);
  const publicKey = `published-images/${sha(webp)}.webp`;
  const publicObject = f.env.PUBLIC_IMAGES.objects.get(publicKey);
  for (const metadata of [
    { ...publicObject.httpMetadata, contentType: 'text/plain' },
    { ...publicObject.httpMetadata, cacheControl: 'no-store' },
  ]) {
    publicObject.httpMetadata = metadata;
    assert.equal((await f.publish(library, first.revision)).status, 409);
    assert.deepEqual(f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes, before);
  }
  await f.env.PUBLIC_IMAGES.put(publicKey, 'corrupt existing object');
  assert.equal((await f.publish(library, first.revision)).status, 409);
  assert.equal(
    f.env.PUBLIC_IMAGES.objects.get(publicKey).bytes.toString(),
    'corrupt existing object',
  );
  assert.deepEqual(f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes, before);
});

// The admin app posts through this, as its api() helper does.
const poster = (f) => async (body) => {
  const response = await f.send('publish', body);
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.message ?? data.error), response);
  return data;
};

test('several panels publish in one action, each by its own check, skipping one with nothing to publish', async () => {
  const { publicationState, publishPanels } = await import('../src/image-admin/publication.js');
  const f = fixture(),
    library = await f.prepare();
  const third = await f.upload('third');
  library.models.push({
    id: 'vendor/third',
    title: 'Third panel',
    images: [third],
    heroImageId: 'third',
  });
  const saved = await f.save(library);
  const first = await (await f.publish(saved)).json();
  const untouched = first.models.find((entry) => entry.id === 'vendor/panel');
  const states = (snapshot) =>
    saved.models.map((entry) =>
      publicationState(
        entry,
        snapshot.models.find((published) => published.id === entry.id),
      ),
    );
  assert.deepEqual(states(first), ['Published', 'Private sources only', 'Awaiting publication']);

  const result = await publishPanels(
    saved,
    first,
    ['vendor/panel', 'vendor/other', 'vendor/third'],
    poster(f),
  );
  assert.deepEqual(result.published, ['vendor/third']);
  assert.deepEqual(result.skipped, ['vendor/panel', 'vendor/other']);
  assert.equal(result.failed, undefined);
  const current = JSON.parse(f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes.toString());
  assert.deepEqual(result.snapshot, current);
  assert.deepEqual(
    current.models.find((entry) => entry.id === 'vendor/panel'),
    untouched,
    'a panel with nothing to publish is not republished',
  );
  assert.equal(
    current.models.some((entry) => entry.id === 'vendor/other'),
    false,
  );
  assert.deepEqual(states(current), ['Published', 'Private sources only', 'Published']);
});

test('a multi-panel publish stops at the first panel that fails its check and names the rest', async () => {
  const { publicationState, publishPanels } = await import('../src/image-admin/publication.js');
  const f = fixture(),
    library = await f.prepare();
  const broken = await f.upload('broken', canvasPng, canvasPng),
    last = await f.upload('last');
  library.models.push(
    { id: 'vendor/broken', title: 'Broken panel', images: [broken] },
    { id: 'vendor/last', title: 'Last panel', images: [last] },
  );
  const saved = await f.save(library);
  f.env.IMAGE_STORE.objects.delete(broken.delivery.large);
  const empty = { revision: null, models: [] };
  const result = await publishPanels(
    saved,
    empty,
    ['vendor/panel', 'vendor/broken', 'vendor/last'],
    poster(f),
  );
  assert.deepEqual(result.published, ['vendor/panel']);
  assert.equal(result.failed, 'vendor/broken');
  assert.match(result.error.message, /derivative is missing/);
  assert.deepEqual(result.remaining, ['vendor/last']);
  const current = JSON.parse(f.env.PUBLIC_IMAGES.objects.get(CURRENT).bytes.toString());
  assert.deepEqual(result.snapshot, current);
  assert.deepEqual(
    saved.models.map((entry) =>
      publicationState(
        entry,
        current.models.find((published) => published.id === entry.id),
      ),
    ),
    ['Published', 'Private sources only', 'Awaiting publication', 'Awaiting publication'],
  );
});

test('coverage lists a published panel with missing roles after its draft entry is removed', async () => {
  const { coveragePanels } = await import('../src/image-admin/publication.js');
  const f = fixture(),
    library = await f.prepare();
  const published = await (await f.publish(library)).json();
  // vendor/panel is live with a hero and no icon; the draft then drops it.
  const saved = await f.save({ revision: library.revision, models: [library.models[1]] });
  const snapshot = await (await f.send('publication')).json();
  assert.deepEqual(snapshot, published);
  const panels = coveragePanels(saved.models, snapshot);
  assert.deepEqual(
    panels.map(({ entry, missing, websiteOnly }) => [entry.id, missing, websiteOnly]),
    [
      ['vendor/other', ['heroImageId', 'heroDarkImageId', 'iconImageId', 'iconDarkImageId'], false],
      ['vendor/panel', ['heroDarkImageId', 'iconImageId', 'iconDarkImageId'], true],
    ],
  );
  // A draft entry is judged against its published entry too.
  const both = coveragePanels(library.models, snapshot);
  assert.deepEqual(
    both.map(({ entry, websiteOnly }) => [entry.id, websiteOnly]),
    [
      ['vendor/panel', false],
      ['vendor/other', false],
    ],
  );
});
