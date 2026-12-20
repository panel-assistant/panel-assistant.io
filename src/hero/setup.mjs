// Build-time half of the home page stage: reads which candidates are live and what media was
// imported, refuses a list that names something without media or a description, and produces the
// poster rules and the configuration the inline scripts receive.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Written by tools/hero/import.mjs. Absent on a checkout without imported media.
export function loadHeroMedia(root = process.cwd()) {
  const file = join(root, 'src/hero/media.json');
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
}

// The phone cut is used below this width, and only when every live candidate has one, so the
// stage keeps the same shape whichever candidate a visitor draws.
export const PHONE_QUERY = '(max-width: 40rem)';

const url = (src) => `url("${src}")`;
function background({ posters }) {
  const sets = posters.map((p, i) => `${url(p.src)} ${i + 1}x`).join(', ');
  const avif = posters
    .map((p, i) => `${url(p.src.replace(/\.webp$/, '.avif'))} ${i + 1}x type("image/avif")`)
    .join(', ');
  return [
    `background-image:${url(posters[0].src)}`,
    `background-image:-webkit-image-set(${sets})`,
    `background-image:image-set(${avif}, ${sets})`,
  ].join(';');
}

// The poster is the stage's background, so only the rule that matches the document loads an
// image: <html data-hero> (set inline before the stage is parsed) and Starlight's data-theme pick
// it. Without JavaScript neither is set by script; Starlight's server-rendered theme is dark, so
// the first live candidate's dark poster shows.
export function posterCss({ live, available, media, usePhone }) {
  const cut = (id, phone) => (phone && media[id].phone ? media[id].phone : media[id].desktop);
  const rules = [`.hero-stage{${background(cut(live[0], false).dark)}}`];
  const phone = [];
  if (usePhone) phone.push(`.hero-stage{${background(cut(live[0], true).dark)}}`);
  for (const id of available) {
    for (const theme of ['dark', 'light']) {
      const sel = `:root[data-hero="${id}"][data-theme="${theme}"] .hero-stage`;
      rules.push(`${sel}{${background(cut(id, false)[theme])}}`);
      if (usePhone) phone.push(`${sel}{${background(cut(id, true)[theme])}}`);
    }
  }
  if (phone.length) rules.push(`@media ${PHONE_QUERY}{${phone.join('')}}`);
  return rules.join('\n');
}

// variants: src/hero/variants.json; media: the imported manifest; label: id -> description, or
// undefined when the string is missing. Returns null when the list is empty.
export function heroSetup({ variants, media, label }) {
  const live = variants.live ?? [];
  if (!live.length) return null;
  const problems = [];
  for (const id of live) {
    if (!variants.candidates?.[id]) problems.push(`${id} is not a candidate in variants.json`);
    else if (!media[id]?.desktop) problems.push(`${id} has no imported media`);
    if (!label(id)) problems.push(`${id} has no description (hero.stage.${id} in en.json)`);
  }
  if (problems.length) {
    throw new Error(
      `Hero candidates listed in src/hero/variants.json cannot be shown: ${problems.join('; ')}. ` +
        'Import their media with node tools/hero/import.mjs <directory>, or remove them from the list.',
    );
  }
  const available = Object.keys(variants.candidates).filter(
    (id) => media[id]?.desktop && label(id),
  );
  const usePhone = live.every((id) => media[id].phone);
  const videos = {};
  for (const id of available) {
    videos[id] = {};
    for (const cut of ['desktop', 'phone']) {
      if (!media[id][cut]) continue;
      videos[id][cut] = { dark: media[id][cut].dark.video, light: media[id][cut].light.video };
    }
  }
  const labels = Object.fromEntries(available.map((id) => [id, label(id)]));
  return {
    live,
    available,
    usePhone,
    label: labels[live[0]],
    css: posterCss({ live, available, media, usePhone }),
    choose: { live, available },
    play: {
      videos,
      labels,
      usePhone,
      phoneQuery: PHONE_QUERY,
      controls: {
        pause: label('pause') ?? 'Pause the animation',
        play: label('play') ?? 'Play the animation',
      },
    },
  };
}

// A value for an inline script: JSON with "<" escaped, so no string can close the script element.
export const inlineJson = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
