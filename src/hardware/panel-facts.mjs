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
// Blank is allowed: the page editor saves an optional field left empty as an empty value, which
// says no more than leaving the key out, and the catalogue shows neither.
const ANDROID = new RegExp(`^(\\d+(\\.\\d+){0,2}|${ANDROID_UNKNOWN})?$`);
const ANDROID_EXPECTED = `a quoted Android version such as '8.1' or '14', or '${ANDROID_UNKNOWN}'`;

const text = z.string().min(1, 'must not be empty');
const optionalText = z.string();
const unique = (items) => new Set(items).size === items.length;

/** Each catalogue fact's type. All optional: `REQUIRED_FACTS` are the ones every page states. */
export const panelFacts = {
  vendor: text,
  model: optionalText,
  // Quoted, so YAML cannot turn 8.1 into a number or 10.0 into 10.
  android: z.string({ error: ANDROID_EXPECTED }).regex(ANDROID, ANDROID_EXPECTED),
  screen: optionalText,
  // No list means no evidence yet; the confidence bar then shows only the research behind the page.
  evidence: z
    .array(z.enum(Object.keys(EVIDENCE)))
    .refine(unique, 'each kind of evidence is listed once'),
  panelIndex: z.boolean(),
  requires_custom_os: z.boolean(),
  sold_as: z.array(z.strictObject({ brand: text, name: text, note: text.optional() })),
  covers: z.array(z.strictObject({ name: text, note: text.optional() })),
  sold_as_note: optionalText,
};

/**
 * The facts every hardware panel page states, a family page (`panelIndex: true`) as much as a
 * panel: its maker, which the catalogue groups it under.
 */
export const REQUIRED_FACTS = ['vendor'];

/**
 * The page editor's constraints for a front-matter key (src/editor/config.mjs), so its form accepts
 * exactly what the build does: a required fact cannot be left empty, and the Android version has
 * the build's own pattern. Other keys are unconstrained.
 */
export function editorConstraints(key) {
  return {
    required: REQUIRED_FACTS.includes(key),
    ...(key === 'android'
      ? { pattern: [ANDROID.source, `An Android version such as 8.1 or 14, or ${ANDROID_UNKNOWN}`] }
      : {}),
  };
}

/** `panelFacts`, each optional, to extend a collection's schema with. */
export const panelFactsShape = Object.fromEntries(
  Object.entries(panelFacts).map(([key, type]) => [key, type.optional()]),
);

const page = z
  .looseObject(panelFactsShape)
  .extend(Object.fromEntries(REQUIRED_FACTS.map((k) => [k, panelFacts[k]])));

/**
 * What is wrong with one hardware panel page's front matter, as messages naming the field; none
 * when it is sound. Every page needs `REQUIRED_FACTS`, and every catalogue fact it carries must have
 * its type. A key one
 * letter or separator away from a catalogue fact (`soldAs`, `sreen`) is refused rather than left
 * to become a column of its own.
 */
export function checkPanelPage(data) {
  const problems = [];
  const result = page.safeParse(data ?? {});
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
