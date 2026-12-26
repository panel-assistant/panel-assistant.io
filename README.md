# panel-assistant.io

Source for [panel-assistant.io](https://panel-assistant.io), the website for Panel Assistant, the Home Assistant integration that turns Android wall panels into fast, dependable appliances running your existing dashboards.

The site is a static build made with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/). Every push to `main` builds the site and publishes it to Cloudflare through GitHub Actions.

## The project

Panel Assistant has two parts. This repository is only the website.

- [panel-assistant/ha-integration](https://github.com/panel-assistant/ha-integration) is the Home Assistant integration: the installer, the per-panel devices and the page that shows all of your panels. It is installed through HACS.
- [panel-assistant/android](https://github.com/panel-assistant/android) is the app the integration puts on each panel.

## Help links: `/go/<topic>`

Software that ships a link to this site never links to a page path, because a link inside a released integration outlives any page layout. It links to `https://panel-assistant.io/go/<topic>`, and the site answers with a redirect to whatever the current best page for that topic is. The table of topics is [worker/topics.json](worker/topics.json), served by the small Worker in [worker/index.js](worker/index.js). Re-pointing a topic is a one-line change there; removing one is not allowed, because links already shipped depend on it. Query parameters such as the caller's version travel through untouched to the site's own pages, and are never forwarded to a destination off the site, and an unknown topic lands on the homepage with the topic named in a `go` parameter rather than on a 404. `npm test` checks every topic against the pages and anchors the build actually produced. A request for a topic the table does not know is counted, topic name only and never its parameters, in a Workers Analytics Engine dataset, so a topic that ships in software before the site learns it shows up rather than going unnoticed; `node worker/misses-report.mjs` prints the last week's misses given a Cloudflare token with account analytics read access.

`https://panel-assistant.io/tour.mp4` and its preview picture `/tour.webp` follow the same rule for posts on other sites: [public/_redirects](public/_redirects) says which files they serve, they may be re-pointed and never removed. They are served in place rather than redirected, because a forum stores the address a redirect ends at.

## Build numbers

Every page ends with a build line, and the same facts are published at [/build.json](https://panel-assistant.io/build.json). The number is the count of commits reachable from the built commit, so it climbs by one for every commit that lands on `main`, is the same on a laptop and in CI, and needs no counter kept anywhere else; the short SHA beside it makes any build traceable. A build of anything other than `main` is marked `preview`. After publishing, CI fetches the live `/build.json` and fails if it does not name the commit just published, so a green deploy run means the site really changed.

## Brand assets

The wordmark and icon are served at `/brand/` as a fixed set of files: SVG, PNG and WEBP with transparency, and JPEG on white and on dark, at every usual size, with the icon at three margins. `src/brand/generate.mjs` builds the set before every build from the two masters beside it, `icon.svg` and `name.svg`, and holds the one definition of the lock-up: beside a mark `H` high, the name is `0.71 H` high, the gap is `0.18 H`, and the mark hangs `0.233 H` below the baseline, so the baseline sits on the bottom edge of the house. The page at [/brand/](https://panel-assistant.io/brand/) lists the files and states the same rule. `npm test` renders the wordmark and checks that the bottom pixel row of the house is the bottom pixel row of the P.

## Local preview

Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

That serves the site at http://localhost:4321 with live reload. `npm run build` writes the static site to `dist/`, and `npm run preview` serves that build so you can check the production output.

## Checks

```sh
npm run format:check   # Prettier
npm run check          # Astro content and type check
npm run build          # production build, which checks internal links and app-version stamps
npm test               # the /go redirect table against the pages the build produced
```

`npm run format` rewrites files in place. The same checks run in CI on every push and pull request. To exercise the redirect Worker itself, `npx wrangler dev --config worker/wrangler.jsonc` serves the built site with the router in front of it.

Use optional `verifiedAppVersion: 1.0.3` front matter after checking a page's app behaviour against that stable Android release. The build counts newer stable releases in the Android release catalogue and fails when the stamp is more than three releases behind. Omit the field for hardware-only facts.

## Layout

| Path                | What it holds                                                                         |
| ------------------- | ------------------------------------------------------------------------------------- |
| `src/content/docs/` | Every page, as Markdown. The homepage is `index.mdx`.                                 |
| `src/assets/`       | Images processed at build time.                                                       |
| `src/brand/`        | The icon and wordmark masters, and the build step that writes `/brand/`; see below.   |
| `public/`           | Files served as they are, such as the favicon.                                        |
| `astro.config.mjs`  | Site configuration and the sidebar.                                                   |
| `worker/`           | The `/go/<topic>` redirect router, its topic table, and the Cloudflare configuration. |
| `src/build-info/`   | Writes the build number before every build; see below.                                |

## Contributing

See [CONTRIBUTING.md](.github/CONTRIBUTING.md).

## Licence

Free and open source under the Apache License 2.0. See [LICENSE](LICENSE).

The icon and favicon in `src/assets/` and `public/` are the project's application artwork, shared from [panel-assistant/android](https://github.com/panel-assistant/android) as part of the same project. They include the Home Assistant mark, which remains the property of the Home Assistant project and is not covered by this repository's licence. Panel Assistant is an independent project and is not affiliated with or endorsed by Home Assistant. All product names, trademarks and registered trademarks are the property of their respective owners.
