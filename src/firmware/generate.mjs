// Build the public catalogue from the source indexes and preserved data branches.
// Generated Markdown is ignored by Git; no page is edited by hand.
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { metaDownload } from './meta-download.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const data = join(root, 'tools/firmware-index');
const output = join(root, 'src/content/docs/hardware/firmware/builds');
const sonoffHost = 'https://global-otadl2bsy.coolkit.cc';
const models = [
  { slug: 'shelly-wall-display', name: 'Shelly Wall Display', track: 'WallDisplay' },
  { slug: 'shelly-wall-display-x2', name: 'Shelly Wall Display X2', track: 'WallDisplay' },
  { slug: 'shelly-wall-display-x1i', name: 'Shelly Wall Display X1i', track: 'WallDisplayV2' },
  { slug: 'shelly-wall-display-x2i', name: 'Shelly Wall Display X2i', track: 'WallDisplayV2' },
  { slug: 'shelly-wall-display-xl', name: 'Shelly Wall Display XL', track: 'WallDisplayV2' },
  { slug: 'sonoff-nspanel-pro-86p', name: 'Sonoff NSPanel Pro 86P', source: 'fw-86p.dat' },
  { slug: 'sonoff-nspanel-pro-120p', name: 'Sonoff NSPanel Pro 120P', source: 'fw-120p.dat' },
];
const versionPattern = /^\d+(?:\.\d+){1,3}(?:-[A-Za-z0-9]+)?$/;
const clean = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('|', '&#124;');
const versionOrder = (a, b) => b.localeCompare(a, undefined, { numeric: true });
const git = (...args) =>
  execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
const versionSlug = (version) => `v${version.replaceAll('.', '-').toLowerCase()}`;
const pathFor = (slug, version) =>
  `/hardware/firmware/builds/${slug}/${version ? `${versionSlug(version)}/` : ''}`;

function assertVersion(version) {
  if (!versionPattern.test(version)) throw new Error(`Invalid firmware version: ${version}`);
}

function record(records, version, artifact) {
  assertVersion(version);
  if (!records.has(version)) records.set(version, []);
  records.get(version).push(artifact);
}

function parseSonoff(source) {
  const rows = readFileSync(join(data, source), 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim());
  const metadata = Object.fromEntries(
    rows
      .filter((line) => /^(channel|diffsuffix|apkfmt) /.test(line))
      .map((line) => line.split(/ (.*)/s).slice(0, 2)),
  );
  if (
    !/^nspanel-pro(?:-ver120)?$/.test(metadata.channel) ||
    !/^(?:|V228)$/.test(metadata.diffsuffix ?? '') ||
    !/^(?:app|228V)$/.test(metadata.apkfmt)
  )
    throw new Error(`Invalid Sonoff metadata: ${source}`);
  const records = new Map();
  const base = `${sonoffHost}/${metadata.channel}`;
  for (const row of rows.filter((line) => /^(full|diff|apk)\|/.test(line))) {
    const [kind, version, index, ...rest] = row.split('|');
    if (!/^\d+$/.test(index)) throw new Error(`Invalid CDN index: ${row}`);
    if (kind === 'full') {
      const [filename, bytes] = rest;
      if (!/^[A-Za-z0-9_.-]+\.zip$/.test(filename) || !/^\d+$/.test(bytes))
        throw new Error(`Invalid ROM: ${row}`);
      record(records, version, {
        type: 'Full ROM',
        bytes: Number(bytes),
        url: `${base}/rom/${index}/${filename}`,
      });
    } else if (kind === 'diff') {
      for (const entry of rest) {
        const [from, bytes] = entry.split(':');
        assertVersion(from);
        if (!/^\d+$/.test(bytes)) throw new Error(`Invalid diff: ${row}`);
        record(records, version, {
          type: `Diff from ${from}`,
          bytes: Number(bytes),
          url: `${base}/rom-diff/${index}/CK_${from}_${version}${metadata.diffsuffix ?? ''}-diff.zip`,
        });
      }
    } else {
      const [bytes] = rest;
      if (!/^\d+$/.test(bytes)) throw new Error(`Invalid APK: ${row}`);
      record(records, version, {
        type: 'App APK',
        bytes: Number(bytes),
        url: `${base}/apk/${index}/${metadata.apkfmt}${version}.apk`,
      });
    }
  }
  return records;
}

