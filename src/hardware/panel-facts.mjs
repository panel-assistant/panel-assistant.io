// The facts the catalogue reads from a hardware panel page's front matter, as one typed
// definition. The docs collection checks their types on every page, translations included
// (src/content.config.ts); `checkPanelPage` adds what a page under hardware/panels must carry,
// and the catalogue refuses to build from a page that breaks either. Every other front-matter key
// stays free: the hardware table makes a column of whatever the pages carry (fields.mjs).
import { z } from 'astro/zod';
import { nearDuplicates } from './fields.mjs';

/**
 * What raises confidence that a panel runs well. A panel we have inspected on a unit of our own
 * scores 8, and 9 or 10 as its maker's firmware is mostly or fully open to Panel Assistant
 * (maintainer, 2026-10-11). Any other panel scores from the rest of the evidence, up to 7, so an
 * inspected panel always ranks above one that is not. A panel we have not inspected starts at 4 for
 * the research behind its page. Reweight here; every bar follows.
 */
export const EVIDENCE = {
  bench: { points: 8, text: 'inspected on a unit we run' },
  open: { points: 2, text: "the maker's firmware leaves the panel fully open" },
  'mostly-open': { points: 1, text: "the maker's firmware leaves the panel mostly open" },
  firmware: { points: 1, text: "the maker's firmware examined" },
  documented: { points: 1, text: 'documented by the manufacturer or published specifications' },
  // Where nothing shows a difference, a panel from the same release or platform as one we have
  // inspected is trusted to behave like it (maintainer, 2026-10-11: err on the side of confidence).
  platform: { points: 5, text: 'same platform as a panel we have inspected' },
  owners: { points: 2, text: 'an owner reports it running Panel Assistant' },
};

/** The `android` value of a panel whose Android version nobody has established yet. */
export const ANDROID_UNKNOWN = 'Not established';

const ANDROID_EXPECTED = `a quoted Android version such as '8.1' or '14', or '${ANDROID_UNKNOWN}'`;
const text = z.string().refine((v) => v.trim() !== '', 'must not be empty');
// The page editor writes an optional field left blank as an empty value, which says no more than
// leaving the key out: the catalogue shows neither.
const optionalText = z.string();
const unique = (items) => new Set(items).size === items.length;

/** Each catalogue fact's type. All optional: `checkPanelPage` says which a panel page needs. */
export const panelFacts = {
  vendor: text,
  model: text,
  // Quoted, so YAML cannot turn 8.1 into a number or 10.0 into 10.
  android: z
    .string({ error: ANDROID_EXPECTED })
    .refine(
      (v) => v === '' || /^\d+(\.\d+){0,2}$/.test(v) || v === ANDROID_UNKNOWN,
      ANDROID_EXPECTED,
    ),
  screen: optionalText,
  evidence: z
    .array(z.enum(Object.keys(EVIDENCE)))
    .refine(unique, 'each kind of evidence is listed once'),
  panelIndex: z.boolean(),
  sold_as: z.array(z.strictObject({ brand: text, name: text, note: text.optional() })),
  covers: z.array(z.strictObject({ name: text, note: text.optional() })),
  sold_as_note: optionalText,
};

/**
 * The facts every panel page states, a family page only its maker. The page editor asks for these
 * (src/editor/config.mjs), so a page it creates always builds; a missing evidence list means none.
 */
export const REQUIRED_FACTS = ['vendor', 'model'];

/** `panelFacts`, each optional, to extend a collection's schema with. */
export const panelFactsShape = Object.fromEntries(
  Object.entries(panelFacts).map(([key, type]) => [key, type.optional()]),
);

const facts = z.looseObject(panelFactsShape);
const panel = facts.extend(Object.fromEntries(REQUIRED_FACTS.map((k) => [k, panelFacts[k]])));
const familyPage = facts.extend({ vendor: panelFacts.vendor, panelIndex: z.literal(true) });

/**
 * What is wrong with one hardware panel page's front matter, as messages naming the field; none
 * when it is sound. A family page (`panelIndex: true`) needs its maker; any other page needs its
 * maker and model, and every catalogue fact it carries must have its type. A key one
 * letter or separator away from a catalogue fact (`soldAs`, `sreen`) is refused rather than left
 * to become a column of its own.
 */
export function checkPanelPage(data) {
  const problems = [];
  const result = (data?.panelIndex === true ? familyPage : panel).safeParse(data ?? {});
  if (!result.success) {
    for (const issue of result.error.issues) {
      problems.push(`${issue.path.join('.') || 'front matter'}: ${issue.message}`);
    }
  }
  const known = Object.keys(panelFacts);
  for (const key of Object.keys(data ?? {})) {
    if (known.includes(key)) continue;
    const near = known.find((fact) => nearDuplicates([fact, key]).length > 0);
    if (near) problems.push(`${key}: unknown key; the catalogue reads "${near}"`);
  }
  return problems;
}
