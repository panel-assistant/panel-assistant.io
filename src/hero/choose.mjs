// Runs inline before the hero stage is parsed: picks the candidate with `pick` (src/hero/pick.mjs),
// keeps a random draw in localStorage, and marks the choice on <html> so the stage's poster rule
// matches before it paints. Serialised into the page like `pick`, so it must stay self-contained.
//
// data-hero          the candidate shown
// data-hero-preview  present when ?hero= forced it, so it is neither kept nor counted
export function chooseHero(win, config, pick) {
  const key = 'panel-assistant-hero';
  let forced = null;
  try {
    forced = new URL(win.location.href).searchParams.get('hero');
  } catch {
    forced = null;
  }
  let stored = null;
  try {
    stored = win.localStorage.getItem(key);
  } catch {
    stored = null;
  }
  const choice = pick({
    live: config.live,
    available: config.available,
    forced,
    stored,
    random: () => win.Math.random(),
  });
  if (!choice) return null;
  if (choice.store) {
    try {
      win.localStorage.setItem(key, choice.id);
    } catch {
      // Storage refused (private browsing, blocked): the draw lasts for this page only.
    }
  }
  const root = win.document.documentElement;
  root.dataset.hero = choice.id;
  if (choice.preview) root.dataset.heroPreview = '';
  return choice;
}
