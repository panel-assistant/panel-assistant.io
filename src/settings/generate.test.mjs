import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { resolve } from '../../worker/resolve.js';
import { markdownToHtml } from 'satteri';
import { fileURLToPath } from 'node:url';
import { page, readDepth } from './render.mjs';

// The fixtures build throwaway repositories with git. An inherited GIT_DIR,
// GIT_WORK_TREE or GIT_INDEX_FILE (a git hook, or a test run from one) would
// point those commands at the caller's repository instead, so drop them.
const GIT_REDIRECTS = ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE'];
const fixtureEnv = Object.fromEntries(
  Object.entries(process.env).filter(([name]) => !GIT_REDIRECTS.includes(name)),
);

test('generated historical settings render help Markdown and omit retired allowed-app links', () => {
  const root = mkdtempSync(join(tmpdir(), 'settings-reference-'));
  try {
    const source = join(root, 'android');
    const site = join(root, 'site');
    const kotlin = join(source, 'app/src/main/kotlin/io/github/maxlyth/hapaneld/config');
    const assets = join(source, 'app/src/main/assets/i18n');
    mkdirSync(kotlin, { recursive: true });
    mkdirSync(assets, { recursive: true });
    mkdirSync(join(site, 'src/settings'), { recursive: true });
    mkdirSync(join(site, 'public'), { recursive: true });
    for (const file of ['generate.mjs', 'extract.mjs', 'render.mjs'])
      cpSync(new URL(file, import.meta.url), join(site, 'src/settings', file));
    writeFileSync(
      join(kotlin, 'SettingsRegistry.kt'),
      `object SettingsRegistry {
    val SPECS: List<SettingSpec> = listOf(
        SettingSpec(key = "kiosk_lock", group = "Dashboard", tier = Tier.BASIC),
        SettingSpec(key = "kiosk_companion_packages", group = "Dashboard")
    )
}`,
    );
    writeFileSync(
      join(assets, 'en.json'),
      JSON.stringify({
        strings: {
          'settings.kiosk_lock.label': { text: 'Lock Android to dashboard' },
          'settings.kiosk_lock.help': {
            text: 'Choose **Native** navigation for <b> & c.\n\nA second paragraph.',
          },
          'settings.kiosk_companion_packages.label': { text: 'Apps the lock allows' },
          'settings.kiosk_companion_packages.help': { text: 'Allowed package names' },
        },
      }),
    );
    const git = (...args) =>
      execFileSync('git', args, { cwd: source, env: fixtureEnv, stdio: 'pipe' });
    git('init', '--quiet');
    git('add', '.');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-qm', 'fixture');
    git('tag', 'v0.9.8');
    execFileSync(process.execPath, ['src/settings/generate.mjs'], {
      cwd: site,
      env: { ...fixtureEnv, SETTINGS_SOURCE: source },
      stdio: 'pipe',
    });
    const page = readFileSync(join(site, 'src/content/docs/reference/settings/v0-9-8.md'), 'utf8');
    assert.match(page, /id="kiosk_lock"/);
    const { html } = markdownToHtml(page.replace(/^---\n[\s\S]*?\n---\n/, ''));
    assert.match(html, /<strong>Native<\/strong>/);
    assert.doesNotMatch(html, /\*\*/);
    assert.match(html, /<p>A second paragraph\.<\/p>/);
    assert.match(html, /&lt;b&gt; &amp; c/);
    assert.doesNotMatch(html, /<b>/);
    assert.doesNotMatch(html, /<p(?:\s[^>]*)?>(?:(?!<\/p>)[\s\S])*<p(?:\s[^>]*)?>/);
    assert.doesNotMatch(
      page,
      /kiosk_companion_packages|Apps the lock allows|Allowed package names/,
    );
    const manifest = JSON.parse(readFileSync(join(site, 'public/settings-versions.json'), 'utf8'));
    assert.deepEqual(manifest.versions['0.9.8'].keys, ['kiosk_lock']);
    const link = resolve(
      'https://panel-assistant.io/go/settings?v=0.9.8&section=kiosk_companion_packages',
      { settings: '/reference/settings/' },
      manifest,
    );
    assert.equal(new URL(link.location).pathname, '/reference/settings/v0-9-8/');
    assert.equal(new URL(link.location).hash, '');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('each release is read from its own registry path across the package move', () => {
  const root = mkdtempSync(join(tmpdir(), 'settings-reference-'));
  try {
    const source = join(root, 'android');
    const site = join(root, 'site');
    mkdirSync(join(source, 'app/src/main/assets/i18n'), { recursive: true });
    mkdirSync(join(site, 'src/settings'), { recursive: true });
    mkdirSync(join(site, 'public'), { recursive: true });
    for (const file of ['generate.mjs', 'extract.mjs', 'render.mjs'])
      cpSync(new URL(file, import.meta.url), join(site, 'src/settings', file));
    const git = (...args) =>
      execFileSync('git', args, { cwd: source, env: fixtureEnv, stdio: 'pipe' });
    const release = (pkg, key, tag) => {
      rmSync(join(source, 'app/src/main/kotlin'), { recursive: true, force: true });
      const dir = join(source, 'app/src/main/kotlin', pkg, 'config');
      mkdirSync(dir, { recursive: true });
      writeFileSync(
        join(dir, 'SettingsRegistry.kt'),
        `object SettingsRegistry {
    val SPECS: List<SettingSpec> = listOf(
        SettingSpec(key = "${key}", group = "Dashboard", tier = Tier.BASIC)
    )
}`,
      );
      writeFileSync(
        join(source, 'app/src/main/assets/i18n/en.json'),
        JSON.stringify({ strings: { [`settings.${key}.label`]: { text: key } } }),
      );
      git('add', '-A');
      git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-qm', tag);
      git('tag', tag);
    };
    git('init', '--quiet');
    release('io/github/maxlyth/hapaneld', 'old_key', 'v0.9.9');
    release('io/panelassistant/android', 'new_key', 'v0.9.10');
    execFileSync(process.execPath, ['src/settings/generate.mjs'], {
      cwd: site,
      env: { ...fixtureEnv, SETTINGS_SOURCE: source },
      stdio: 'pipe',
    });
    const manifest = JSON.parse(readFileSync(join(site, 'public/settings-versions.json'), 'utf8'));
    assert.deepEqual(manifest.versions['0.9.9'].keys, ['old_key']);
    assert.deepEqual(manifest.versions['0.9.10'].keys, ['new_key']);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('a registry key written as another class constant resolves from that class at the same tag', () => {
  const root = mkdtempSync(join(tmpdir(), 'settings-reference-'));
  try {
    const source = join(root, 'android');
    const site = join(root, 'site');
    const pkg = join(source, 'app/src/main/kotlin/io/panelassistant/android');
    mkdirSync(join(pkg, 'config'), { recursive: true });
    mkdirSync(join(source, 'app/src/main/assets/i18n'), { recursive: true });
    mkdirSync(join(site, 'src/settings'), { recursive: true });
    mkdirSync(join(site, 'public'), { recursive: true });
    for (const file of ['generate.mjs', 'extract.mjs', 'render.mjs'])
      cpSync(new URL(file, import.meta.url), join(site, 'src/settings', file));
    writeFileSync(
      join(pkg, 'PresenceMode.kt'),
      `enum class PresenceMode {
    AUTOMATIC;
    companion object {
        const val KEY = "presence_mode"
    }
}`,
    );
    writeFileSync(
      join(pkg, 'config/SettingsRegistry.kt'),
      `object SettingsRegistry {
    const val PRESENCE_MODE_KEY = io.panelassistant.android.PresenceMode.KEY
    val SPECS: List<SettingSpec> = listOf(
        SettingSpec(
            key = PRESENCE_MODE_KEY, type = SettingType.ENUM, group = "Behaviour"
        )
    )
}`,
    );
    writeFileSync(
      join(source, 'app/src/main/assets/i18n/en.json'),
      JSON.stringify({ strings: { 'settings.presence_mode.label': { text: 'Presence' } } }),
    );
    const git = (...args) =>
      execFileSync('git', args, { cwd: source, env: fixtureEnv, stdio: 'pipe' });
    git('init', '--quiet');
    git('add', '-A');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-qm', 'fixture');
    git('tag', 'v1.0.1');
    execFileSync(process.execPath, ['src/settings/generate.mjs'], {
      cwd: site,
      env: { ...fixtureEnv, SETTINGS_SOURCE: source },
      stdio: 'pipe',
    });
    const manifest = JSON.parse(readFileSync(join(site, 'public/settings-versions.json'), 'utf8'));
    assert.deepEqual(manifest.versions['1.0.1'].keys, ['presence_mode']);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('the keep-panel-responsive approval note is present only before 1.1', () => {
  const depth = readDepth(fileURLToPath(new URL('./depth/', import.meta.url)));
  const groups = [
    {
      name: 'Behaviour',
      settings: [
        {
          key: 'keep_awake',
          label: 'Keep panel responsive',
          spec: 'fd3046640bd7', // Identical across the 1.0 and 1.1 release lines.
          facts: ['Default on'],
          advanced: true,
        },
      ],
    },
  ];
  const render = (version) => page(version, groups, '1.1.0', 1, depth, () => 'Security posture');
  const approval =
    /In Hardened security mode, turning it off from the network needs approval at the panel\./;

  assert.match(render('1.0.3'), approval);
  for (const version of ['1.1.0-rc1', '1.1.0']) {
    const markdown = render(version);
    assert.match(markdown, /Panel Assistant holds two Android locks/);
    assert.doesNotMatch(markdown, approval);
  }
});

test(
  'the git fixtures leave the repository named by an inherited GIT_DIR untouched',
  { skip: process.env.SETTINGS_FIXTURE_GIT_ENV_CHILD === '1' },
  () => {
    const root = mkdtempSync(join(tmpdir(), 'settings-git-env-'));
    try {
      const work = join(root, 'work');
      mkdirSync(work);
      const git = (...args) =>
        execFileSync('git', args, { cwd: work, env: fixtureEnv, encoding: 'utf8' });
      git('init', '--quiet');
      writeFileSync(join(work, 'README'), 'scratch\n');
      git('add', 'README');
      git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-qm', 'scratch');
      // An untracked file gives a misdirected `git add` something to stage.
      writeFileSync(join(work, 'untracked'), 'not for the fixtures\n');
      const gitDir = join(work, '.git');
      const snapshot = () => ({
        refs: git('for-each-ref', '--format=%(refname) %(objectname)'),
        head: git('rev-parse', 'HEAD'),
        index: readFileSync(join(gitDir, 'index')).toString('base64'),
        // Without the disk size, which some file systems settle only after the write.
        objects: git('count-objects', '-v').replace(/^size: .*\n/m, ''),
      });
      const before = snapshot();
      const run = spawnSync(process.execPath, ['--test', fileURLToPath(import.meta.url)], {
        env: {
          ...fixtureEnv,
          // Without this the child takes the parent runner's protocol and runs nothing.
          NODE_TEST_CONTEXT: undefined,
          SETTINGS_FIXTURE_GIT_ENV_CHILD: '1',
          GIT_DIR: gitDir,
          GIT_WORK_TREE: work,
          GIT_INDEX_FILE: join(gitDir, 'index'),
        },
        encoding: 'utf8',
      });
      assert.deepEqual(snapshot(), before);
      assert.equal(run.status, 0, `${run.stdout}\n${run.stderr}`);
      assert.match(run.stdout, /^# pass [1-9]/m, run.stdout);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  },
);

test('a setting key named by a constant from another class still gets its page entry', async () => {
  const { extractSettings } = await import('./extract.mjs');
  const registry = [
    'object SettingsRegistry {',
    '    const val PRESENCE_MODE_KEY = io.panelassistant.android.PresenceMode.KEY',
    '    val SPECS: List<SettingSpec> = listOf(',
    '        SettingSpec(',
    '            key = PRESENCE_MODE_KEY, type = SettingType.ENUM, group = "Behaviour",',
    '        ),',
    '        SettingSpec(',
    '            key = PanelGestures.OVERRIDES_KEY, type = SettingType.STRING, group = "Behaviour",',
    '        ),',
    '        SettingSpec(',
    '            key = "dashboard_entity_overrides", type = SettingType.STRING, group = "Behaviour",',
    '        ),',
    '    )',
    '}',
  ].join('\n');
  const label = (text) => ({ text });
  const en = JSON.stringify({
    strings: {
      'settings.presence_mode.label': label('Presence'),
      'settings.gesture_overrides.label': label('Gestures'),
      'settings.dashboard_entity_overrides.label': label('Entity overrides'),
    },
  });
  const [card] = extractSettings(registry, en);
  assert.deepEqual(
    card.settings.map((s) => s.key),
    ['presence_mode', 'gesture_overrides', 'dashboard_entity_overrides'],
  );
});
