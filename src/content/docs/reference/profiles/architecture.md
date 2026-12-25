---
title: Device-profile architecture
description: How the panel app chooses a profile, what a profile can and cannot do, and what happens when one fails.
---

To write, test or change a profile, follow [Runtime panel profiles](/reference/profiles/).

A profile is a YAML file of facts about one kind of panel. A panel runs one profile at a time. The app chooses it in this order:

1. The exact profile revision chosen for the panel. This is a pinned profile.
2. The bundled profile that best matches the panel.
3. The bundled `generic.yaml`, when nothing matches or the top matches tie exactly.
4. An emergency mode with no hardware features, when `generic.yaml` is missing or invalid. You can still manage the panel locally.

If the panel runs the wrong profile, or a new one works badly, choose another:

- **Panel Assistant 1.1 with the 1.1 panel app:** in Home Assistant, open **All panels** → **Profiles**. Find the panel under **Your panels**, then choose **Automatic** or [another profile](/reference/profiles/#panel-assistant-11).
- **Panel app 1.0:** open the panel's [**Profile** page](/reference/profiles/#panel-app-10), choose another profile and select **Activate**. **Rollback** returns to the previous working profile.

## Before you save or activate

In Panel Assistant 1.1, **Check** shows validation issues and differences from the selected panel's active profile. It does not warn about the risky settings below. Look for them in the YAML before you save, because saving can update the panels that follow the profile:

- root-controlled paths;
- relay or GPIO writes;
- evdev reads and grabs;
- recommended package-disable intents;
- legacy WebView artifact metadata;
- a local profile that reuses a bundled profile's ID.

The preview on the 1.0 **Profile** page does point these out.

## Profile versus driver

- **Profile**: holds panel identity, match rules, named strategies, possible capabilities, driver settings and [other fields](/reference/profiles/format/).
- **Driver**: code built into the app that checks or operates one hardware mechanism.

A profile can select only drivers the running app already has. It cannot contain code, scripts, expressions, conditional patches, shell commands, helper verbs, native libraries, ioctl payloads or a new protocol. A new mechanism must first be added to the app in a release.

On the 1.0 **Profile** page, **Validate YAML** reports a driver the app does not have. In the 1.1 editor, the selected panel validates the YAML.

Product and reference links use HTTPS and are for display only. The app never fetches them.

## Activation

Changing the profile restarts the app's service. On the 1.0 **Profile** page:

1. The app validates the YAML without changing the running panel.
2. It shows the candidate hash, compatibility, match result, risks and differences from the active revision.
3. Saving or importing stores an inactive revision that cannot be edited.
4. When you activate the exact revision, the app records your choice and restarts the service.
5. The app marks the activation healthy only after startup reaches the required health point.
6. If the profile cannot load or startup fails, the app selects the last-known-good revision and restarts.

### Panel Assistant 1.1

With the 1.1 panel app, Home Assistant holds the profile library:

- **Save profile** stores a library revision and can update the panels assigned to that profile.
- A profile set for one panel takes precedence over the default for its type.
- The panel still validates the profile and restarts to activate it.
- **Recovery** is separate from the library. A central assignment or default can override or prevent a recovery action.

## Sources

[Bundled profiles](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) ship in the APK and cannot be edited or deleted. Editing one creates a local copy.

The panel stores each imported revision by profile ID and the lowercase SHA-256 of its exact YAML. Import on the panel saves only the exact YAML you previewed.

## Matching

Matching reads the Android build model, build device, vendor product version and build display ID. `ro.build.display.id` is `build_display` in YAML. Panel app 1.1 adds more, such as board, hardware and OEM brand; see the [full list](/reference/profiles/format/#match).

Several boards report `px30_evb`, so 1.1 also checks installed packages, certain system files, and screen size and density. Matching does not write to hardware or run privileged commands.

Exact product matches come before bundled platform fallbacks such as `px30`, `rk3326`, `rk3566` and `rk3576`. The app compares the highest matched group priority, then the profile priority.

You must activate or assign local and community profiles, and the panel refuses one whose rules do not match it. In 1.1 it can accept a bundled profile for another model, so check the model first. A pinned panel keeps its exact revision when you import a later one.

Named strategies built into the app can set a few values from these facts, such as model label or density.

## Live checks

Where Android offers a reliable check, the driver confirms the hardware is present and reachable.

- **Generic is cautious.** It can use standard Android sensors and available CPU governors, for example. It leaves out relays, evdev buttons, vendor radios, climate chips and update artifacts.
- **Generic may use root.** Where the panel offers ordinary Android `su`, Generic tries it for actions such as screenshots and CPU speed.
- **A profile does not grant root access.** A root driver is unavailable when live `su` or helper checks fail.
- **Missing features are reported.** The UI and diagnostics show what works and when access is missing.

Some facts cannot be detected, so they must come from the profile:

- SoC model and CPU core class;
- a separate button-backlight node;
- evdev button mapping;
- firmware-specific sensor behaviour;
- physical display PPI;
- a known-good update artifact ID. Its URL, version and signer hash are built into the app.

A profile can also carry measured proximity calibration. The app checks the live sensor before using it.

## Generic passive draft

On the 1.0 **Profile** page of a panel running Generic, **Generate device draft** creates a starting profile. It does not write to or actively probe hardware. It also does not change settings, run `su` or call the helper.

Unknown values are marked; see [Starting from Generic](/reference/profiles/#starting-from-generic).

The Panel Assistant 1.1 editor has no such button. Start from the [minimal community example](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

## Schema and compatibility

- Schema 2 is the only accepted format. Stored schema-1 revisions can be identified, exported and deleted, but cannot be activated or used for rollback.
- Unknown fields fail validation. Required driver and recipe IDs must exist in the running app.
- The app validates installed profiles again after an update. An incompatible local revision cannot replace a healthy active profile.

For root, helper and network access, see the [security posture](/reference/security/).
