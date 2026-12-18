// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import { satteri } from '@astrojs/markdown-satteri';
import { assetUrls, ASSET_BASE } from './src/plugins/asset-urls.mjs';
import { panelsSidebar, panelRedirects } from './src/hardware/catalogue.mjs';
import en from './src/content/i18n/en.json' with { type: 'json' };
import nl from './src/content/i18n/nl.json' with { type: 'json' };
import pl from './src/content/i18n/pl.json' with { type: 'json' };
import uk from './src/content/i18n/uk.json' with { type: 'json' };
import de from './src/content/i18n/de.json' with { type: 'json' };
import es from './src/content/i18n/es.json' with { type: 'json' };
import fr from './src/content/i18n/fr.json' with { type: 'json' };
import it from './src/content/i18n/it.json' with { type: 'json' };
import zhHans from './src/content/i18n/zh-CN.json' with { type: 'json' };
import sv from './src/content/i18n/sv.json' with { type: 'json' };
import da from './src/content/i18n/da.json' with { type: 'json' };
import ptPt from './src/content/i18n/pt-PT.json' with { type: 'json' };
import nb from './src/content/i18n/nb.json' with { type: 'json' };
import ro from './src/content/i18n/ro.json' with { type: 'json' };
import hu from './src/content/i18n/hu.json' with { type: 'json' };
import zhHant from './src/content/i18n/zh-TW.json' with { type: 'json' };
import fi from './src/content/i18n/fi.json' with { type: 'json' };

// A sidebar label and its translations, from the same files as the rest of the site's own text.
/** @type {Record<string, Record<string, string>>} */
const others = {
  nl,
  pl,
  uk,
  de,
  es,
  fr,
  it,
  'zh-CN': zhHans,
  sv,
  da,
  'pt-PT': ptPt,
  nb,
  ro,
  hu,
  'zh-TW': zhHant,
  fi,
};
/** @param {keyof typeof en} key */
const label = (key) => ({
  label: en[key],
  translations: Object.fromEntries(
    Object.entries(others)
      .filter(([, strings]) => strings[key])
      .map(([lang, strings]) => [lang, strings[key]]),
  ),
});

/** @typedef {{ label: string } & ({ slug: string, link?: never } | { link: string, slug?: never })} PanelSidebarLink */
/** @type {Partial<Record<string, ReturnType<typeof label>>>} */
const panelSidebarLabels = {
  'hardware/panels/meta': label('sidebar.overview'),
  'hardware/panels/shelly': label('sidebar.overview'),
  'hardware/panels/shelly/wall-display': label('sidebar.wall_display_original'),
  'hardware/panels/sonoff': label('sidebar.overview'),
};

const locales = {
  root: { label: 'English', lang: 'en' },
  nl: { label: 'Nederlands', lang: 'nl' },
  pl: { label: 'Polski', lang: 'pl' },
  uk: { label: 'Українська', lang: 'uk' },
  de: { label: 'Deutsch', lang: 'de' },
  es: { label: 'Español', lang: 'es' },
  fr: { label: 'Français', lang: 'fr' },
  it: { label: 'Italiano', lang: 'it' },
  'zh-hans': { label: '简体中文', lang: 'zh-CN' },
  sv: { label: 'Svenska', lang: 'sv' },
  da: { label: 'Dansk', lang: 'da' },
  'pt-pt': { label: 'Português (Portugal)', lang: 'pt-PT' },
  nb: { label: 'Norsk bokmål', lang: 'nb' },
  ro: { label: 'Română', lang: 'ro' },
  hu: { label: 'Magyar', lang: 'hu' },
  'zh-hant': { label: '繁體中文', lang: 'zh-TW' },
  fi: { label: 'Suomi', lang: 'fi' },
};

const localePrefixes = Object.keys(locales).map((l) => (l === 'root' ? '' : `/${l}`));

const integrationRepo = 'https://github.com/panel-assistant/ha-integration';

// Images and other binaries live in one R2 bucket. Pages write `asset:<key>`.
const assetBase = ASSET_BASE;

