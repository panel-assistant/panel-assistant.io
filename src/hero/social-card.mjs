// The picture that link previews show for every page (og:image in src/components/Head.astro). It has
// one panel and few, large words because a forum shows it as small as 59 pixels wide. JPEG, because
// some preview fetchers still refuse WebP. Services remember a picture by its address, so a new
// picture needs a new file name; public/_redirects keeps the old address answering.
export const SOCIAL_CARD = { src: '/hero/link-preview.jpg', width: 1200, height: 630 };
