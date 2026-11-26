import { defineCollection, z } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { ownerReportsSchema } from './hardware/owner-reports.mjs';
import { panelFactsShape } from './hardware/panel-facts.mjs';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { APP_VERIFICATION_VERSION } from './content-checks/app-verification.mjs';

// Panel pages carry free front matter, so unknown keys pass through to entry data instead of being
// stripped: the hardware table reads whatever is there. The facts the catalogue reads are typed
// (src/hardware/panel-facts.mjs), on every page that carries them, so a malformed one fails the build.
// The site's own interface text (header, homepage hero, footer, comments, sidebar) lives in
// src/content/i18n/<lang>.json beside Starlight's; a missing key falls back to English.
export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.looseObject({
        ...panelFactsShape,
        ownerReports: ownerReportsSchema.optional(),
        verifiedAppVersion: z.string().regex(APP_VERIFICATION_VERSION).optional(),
      }),
    }),
  }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
