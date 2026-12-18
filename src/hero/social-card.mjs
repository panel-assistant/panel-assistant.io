// The picture that link previews show for every page (og:image in src/components/Head.astro).
// Pages name `src`. The site Worker answers that address with one of `variants` at random, the
// same card in different wordings; without the Worker (a local preview) `src` is the first one.
// The cards are rendered images, 1200 x 630 JPEG because some preview fetchers still refuse WebP.
export const SOCIAL_CARD = {
  src: '/hero/social-card.jpg',
  width: 1200,
  height: 630,
  variants: [
    '/hero/social-card.jpg',
    '/hero/social-card-2.jpg',
    '/hero/social-card-3.jpg',
    '/hero/social-card-4.jpg',
  ],
};
