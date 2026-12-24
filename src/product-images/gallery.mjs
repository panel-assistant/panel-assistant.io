// Shared by the static pages and the public image Worker. All catalogue text is untrusted HTML.
const escape = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  );

function publicUrl(value) {
  if (typeof value !== 'string') return '';
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password
      ? url.href
      : '';
  } catch {
    return '';
  }
}

function images(model) {
  return (Array.isArray(model?.images) ? model.images : []).flatMap((image) => {
    if (!image || typeof image !== 'object') return [];
    const thumb = publicUrl(image.thumb);
    if (!thumb) return [];
    return [
      { ...image, thumb, large: publicUrl(image.large) || thumb, icon: publicUrl(image.icon) },
    ];
  });
}

function heroIndex(model, photos, role = 'heroImageId') {
  return typeof model?.[role] === 'string'
    ? photos.findIndex((photo) => photo.id === model[role])
    : -1;
}

/** Resolve a documentation entry to a real model, independently of its locale. */
export function panelIdentity(entryId) {
  const match = String(entryId ?? '')
    .replace(/^\/+|\/+$/g, '')
    .match(/^(?:([a-z]{2}(?:-[a-z0-9]+)*)\/)?hardware\/panels\/([a-z0-9-]+)\/([a-z0-9-]+)$/);
  if (!match || match[2] === 'index' || match[3] === 'index') return null;
  return { id: `${match[2]}/${match[3]}`, locale: match[1] || 'en' };
}

export function renderHero(model) {
  const photos = images(model);
  const index = heroIndex(model, photos);
  if (index < 0) return '';
  // An optional second hero for the dark theme; the CSS shows one of the two buttons.
  const dark = heroIndex(model, photos, 'heroDarkImageId');
  const button = (at, theme) => {
    const photo = photos[at];
    const load = theme === 'dark' ? 'loading="lazy"' : 'loading="eager" fetchpriority="high"';
    return `<button type="button" class="photo-hero${theme ? ` photo-hero-${theme}` : ''}" data-open-photo="${at}" aria-label="${escape(`View larger: ${photo.alt ?? ''}`)}"><img src="${escape(photo.large)}" alt="${escape(photo.alt)}" width="960" height="720" ${load} decoding="async"></button>`;
  };
  const buttons =
    dark < 0 || dark === index ? button(index) : button(index, 'light') + button(dark, 'dark');
  return `<figure class="product-hero not-content">${buttons}</figure>`;
}

export function renderGallery(model) {
  const photos = images(model);
  if (!photos.length) return '';
  const thumbnails = photos
    .map(
      (photo, index) =>
        `<li><button type="button" class="photo-thumb" data-open-photo="${index}" data-full-photo="${escape(photo.large)}" aria-label="${escape(`View larger: ${photo.alt ?? ''}`)}"><img src="${escape(photo.thumb)}" alt="${escape(photo.alt)}" loading="lazy" width="320" height="320"></button></li>`,
    )
    .join('');
  const credits = photos
    .map((photo, index) => {
      const source = publicUrl(photo.source);
      return `<p class="photo-viewer-credit" data-photo-credit="${index}"${index === 0 ? ' data-active' : ''}>${escape(photo.credit)}${source ? ` <a href="${escape(source)}">Image source</a>` : ''}</p>`;
    })
    .join('');
  const navigation = (direction, label, glyph) =>
    photos.length > 1
      ? `<button type="button" class="photo-viewer-nav photo-viewer-${direction}" data-${direction}-photo aria-label="${label}">${glyph}</button>`
      : '';
  return `<figure class="hardware-photos not-content"><ul>${thumbnails}</ul></figure><dialog class="photo-viewer" aria-label="Photo viewer"><button type="button" class="photo-viewer-close" data-close-photo aria-label="Close">✕</button>${navigation('prev', 'Previous photo', '‹')}<img class="photo-viewer-img" alt=""><p class="photo-viewer-caption" role="status"></p><div class="photo-viewer-credits">${credits}</div>${navigation('next', 'Next photo', '›')}</dialog>`;
}

// A small square picture: the model's icon for this background, else its hero, else its first
// image. An icon is square (the image manager makes it at most 448 pixels).
function smallPicture(model, photos, dark = false) {
  const icon =
    (dark && photos[heroIndex(model, photos, 'iconDarkImageId')]) ||
    photos[heroIndex(model, photos, 'iconImageId')];
  if (icon?.icon) return { ...icon, thumb: icon.icon, width: 448, height: 448 };
  return photos[heroIndex(model, photos)] || photos[0];
}

export function renderThumbnail(model, href) {
  const photos = images(model);
  const photo = smallPicture(model, photos);
  if (!photo || typeof href !== 'string') return '';
  let target;
  try {
    target = new URL(href, 'https://panel-assistant.io');
  } catch {
    return '';
  }
  if (!['https:', 'http:'].includes(target.protocol) || target.username || target.password)
    return '';
  // A dark-background icon shows only on the dark theme, as the dark hero does.
  const dark = smallPicture(model, photos, true);
  const image = (picture, theme = '') =>
    `<img${theme ? ` class="panel-icon-${theme}"` : ''} src="${escape(picture.thumb)}" alt="" loading="lazy" width="48" height="48">`;
  const pictures =
    dark.thumb === photo.thumb ? image(photo) : image(photo, 'light') + image(dark, 'dark');
  return `<a href="${escape(href)}" tabindex="-1" aria-hidden="true">${pictures}</a>`;
}

/**
 * One picture for a model in a list of panels: its icon, else the chosen hero, else the first
 * image. The tile is light grey on both themes, so it takes the light-background icon. The caller
 * names the panel in `alt`, because a photo's own caption describes the shot, not the product.
 * Empty when the model has no image, so the slot's own placeholder shows.
 */
export function renderTile(model, alt) {
  const photos = images(model);
  const photo = smallPicture(model, photos);
  if (!photo) return '';
  const size = (value) => (Number.isInteger(value) && value > 0 ? value : 0);
  const [width, height] = [size(photo.width), size(photo.height)];
  const box = width && height ? ` width="${width}" height="${height}"` : '';
  return `<img src="${escape(photo.thumb)}" alt="${escape(alt)}"${box} loading="lazy" decoding="async">`;
}
