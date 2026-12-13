// Hardware → Panels, grouped by manufacturer. Each physical board has one page, under the maker that
// builds it; its `sold_as` front matter names the other brands and product names it is sold under,
// and each of those becomes an entry under that brand linking to the same page. A family page's
// `covers` names models it covers without a page of their own. Nothing here is a list of panels:
// add a page or a front-matter entry and the sidebar follows.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'yaml';
import { dashboardReports } from './owner-reports.mjs';
import { EVIDENCE, checkPanelPage, panelFacts } from './panel-facts.mjs';

export { EVIDENCE };

export const PANELS_DIR = 'src/content/docs/hardware/panels';

// URLs from before the catalogue was grouped by manufacturer (2026-10-09). They must keep working.
export const OLD_PANEL_URLS = {
  '/hardware/panels/electron-wf1589t': '/hardware/panels/electron/wf1589t/',
  '/hardware/panels/zhicai-smt1019': '/hardware/panels/electron/wf2489t/',
  '/hardware/panels/zx-smt156': '/hardware/panels/electron/smt156/',
  '/hardware/panels/smatek-s9e': '/hardware/panels/smatek/s9e/',
  '/hardware/panels/tuya-tpa10': '/hardware/panels/tuya/tpa10/',
  '/hardware/panels/sonoff-nspanel-pro': '/hardware/panels/sonoff/',
  '/hardware/panels/sonoff-nspanel-pro/86p': '/hardware/panels/sonoff/nspanel-pro-86p/',
  '/hardware/panels/sonoff-nspanel-pro/120p': '/hardware/panels/sonoff/nspanel-pro-120p/',
  '/hardware/panels/meta-portal': '/hardware/panels/meta/',
  '/hardware/panels/meta-portal/portal-10-gen2': '/hardware/panels/meta/portal-10-gen2/',
};

/** `OLD_PANEL_URLS` under each language prefix ('' for English). */
export const panelRedirects = (prefixes) =>
  Object.fromEntries(
    prefixes.flatMap((p) => Object.entries(OLD_PANEL_URLS).map(([from, to]) => [p + from, p + to])),
  );

/** The manufacturer a `vendor` value names: "Electron (probable)" is grouped under Electron. */
export const maker = (vendor) => String(vendor ?? '').replace(/\s*\(.*\)\s*$/, '');

/**
 * Every name a panel page answers to, its own first: other names for the same hardware
 * (`sold_as`) and other models the page covers (`covers`, the page's own maker). Each carries the
 * `note` saying how it differs, if it does.
 */
export function soldAs(data) {
  const own = maker(data.vendor);
  const extra = [
    ...(Array.isArray(data.sold_as) ? data.sold_as : []),
    ...(Array.isArray(data.covers) ? data.covers : []).map((c) => ({ brand: own, ...c })),
  ];
  if (extra.length === 0) return [];
  return [
    // A page with neither a menu label nor a model (both optional) goes by its title, as in the menu.
    { brand: own, name: data.sidebar?.label || data.model || data.title, note: data.sold_as_note },
    ...extra,
  ];
}

/**
 * Every panel page under `dir` with its front matter. A page whose catalogue facts are missing or
 * malformed stops the build here, before any page is rendered, with each problem named.
 */
export function readPages(dir = PANELS_DIR) {
  const pages = [];
  const problems = [];
  for (const entry of readdirSync(dir, { withFileTypes: true, recursive: true })) {
    // A leading underscore marks a shared partial, not a page.
    if (!entry.isFile() || !/^[^_].*\.mdx?$/.test(entry.name)) continue;
    const file = join(entry.parentPath, entry.name);
    const data = parse(readFileSync(file, 'utf8').split(/^---$/m)[1]);
    for (const problem of checkPanelPage(data)) problems.push(`${file}: ${problem}`);
    const path = relative(join(dir, '..', '..'), file)
      .replace(/\.mdx?$/, '')
      .replace(/(^|\/)index$/, '');
    pages.push({ slug: path, data });
  }
  if (problems.length > 0) {
    throw new Error(`Hardware panel front matter is malformed:\n  ${problems.join('\n  ')}`);
  }
  return pages;
}

