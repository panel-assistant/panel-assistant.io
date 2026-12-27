// Checks the built site against what Panel Assistant and the panel app do: run after `npm run build`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const LOCALES = [
  'da',
  'de',
  'es',
  'fi',
  'fr',
  'hu',
  'it',
  'nb',
  'nl',
  'pl',
  'pt-pt',
  'ro',
  'sv',
  'uk',
  'zh-hans',
  'zh-hant',
];
const FIRST_USE_LOCALES = ['sv', 'da', 'pt-pt', 'nb', 'ro', 'hu', 'zh-hant', 'fi'];

// Public label contract: this pinned English subset keeps removal guidance aligned with Panel Assistant.
const removalStrings = JSON.parse(
  readFileSync(new URL('./fixtures/pa-removal-strings.json', import.meta.url), 'utf8'),
);
const REMOVE_BUTTON = removalStrings.entity.button.remove_from_panel.name;
const REMOVE_MENU = removalStrings.options.step.init.menu_options.remove_app;
const REMOVE_REPAIR = removalStrings.issues.remove_from_panel.title.replace('{panel}', '<panel>');
// The broadcast that frees an ADB uninstall of the panel app, as Panel Assistant's own removal sends it.
const RELEASE_RECEIVER = 'ReleaseDeviceAdminReceiver';

// Strips tags until the text stops changing, the form CodeQL asks for (js/incomplete-multi-character-sanitization). The text is compared, never rendered.
const stripTags = (s) => {
  let previous;
  do {
    previous = s;
    s = s.replace(/<[^>]+>/g, '');
  } while (s !== previous);
  return s;
};
// Cuts every block of one element out by position, so no opening tag can survive; an unclosed block is cut to the end.
const dropBlocks = (s, tag) => {
  const open = new RegExp(`<${tag}\\b`);
  for (;;) {
    const start = s.search(open);
    if (start < 0) return s;
    const end = s.indexOf(`</${tag}>`, start);
    s = s.slice(0, start) + (end < 0 ? '' : s.slice(end + tag.length + 3));
  }
};
const html = (path) => readFileSync(`dist${path}index.html`, 'utf8');
const plain = (fragment) =>
  stripTags(dropBlocks(dropBlocks(fragment, 'script'), 'style'))
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ');
// The page's own content, without the navigation, which names every page.
const content = (path) => html(path).split('<main')[1] ?? '';
const text = (path) => plain(content(path));
const elements = (path, tags = 'p|li') =>
  [...content(path).matchAll(new RegExp(`<(${tags})\\b[^>]*>([\\s\\S]*?)<\\/\\1>`, 'g'))].map((m) =>
    plain(m[2]),
  );
const localized = (path) =>
  ['', ...LOCALES.map((l) => `/${l}`)]
    .filter((p) => existsSync(`dist${p}${path}index.html`))
    .map((p) => p + path);

const englishPages = (dir = 'dist') =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      return dir === 'dist' && LOCALES.includes(name) ? [] : englishPages(path);
    }
    return name === 'index.html' ? [path.slice('dist'.length, -'index.html'.length)] : [];
  });

test('a page that tells the reader to uninstall the panel app names how to release its device admin', () => {
  const tellsToUninstall = (t) =>
    /\buninstalling first\b|\b(adb|pm) uninstall\b/i.test(t) || /^Uninstall\b/.test(t);
  const instructing = englishPages().filter((path) =>
    elements(path).some((t) => tellsToUninstall(t.trim())),
  );
  assert.ok(
    instructing.includes('/reference/development-environment/'),
    'the check no longer sees the developer page',
  );
  const missing = instructing.filter((path) => {
    const t = text(path);
    return !t.includes(RELEASE_RECEIVER) && !t.includes(REMOVE_MENU);
  });
  assert.deepEqual(missing, []);
});

test('published removal guidance names the product actions and links to removal advice', () => {
  assert.ok(
    elements('/manage/removal-risks/').some(
      (paragraph) => paragraph.includes('Configure') && paragraph.includes(REMOVE_MENU),
    ),
  );
  const guidance = text('/manage/removal-risks/');
  assert.ok(guidance.includes(`device page also has a ${REMOVE_BUTTON} button`));
  assert.ok(guidance.includes(REMOVE_REPAIR));
  const repairs = text('/home-assistant/repairs/');
  assert.ok(repairs.includes(REMOVE_REPAIR));
  assert.match(content('/home-assistant/repairs/'), /href="\/manage\/removal-risks\/"/);
});

test('the removal guide explains entry deletion and how to recover if it happened first', () => {
  const guidance = text('/manage/removal-risks/');
  assert.match(guidance, /Successful removal deletes the panel from Home Assistant/);
  assert.match(guidance, /Deleting the panel’s entry in Home Assistant leaves ha-paneld installed/);
  assert.match(
    guidance,
    /Before deleting the entry, use the removal option described above to remove the app/,
  );
  assert.match(
    guidance,
    /If you have already deleted the entry, add the panel again in Home Assistant, then use the removal option described above/,
  );
});

