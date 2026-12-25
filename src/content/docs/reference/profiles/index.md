---
title: Runtime panel profiles
description: How panel profiles describe a model of Android wall panel, and how to write, test and activate one.
sidebar:
  label: Overview
  order: 0
---

Panel profiles describe what is special about a model of Android wall panel: how ha-paneld recognises it, which compiled hardware drivers it may use, known display and sensor characteristics, and any firmware-dependent variants. Profiles are human-readable YAML files. They can be inspected, exported, edited, imported and activated from a running ha-paneld installation without rebuilding the Android app.

This page is the practical authoring guide. See the [format and compatibility reference](/reference/profiles/format/) for the document model, [testing and troubleshooting](/reference/profiles/testing/) before activating hardware controls, and the [sharing and contribution guide](/reference/profiles/sharing/) before publishing a profile. There is also a clearly separated catalogue of [community profiles](/reference/profiles/community/); those files are manual imports, not bundled support.

The profiles bundled with the app live in the ha-paneld repository under [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

![The panel's Profile page in 1.0 showing a bundled revision's YAML in the editor, with review badges for package-disable recommendations, root paths and WebView artifact metadata, and the observed device facts below](/screenshots/ui-profile-dark.png)

## What a profile can do

A profile can select from drivers and transformations already supplied by ha-paneld and provide their typed parameters. It can describe hardware facts, matching rules, firmware variants, display recommendations, capability candidates, and the level of Android authority that may be useful on the panel.

A profile cannot add executable code, shell commands, helper-daemon verbs, kernel ioctls, native libraries or a new hardware protocol. If a panel needs a mechanism that is not listed by the profile editor or format reference, that mechanism must first be implemented and reviewed in ha-paneld itself. This boundary keeps an exchanged YAML file inspectable and prevents a profile from becoming an arbitrary root script.

Profiles also do not grant authority. A privileged driver remains unavailable unless its required live route succeeds. See [Authority: standard Android and privileged routes](#authority-standard-android-and-privileged-routes).

## Quick start without a development environment

You need a profile-capable ha-paneld installation and a web browser. You do not need Android Studio, Gradle, the Android SDK or a repository checkout.

**Released panel app 1.0:** use the panel’s standalone **Profile** page.

1. Open the panel's device page in Home Assistant, select **Visit**, then open **Profile**. If you connect directly, use the panel's reported HTTP port (`http://<panel-ip>:8888/profiles` with the default port).
2. If ha-paneld already recognises the panel, use **Export** to keep the exact active profile revision. Bundled profiles are immutable. **Fork** creates a self-contained local copy for editing.
3. If the panel uses **Generic**, select **Generate device draft**. The draft includes the panel fingerprint and explicit unknown/TODO values. It does not guess privileged hardware or run an active probe. The draft opens read-only, so select **Copy draft to edit** before changing it.
4. Give the profile a stable lowercase ID and version, complete its provenance and compatibility metadata, and begin with exact matching rules. Use the [example below](#examples) and the [format reference](/reference/profiles/format/).
5. Use **Import** and **Validate YAML** to preview the candidate. Review the fingerprint, driver and hardware paths, Home Assistant entity changes, and authority requirements.
6. Select **Save revision** to store an immutable, inactive local revision.
7. Follow the [testing checklist](/reference/profiles/testing/). Keep someone physically present for changes to screen, input, LED, relay, package or other privileged behaviour. **Activate** requires confirmation of the exact revision and restarts the panel app.
8. After restart, confirm the expected active revision, capabilities and Home Assistant entities, and test **Rollback**. A failed activation can return the panel to its last-known-good revision.

**Panel Assistant 1.1 with the 1.1 panel app:** open **All panels** → **Profiles** in Home Assistant. The compatible 1.1 panel app directs older integrations to guidance in the embedded page.

1. Select **New profile**, then replace the starter text in the editor with your YAML. Do not paste over the profile shown when the page opens, which your panels may already use: a supplied profile is read-only, and saving changes to a custom one updates every panel that follows it. Under **Check on**, choose the target panel, then select **Check**. Review the panel's validation and comparison before saving. This check leaves both the library and the running panel unchanged.
2. Select **Save profile** to store the revision in Home Assistant. A new independent profile needs an assignment before a panel uses it. Saving an update to a shared profile can update its assigned panels automatically, including offline panels when they reconnect.
3. With someone physically present, use the **Try on** button that names the selected panel to test an independent profile. Check the running revision and capabilities after the app returns. To go back, find the panel under **Your panels** and choose **Automatic**, or the profile it used before. **Roll back to last working profile**, under **Recovery**, stays off while the panel has a profile you chose for it.

Keep the profile's YAML as the exchangeable source, along with its provenance and staged hardware results.

## Examples

The [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) example uses the public profile schema. It is teaching material, not a claim that the fictional hardware exists. It is a conservative, standard-Android starting point that enables no vendor protocol, root/helper path, relay, evdev input, update artifact, package desired state or provisioning recipe.

Change the ID, provenance, exact fingerprint, tested firmware and limitations before checking it on a real panel. For testing, save as an inactive revision in the 1.0 **Profile** page or an independent profile in the Panel Assistant 1.1 **Profiles** editor. A match alone does not assign a community profile.

For complete production examples, read the [bundled YAML files](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles), or export one from the 1.0 **Profile** page. Those profiles exercise the same schema but may select privileged compiled drivers and core-owned artifacts that should not be copied without hardware evidence.

## The profile lifecycle

ha-paneld treats profile content as immutable revisions rather than an editable live settings object. The lifecycle below describes the panel’s native catalogue and startup state, including the released 1.0 standalone workflow.

- **Bundled**: shipped with ha-paneld and immutable. A bundled profile can be exported or forked.
- **Local inactive revision**: imported or created on this panel, validated and saved, but not used by running controllers.
- **Pending**: the exact revision has been accepted for activation and the service is restarting.
- **Active**: the revision used to construct the current sensors, hardware controllers, UI capability model and Home Assistant discovery surface.
- **Last-known-good**: the previous proven selection retained as the recovery and manual rollback target after a new revision completes startup.
- **Auto-rolled-back**: a candidate that failed activation and was replaced automatically by the last-known-good revision.

Saving binds an immutable revision to the exact YAML in its validation preview. Activation and deletion also check the catalogue generation; if another browser or administrator changed the catalogue, those stale operations are refused. Refresh and compare again before acting on the new state.

Deleting an inactive local revision does not change the active panel. An active or last-known-good revision must not be removed until another valid recovery path exists.

**Use automatic** returns a pinned panel to bundled fingerprint matching on the next controlled restart. Imported and community revisions never participate in that automatic choice; they remain available only for explicit pinned activation.

## Starting from Generic

`Generic` is the conservative fallback for an unrecognised panel. It uses ordinary Android capability checks and safe runtime probes, but it deliberately does not invent vendor hardware, evdev buttons, relays, radios, climate chips, update artifacts or package actions.

That makes Generic the right place to begin community profiling:

1. In the released 1.0 **Profile** page, use **Generate device draft** to capture the exact build model, build device and product-version evidence available to ha-paneld and selected passive observations. Review the separate bounded, sanitised passive report before sharing your evidence.
2. Redact and review before sharing. The generated report is designed for support, but the author remains responsible for removing panel names, addresses, Home Assistant details, credentials and dashboard content.
3. Add identity and provenance first. Use a stable lowercase ID with an author/organisation prefix, such as `org.example.wallpanel-x1`, plus an initial profile version, author/source/licence information, a maturity level, the tested firmware range and known limitations.
4. Add narrow, exact fingerprint rules. A vendor model or product-version prefix is usually safer than a broad SoC alias such as `px30`, `rk3326`, `rk3566` or `rk3576`, which unrelated panels may share.
5. Leave unknown capability sections absent or explicitly unknown. A filename, retail listing or kernel driver compiled into firmware is not proof that live hardware exists or that an Android app can reach it.
6. Add one evidence-backed capability at a time, validate, compare and test it before continuing.

The draft is intentionally read-only and passive. Do not turn exploratory shell commands or one-off root experiments into profile fields. When a new active probe or driver is genuinely required, propose it as a bounded ha-paneld implementation with its own validation and tests.

## Matching a panel safely

Matching is a safety decision, not just a convenience. A wrong match can select an unsuitable driver or claim capabilities that belong to another product using the same reference board.

Prefer exact product identity in this order:

1. a vendor model or device codename unique to the product;
2. an exact product-version format or tightly anchored prefix;
3. a combination of independent build fields;
4. a broad SoC/reference-platform alias only as a deliberate compatibility fallback.

Assign each exact group a higher branch priority than its broad fallback. ha-paneld compares the matched group priority first, then the profile-level priority; an exact bundled tie fails closed to Generic. Priorities reproduce deliberate branch order, but they are not a substitute for a narrow fingerprint.

Community and imported revisions never participate in the panel’s native automatic matching, even when their match is exact. A match helps the administrator assess the file. In the standalone workflow only explicit activation pins the exact local revision and hash. A managed panel instead follows its assigned library profile or the applicable shared default.

Use a named core-owned strategy field for a supported difference within one hardware family, such as a product label or density rule. The format does not contain a general expression language or arbitrary variant patching. Proximity scale, polarity and binary/ranged behaviour are deliberately not profile strategies. A profile can carry measured calibration in `sensors.proximity_calibration`, subject to the runtime’s live-source checks. Use separate profiles when the available named strategies cannot describe a genuine acquisition, driver, privilege-boundary or recovery difference.

## Authority: standard Android and privileged routes

Profiles describe candidate mechanisms; live probes decide whether the running panel can use them.

### Standard Android

Start here. Dashboard rendering, Panel Assistant pairing and ordinary Android sensors, brightness, audio, navigation and the local web UI do not require root. A new profile should prove its identity and standard-Android behaviour before adding a privileged driver.

### Vendor root or the ha-paneld helper

A compiled driver may require a working vendor `su` route or ha-paneld's separately installed root helper. Declaring that requirement does not make the route exist, install the helper or widen its allowlist. The helper accepts only compiled, bounded commands and authenticates its peer; a profile supplies validated parameters to those commands, never command text.

Do not recommend rooting a device that was supplied unrooted merely to satisfy a profile. Document the reduced feature set honestly. See [Root access](/hardware/guides/root-access/) for the hardware side.

## Updating an installed profile

Profile content versions and document schema versions solve different problems. Increment the profile version when the hardware knowledge or behaviour changes. The schema version changes only when ha-paneld changes the document language.

Before saving an update, compare it with the active revision and read the compatibility report. For a shared profile in the Panel Assistant 1.1 editor, check the change before saving because assigned panels can follow the new revision automatically. A ha-paneld update revalidates installed profiles before use. A file that requires a newer core, an unavailable driver or an unsupported future schema cannot become active.

Treat a change to matching, a privileged driver, a path, firmware variant, package desired state, recipe selection or core-owned update artifact as behaviourally significant even when the YAML diff is small. Repeat the relevant testing stages and bump the profile version.

## Next steps

- [Profile format and compatibility](/reference/profiles/format/)
- [Testing and troubleshooting](/reference/profiles/testing/)
- [Sharing and contributing profiles](/reference/profiles/sharing/)
- [Device-profile architecture](/reference/profiles/architecture/)
- [Security posture](/reference/security/)
- [Panel hardware](/hardware/)
