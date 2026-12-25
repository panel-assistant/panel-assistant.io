# Contributing

This repository holds the source of the Panel Assistant website. It is documentation and site code, not the application; changes to ha-paneld itself belong in [panel-assistant/android](https://github.com/panel-assistant/android), and changes to the Home Assistant integration in [panel-assistant/ha-integration](https://github.com/panel-assistant/ha-integration).

## Getting set up

Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

The dev server runs at http://localhost:4321 and reloads as you edit.

## Before you open a pull request

```sh
npm run format:check
npm run check
npm run build
```

These are the same three checks CI runs. `npm run format` fixes formatting in place. The build fails on a broken internal link, so a page that links to one that does not exist yet will not pass.

The built site loads nothing from anywhere else and contains no analytics. Astro's build tooling reports anonymous usage data by default; CI turns that off with `ASTRO_TELEMETRY_DISABLED=1`, and `npx astro telemetry disable` turns it off for your own machine.

## Writing for this site

- The reference documentation lives with the code in the ha-paneld repository. Pages here should summarise and link onward rather than restate detail that will drift out of date.
- Say what is true today. Anything unreleased or unfinished is labelled as such, in the page and not only in a commit message.
- No forecasts, dates or promises about future functionality.
- Write prose as continuous paragraphs. Do not wrap lines at a fixed column.
- Use British spelling.

Keep pages short. These limits are a guide; break one when following it would make a step wrong or unsafe.

1. Start with the action or the answer. Leave out the preamble and the closing summary.
2. One idea a sentence, at most 20 words. At most 3 sentences a paragraph.
3. If an owner can finish the task without it, delete it or move it behind one link.
4. Write for the usual case. Mention an exception only if it is common or can do harm.
5. At most one note or warning box a page, for damage, lost data or something that cannot be undone.
6. Never guess. Write `TODO` with the question, and answer it or cut the sentence before the page is published.
7. Leave out history, reasons for the design and hedging.
8. Delete before you rephrase.

Always keep every needed step, compatibility facts, and warnings about bricking, lost data or irreversible steps. Short text must stay true.

`node src/content-checks/page-length.mjs` lists the words, boxes and sentences over 20 words on each page. It never fails a build.

## Commits

Conventional commit subjects: `feat:`, `fix:`, `docs:`, `chore:`, `build:`, `ci:`. Keep the subject in the imperative and explain the reasoning in the body when it is not obvious.

## Editing pages in the browser

Panel pages can also be edited at [panel-assistant.io/admin/](https://panel-assistant.io/admin/) without cloning anything. Signing in uses your GitHub account and asks for access to your public repositories, which the editor needs to fork this one and open a pull request; it never asks for access to private ones. If you cannot write to this repository, the editor forks it to your account; submitting a change for review opens a pull request here, reviewed like any other. The editor's form fields are generated at build time from the front matter the panel pages already use, so a new field starts life as a key added to a page, not as a change to the editor. Keys with mixed or structured values have no form field and are kept exactly as written. The editor itself is served from this site, but unlike the rest of the site its page fetches fonts from a CDN, checks for a newer editor release and reads GitHub's status page.

The editor is text only and does not accept images. If your change needs one, share it through [Discord](https://panel-assistant.io/go/discord) or a file-sharing link, say where it belongs in your pull request, and a moderator adds it to the page. Please do not attach images to the pull request itself.

## Reporting a problem with the site

Open an issue in this repository. Problems with a panel, an installation or the app itself belong in the [ha-paneld issues](https://github.com/panel-assistant/android/issues), where the people who can answer them are looking.

If you attach a diagnostic report to an issue, read it through first and remove anything that identifies your panel, your network, your Home Assistant setup or your dashboard content. An issue is public.

## Licence

Contributions are made under the Apache License 2.0, the same licence as the rest of this repository.