test('no display-sizing page says no standard values ship', () => {
  const removed = [
    'no standard values ship',
    'keine Standardwerte',
    'no se incluyen valores estándar',
    'aucune valeur standard',
    'non vengono forniti valori standard',
    '不提供统一的标准数值',
  ];
  const pages = localized('/manage/display-sizing/');
  assert.ok(pages.length > 1);
  for (const path of pages) {
    const t = text(path);
    for (const phrase of removed) assert.ok(!t.includes(phrase), `${path} still says "${phrase}"`);
  }
  const english = text('/manage/display-sizing/');
  assert.match(english, /recommended density/);
});

test('no prepare-a-panel page asks for a fixed address, and the English page says a moved panel is followed', () => {
  const pages = localized('/install/prepare-a-panel/');
  assert.ok(pages.length > 1);
  for (const path of pages)
    assert.ok(!text(path).includes('DHCP'), `${path} still asks for a DHCP reservation`);
  assert.match(text('/install/prepare-a-panel/'), /follows a panel whose address changes/);
});

test('published preparation guidance distinguishes network ADB from unsupported paired wireless debugging', () => {
  // Published documentation contract: TCP 5555 is supported; Android's paired method is not.
  const guidance = [
    ['', /network ADB on TCP port 5555/, /paired Wireless debugging[^.]*not supported/],
    [
      'nl',
      /netwerk-ADB op TCP-poort 5555/,
      /Draadloze foutopsporing[^.]*via koppeling\. [^.]*niet ondersteunt/,
    ],
    [
      'pl',
      /sieciowe ADB na porcie TCP 5555/,
      /Debugowanie bezprzewodowe[^.]*parowania[^.]*nie obsługuje/,
    ],
    [
      'uk',
      /мережевий ADB на TCP-порту 5555/,
      /Бездротове налагодження[^.]*зі сполученням[^.]*не підтримує/,
    ],
  ];
  for (const [locale, network, unsupported] of guidance) {
    const path = `${locale ? `/${locale}` : ''}/install/prepare-a-panel/`;
    const shown = text(path);
    assert.match(shown, network, `${path} must name the supported network connection`);
    assert.match(shown, unsupported, `${path} must distinguish the unsupported paired method`);
  }
});

test('the install-recovery topic Panel Assistant links from its install failures lands on a section for each way an install stops', () => {
  const topics = JSON.parse(readFileSync('worker/topics.json', 'utf8'));
  const [page, anchor] = topics['install-recovery'].split('#');
  const section = content(page).split(`id="${anchor}"`)[1]?.split('<h2')[0];
  assert.ok(section, `${page} has no #${anchor}`);
  for (const id of [
    'no-apk-was-installed',
    'installed-but-not-started-or-checked',
    'the-install-may-have-changed-the-panel',
  ])
    assert.ok(section.includes(`id="${id}"`), `#${anchor} has no #${id}`);
  const uncertain = plain(section.split('id="the-install-may-have-changed-the-panel"')[1]);
  assert.match(uncertain, /stopped with an unrecognised result/);
  const context = plain(section.split('<h3')[0]);
  assert.match(
    context,
    /already added[^?]*allowing updates[^?]*Configure[^?]*Repair\? Then retry there\. Do not add the integration again, even where a step says so/,
  );
});

test('the update-webview topic the panel app links from its browser engine step lands on the stock versions and the sideload steps', () => {
  const topics = JSON.parse(readFileSync('worker/topics.json', 'utf8'));
  const page = content(topics['update-webview']);
  for (const id of ['stock-versions-and-known-working-replacements', 'sideload-and-verify'])
    assert.ok(page.includes(`id="${id}"`), `${topics['update-webview']} has no #${id}`);
});

test('the Sonoff WebView section gives the managed route and manual fallback', () => {
  const section = content('/hardware/panels/sonoff/')
    .split('id="webview-update-this-first"')[1]
    ?.split('<h2')[0];
  assert.ok(section, 'the existing WebView section anchor must resolve');
  const guidance = plain(section);
  assert.match(guidance, /installation and panel-app updates started from Home Assistant/i);
  assert.match(guidance, /verified compatible WebView/);
  assert.match(guidance, /unfinished[^.]*Try again[^.]*update Repair/);
  assert.match(guidance, /manual fallback[^.]*adb/i);
  assert.match(guidance, /Chromium 107/);
  assert.match(guidance, /Chromium 138/);
});

test('the control reference offers the Volume number only on a panel without a speaker', () => {
  // Panel Assistant 1.0 creates no number.<panel>_volume on a panel with a speaker, and removes an old one.
  const rows = elements('/reference/api/', 'p|li|tr');
  const volume = rows.filter((e) => /number\.&lt;panel&gt;_volume|Volume number/.test(e));
  assert.ok(volume.length > 0);
  for (const row of volume) assert.match(row, /without a speaker/, row);
  const set = rows.find((e) => e.startsWith('Set the volume.'));
  assert.match(
    set ?? '',
    /speaker[^.]*media_player\.volume_set|media_player\.volume_set[^.]*speaker/,
  );
});