function parseShelly() {
  const tracks = new Map([
    ['WallDisplay', new Map()],
    ['WallDisplayV2', new Map()],
  ]);
  for (const row of readFileSync(join(data, 'fw-shelly-walldisplay.dat'), 'utf8').split(/\r?\n/)) {
    if (!row || row.startsWith('#')) continue;
    const [track, version, buildId, bytes, discovered, url, capture] = row.split('|');
    if (
      !tracks.has(track) ||
      !/^\d+$/.test(bytes) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(discovered) ||
      !/^https:\/\/fwcdn\.shelly\.cloud\/gen2-ntest\//.test(url) ||
      (capture && !/^\d{14}$/.test(capture))
    )
      throw new Error(`Invalid Shelly entry: ${row}`);
    record(tracks.get(track), version, {
      type: 'OTA package',
      bytes: Number(bytes),
      url,
      buildId,
      discovered,
      capture,
    });
  }
  return tracks;
}

function branchJson(branch, path) {
  return JSON.parse(git('show', `${branch}:${path}`));
}

function availabilityHistory() {
  const commits = git('log', '--format=%H', 'firmware-status', '--', 'history.json')
    .trim()
    .split('\n')
    .filter(Boolean);
  if (!commits.length) throw new Error('firmware-status has no history.json commits');
  const byTime = new Map();
  for (const commit of commits) {
    for (const sample of branchJson(commit, 'history.json').samples ?? []) {
      if (!Number.isInteger(sample.t) || typeof sample.r !== 'object')
        throw new Error(`Invalid availability sample in ${commit}`);
      byTime.set(sample.t, sample.r);
    }
  }
  return [...byTime].sort(([a], [b]) => a - b);
}

function status(history, url) {
  const checks = history.filter(([, results]) => Object.hasOwn(results, url));
  if (!checks.length)
    return {
      summary: 'No checks recorded',
      full: 'No checks recorded yet.',
      first: '—',
      last: '—',
    };
  const latestDay = new Map();
  for (const [time, results] of checks)
    latestDay.set(new Date(time * 1000).toISOString().slice(0, 10), Boolean(results[url]));
  const months = new Map();
  for (const [day, up] of latestDay) {
    const month = day.slice(0, 7);
    if (!months.has(month)) months.set(month, []);
    months.get(month).push(`${day.slice(8)}${up ? '✓' : '×'}`);
  }
  const [lastTime, results] = checks.at(-1);
  const last = new Date(lastTime * 1000).toISOString().slice(0, 10);
  const available = checks.filter(([, results]) => results[url]);
  return {
    summary: `${results[url] ? 'Available' : 'Unavailable'} on ${last}; ${checks.length} checks since ${new Date(checks[0][0] * 1000).toISOString().slice(0, 10)}`,
    full: [...months].map(([month, days]) => `${month}: ${days.join(' ')}`).join('\n'),
    first: available.length ? new Date(available[0][0] * 1000).toISOString().slice(0, 10) : '—',
    last: available.length ? new Date(available.at(-1)[0] * 1000).toISOString().slice(0, 10) : '—',
  };
}

function archiveLink(artifact, wayback) {
  const stamp = artifact.capture ?? wayback.files?.[artifact.url]?.wb;
  return stamp
    ? `[${stamp.slice(0, 4)}-${stamp.slice(4, 6)}-${stamp.slice(6, 8)}](https://web.archive.org/web/${stamp}/${artifact.url})`
    : 'No capture recorded';
}

function write(relative, body) {
  const target = join(output, relative);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, body);
}

