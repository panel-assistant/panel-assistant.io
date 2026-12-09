// Runs inline after the stage, only while two or more candidates are compared: sends "shown" once
// the stage is at least half visible (once per page load) and "pressed" when a hero button is
// pressed, each with the candidate, the cut and the theme. Previews (?hero=) are not counted, nor
// is a browser that sends Global Privacy Control or Do Not Track. No cookie, no identifier.
// Serialised into the page, so it must stay self-contained.
export function countHero(win, config) {
  const doc = win.document;
  const root = doc.documentElement;
  const nav = win.navigator;
  const id = root.dataset.hero;
  const stage = doc.querySelector('.hero-stage');
  if (!id || !stage || 'heroPreview' in root.dataset || !nav.sendBeacon) return;
  if (nav.globalPrivacyControl === true || nav.doNotTrack === '1' || win.doNotTrack === '1') return;
  const send = (event) => {
    const cut = win.matchMedia(config.phoneQuery).matches ? 'phone' : 'desktop';
    const theme = root.dataset.theme === 'light' ? 'light' : 'dark';
    try {
      nav.sendBeacon(config.endpoint, JSON.stringify({ id, event, cut, theme }));
    } catch {
      // Counting never gets in the visitor's way.
    }
  };
  const seen = new win.IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.5)) return;
      seen.disconnect();
      send('shown');
    },
    { threshold: 0.5 },
  );
  seen.observe(stage);
  doc.querySelector('.hero .actions-row')?.addEventListener('click', (event) => {
    if (event.target instanceof win.Element && event.target.closest('a')) send('pressed');
  });
}