test('no instruction for a Configure page setting asks the reader to save', () => {
  // The 1.0 Configure page sends each change as it is made and has no Save button. Settings reference
  // pages exist only for 0.9 releases, which had one, so their Save steps stay, except the Zigbee
  // router's: a preview reader follows the newest page, and the 0.9 app's own hint still says to save.
  const step = /^save\b|\band save\b|\bbefore you save\b|\bsave any\b/i;
  for (const path of [
    '/manage/voice-assistant/',
    '/manage/custom-wake-words/',
    '/manage/built-in-renderer/',
  ])
    assert.deepEqual(
      elements(path).filter((e) => step.test(e.trim())),
      [],
      path,
    );
  const settings = englishPages().filter((p) => p.startsWith('/reference/settings/v'));
  const zigbee = settings.filter((p) => content(p).includes('<h3 id="zigbee_router"'));
  assert.ok(zigbee.length > 0);
  for (const path of zigbee) {
    const section = content(path).split('<h3 id="zigbee_router"')[1].split('<h3 ')[0];
    const steps = [...section.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => plain(m[1]));
    assert.deepEqual(
      steps.filter((e) => step.test(e.trim())),
      [],
      path,
    );
  }
});

// Reader contract: inspect built page content, including the routes offered to new owners.
test('panel access guidance distinguishes initial debugging from root and unknown routes', () => {
  for (const model of ['electron/wf1589t', 'electron/smt156', 'electron/smt97t']) {
    const t = text(`/hardware/panels/${model}/`);
    assert.match(t, /Initial debugging access/);
    assert.match(t, /TCP port 5555[^.]*not established/);
    assert.match(t, /initial USB debugging[^.]*not established/i);
    assert.match(t, /root[^.]*already working ADB connection/i);
  }
  assert.match(
    text('/hardware/panels/smatek/s9e/'),
    /Initial debugging access[\s\S]*network ADB on TCP port 5555 automatically at every boot/i,
  );
  assert.match(
    text('/hardware/panels/electron/wf2489t/'),
    /Initial debugging access[\s\S]*Stock V1\.0A[\s\S]*USB debugging[\s\S]*Supplier V2\.0[\s\S]*TCP port 5555/i,
  );
  assert.match(
    text('/hardware/panels/sunworld/yc-sm55p/'),
    /Initial debugging access[\s\S]*TCP port 5555 enabled out of the box[\s\S]*Android 11 or 13/i,
  );
  assert.match(
    text('/hardware/panels/sonoff/nspanel-pro-gen2-86/'),
    /Initial debugging access[\s\S]*eWeLink Developer Mode[\s\S]*TCP port 5555[\s\S]*4\.6\.0 and 4\.7\.0/i,
  );
  for (const model of ['wall-display', 'wall-display-x2', 'wall-display-x1i', 'wall-display-xl']) {
    assert.match(
      text(`/hardware/panels/shelly/${model}/`),
      /Initial debugging access[\s\S]*TCP port 5555[^.]*not established/,
    );
  }
  assert.match(text('/install/prepare-a-panel/'), /USB access is also unverified/);
});

test('find-a-good-panel lists the four verified panels under recorded setup steps', () => {
  const body = content('/install/find-a-good-panel/');
  const recorded = body
    .split('<h3 id="set-up-from-the-makers-firmware-with-the-steps-recorded"')[1]
    .split('<h3 id="running-but-the-first-step-is-not-yet-recorded"')[0];
  for (const href of [
    '/hardware/panels/smatek/s9e/',
    '/hardware/panels/electron/wf2489t/',
    '/hardware/panels/sunworld/yc-sm55p/',
    '/hardware/panels/sonoff/nspanel-pro-gen2-86/',
  ]) {
    assert.ok(recorded.includes(`href="${href}"`), `missing ${href} in recorded steps table`);
  }
});