const shellyNotes = JSON.parse(readFileSync(join(data, 'shelly-release-notes.json'), 'utf8'));
for (const [version, note] of Object.entries(shellyNotes)) {
  assertVersion(version);
  if (
    !/^[a-f0-9]{40}$/.test(note.commit) ||
    typeof note.summary !== 'string' ||
    !note.summary ||
    note.summary.length > 240 ||
    /[<>|\r\n]/.test(note.summary) ||
    typeof note.review_required !== 'boolean' ||
    !/^(?:[0-9]{14})?$/.test(note.wayback_ts) ||
    !/^(?:[0-9]{14})?$/.test(note.raw_wayback_ts)
  )
    throw new Error(`Invalid release notes: ${version}`);
}
function shellyReleaseNotes(version) {
  const note = shellyNotes[version];
  if (!note) return 'Vendor release notes not found for this version.';
  const page = `https://github.com/ShellyGroup/Wall-Display-Changelog/blob/${note.commit}/README.md`;
  const anchor = `#${version.replaceAll('.', '')}`;
  const archived = note.wayback_ts
    ? `[Archived copy](https://web.archive.org/web/${note.wayback_ts}/${page}${anchor})`
    : 'Archived copy pending';
  return `${clean(note.summary)} [Release notes](${page}${anchor}) · ${archived}`;
}
const vendorNotes = JSON.parse(readFileSync(join(data, 'vendor-release-notes.json'), 'utf8'));
for (const source of Object.values(vendorNotes)) {
  for (const note of [
    source,
    ...Object.values(source.versions ?? {}),
    ...Object.values(source.supplements ?? {}),
  ]) {
    for (const field of ['notice', 'summary']) {
      if (
        note[field] !== undefined &&
        (typeof note[field] !== 'string' || !note[field] || /[<>|\r\n]/.test(note[field]))
      )
        throw new Error(`Invalid vendor notes ${field}`);
    }
    if (
      note.url &&
      !/^https:\/\/(?:sonoff\.tech|forum\.ewelink\.cc)\/[A-Za-z0-9_./-]+$/.test(note.url)
    )
      throw new Error('Invalid vendor notes source');
    if (note.wayback_ts !== undefined && !/^(?:[0-9]{14})?$/.test(note.wayback_ts))
      throw new Error('Invalid vendor notes capture');
  }
}
function releaseNotes(vendor, version) {
  if (vendor === 'shelly') return shellyReleaseNotes(version);
  const source = vendorNotes[vendor];
  const note = source?.supplements?.[version] ?? source?.versions?.[version];
  const summary = clean(
    note?.summary ?? source?.notice ?? 'No vendor release notes found for this panel.',
  );
  const url = note?.url ?? source?.url;
  if (!url) return summary;
  const link = `[${note ? 'Release notes' : 'Vendor changelog'}](${url})`;
  const archive = note?.wayback_ts
    ? ` · [Archived copy](https://web.archive.org/web/${note.wayback_ts}/${url})`
    : note
      ? ' · Archived copy pending'
      : '';
  return `${summary} ${link}${archive}`;
}
const shelly = parseShelly();
// Notes establish a release, not a downloadable package or compatibility with either OTA track.
for (const records of shelly.values()) {
  for (const version of Object.keys(shellyNotes)) {
    if (!records.has(version)) records.set(version, []);
  }
}
const history = availabilityHistory();
const wayback = branchJson('wayback-state', 'wayback.json');
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
const catalogue = [
  '---',
  'title: Firmware builds',
  'description: Browse the indexed Sonoff, Shelly and Meta Portal firmware histories by model and version.',
  '---',
  '',
  '<style>.sl-markdown-content table th, .sl-markdown-content table td { white-space: nowrap; }</style>',
  '',
  'Browse every indexed build by model and version. Sonoff and Shelly availability is measured by the daily URL monitor. Meta Portal package metadata is checked manually. A Wayback link appears only when a capture is recorded.',
  '',
  'The index is generated from [the source data files](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index). A missing version means it has not been found; it does not prove that the vendor never released it.',
  '',
  'First and last seen are dates when our monitor successfully fetched that download, not release or removal dates. A dash means no successful check is recorded. Sizes are from the source index; open a version for exact bytes, downloads and archives. On a phone, swipe a table sideways to see every column.',
  '',
];
catalogue.push(
  '## Release notes for other tracked panels',
  '',
  'The hardware reports below also record firmware versions or platform observations. Where no vendor notes were found, their package analysis remains separate from a vendor changelog.',
  '',
  '| Panel | Release notes |',
  '| --- | --- |',
);
const reports = {
  'smatek-s9e': '/hardware/panels/smatek/s9e/',
  'electron-wf2489t': '/hardware/panels/electron/wf2489t/',
  'electron-smt156': '/hardware/panels/electron/smt156/',
  'electron-wf1589t': '/hardware/panels/electron/wf1589t/',
  'tuya-tpa10': '/hardware/panels/tuya/tpa10/',
};
for (const [vendor, href] of Object.entries(reports))
  catalogue.push(`| [${vendorNotes[vendor].name}](${href}) | ${releaseNotes(vendor)} |`);