export default defineConfig({
  site: 'https://panel-assistant.io',
  // Old panel URLs in every language, since each language serves the English pages too.
  redirects: {
    ...panelRedirects(localePrefixes),
    ...Object.fromEntries(
      localePrefixes.flatMap((prefix) =>
        ['home-assistant/move-from-mqtt', 'home-assistant/migration', 'manage/upgrade-to-1-0'].map(
          (page) => [`${prefix}/${page}`, `${prefix}/release-notes/`],
        ),
      ),
    ),
    // Retired 2026-11: the install script page. Panel Assistant installs and updates panels.
    ...Object.fromEntries(
      localePrefixes.map((p) => [
        `${p}/manage/command-line-install`,
        `${p}/install/installing-ha-paneld/`,
      ]),
    ),
    ...Object.fromEntries(
      localePrefixes.map((p) => [`${p}/manage/security-mode`, `${p}/reference/security/`]),
    ),
  },
  markdown: {
    processor: satteri({ mdastPlugins: [assetUrls({ base: assetBase })] }),
  },
  integrations: [
    starlight({
      title: 'Panel Assistant',
      description:
        'Home Assistant, on the wall, done properly. Fast, dependable Android wall panels for your Home Assistant dashboards, installed and managed from Home Assistant itself.',
      logo: {
        src: './src/assets/icon.svg',
        alt: '',
      },
      favicon: '/favicon.svg',
      // English is the source and lives at the root. A page not yet translated is served at its
      // localized path in English, with Starlight's notice saying so.
      defaultLocale: 'root',
      locales,
      social: [
        {
          icon: 'discord',
          label: 'Panel Assistant on Discord',
          href: 'https://panel-assistant.io/go/discord',
        },
        { icon: 'github', label: 'Panel Assistant on GitHub', href: integrationRepo },
      ],
      customCss: [
        '@fontsource-variable/manrope',
        '@fontsource-variable/source-sans-3',
        './src/styles/theme.css',
      ],
      components: {
        Head: './src/components/Head.astro',
        Header: './src/components/Header.astro',
        Hero: './src/components/Hero.astro',
        PageTitle: './src/components/PageTitle.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        TableOfContents: './src/components/TableOfContents.astro',
        MobileTableOfContents: './src/components/MobileTableOfContents.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        Footer: './src/components/Footer.astro',
        LastUpdated: './src/components/LastUpdated.astro',
      },
      // Panel pages link to their entry in the page editor; the supported-panels page indexes its brands.
      routeMiddleware: ['./src/editor/route-data.ts', './src/hardware/route-data.ts'],
      // Untranslated pages are served as English fallbacks, and a translated page must link inside
      // its own language.
      plugins: [
        starlightLinksValidator({ errorOnFallbackPages: false, errorOnInconsistentLocale: true }),
      ],
      credits: false,
      lastUpdated: true,
      sidebar: [
        {
          ...label('sidebar.documentation'),
          items: [
            {
              ...label('sidebar.start'),
              items: [
                { ...label('sidebar.getting_started'), slug: 'start/getting-started' },
                { ...label('sidebar.how_it_works'), slug: 'start/what-it-is' },
                {
                  ...label('sidebar.research_and_interoperability'),
                  slug: 'start/research-and-interoperability',
                },
                { ...label('sidebar.community'), slug: 'start/community' },
              ],
            },
            {
              ...label('sidebar.install'),
              items: [
                { ...label('sidebar.find_panel'), slug: 'install/find-a-good-panel' },
                { ...label('sidebar.choose_panel'), slug: 'install/supported-panels' },
                { ...label('sidebar.prepare_panel'), slug: 'install/prepare-a-panel' },
                { ...label('sidebar.add_panel'), slug: 'install/installing-ha-paneld' },
                { ...label('sidebar.install_usb'), slug: 'install/install-over-usb' },
                { ...label('sidebar.install_safety'), slug: 'manage/install-safety' },
                { ...label('sidebar.release_notes'), slug: 'release-notes' },
              ],
            },
            {
              label: 'Home Assistant',
              items: [
                {
                  ...label('sidebar.install_integration'),
                  slug: 'home-assistant/custom-integration',
                },
                { ...label('sidebar.connect_panel'), slug: 'home-assistant/connect-a-panel' },
                { ...label('sidebar.support_report'), slug: 'home-assistant/support-report' },
                { ...label('sidebar.repairs'), slug: 'home-assistant/repairs' },
                { ...label('sidebar.startup_cost'), slug: 'home-assistant/startup-cost' },
              ],
            },
            {
              ...label('sidebar.features'),
              items: [
                { ...label('sidebar.built_in_renderer'), slug: 'manage/built-in-renderer' },
                { ...label('sidebar.adaptive_brightness'), slug: 'manage/adaptive-brightness' },
                { ...label('sidebar.adaptive_proximity'), slug: 'manage/adaptive-proximity' },
                { ...label('sidebar.display_sizing'), slug: 'manage/display-sizing' },
                { ...label('sidebar.notifications'), slug: 'manage/notifications' },
                { ...label('sidebar.text_to_speech'), slug: 'manage/text-to-speech' },
                { ...label('sidebar.voice_assistant'), slug: 'manage/voice-assistant' },
                { ...label('sidebar.custom_wake_words'), slug: 'manage/custom-wake-words' },
                { ...label('sidebar.vendor_packages'), slug: 'manage/vendor-packages' },
                { ...label('sidebar.panel_security'), slug: 'manage/panel-security' },
              ],
            },
            {
              ...label('sidebar.keep_running'),
              items: [
                { ...label('sidebar.updates_recovery'), slug: 'manage/updates-and-recovery' },
                { ...label('sidebar.known_issues'), slug: 'manage/known-issues' },
                { ...label('sidebar.performance'), slug: 'manage/performance' },
                { ...label('sidebar.drag_race'), slug: 'manage/drag-race' },
                { ...label('sidebar.troubleshooting'), slug: 'manage/troubleshooting' },
                { ...label('sidebar.removal_risks'), slug: 'manage/removal-risks' },
              ],
            },
          ],
        },
        {
          ...label('sidebar.hardware'),
          items: [
            { ...label('sidebar.overview'), slug: 'hardware' },
            {
              ...label('sidebar.panels'),
              // One group per manufacturer and per brand a board is also sold under, generated from
              // the panel pages' front matter (src/hardware/catalogue.mjs).
              items: panelsSidebar().map((group) => ({
                ...group,
                items: group.items.map(
                  /** @param {PanelSidebarLink} item */ (item) => ({
                    ...item,
                    ...panelSidebarLabels[item.slug ?? ''],
                  }),
                ),
              })),
            },
            {
              ...label('sidebar.firmware'),
              items: [
                { ...label('sidebar.firmware_overview'), slug: 'hardware/firmware' },
                { ...label('sidebar.browse_builds'), slug: 'hardware/firmware/builds' },
                { ...label('sidebar.submit_firmware'), slug: 'hardware/firmware/submit' },
                { label: 'NSPanel Pro guide', slug: 'hardware/firmware/nspanel-pro' },
              ],
            },
            {
              ...label('sidebar.guides'),
              items: [{ autogenerate: { directory: 'hardware/guides' } }],
            },
            { ...label('sidebar.third_party_tools'), slug: 'hardware/tools' },
          ],
        },
        {
          ...label('sidebar.reference'),
          items: [
            { ...label('sidebar.overview'), slug: 'reference' },
            { label: 'API', slug: 'reference/api' },
            {
              ...label('sidebar.settings'),
              items: [{ autogenerate: { directory: 'reference/settings' } }],
            },
            {
              ...label('sidebar.profiles'),
              items: [
                { ...label('sidebar.profiles_overview'), slug: 'reference/profiles' },
                { ...label('sidebar.profile_format'), slug: 'reference/profiles/format' },
                { ...label('sidebar.profile_testing'), slug: 'reference/profiles/testing' },
                { ...label('sidebar.profile_sharing'), slug: 'reference/profiles/sharing' },
                { label: 'Architecture', slug: 'reference/profiles/architecture' },
                {
                  ...label('sidebar.community_profiles'),
                  items: [{ autogenerate: { directory: 'reference/profiles/community' } }],
                },
              ],
            },
            { ...label('sidebar.security'), slug: 'reference/security' },
            { ...label('sidebar.brand_assets'), slug: 'brand' },
            {
              ...label('sidebar.development_environment'),
              slug: 'reference/development-environment',
            },
            {
              label: 'Code tour on DeepWiki',
              link: 'https://deepwiki.com/panel-assistant/android',
              attrs: { target: '_blank', rel: 'noopener' },
            },
          ],
        },
      ],
    }),
  ],
});