test('buttonless rescue guide leads with safety, non-destructive fixes, and vendor recovery routes', () => {
  const html = content('/hardware/guides/rescue-a-stuck-panel/');
  const t = text('/hardware/guides/rescue-a-stuck-panel/');

  const h2s = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => plain(m[1]));
  const safetyH2 = h2s.indexOf('Safety and cables first');
  const stage1H2 = h2s.indexOf('Stage 1: rescue without wiping');
  const removalH2 = h2s.findIndex((h) =>
    h.startsWith('Removing a broken app or standalone WebView update'),
  );
  const stage2H2 = h2s.indexOf('Stage 2: vendor recovery routes');
  assert.ok(
    safetyH2 >= 0 && stage1H2 > safetyH2 && removalH2 > stage1H2 && stage2H2 > removalH2,
    `expected top-level H2 order safety -> stage 1 -> removal -> stage 2; got ${JSON.stringify(h2s)}`,
  );

  const stage1Html = html
    .split(/<h2\b[^>]*>Stage 1: rescue without wiping<\/h2>/)[1]
    .split(/<h2\b/)[0];
  assert.doesNotMatch(plain(stage1Html), /\badb\b[^\n]*\buninstall\b/i);
  assert.match(plain(stage1Html), /pm disable-user/);

  assert.match(t, /Switch off the mains breaker/);
  assert.match(t, /Win \+ I/);
  assert.match(t, /5 interrupted power cycles/);
  assert.match(t, /Never wipe or format the updatekey partition/);
  assert.match(t, /Do not factory reset a working Meta Portal/);
  assert.doesNotMatch(t, /\badb root\b|\bsu 0\b|magisk/i);
  assert.ok(html.includes('adb -s &quot;$TARGET&quot;') || t.includes('adb -s "$TARGET"'));

  const src = readFileSync('src/content/docs/hardware/guides/rescue-a-stuck-panel.md', 'utf8');
  const bashBlocks = [...src.matchAll(/```bash\n([\s\S]*?)```/g)].map((m) => m[1]);
  assert.ok(
    bashBlocks.length >= 4,
    'expected separate network and USB bash setup blocks plus rescue blocks',
  );
  assert.match(bashBlocks[0], /TARGET="\$PANEL_IP:5555"/);
  assert.doesNotMatch(bashBlocks[0], /YOUR_USB_SERIAL/);
  assert.match(bashBlocks[1], /TARGET=YOUR_USB_SERIAL/);
  assert.doesNotMatch(bashBlocks[1], /PANEL_IP/);
  for (const [i, block] of bashBlocks.entries()) {
    const check = spawnSync('bash', ['-n'], { input: block, encoding: 'utf8' });
    assert.equal(check.status, 0, `bash -n failed on block ${i + 1}: ${check.stderr}`);
    assert.ok(
      [...block.matchAll(/^TARGET=/gm)].length <= 1,
      `bash block ${i + 1} assigns TARGET more than once`,
    );
  }
  const psBlocks = [...src.matchAll(/```powershell\n([\s\S]*?)```/g)].map((m) => m[1]);
  assert.ok(psBlocks.length >= 2, 'expected separate network and USB PowerShell setup blocks');
  assert.match(psBlocks[0], /\.\\adb\.exe connect \$TARGET/);
  assert.doesNotMatch(psBlocks[0], /YOUR_USB_SERIAL/);
  assert.match(psBlocks[1], /\$TARGET = "YOUR_USB_SERIAL"/);
  assert.doesNotMatch(psBlocks[1], /PANEL_IP/);
  for (const [i, block] of psBlocks.entries()) {
    assert.ok(
      [...block.matchAll(/^\$TARGET\s*=/gm)].length <= 1,
      `powershell block ${i + 1} assigns $TARGET more than once`,
    );
  }
});

test('the active old-app Repair contains the manual route in every locale', () => {
  for (const locale of ['', ...LOCALES.map((name) => `/${name}`)]) {
    const path = `${locale}/home-assistant/repairs/`;
    const body = content(path);
    const section = body.match(/<a id="old-app-needs-090">[\s\S]*?<\/ol>/)?.[0] ?? '';
    const removal = content(`${locale}/manage/removal-risks/`)
      .split('<p>')
      .find((p) => p.includes(`href="${locale}/home-assistant/repairs/#`));
    const action = locale ? removal?.match(/<strong>([^<]+)<\/strong>/)?.[1] : REMOVE_MENU;
    assert.ok(action && section.includes(`<strong>${action}</strong>`), path);
    assert.doesNotMatch(section, /adb (connect|uninstall)/i, path);
    assert.ok(section.includes(`href="${locale}/install/installing-ha-paneld/"`), path);
    assert.equal([...section.matchAll(/<li>/g)].length, 6, path);
    assert.doesNotMatch(body, /upgrade-to-1-0|mqtt-panel-needs-090/, path);
  }
  assert.match(
    text('/home-assistant/repairs/'),
    /Export settings.*Remove from this panel.*Import settings.*Reconnect.*Browser sign-in/,
  );
});

test('the old-app Repair warns about lost Settings access before the home screen changes', () => {
  const section = content('/home-assistant/repairs/').match(
    /<a id="old-app-needs-090">[\s\S]*?<\/ol>/,
  )[0];
  const risks = section.indexOf('href="/manage/removal-risks/"');
  const restore = section.indexOf('Restore the home screen');
  const settings = section.indexOf(
    'href="/manage/removal-risks/#opening-android-settings-from-ha-paneld"',
  );
  const uninstall = section.indexOf('Uninstall</strong>');
  assert.ok(risks >= 0 && risks < settings && settings < restore && restore < uninstall);
  assert.match(section, /If you cannot, stop here and keep using the old app/);
  assert.match(section, /no other home app to choose, do not uninstall/);
  assert.match(section, /Do not reset the panel/);
  assert.doesNotMatch(section, /<code|adb (connect|uninstall)/);
});

test('the removal guide says a recovery boot erases the panel wherever it offers one', () => {
  const offers = content('/manage/removal-risks/')
    .split(/recovery boot with a computer/)
    .slice(1);
  assert.equal(offers.length, 2);
  for (const after of offers) assert.match(plain(after.slice(0, 120)), /erases the panel/);
});