catalogue.push('');
let versionPages = 0;
let artifactCount = 0;
for (const model of models) {
  const records = model.track ? shelly.get(model.track) : parseSonoff(model.source);
  const guide = model.track
    ? '/hardware/panels/shelly/#choosing-and-installing-a-build'
    : '/hardware/firmware/nspanel-pro/#choosing-a-build-for-a-home-assistant-panel';
  const versions = [...records.keys()].sort(versionOrder);
  if (!versions.length) throw new Error(`No builds for ${model.name}`);
  catalogue.push(
    `## [${model.name}](${pathFor(model.slug, '')})`,
    '',
    `${versions.length} listed versions${model.track ? ` for the shared ${model.track} OTA track; some have vendor notes only` : ''}.`,
    '',
    `[Choosing and installing a build](${guide}).`,
    '',
    '| Version | Download | Size | First seen | Last seen | Release notes |',
    '| --- | --- | ---: | --- | --- | --- |',
  );
  const modelPage = [
    '---',
    `title: ${model.name} firmware`,
    `description: Every indexed firmware version for ${model.name}.`,
    '---',
    '',
    '<style>.sl-markdown-content table th, .sl-markdown-content table td { white-space: nowrap; }</style>',
    '',
    model.track
      ? `This model uses Shelly’s shared **${model.track}** OTA track. The same package is also listed under the other models on that track.`
      : 'These URLs belong to this model’s own Sonoff CDN channel.',
    '',
    `The list records found builds, not an installation recommendation. [Read the firmware guide](${guide}) before updating a panel.`,
    '',
    'First and last seen are successful monitor checks, not release or removal dates. A dash means no successful check is recorded.',
    '',
    '| Version | Download | Size | First seen | Last seen | Release notes |',
    '| --- | --- | ---: | --- | --- | --- |',
  ];
  for (const version of versions) {
    const artifacts = records.get(version);
    artifactCount += artifacts.length;
    const notesCell = ` <span style="display:block;white-space:normal;min-width:16rem;max-width:26rem">${releaseNotes(model.track ? 'shelly' : 'sonoff', version)}</span> |`;
    if (!artifacts.length) {
      const row = `| [${version}](${pathFor(model.slug, version)}) | No indexed package | — | — | — |${notesCell}`;
      catalogue.push(row);
      modelPage.push(row);
    }
    for (const artifact of artifacts) {
      const observed = status(history, artifact.url);
      const row = `| [${version}](${pathFor(model.slug, version)}) | ${clean(artifact.type)} | ${(artifact.bytes / 1048576).toFixed(1)} MiB | ${observed.first} | ${observed.last} |${notesCell}`;
      catalogue.push(row);
      modelPage.push(row);
    }
    const page = [
      '---',
      `title: ${model.name} ${version}`,
      `description: Download objects, availability history and archive links for ${model.name} firmware ${version}.`,
      '---',
      '',
      `[All ${model.name} versions](${pathFor(model.slug, '')}) · [Firmware guide](${guide})`,
      '',
      model.track
        ? `Packages indexed here belong to the shared **${model.track}** OTA track. Shelly replaces old CDN objects when a new version ships; use a recorded archive link for an older build.`
        : 'A URL here is a CDN observation, not a claim that this upgrade path has been tested on hardware.',
      '',
    ];
    page.push(releaseNotes(model.track ? 'shelly' : 'sonoff', version), '');
    if (model.track) {
      const note = shellyNotes[version];
      if (note) {
        const raw = `https://raw.githubusercontent.com/ShellyGroup/Wall-Display-Changelog/${note.commit}/README.md`;
        page.push(
          `[Vendor source file](${raw})` +
            (note.raw_wayback_ts
              ? ` · [Archived source file](https://web.archive.org/web/${note.raw_wayback_ts}/${raw})`
              : ' · Source file capture pending'),
          '',
        );
      }
      if (!artifacts.length)
        page.push(
          'No firmware package has been indexed for this version on this track. The vendor notes alone do not establish model compatibility.',
          '',
        );
    }
    for (const artifact of artifacts) {
      const observed = status(history, artifact.url);
      page.push(
        `## ${clean(artifact.type)}`,
        '',
        `- [Original vendor URL](${artifact.url})`,
        `- Archive: ${archiveLink(artifact, wayback)}`,
        `- Size: ${artifact.bytes.toLocaleString('en-US')} bytes`,
        `- Availability: ${observed.summary}`,
      );
      if (artifact.buildId)
        page.push(
          `- Build ID: \`${clean(artifact.buildId)}\``,
          `- Discovered: ${artifact.discovered}`,
        );
      page.push(
        '',
        '<details>',
        `<summary>Full availability history (${observed.full === 'No checks recorded yet.' ? 'no checks' : 'daily result'})</summary>`,
        '',
        '✓ available · × unavailable · days without a check are omitted',
        '',
        `<p>${observed.full.replaceAll('\n', '<br>')}</p>`,
        '</details>',
        '',
      );
    }
    write(`${model.slug}/${versionSlug(version)}.md`, page.join('\n'));
    versionPages++;
  }
  catalogue.push('');
  write(`${model.slug}/index.md`, modelPage.join('\n') + '\n');
}
// Meta's own signed links expire within weeks, so only proven archive copies are linked.
const meta = JSON.parse(readFileSync(join(data, 'fw-meta-portal.json'), 'utf8'));
const metaNotice =
  'Meta’s own download links expire after a few weeks, so they are not listed. The ones shown here before stopped working on 13 November 2026. Every Internet Archive copy linked here has the same checksum as Meta’s original package. **A download from the archive can take a minute or more to start.**';
