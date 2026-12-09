// Runs inline straight after the stage: names the chosen candidate for assistive technology and,
// unless the visitor asks for reduced motion, plays its video over the poster. Serialised into the
// page, so it must stay self-contained.
//
// The video gets a source only once the stage is near the viewport, follows the theme and the
// phone/desktop cut as they change, and pauses while the stage is off screen.
export function playHero(win, config) {
  const doc = win.document;
  const root = doc.documentElement;
  const stage = doc.querySelector('.hero-stage');
  const id = root.dataset.hero;
  if (!stage || !id || !config.videos[id]) return;
  stage.setAttribute('aria-label', config.labels[id]);

  const motion = win.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;
  const phone = win.matchMedia(config.phoneQuery);
  const cuts = config.videos[id];

  const video = doc.createElement('video');
  video.className = 'hero-video';
  for (const name of ['muted', 'loop', 'playsinline', 'autoplay']) video.setAttribute(name, '');
  video.muted = true;
  video.setAttribute('preload', 'auto');
  video.setAttribute('aria-hidden', 'true');
  video.addEventListener('playing', () => video.setAttribute('data-playing', ''));
  stage.append(video);

  let near = false;
  const want = () => {
    const cut = config.usePhone && phone.matches && cuts.phone ? cuts.phone : cuts.desktop;
    return root.dataset.theme === 'light' ? cut.light : cut.dark;
  };
  const sync = () => {
    if (!near || !video.isConnected) return;
    const src = want();
    if (video.getAttribute('src') !== src) {
      video.removeAttribute('data-playing');
      video.setAttribute('src', src);
    }
    const playing = video.play();
    if (playing) playing.catch(() => video.removeAttribute('data-playing'));
  };

  new win.IntersectionObserver(
    (entries) => {
      near = entries[entries.length - 1].isIntersecting;
      if (near) sync();
      else video.pause();
    },
    { rootMargin: '200px 0px' },
  ).observe(stage);
  new win.MutationObserver(sync).observe(root, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  phone.addEventListener('change', sync);
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    video.pause();
    video.remove();
  });
}