test('a shared wake word is removed only after its replacement works', () => {
  const repairs = content('/home-assistant/repairs/');
  const guide = content('/manage/custom-wake-words/');
  const section = (body, id) => body.split(`id="${id}"`)[1].split(/<h[23]/)[0];
  for (const id of ['wake-word-kept', 'wake-word-refused']) {
    const repair = section(repairs, id);
    assert.ok(repair.includes('/manage/custom-wake-words/#replacing-a-shared-wake-word'), id);
    assert.doesNotMatch(plain(repair), /select Remove/, id);
  }
  assert.match(
    plain(section(guide, 'replacing-a-shared-wake-word')),
    /import both files.*Starts.*untick the old one.*works on.*Remove.*tick the old one again/,
  );
  assert.doesNotMatch(text('/manage/custom-wake-words/'), /remove the shared wake word first/);
});

// Installation, updates and Repairs happen in Home Assistant; hardware and reference pages may show
// commands.
test('install, update and repair guidance needs no command line', () => {
  const pages = ['start', 'install', 'home-assistant', 'manage'].flatMap((dir) =>
    readdirSync(`dist/${dir}`)
      .filter((name) => existsSync(`dist/${dir}/${name}/index.html`))
      .map((name) => `/${dir}/${name}/`),
  );
  assert.ok(pages.length > 20, `only ${pages.length} pages found`);
  const shell = /<pre data-language="(sh|bash|shell|console|powershell)"/;
  const command =
    /\b(adb (install|uninstall|shell|devices|tcpip|connect|root|push|pull|reboot)|platform-tools|fastboot)\b/i;
  const offending = pages.filter((p) => {
    const body = content(p);
    return shell.test(body) || command.test(plain(body));
  });
  assert.deepEqual(offending, []);
  const home = text('/');
  assert.match(
    home,
    /Install from your browser.*USB install runs from Home Assistant in Chrome or Edge/,
  );
  assert.match(home, /Sonoff NSPanel Pro.*tested\s+2\.6\.8-beta\.33.*Tuya TPA10.*manual update/);
  assert.match(home, /tries to back up the panel’s settings.*returns on the selected version/);
  assert.doesNotMatch(home, /interrupted install is safe to run again|picks up where it left off/);
});

test('bookmarked security mode pages send readers to the security reference in their language', () => {
  for (const prefix of ['', ...LOCALES.map((locale) => `/${locale}`)]) {
    const oldPage = html(`${prefix}/manage/security-mode/`);
    const target = `${prefix}/reference/security/`;
    assert.ok(
      oldPage.includes(`http-equiv="refresh" content="0;url=${target}"`),
      `${prefix}/manage/security-mode/ must redirect to ${target}`,
    );
    assert.match(content(target), /<h1\b/);
  }
});

test('first-use and recovery links preserve the locale and inherited anchors', () => {
  const recovery = '/manage/updates-and-recovery/#a-panel-that-cannot-be-updated';
  const webView = '/hardware/guides/update-the-webview/#manual-fallback';
  const paths = [
    ['/hardware/panels/meta/portal-10-gen2/', recovery],
    ['/home-assistant/repairs/', recovery],
    ['/hardware/panels/meta/portal-10-gen2/', '/install/install-over-usb/'],
    ['/hardware/panels/meta/portal-10-gen2/', '/install/installing-ha-paneld/'],
    ['/hardware/', '/hardware/panels/sonoff/#gaining-adb-and-root-access'],
    ['/hardware/panels/sonoff/', webView],
  ];
  for (const [from, to] of paths) {
    assert.ok(content(from).includes(`href="${to}"`), from);
    for (const locale of FIRST_USE_LOCALES) {
      const prefix = `/${locale}`;
      assert.ok(content(prefix + from).includes(`href="${prefix + to}"`), prefix + from + to);
      const [pathname, fragment] = to.split('#');
      if (fragment) assert.ok(content(prefix + pathname).includes(`id="${fragment}"`), prefix + to);
    }
  }
});

test('the localized WebView guide links to the TPA10 procedure in the same locale', () => {
  const guide = '/hardware/guides/update-the-webview/';
  const model = '/hardware/panels/tuya/tpa10/';
  const anchor = 'webview-update-this-first';
  assert.ok(content(guide).includes(`href="${model}#${anchor}"`), guide);
  for (const locale of FIRST_USE_LOCALES) {
    const prefix = `/${locale}`;
    const path = prefix + guide;
    const language = { 'pt-pt': 'pt-PT', 'zh-hant': 'zh-TW' }[locale] ?? locale;
    const article = content(path);
    assert.match(article, new RegExp(`^ [^>]*\\blang="${language}"`), path);
    assert.ok(article.includes(`href="${prefix + model}#${anchor}"`), path);
    assert.ok(content(prefix + model).includes(`id="${anchor}"`), prefix + model);
  }
});