for (const model of meta.models) {
  const builds = meta.families[model.family]?.builds;
  if (!/^meta-[a-z0-9-]+$/.test(model.slug) || !builds?.length)
    throw new Error(`Invalid Meta entry: ${model.slug}`);
  const context = `Production OTA family: **${model.family}**. Retail models can share one package; this mapping is not a cross-model installation test.`;
  const summary = [
    '| Version | Download | Size | First seen | Last seen | Release notes |',
    '| --- | --- | ---: | --- | --- | --- |',
  ];
  for (const build of builds) {
    const version = build.version;
    if (
      !/^\d{16}$/.test(version) ||
      !Number.isSafeInteger(build.bytes) ||
      build.bytes <= 0 ||
      !/^[a-f0-9]{64}$/.test(build.sha256) ||
      !/^[a-f0-9]{40}$/.test(build.sha1) ||
      !/^\d+$/.test(build.android) ||
      !Number.isInteger(build.sdk) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(build.securityPatch) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(build.checked) ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(build.buildDateUtc)
    )
      throw new Error(`Invalid Meta build: ${model.slug} ${version}`);
    const download = metaDownload(build);
    summary.push(
      `| [${version}](${pathFor(model.slug, version)}) | ${download} | ${(build.bytes / 1048576).toFixed(1)} MiB | — | — | <span style="display:block;white-space:normal;min-width:16rem;max-width:26rem">${releaseNotes('meta', version)}</span> |`,
    );
    write(
      `${model.slug}/${versionSlug(version)}.md`,
      [
        '---',
        `title: ${model.name} ${version}`,
        `description: Verified package metadata for ${model.name} firmware ${version}.`,
        '---',
        '',
        `[All ${model.name} versions](${pathFor(model.slug, '')})`,
        '',
        context,
        '',
        releaseNotes('meta', version),
        '',
        metaNotice,
        '',
        '## Full OTA package',
        '',
        `- Download: ${download}`,
        `- Build: \`${version}\``,
        `- Build date (UTC): ${build.buildDateUtc.replace('T', ' ').replace('Z', '')}`,
        `- Size: ${build.bytes.toLocaleString('en-US')} bytes`,
        `- SHA-256: \`${build.sha256}\``,
        `- Android: ${build.android} (SDK ${build.sdk})`,
        `- Security patch: ${build.securityPatch}`,
        `- Metadata checked: ${build.checked}`,
        ...(build.archive ? [`- Archive copy checked: ${build.archive.checked}`] : []),
        '- Format: full A/B OTA ZIP',
        '',
        'Size and SHA-256 were checked against the vendor update response and the complete original ZIP. Android, security patch and build date values come from the package metadata. The build date is the OTA build timestamp; the release date is not established. OEM signature validation and installation were not tested.',
        '',
        'These are observed builds, not a complete release history.',
        '',
      ].join('\n'),
    );
    versionPages++;
    artifactCount++;
  }
  summary.push('');
  catalogue.push(`## [${model.name}](${pathFor(model.slug, '')})`, '', metaNotice, '', ...summary);
  write(
    `${model.slug}/index.md`,
    [
      '---',
      `title: ${model.name} firmware`,
      `description: Indexed firmware package metadata for ${model.name}.`,
      '---',
      '',
      context,
      '',
      releaseNotes('meta', builds[0].version),
      '',
      metaNotice,
      '',
      ...summary,
    ].join('\n'),
  );
}
write('index.md', catalogue.join('\n') + '\n');
console.log(
  `Generated ${models.length + meta.models.length} model pages, ${versionPages} version pages and ${artifactCount} model artifact rows from .dat and data branches`,
);
