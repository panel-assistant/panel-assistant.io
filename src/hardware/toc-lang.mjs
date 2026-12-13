// Carries an explicit BCP-47 `lang` from route-middleware TOC items onto the rendered TOC anchor
// tags in Starlight's desktop and mobile table-of-contents components, so fallback English labels
// inside non-English pages declare their actual language for assistive technology.

function collectLangs(items, map = new Map()) {
  for (const item of items ?? []) {
    if (item?.slug && typeof item?.lang === 'string' && item.lang) {
      map.set(item.slug, item.lang);
    }
    if (Array.isArray(item?.children) && item.children.length > 0) {
      collectLangs(item.children, map);
    }
  }
  return map;
}

/** Add `lang="..."` to TOC `<a href="#slug">` tags whose TOC item carries a `lang` override. */
export function applyTocLangs(html, items) {
  const langs = collectLangs(items);
  if (langs.size === 0) return html;
  return html.replace(/<a\b([^>]*\bhref="#([^"]+)"[^>]*)>/g, (tag, attrs, slug) => {
    const lang = langs.get(slug);
    if (!lang || /\blang=/.test(attrs)) return tag;
    return `<a${attrs} lang="${lang}">`;
  });
}

/**
 * Mirror the active mobile TOC link's `lang` override onto `.display-current`, and clear it when
 * the active link inherits the page's own language.
 */
export function syncMobileTocCurrentLang(toc) {
  const display = toc?.querySelector?.('.display-current');
  if (!display) return;
  const active = toc.querySelector('a[aria-current="true"]');
  const lang = active?.getAttribute('lang');
  if (lang) display.setAttribute('lang', lang);
  else display.removeAttribute('lang');
}