test('USB update recovery instructions use the article language and local installer link', () => {
  const debugging = {
    da: 'netværksfejlfinding',
    fi: 'verkkovirheenkorjauksen',
    hu: 'hálózati hibakeresést',
    nb: 'nettverksfeilsøking',
    'pt-pt': 'depuração de rede',
    ro: 'depanarea prin rețea',
    sv: 'nätverksfelsökningen',
    'zh-hant': '網路偵錯',
  };
  const installer = '/install/install-over-usb/';
  const anchor = 'it-starts-inside-home-assistant';
  for (const locale of FIRST_USE_LOCALES) {
    const path = `/${locale}/manage/updates-and-recovery/`;
    const href = `/${locale}${installer}#${anchor}`;
    const article = content(path);
    const steps = [...article.matchAll(/<ol\b[^>]*>([\s\S]*?)<\/ol>/g)].find((m) =>
      m[1].includes(`href="${href}"`),
    );
    assert.ok(steps, path);
    const reason = elements(path, 'p').find(
      (p) => p.includes('Meta Portal') && p.includes('Shelly'),
    );
    assert.ok(reason?.includes(debugging[locale]), path);
    assert.doesNotMatch(steps[1], /lang="en"|Always allow from this computer/, path);
    const approval = steps[1].split('</li>')[3];
    assert.match(approval, /<strong>[^<]+<\/strong>.*<strong>[^<]+<\/strong>/s, path);
    assert.ok(content(`/${locale}${installer}`).includes(`id="${anchor}"`), path);
  }
});

test('first-use pages no longer fall back to English instructions', () => {
  for (const locale of LOCALES) {
    for (const route of [
      'install/supported-panels',
      'start/getting-started',
      'home-assistant/custom-integration',
      'hardware/guides/update-the-webview',
    ]) {
      const path = `/${locale}/${route}/`;
      const article = content(path);
      const language =
        { 'pt-pt': 'pt-PT', 'zh-hans': 'zh-CN', 'zh-hant': 'zh-TW' }[locale] ?? locale;
      assert.match(article, new RegExp(`^ [^>]*\\blang="${language}"`), path);
      assert.ok(
        plain(article).includes(route.endsWith('webview') ? 'WebView' : 'Panel Assistant'),
        path,
      );
      assert.doesNotMatch(
        article,
        /<(span|div) lang="en">|Panel Assistant runs on ARM|The hard part|The installer\.|The plain sideload below/,
        path,
      );
    }
  }
});