/**
 * The catalogue grouped by brand, alphabetical: each panel page under its maker, the other
 * models a page covers, and another brand's name for the same hardware under that brand. Each
 * entry is `{ label, slug, anchor, data }`, `data` being the front matter of the page it leads to.
 * The menu and the supported-panels page both list the catalogue from this.
 */
export function catalogueGroups(pages) {
  const groups = new Map();
  const add = (brand, entry, rank) => {
    if (!groups.has(brand)) groups.set(brand, []);
    groups.get(brand).push({ entry, rank });
  };
  for (const { slug, data } of pages) {
    const order = data.sidebar?.order ?? 50;
    const label = data.sidebar?.label ?? data.title;
    // Status (untested, maker unconfirmed) is stated on the page, never as a menu badge.
    add(maker(data.vendor), { label, slug, data }, [0, order, label]);
    // Other models a page covers: own entries, landing on the page's table of differences.
    for (const { name } of data.covers ?? []) {
      add(maker(data.vendor), { label: name, slug, anchor: 'sold-as', data }, [1, 0, name]);
    }
    // Another brand's name for the same hardware gets an entry under that brand. The maker's own
    // alternative names are listed on the page only. The anchor keeps an alias from being taken
    // for the page itself, so the menu opens the page's own manufacturer.
    for (const { brand, name } of data.sold_as ?? []) {
      if (brand === maker(data.vendor)) continue;
      add(brand, { label: name, slug, anchor: 'sold-as', data }, [2, 0, name]);
    }
  }
  const byRank = (a, b) =>
    a.rank[0] - b.rank[0] || a.rank[1] - b.rank[1] || a.rank[2].localeCompare(b.rank[2]);
  return [...groups.keys()]
    .sort((a, b) => a.localeCompare(b))
    .map((brand) => ({
      brand,
      entries: groups
        .get(brand)
        .sort(byRank)
        .map((e) => e.entry),
    }));
}

/** Sidebar items for Hardware → Panels: one group per brand, alphabetical. */
export function panelsSidebar(dir = PANELS_DIR) {
  return catalogueGroups(readPages(dir)).map(({ brand, entries }) => ({
    label: brand,
    items: entries.map(({ label, slug, anchor }) =>
      anchor ? { label, link: `/${slug}/#${anchor}` } : { label, slug },
    ),
  }));
}

const OPENNESS = ['open', 'mostly-open'];
// Every panel with its own page has been actively researched to write it and its profile, which
// counts for more than a passive report (maintainer, 2026-10-11).
const RESEARCHED = 4;
const OLD_ANDROID = 10;
const OLD_PENALTY = 2;

/** A panel's confidence, 0 to 10, and the evidence behind it, from its `evidence` front matter. */
export function confidence(data) {
  const have = [
    ...new Set([
      ...(Array.isArray(data.evidence) ? data.evidence : []),
      ...(dashboardReports(data).length ? ['owners'] : []),
    ]),
  ].filter((k) => EVIDENCE[k]);
  const sum = (keys) => keys.reduce((n, k) => n + EVIDENCE[k].points, 0);
  const reasons = have.map((k) => EVIDENCE[k].text);
  if (have.includes('bench')) {
    return { score: Math.min(10, 8 + sum(have.filter((k) => OPENNESS.includes(k)))), reasons };
  }
  // Old hardware running software we have not seen counts against a panel we have not inspected;
  // an inspected panel has already shown what its age means (maintainer, 2026-10-11).
  const android = parseFloat(String(data.android));
  const old = android < OLD_ANDROID;
  if (old) reasons.push(`runs Android ${data.android} and has not been inspected on a unit we run`);
  return {
    score: Math.max(0, Math.min(7, RESEARCHED + sum(have)) - (old ? OLD_PENALTY : 0)),
    reasons,
  };
}

/**
 * Every kind of evidence for a panel, each marked as held, partly held or missing, for the
 * confidence bar's detail list. The same facts `confidence()` scores, in short labels.
 */
