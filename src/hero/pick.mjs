// Which hero candidate a visitor sees. This function is serialised into an inline script on the
// home page, so it must stay self-contained: no imports, no references outside its own body.
//
// live      ids listed in src/hero/variants.json, in order
// available ids that have imported media (a forced preview may name any of these)
// forced    the ?hero= value, or null
// stored    the id kept from an earlier visit, or null
// random    a function returning a number in [0, 1)
//
// Returns null when nothing can be shown, otherwise { id, store, preview }: store says the choice
// should be kept for the next visit, preview says it was forced and must not be counted or kept.
export function pickHero({ live, available, forced, stored, random }) {
  if (forced && available.includes(forced)) return { id: forced, store: false, preview: true };
  const ids = live.filter((id) => available.includes(id));
  if (!ids.length) return null;
  if (ids.length === 1) return { id: ids[0], store: false, preview: false };
  if (stored && ids.includes(stored)) return { id: stored, store: false, preview: false };
  const n = Math.min(ids.length - 1, Math.max(0, Math.floor(random() * ids.length)));
  return { id: ids[n], store: true, preview: false };
}
