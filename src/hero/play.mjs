// Runs inline straight after the stage: names the chosen candidate for assistive technology and,
// unless the visitor asks for reduced motion, plays its video over the poster. Serialised into the
// page, so it must stay self-contained. The home page hero is the default; a section picture with a
// film (Figure.astro) passes its own element as config.selector and its name as config.id.
//
// The video gets a source only once the stage is near the viewport, follows the theme and the
// phone/desktop cut as they change, and pauses while the stage is off screen. A button beside it
// lets the visitor stop the motion; their pause holds through all of those changes. Asking for
// reduced motion takes the video and the button away, and withdrawing the request brings them back.
export function playHero(win, config) {
  const doc = win.document;
  const root = doc.documentElement;
  const stage = doc.querySelector(config.selector ?? '.hero-stage');
  const id = config.id ?? root.dataset.hero;
  if (!stage || !id || !config.videos[id]) return;
  if (config.labels?.[id]) stage.setAttribute('aria-label', config.labels[id]);

  const motion = win.matchMedia('(prefers-reduced-motion: reduce)');
  const phone = win.matchMedia(config.phoneQuery);
  const cuts = config.videos[id];

  const video = doc.createElement('video');
  video.className = 'hero-video';
  for (const name of ['muted', 'loop', 'playsinline', 'autoplay']) video.setAttribute(name, '');
  video.muted = true;
  video.setAttribute('preload', 'auto');
  video.setAttribute('aria-hidden', 'true');
  video.addEventListener('playing', () => video.setAttribute('data-playing', ''));

  // Outside the stage, which is one image to assistive technology, so the button stays reachable.
  const button = doc.createElement('button');
  button.type = 'button';
  button.className = 'hero-toggle';

  let near = false;
  let stopped = false;
  const want = () => {
    const cut = config.usePhone && phone.matches && cuts.phone ? cuts.phone : cuts.desktop;
    return root.dataset.theme === 'light' ? cut.light : cut.dark;
  };
  const label = () => {
    const text = stopped ? config.controls.play : config.controls.pause;
    button.setAttribute('aria-label', text);
    button.title = text;
    button.dataset.state = stopped ? 'stopped' : 'playing';
  };
  const sync = () => {
    if (!near || !video.isConnected) return;
    const src = want();
    if (video.getAttribute('src') !== src) {
      video.removeAttribute('data-playing');
      video.setAttribute('src', src);
    }
    if (stopped) return;
    const playing = video.play();
    if (playing) playing.catch(() => video.removeAttribute('data-playing'));
  };
  button.addEventListener('click', () => {
    stopped = !stopped;
    label();
    // A video marked autoplay starts by itself whenever it is given a new source.
    video.toggleAttribute('autoplay', !stopped);
    if (stopped) video.pause();
    else sync();
  });
  const mount = () => {
    if (motion.matches) {
      video.pause();
      video.remove();
      button.remove();
      return;
    }
    stage.append(video);
    stage.after(button);
    label();
    sync();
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
  motion.addEventListener('change', mount);
  mount();
}