test('owner-prepared panels are separated on Choose a panel and Aqara Panel Hub S1 Plus records facts without bypass advice', () => {
  const aqaraHtml = content('/hardware/panels/aqara/panel-hub-s1-plus/');
  assert.match(aqaraHtml, /class="custom-os-banner/);
  const aqara = plain(aqaraHtml);
  const aqaraBannerTitle = aqaraHtml.match(/class="custom-os-banner-title"[^>]*>([^<]*)/);
  assert.equal(
    aqaraBannerTitle?.[1].trim().replace(/&#(?:39|x27);|&apos;/gi, "'"),
    "Supported once you've prepared Android yourself",
  );
  assert.match(aqara, /Aqara Panel Hub S1 Plus/);
  assert.match(aqara, /lumi\.switch\.agl003/);
  assert.match(aqara, /locked bootloader/i);
  assert.match(aqara, /no user-facing Developer Options or ADB toggle/i);
  assert.match(aqara, /armeabi-v7a/);
  assert.match(aqara, /74\.0\.3729\.186/);
  assert.match(
    aqara,
    /ISRG Root X1[\s\S]{0,60}omits ISRG Root X2[\s\S]{0,80}anchor in ISRG Root X1/,
  );
  assert.match(aqara, /\/dev\/ttyS3[\s\S]{0,220}bracket_cli[\s\S]{0,140}4\.1\.85/);
  assert.match(aqara, /0\.12\.85[\s\S]{0,60}0\.13\.85[\s\S]{0,80}8\.0\.2014/);
  assert.match(aqara, /\/dev\/spidev2\.0[\s\S]{0,120}PH19[\s\S]{0,60}PB8[\s\S]{0,60}PB7/);
  assert.match(aqara, /VI5300[\s\S]{0,160}inverted binary[\s\S]{0,60}1\.0 = near, 0\.0 = far/);
  assert.match(aqara, /\/dev\/vi5300[\s\S]{0,60}0x8010700c[\s\S]{0,80}0x4004700f/);
  assert.match(aqara, /MK6212/);
  assert.match(aqara, /com\.lumi\.systemmanager[\s\S]{0,120}sys\.gateway\.config 3/);
  assert.match(
    aqara,
    /Static firmware analysis identifies[\s\S]{0,180}com\.lumi\.ota[\s\S]{0,80}com\.aqara\.inhome\.launcher/,
  );
  assert.match(aqara, /4-channel digital microphone array/i);
  assert.doesNotMatch(aqara, /\b(lichun|event6|ahold|bhold|pwm1|radar)\b/i);
  assert.doesNotMatch(aqara, /\b(edl|fel|exploit|magisk|sideload|unleashed|glassworks)\b/i);

  for (const [path, lang] of [
    ['/hardware/panels/amazon/echo-show-5-gen2/', 'en'],
    ['/de/hardware/panels/amazon/echo-show-5-gen2/', 'de'],
    ['/zh-hant/hardware/panels/amazon/echo-show-5-gen2/', 'zh-TW'],
    ['/hardware/panels/lenovo/thinksmart-view/', 'en'],
  ]) {
    const banner = content(path).match(/<aside class="custom-os-banner[^"]*" role="note"[^>]*>/);
    assert.equal(banner?.[0].match(/\blang="([^"]*)"/)?.[1], lang, path + ' banner language');
  }
  assert.match(
    content('/de/hardware/panels/amazon/echo-show-5-gen2/'),
    /class="confidence-heading[^"]*" lang="de"/,
    'localized confidence heading on /de/ must keep lang="de"',
  );

  for (const locale of ['', ...LOCALES]) {
    const path = (locale ? `/${locale}` : '') + '/install/supported-panels/';
    const lang =
      { 'pt-pt': 'pt-PT', 'zh-hans': 'zh-CN', 'zh-hant': 'zh-TW' }[locale] ?? (locale || 'en');
    const page = html(path);
    const pageLang = page.match(/<html\b[^>]*\blang="([^"]*)"/)?.[1];
    assert.equal(pageLang, lang, path + ' page language');

    const desktopToc = page.match(/<starlight-toc[\s\S]*?<\/starlight-toc>/)?.[0];
    const mobileToc = page.match(/<mobile-starlight-toc[\s\S]*?<\/mobile-starlight-toc>/)?.[0];
    for (const toc of [desktopToc, mobileToc]) {
      const link = toc?.match(/<a\b[^>]*href="#owner-prepared-panels"[^>]*>/);
      assert.ok(link, path + ' TOC links to the owner-prepared section');
      const linkLang = link[0].match(/\blang="([^"]*)"/)?.[1] ?? pageLang;
      assert.equal(linkLang, lang, path + ' TOC link language');
    }
    const heading = page.match(/<h2 id="owner-prepared-panels"[^>]*>/);
    const note = page.match(/<p class="owner-prepared-note[^"]*"[^>]*>/);
    assert.equal(
      heading?.[0].match(/\blang="([^"]*)"/)?.[1],
      lang,
      path + ' section heading language',
    );
    assert.equal(note?.[0].match(/\blang="([^"]*)"/)?.[1], lang, path + ' section note language');
  }

  const hardwareSection = content('/hardware/')
    .split('<h2 id="known-locked--unsupported-stock-panels">')[1]
    ?.split('<h2 ')[0];
  assert.ok(
    hardwareSection,
    '/hardware/ must keep the Known locked / unsupported stock panels section',
  );
  for (const slug of [
    '/hardware/panels/aqara/panel-hub-s1-plus/',
    '/hardware/panels/amazon/echo-show-5-gen2/',
    '/hardware/panels/lenovo/thinksmart-view/',
  ]) {
    assert.ok(
      hardwareSection.includes(`href="${slug}"`),
      `/hardware/ locked section must link ${slug}`,
    );
  }

  const thinkSmartHtml = html('/hardware/panels/lenovo/thinksmart-view/');
  const thinkSmartPlain = plain(content('/hardware/panels/lenovo/thinksmart-view/'));
  assert.match(thinkSmartPlain, /CD-18781Y/);
  assert.match(
    thinkSmartPlain,
    /revision 0\.4\.1\. It needs panel app 1\.1\.0-rc1 or newer[\s\S]{0,120}ro\.lineage\.device=starfire/,
  );
  assert.match(thinkSmartPlain, /earlier 0\.3\.0 revision[\s\S]{0,80}no LineageOS check/);
  assert.doesNotMatch(thinkSmartPlain, /earlier 1\.0 draft/i);
  assert.match(
    thinkSmartPlain,
    /Microsoft Teams on the Teams edition, or Zoom on the Zoom edition/,
  );
  assert.match(thinkSmartPlain, /Stock firmware is unsupported on both editions/);
  assert.doesNotMatch(thinkSmartPlain, /firmware is locked to Microsoft Teams/i);
  assert.match(thinkSmartPlain, /armeabi-v7a/);
  assert.match(thinkSmartPlain, /com\.android\.webview/);
  assert.match(thinkSmartPlain, /KEYCODE_SLEEP/);
  assert.match(thinkSmartHtml, /LineageOS 15\.1 \(Android 8\.1\)/);
  assert.doesNotMatch(thinkSmartHtml, /LineageOS 8\.1/i);
  assert.doesNotMatch(thinkSmartPlain, /\b(edl|fel|exploit|magisk|sideload)\b/i);

  const echoPlain = plain(content('/hardware/panels/amazon/echo-show-5-gen2/'));
  for (const codename of ['checkers', 'cronos', 'crown', 'rook']) {
    assert.match(echoPlain, new RegExp(`\\b${codename}\\b`));
  }
  assert.match(echoPlain, /Panel Assistant 1\.1[\s\S]{0,140}ro\.product\.system\.device/);
  assert.match(echoPlain, /zero-root posture[\s\S]{0,140}AccessibilityService/i);
  assert.match(
    echoPlain,
    /default to brightness-zero[\s\S]{0,120}intended to keep touch-wake available pending live bench evidence/i,
  );
  assert.match(echoPlain, /goodix-ts\.idc[\s\S]{0,120}checkers, cronos and rook/i);
  assert.match(echoPlain, /dashboard_zoom: 85/);
  assert.match(echoPlain, /OPT3001[\s\S]{0,80}no optical proximity sensor/i);
  assert.match(echoPlain, /Echo Spot/);
  assert.match(echoPlain, /armeabi-v7a/);
  assert.match(echoPlain, /read-only/i);
  assert.doesNotMatch(echoPlain, /\b(edl|fel|exploit|magisk|sideload)\b/i);

  const communityIndex = plain(content('/reference/profiles/community/'));
  assert.match(communityIndex, /community-amazon-echo-spot-lineageos18\.yaml/);
  assert.match(
    communityIndex,
    /linked cronos draft needs the 1\.1 panel app[\s\S]{0,60}1\.0 version of the cronos draft, which uses brightness-zero/i,
  );
  assert.match(communityIndex, /Panel Assistant 1\.1[\s\S]{0,140}ro\.product\.system\.device/);
  assert.match(communityIndex, /zero-root posture[\s\S]{0,160}brightness-zero/i);
  assert.match(
    communityIndex,
    /matches lenovo starview[\s\S]{0,600}linked draft \(0\.4\.1\) needs the 1\.1 panel app[\s\S]{0,40}ro\.lineage\.device=starfire[\s\S]{0,100}On 1\.0, use the 0\.3\.0 draft/i,
  );

  const echoGuide = plain(content('/reference/profiles/community/echo-show-5-gen2/'));
  assert.match(
    echoGuide,
    /linked file is the 1\.1 draft[\s\S]{0,100}older 1\.0 draft also uses brightness-zero/i,
  );
  assert.match(echoGuide, /community-amazon-echo-spot-lineageos18\.yaml/);
  assert.match(echoGuide, /dashboard_zoom: 85/);
  assert.match(
    echoGuide,
    /ro\.product\.system\.device[\s\S]{0,260}zero-root posture[\s\S]{0,220}brightness-zero/i,
  );
  assert.doesNotMatch(echoGuide, /\b(edl|fel|exploit|magisk|sideload)\b/i);

  const thinkSmartGuideHtml = html('/reference/profiles/community/lenovo-thinksmart-view/');
  const thinkSmartGuide = plain(content('/reference/profiles/community/lenovo-thinksmart-view/'));
  assert.match(thinkSmartGuideHtml, /LineageOS 15\.1 \(Android 8\.1\)/);
  assert.doesNotMatch(thinkSmartGuideHtml, /LineageOS 8\.1/i);
  assert.match(
    thinkSmartGuide,
    /linked profile is for panel app 1\.1 or newer and matches lenovo starview[\s\S]{0,40}only when ro\.lineage\.device=starfire[\s\S]{0,100}older 0\.3\.0 draft for panel app 1\.0 has no such check/i,
  );
  assert.doesNotMatch(thinkSmartGuide, /linked 1\.0 draft|1\.1\.0\+ revision/i);

  const supportedHtml = content('/install/supported-panels/');
  const [stockSection, ownerPreparedSection = ''] = supportedHtml.split(
    '<section class="owner-prepared',
  );
  assert.ok(
    ownerPreparedSection,
    '/install/supported-panels/ must render the owner-prepared section',
  );
  for (const slug of [
    '/hardware/panels/aqara/panel-hub-s1-plus/',
    '/hardware/panels/amazon/echo-show-5-gen2/',
    '/hardware/panels/lenovo/thinksmart-view/',
  ]) {
    assert.ok(!stockSection.includes(`href="${slug}"`), `${slug} must not appear in stock shelves`);
    assert.ok(
      ownerPreparedSection.includes(`href="${slug}"`),
      `${slug} must appear in the owner-prepared section`,
    );
  }

  const catalogue = JSON.parse(readFileSync('dist/hardware/panels.json', 'utf8'));
  assert.equal(
    catalogue.panels['hardware/panels/aqara/panel-hub-s1-plus']?.requires_custom_os,
    true,
  );
  const stockPanels = catalogue.supported.shelves.flatMap((s) => s.cards.map((c) => c.panel));
  const ownerPanels = catalogue.ownerPrepared.cards.map((c) => c.panel);
  for (const panel of [
    'hardware/panels/aqara/panel-hub-s1-plus',
    'hardware/panels/amazon/echo-show-5-gen2',
    'hardware/panels/lenovo/thinksmart-view',
  ]) {
    assert.ok(!stockPanels.includes(panel), `${panel} must not be in supported.shelves`);
    assert.ok(ownerPanels.includes(panel), `${panel} must be in ownerPrepared.cards`);
  }
  const echoCard = catalogue.ownerPrepared.cards.find(
    (c) => c.panel === 'hardware/panels/amazon/echo-show-5-gen2',
  );
  assert.deepEqual(echoCard?.covers, [
    'Echo Show 5 (1st generation)',
    'Echo Show 8 (1st generation)',
    'Echo Spot (1st generation)',
  ]);
});