export function confidenceChecklist(data) {
  const have = new Set([
    ...(Array.isArray(data.evidence) ? data.evidence : []),
    ...(dashboardReports(data).length ? ['owners'] : []),
  ]);
  const item = (state, text, key) => ({ state, text, key });
  const list = [
    item(have.has('bench') ? 'hit' : 'miss', 'Inspected on a unit we run', 'confidence.inspected'),
  ];
  if (have.has('bench')) {
    list.push(
      have.has('open')
        ? item('hit', "Maker's firmware fully open", 'confidence.fully_open')
        : have.has('mostly-open')
          ? item('part', "Maker's firmware mostly open", 'confidence.mostly_open')
          : item('miss', "Maker's firmware restricts access", 'confidence.restricted'),
    );
  }
  list.push(
    item(have.has('firmware') ? 'hit' : 'miss', "Maker's firmware examined", 'confidence.firmware'),
    item(
      have.has('documented') ? 'hit' : 'miss',
      'Documented by the maker or published specs',
      'confidence.documented',
    ),
  );
  if (!have.has('bench')) {
    list.push(
      item(
        have.has('platform') ? 'hit' : 'miss',
        'Same platform as a panel we inspected',
        'confidence.platform',
      ),
    );
  }
  list.push(
    item(
      have.has('owners') ? 'hit' : 'miss',
      'An owner runs Panel Assistant on one',
      'confidence.owners',
    ),
  );
  if (!have.has('bench') && parseFloat(String(data.android)) < OLD_ANDROID) {
    list.push(
      item(
        'miss',
        `Android ${data.android}: older than 10, and not inspected`,
        'confidence.older_android',
      ),
    );
  }
  return list;
}

// A row of the supported-panels page holds three cards on a laptop, so a brand needs three names
// to fill a shelf of its own. Smaller brands share the last shelf.
const SHELF_MIN = 3;
// Brands a visitor looks for by name keep a shelf of their own however few panels they have
// (maintainer, 2026-11-19: "they are big brands so should have their own section").
const PROMINENT_BRANDS = new Set(['Amazon', 'Smatek', 'Tuya']);
const runsPanelAssistant = (data) =>
  !data.panelIndex && !(parseFloat(String(data.android ?? '99')) < 8);
const anchorFor = (brand) =>
  `brand-${brand
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`;

const makeCard = (brand, e) => {
  const own = maker(e.data.vendor);
  const strip = (label, from) =>
    label.startsWith(`${from} `) ? label.slice(from.length + 1) : label;
  const name = strip(e.label, brand);
  const android = parseFloat(String(e.data.android));
  const alias = own !== brand;
  const also = alias
    ? []
    : (e.data.sold_as ?? []).filter((n) => n.brand === brand).map((n) => n.name);
  const covers = alias ? [] : (e.data.covers ?? []).map((n) => n.name);
  return {
    brand,
    name,
    slug: e.slug,
    anchor: e.anchor,
    data: e.data,
    score: confidence(e.data).score,
    facts: [
      e.data.screen ? String(e.data.screen).split(',')[0] : '',
      Number.isFinite(android) ? `Android ${e.data.android}` : '',
    ].filter(Boolean),
    also,
    covers,
    // The maker's own name for hardware listed here under another brand.
    sameAs: alias ? `${own} ${strip(e.data.sidebar?.label ?? e.data.title, own)}` : undefined,
    search: [brand, name, e.data.model, ...also, ...covers].filter(Boolean).join(' '),
  };
};

/**
 * The supported-panels page: stock-installable panels on shelves by brand (ordered by confidence),
 * plus a separate `ownerPrepared` list for panels whose stock firmware is locked and requires
 * owner-prepared / custom Android (`requires_custom_os: true`). A brand with fewer than three
 * stock-installable names has no shelf of its own, unless it is one visitors look for by name: its
 * cards go on the last shelf, `brand: null`, still side by side. `span` is how many cards wide a
 * shelf is. `index` is every stock-installable brand, alphabetical, with the anchor that reaches it.
 */
