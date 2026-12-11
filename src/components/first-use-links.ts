import { getCollection, render } from 'astro:content';
import { parseFragment, type DefaultTreeAdapterTypes } from 'parse5';

// The same docs collection Starlight uses for the English and localized routes.
const documents = new Map(
  (await getCollection('docs', ({ data }) => import.meta.env.DEV || !data.draft)).map((entry) => [
    entry.id,
    entry,
  ]),
);

const firstUse = new Set([
  '',
  'start/getting-started',
  'install/supported-panels',
  'install/prepare-a-panel',
  'install/installing-ha-paneld',
  'install/install-over-usb',
  'home-assistant/custom-integration',
  'home-assistant/connect-a-panel',
  'manage/updates-and-recovery',
  'hardware',
  'hardware/guides/update-the-webview',
]);

export async function localizeFirstUseLinks(html: string, prefix: string, pageUrl: URL) {
  const insertions: number[] = [];
  const anchors: DefaultTreeAdapterTypes.Element[] = [];

  function collect(node: DefaultTreeAdapterTypes.Node) {
    if ('tagName' in node && node.tagName === 'a') anchors.push(node);
    if ('childNodes' in node) node.childNodes.forEach(collect);
  }

  collect(parseFragment(html, { sourceCodeLocationInfo: true }));
  for (const anchor of anchors) {
    const href = anchor.attrs.find(({ name }) => name === 'href')?.value;
    const source = anchor.sourceCodeLocation?.attrs?.href;
    if (!href?.startsWith('/') || href.startsWith('//') || !source) continue;
    const opening = /^href\s*=\s*["']?\//i.exec(html.slice(source.startOffset, source.endOffset));
    if (!opening) continue;
    let url: URL;
    let id: string;
    try {
      url = new URL(href, pageUrl);
      id = decodeURIComponent(url.hash.slice(1));
    } catch {
      continue;
    }
    if (url.origin !== pageUrl.origin) continue;
    const slug = url.pathname.replace(/^\/|\/$/g, '');
    if (!firstUse.has(slug) && !slug.startsWith('hardware/panels/')) continue;
    if (!documents.has(slug || 'index')) continue;

    // Fallback targets use the same headings as English. Translated targets may rename them.
    if (id) {
      const translated = documents.get(slug ? `${prefix}/${slug}` : prefix);
      if (translated) {
        const { headings } = await render(translated);
        const alias = `<a id="${id}"></a>`;
        if (
          !headings.some(({ slug }) => slug === id) &&
          !translated.body?.split('\n').includes(alias)
        )
          continue;
      }
    }

    insertions.push(source.startOffset + opening[0].length - 1);
  }
  // Keep every other byte, including query/fragment serialization, component HTML and scripts.
  for (const i of insertions.sort((a, b) => b - a))
    html = html.slice(0, i) + '/' + prefix + html.slice(i);
  return html;
}