export function supportedPanels(pages) {
  const groups = catalogueGroups(pages);
  const brands = groups
    .map(({ brand, entries }) => ({
      brand,
      cards: entries
        .filter((e) => runsPanelAssistant(e.data) && !e.data.requires_custom_os)
        // Another model the same page covers is named on that page's card, under the same picture.
        .filter((e) => !e.anchor || maker(e.data.vendor) !== brand)
        .map((e) => makeCard(brand, e))
        // Equal confidence keeps the order the brand's menu lists its panels in.
        .sort((a, b) => b.score - a.score),
    }))
    .filter((b) => b.cards.length > 0);
  const total = (cards) => cards.reduce((n, c) => n + c.score, 0);
  brands.sort(
    (a, b) =>
      b.cards[0].score - a.cards[0].score ||
      total(b.cards) - total(a.cards) ||
      a.brand.localeCompare(b.brand),
  );
  const full = brands.filter((b) => b.cards.length >= SHELF_MIN);
  // A prominent brand's short shelf is as wide as its cards, and the short shelves follow the
  // full ones so that they sit side by side instead of each leaving most of a row empty.
  const short = brands.filter((b) => b.cards.length < SHELF_MIN && PROMINENT_BRANDS.has(b.brand));
  const shared = brands.filter((b) => b.cards.length < SHELF_MIN && !PROMINENT_BRANDS.has(b.brand));
  const shelves = [...full, ...short].map((b) => ({
    brand: b.brand,
    id: anchorFor(b.brand),
    span: Math.min(b.cards.length, SHELF_MIN),
    cards: b.cards,
  }));
  if (shared.length > 0) {
    shelves.push({
      brand: null,
      id: 'more-brands',
      span: SHELF_MIN,
      // A brand's first card carries its anchor, since it has no heading here.
      cards: shared.flatMap((b) =>
        b.cards.map((card, i) => (i === 0 ? { ...card, id: anchorFor(b.brand) } : card)),
      ),
    });
  }
  const ownerPreparedCards = groups
    .flatMap(({ brand, entries }) =>
      entries
        // Owner-prepared panels do not run Panel Assistant on their stock OS, so the stock
        // Android >= 8 gate does not hide them when stock shipped an older Android version.
        .filter((e) => !e.data.panelIndex && Boolean(e.data.requires_custom_os))
        .filter((e) => !e.anchor || maker(e.data.vendor) !== brand)
        .map((e) => makeCard(brand, e)),
    )
    .sort(
      (a, b) => b.score - a.score || a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name),
    );
  const countNames = (cards) => cards.reduce((m, c) => m + 1 + c.covers.length, 0);
  return {
    names: brands.reduce((n, b) => n + countNames(b.cards), 0),
    shelves,
    index: brands
      .map((b) => ({ brand: b.brand, id: anchorFor(b.brand) }))
      .sort((a, b) => a.brand.localeCompare(b.brand)),
    ownerPrepared: {
      names: countNames(ownerPreparedCards),
      cards: ownerPreparedCards,
    },
  };
}

/** A page's path on the site, from its slug and an optional anchor. */
const pageUrl = (slug, anchor) => `/${slug}/${anchor ? `#${anchor}` : ''}`;

const serializeCard = (c) => ({
  ...(c.id ? { id: c.id } : {}),
  brand: c.brand,
  name: c.name,
  panel: c.slug,
  url: pageUrl(c.slug, c.anchor),
  confidence: c.score,
  facts: c.facts,
  ...(c.sameAs ? { sameAs: c.sameAs } : {}),
  also: c.also,
  covers: c.covers,
});

/**
 * The catalogue as data, published at /hardware/panels.json for the router and anything else that
 * needs the panels without reading pages. `panels` is every panel page with the facts its front
 * matter gives (panel-facts.mjs), keyed by slug; `supported` is the stock-installable shelves on
 * the supported-panels page; `ownerPrepared` is the separate section for panels requiring
 * owner-prepared Android (no stock firmware install route).
 */
export function catalogueJson(pages) {
  const facts = Object.keys(panelFacts);
  const panels = Object.fromEntries(
    [...pages]
      .sort((a, b) => a.slug.localeCompare(b.slug))
      .map(({ slug, data }) => [
        slug,
        {
          url: pageUrl(slug),
          title: data.title,
          maker: maker(data.vendor),
          ...Object.fromEntries(
            facts.filter((k) => data[k] !== undefined).map((k) => [k, data[k]]),
          ),
          ...(data.panelIndex ? {} : { confidence: confidence(data).score }),
        },
      ]),
  );
  const { names, shelves, index, ownerPrepared } = supportedPanels(pages);
  return {
    schema: 1,
    panels,
    supported: {
      names,
      brands: index,
      shelves: shelves.map(({ brand, id, cards }) => ({
        brand,
        id,
        cards: cards.map(serializeCard),
      })),
    },
    ownerPrepared: {
      names: ownerPrepared.names,
      cards: ownerPrepared.cards.map(serializeCard),
    },
  };
}
