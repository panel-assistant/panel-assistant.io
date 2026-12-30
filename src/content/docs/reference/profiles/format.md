---
title: Profile format and compatibility
description: An overview of the fields, values and limits of schema-2 panel profiles, with the matching and compatibility rules the panel app enforces.
---

Start from the [minimal community example](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) and edit the fields below. Then check the file on the panel that will use it:

- **Panel Assistant 1.1 with the 1.1 panel app:** open **All panels** → **Profiles**. Choose the panel under **Check on**, then select **Check**.
- **Panel app 1.0:** open the panel’s **Profile** page and select **Validate YAML**.

Check against the app release that will activate the profile. This page is an overview; that release’s schema and driver catalogue define every field and allowed value. For the full steps, see [Runtime panel profiles](/reference/profiles/).

If the check fails, go to the field path and line in the error. See [The YAML will not import](/reference/profiles/testing/#the-yaml-will-not-import).

## Writing rules

- Field names are lowercase `snake_case`. Values are case-sensitive unless the field says otherwise.
- Fields the panel app does not know, duplicate keys, aliases and recursive keys are errors.
- YAML tags cannot create objects. Regular expressions are not supported.
- Required fields cannot be null. Leave out an optional field you do not know.
- Empty strings, lists or maps, zero and `false` can differ from leaving the field out.

### Syntax and storage quotas

| Scope                              | Limit                                              |
| ---------------------------------- | -------------------------------------------------- |
| One raw YAML revision              | 128 KiB of UTF-8 bytes.                            |
| YAML document count                | Exactly one; empty input is invalid.               |
| YAML aliases                       | Zero.                                              |
| Nesting                            | At most 20 collection levels.                      |
| Parser work                        | At most 20,000 parser events.                      |
| Any one map or list                | At most 512 entries; some fields allow less.       |
| Any one string                     | At most 16,384 characters; some fields allow less. |
| Imported profiles on a panel       | At most 128 revisions.                             |
| One imported profile ID on a panel | At most 16 revisions.                              |
| Imported YAML storage on a panel   | At most 4 MiB total.                               |

The last three limits do not cover the Home Assistant library. To free space on a panel, see [The local profile catalogue is full](/reference/profiles/testing/#the-local-profile-catalogue-is-full).

## Identity and versions

Choose an `id` that will not change. If a model name might collide, add a prefix, such as `org.example.wallpanel-x1`.

Raise `version` when the profile changes. Leave `schema` at `2`. If you share the profile, use semantic versioning:

- patch: no change to matching or behaviour;
- minor: added capabilities, a new compatible firmware variant or a safer recommendation;
- major: changed matching identity, drivers or privilege needs, or anything else that needs migration.

## Fields

“Required” keys must be present; for a `[]` field, in every item. “Optional” alone means no default. Null works like leaving the key out for most optional fields.

“Plain text” means a non-blank string without C0 or DEL control characters.

These optional fields cannot be null:

- `metadata.maturity`;
- a predicate’s `field` and `op`;
- a package’s `desired_state` and `importance`.

Integers must fit a signed 32-bit value. Other numbers must be finite 32-bit floats where the field uses one.

### Root fields

| Field          | Presence               | Type and validation                                                                                                                                                                                        |
| -------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Required               | Integer; exactly `2`.                                                                                                                                                                                      |
| `id`           | Required               | String, 1 to 128 characters; lowercase ASCII letters/digits, with `.` or `-` only in the interior; `..` is forbidden.                                                                                      |
| `version`      | Required               | Exactly three dot-separated components, each `0` or 1 to 9 digits without a leading zero; optional dot-separated prerelease identifiers made from ASCII letters, digits and `-`; no build-metadata suffix. |
| `display_name` | Required               | Non-blank string, 1 to 100 characters.                                                                                                                                                                     |
| `soc_class`    | Required               | Broad chip family label. Non-blank string, 1 to 100 characters.                                                                                                                                            |
| `soc`          | Optional               | Mapping.                                                                                                                                                                                                   |
| `metadata`     | Required               | Mapping.                                                                                                                                                                                                   |
| `requires`     | Required               | Mapping.                                                                                                                                                                                                   |
| `match`        | Required               | Mapping.                                                                                                                                                                                                   |
| `platform`     | Required               | Mapping.                                                                                                                                                                                                   |
| `hardware`     | Required               | Mapping.                                                                                                                                                                                                   |
| `sensors`      | Optional; default `{}` | Mapping.                                                                                                                                                                                                   |
| `identity`     | Optional; default `{}` | Mapping.                                                                                                                                                                                                   |
| `input`        | Optional; default `{}` | Mapping.                                                                                                                                                                                                   |
| `cpu`          | Optional; default `{}` | Mapping.                                                                                                                                                                                                   |
| `display`      | Optional; default `{}` | Mapping.                                                                                                                                                                                                   |
| `provisioning` | Required               | Mapping.                                                                                                                                                                                                   |

### `metadata` and `requires`

| Field                       | Presence                  | Type and validation                                                                                                                                                                                                                        |
| --------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `metadata.author`           | Required                  | Non-blank string, 1 to 100 characters.                                                                                                                                                                                                     |
| `metadata.source`           | Optional                  | Absolute HTTPS URL, at most 500 characters, with a non-empty host and no user-information component.                                                                                                                                       |
| `metadata.links`            | Optional; default `[]`    | List of at most eight links, for display only. URLs and labels must be unique, and a link cannot repeat `metadata.source`.                                                                                                                 |
| `metadata.links[].label`    | Required                  | Non-blank string, 1 to 48 characters, without control or Unicode format characters.                                                                                                                                                        |
| `metadata.links[].url`      | Required                  | Same rules as `metadata.source`.                                                                                                                                                                                                           |
| `metadata.license`          | Required                  | One or more SPDX-style identifiers of 1 to 64 characters matching `[A-Za-z0-9][A-Za-z0-9.+-]*`, separated only by `AND` or `OR`. No parentheses, `WITH` or prose.                                                                          |
| `metadata.maturity`         | Optional; default `draft` | `draft`, `experimental` or `verified`.                                                                                                                                                                                                     |
| `metadata.tested_firmware`  | Optional; default `[]`    | List of at most 32 non-blank strings, each at most 120 characters.                                                                                                                                                                         |
| `metadata.limitations`      | Optional; default `[]`    | List of at most 32 non-blank strings, each at most 500 characters.                                                                                                                                                                         |
| `requires.min_core_version` | Optional                  | Dotted release version, at most 64 characters: 1 to 4 numeric components of 1 to 6 digits each, with an optional dot-separated ASCII alphanumeric/`-` prerelease suffix. The panel app must be equal or newer, including prerelease order. |
| `requires.drivers`          | Required                  | List of core driver IDs. Unknown IDs are errors; an unused driver produces a warning. See [the driver table](#conditional-driver-requirements).                                                                                            |

Metadata cannot affect matching, drivers, access or behaviour.

### `soc`

Add only facts supported by a public source or hardware evidence.

| Field                          | Presence                       | Type and validation                                                                                          |
| ------------------------------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `soc.model`                    | Required when `soc` is present | Plain text, 1 to 100 characters.                                                                             |
| `soc.introduced_year`          | Optional                       | Integer 1970 to 2100; the SoC's year, not the panel's.                                                       |
| `soc.cpu_cores`                | Optional; default `[]`         | At most eight architecture clusters and 256 cores in total. An empty list means the CPU layout is not known. |
| `soc.cpu_cores[].architecture` | Required                       | Plain text, 1 to 64 characters; unique ignoring case.                                                        |
| `soc.cpu_cores[].count`        | Required                       | Integer 1 to 128.                                                                                            |

### `match`

A profile matches when any group in `match.any` matches. Every predicate (one field test) in a group’s `all` list must match. Any one of a predicate’s `values` is enough.

Write values in lowercase, because the panel app lowercases the panel’s build facts first.

On a 1.0 panel running Generic, [Generate device draft](/reference/profiles/#starting-from-generic) records the panel’s own values. In Panel Assistant 1.1, open **All panels** → **Profiles** and choose the panel under **Panel tools**. It shows the product version, model and device.

| Field                      | Presence                   | Type and validation                                                                                                                                                                                                                                                                                      |
| -------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Required                   | Integer 0 to 1000; breaks ties after group priority.                                                                                                                                                                                                                                                     |
| `match.fallback`           | Required                   | Boolean. `true` is valid only for the bundled `generic` profile.                                                                                                                                                                                                                                         |
| `match.any`                | Required                   | List of at most 64 group objects. Only bundled Generic may use an empty list.                                                                                                                                                                                                                            |
| `match.any[].priority`     | Required                   | Integer 0 to 1000; compared before profile priority.                                                                                                                                                                                                                                                     |
| `match.any[].all`          | Required                   | List of 1 to 8 predicate objects.                                                                                                                                                                                                                                                                        |
| `match.any[].all[].field`  | Optional; default `model`  | `model`, `device`, `product_version` or `build_display`. Panel app 1.0.10 and later also accept `smatek_show_navigationbar`. Panel app 1.1 also accepts `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` and `product`. |
| `match.any[].all[].op`     | Optional; default `equals` | `equals`, `starts_with` or `contains`. Panel app 1.1 also accepts `not_equals`. In 1.1 a group needs at least one predicate that does not use `not_equals`.                                                                                                                                              |
| `match.any[].all[].values` | Required                   | List of 1 to 32 lowercase plain-text values, each at most 100 characters.                                                                                                                                                                                                                                |

Give an exact product match a higher group priority than a broad fallback. A shared name such as `px30`, `rk3326`, `rk3566` or `rk3576` alone is not enough evidence for hardware-specific controls.

### `platform` and `hardware`

Many choices here, including screen-off and relays, also need an entry in `requires.drivers`. See [the driver table](#conditional-driver-requirements).

| Field                                    | Presence                     | Type and validation                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---------------------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Required                     | `none`, `android` or `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                |
| `platform.app_can_su`                    | Required                     | Boolean. Must be `false` when `su_form` is `none`; may be `false` with `android` or `toolbox`.                                                                                                                                                                                                                                                                                                                                                 |
| `platform.has_recents`                   | Optional; default `true`     | Boolean.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `platform.has_native_navbar`             | Optional                     | Boolean; overrides the panel app’s own check. Omit it to keep the check.                                                                                                                                                                                                                                                                                                                                                                       |
| `platform.launcher.vendor_home_packages` | Optional; default empty      | List of at most 8 Android package names, no duplicates. Lists vendor Home apps that are not app drawers. The navigation bar's Launcher button skips them and, when nothing else qualifies, opens Panel launcher.                                                                                                                                                                                                                               |
| `hardware.led`                           | Required                     | Mapping.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.led.mechanism`                 | Required                     | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` or `sysfs-daemon`. From 1.1.0-rc2, also `sysfs`, with the LED paths in `hardware.led.sysfs`. Daemon-only mechanisms are rejected when `platform.app_can_su` is `true`.                                                                                                                                                                                                             |
| `hardware.led.transfer`                  | Optional; default `identity` | Transfer curve, such as `identity`, `rk3576-four-bit`, `perceptual`, `gamma` or measured `points`. The served schema lists parameters.                                                                                                                                                                                                                                                                                                         |
| `hardware.screen_off`                    | Required                     | Screen-off driver, such as `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` or `accessibility-lock` (1.0.9 and later). `vendor-rpc` also needs `platform.launcher.vendor_service`, a mapping of the vendor app’s `activity` (such as `com.example.app/.MainActivity`) and local TCP `port`. Access and wake needs differ by driver; check the served schema and test on hardware. |
| `hardware.has_button_backlight`          | Optional; default `false`    | Boolean; `true` enables the button backlight through the helper.                                                                                                                                                                                                                                                                                                                                                                               |
| `hardware.local_wake`                    | Optional                     | Unique values from `touch`, `proximity` (a wave, once calibrated) and `button` (hardware): what wakes a fully dark panel. Omit it when unknown. An empty list or null means only Home Assistant wakes it.                                                                                                                                                                                                                                      |
| `hardware.zigbee_gateway_dir`            | Optional                     | Only `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.relay_base`                    | Optional                     | One of `/sys/class/relay`, `/sys/class/st_relay` or `/sys/class/strelay`. Panel app 1.0.7 and later also accept `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                  |
| `hardware.relay_base_fallbacks`          | Optional; default `[]`       | List of at most three unique paths from the same set, without repeating `relay_base`.                                                                                                                                                                                                                                                                                                                                                          |
| `hardware.relay_polarity`                | Optional; default `normal`   | Panel app 1.1 and later. `normal` (1 is on) or `inverted` (0 is on). The wrong value reverses every relay.                                                                                                                                                                                                                                                                                                                                     |
| `hardware.button_led_gpio_base`          | Optional                     | Integer 0 to 4092; the first of four GPIOs.                                                                                                                                                                                                                                                                                                                                                                                                    |
| `hardware.camera`                        | Optional                     | Boolean. Omit it to use the cameras Android lists. `true` proposes a camera even if Android lists none; `false` hides it. Capture always needs an on-screen indicator. With the display off it also needs a live LED, or capture stops.                                                                                                                                                                                                        |
| `hardware.microphone`                    | Optional                     | `true` declares a proven microphone; `false` hides it. Omit it to use the one Android lists, after a capture check.                                                                                                                                                                                                                                                                                                                            |
| `hardware.camera_lens_offset_px`         | Optional                     | Integer; screen pixels from the top of the active display up to the lens centre. Positions the camera-in-use light. Omit it if not measured; the light then uses a default.                                                                                                                                                                                                                                                                    |
| `hardware.touch_click_gain`              | Optional; default `0.2`      | Number from 0.05 through 1.0; scales the touch-click volume.                                                                                                                                                                                                                                                                                                                                                                                   |

### `sensors` and `identity`

| Field                           | Presence                         | Type and validation                                                                 |
| ------------------------------- | -------------------------------- | ----------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Optional                         | Plain text, 1 to 100 characters. Declares an Android proximity sensor.              |
| `sensors.proximity_gpio`        | Optional                         | Integer 0 to 4095; needs root.                                                      |
| `sensors.light_technology`      | Optional                         | Plain text, 1 to 100 characters. Declares an Android light sensor.                  |
| `sensors.vi530x`                | Optional; default `false`        | Boolean; VI530x time-of-flight range sensor. Requires the authenticated helper.     |
| `sensors.cht8305`               | Optional; default `false`        | Boolean; CHT8305-compatible room-climate sensor. Requires the authenticated helper. |
| `sensors.room_temp_offset_c`    | Optional; default `0.0`          | Finite number from -30 through 30 °C.                                               |
| `identity.manufacturer`         | Optional                         | Plain text, 1 to 100 characters; detected if omitted.                               |
| `identity.model`                | Optional                         | Plain text, 1 to 100 characters; detected if omitted.                               |
| `identity.model_label_strategy` | Optional; default `display-name` | `display-name` or `nspanel-product-version`.                                        |

`nspanel-product-version` reads the NSPanel variant and firmware label from the panel’s product version.

`sensors.proximity_calibration` can supply measured calibration defaults for eligible live sources.

Four retired keys are still accepted but ignored: `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` and `proximity_graded_strategy`.

### `input`, `cpu` and `display`

| Field                               | Presence                             | Type and validation                                                                                                                                                                            |
| ----------------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Optional; default `[]`               | List of at most 32 evdev mapping objects. No duplicate `(sw, code)` pairs, even across nodes. Different `device_name` values may share a pair.                                                 |
| `input.evdev_buttons[].node`        | Required unless `device_name` is set | String matching `/dev/input/eventN`, where `N` is 1 to 3 digits.                                                                                                                               |
| `input.evdev_buttons[].device_name` | Required unless `node` is set        | Exact Android input device name, at most 128 characters. Keys arrive through Android’s `AccessibilityService`, without the helper. Cannot be combined with `node`, `grab: true` or `sw: true`. |
| `input.evdev_buttons[].code`        | Required                             | Integer Linux input/switch code 1 to 767.                                                                                                                                                      |
| `input.evdev_buttons[].grab`        | Required                             | Boolean; true requests exclusive `EVIOCGRAB`.                                                                                                                                                  |
| `input.evdev_buttons[].event_type`  | Required                             | String of at most 64 characters matching `KEYCODE_[A-Z0-9_]+`.                                                                                                                                 |
| `input.evdev_buttons[].sw`          | Optional; default `false`            | Boolean; false selects `EV_KEY`, true selects `EV_SW`.                                                                                                                                         |
| `input.evdev_buttons[].release`     | Optional; default `false`            | Boolean; true also reports the release, as `event_type` plus `_RELEASED`.                                                                                                                      |
| `cpu.governors`                     | Optional                             | Mapping with keys `Performance`, `Efficiency` and `Auto` only. Each value is a governor name of 1 to 32 characters matching `[a-z][a-z0-9_-]*`.                                                |
| `display.physical_ppi`              | Optional                             | Integer 50 to 1000.                                                                                                                                                                            |

### `provisioning`

| Field                                         | Presence                                                   | Type and validation                                                                                                                                               |
| --------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Retired                                                    | Accepted and ignored.                                                                                                                                             |
| `provisioning.software`                       | Optional; default `{}`                                     | Mapping.                                                                                                                                                          |
| `provisioning.software.webview.artifact`      | Required when `provisioning.software.webview` is present   | An ID from the table below.                                                                                                                                       |
| `provisioning.software.companion.max_version` | Required when `provisioning.software.companion` is present | Same syntax and length as `requires.min_core_version`.                                                                                                            |
| `provisioning.display.density`                | Optional                                                   | Integer 80 to 640 dpi, or `nspanel-variant`.                                                                                                                      |
| `provisioning.display.font_scale`             | Optional                                                   | Finite number from 0.5 through 1.5.                                                                                                                               |
| `provisioning.packages`                       | Optional; default `[]`                                     | List of at most 128 package objects.                                                                                                                              |
| `provisioning.packages[].package`             | Required                                                   | Unique Android package name matching `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                   |
| `provisioning.packages[].desired_state`       | Optional; default `disabled`                               | `disabled`. States the target; it is not consent to apply it.                                                                                                     |
| `provisioning.packages[].importance`          | Optional; default `optional`                               | `recommended` or `optional`. Changes presentation only; never applied by default.                                                                                 |
| `provisioning.packages[].tags`                | Optional; default `[]`                                     | List of at most eight tags. Each is 1 to 24 lowercase ASCII letters, digits or `-`, starting with a letter.                                                       |
| `provisioning.packages[].note`                | Optional; default empty string                             | String at most 500 characters.                                                                                                                                    |
| `provisioning.recipes`                        | Optional; default `[]`                                     | List of at most 32 recipes.                                                                                                                                       |
| `provisioning.recipes[].id`                   | Required                                                   | Unique registered ID. Schema 2 knows `nspanel-pro.watchdog-e2big-repair` and `tpa10.vendor-stack-minimize`. No arguments, commands, URLs or workflow definitions. |

`nspanel-variant` picks the documented 86P or 120P density from the panel’s product version.

`provisioning.software.webview.artifact` accepts these IDs:

| Artifact ID           | Build                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------ |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`; ARM ABIs `armeabi-v7a` and `arm64-v8a`; Android 8–9.         |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`; ARM ABI `armeabi-v7a`; Android 10 or newer.                  |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`; ARM ABIs `armeabi-v7a` and `arm64-v8a`; Android 10 or newer. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`; ARM ABI `armeabi-v7a`; Android 10 or newer.                  |

Importing or activating a profile does not start an update. See [Update the WebView](/hardware/guides/update-the-webview/).

### Conditional driver requirements

Drivers are built into the panel app. List every driver your fields select in `requires.drivers`. Several work without root.

| Profile condition                                                        | Required driver             |
| ------------------------------------------------------------------------ | --------------------------- |
| `platform.su_form: android` and `platform.app_can_su: true`              | `access.android-su`         |
| `platform.su_form: toolbox` and `platform.app_can_su: true`              | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                     | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                   | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                            | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                   | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 and later)                    | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                   | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                        | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                    | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                          | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                    | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                      | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                        | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.0.9 and later)              | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` is present                                 | `radio.siliconlabs-host`    |
| `hardware.relay_base` is present, or `relay_base_fallbacks` is non-empty | `relay.sysfs`               |
| `hardware.button_led_gpio_base` is present                               | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                    | `input.button-backlight`    |
| `sensors.proximity_technology` or `sensors.light_technology` is present  | `sensor.android`            |
| `sensors.proximity_gpio` is present                                      | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                  | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                   | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` is present                                  | `input.evdev`               |
| `input.evdev_buttons[].device_name` is present                           | `input.android-keys`        |
| `provisioning.software.webview` is present                               | `update.webview`            |

## Capabilities and compiled drivers

A profile cannot supply:

- shell commands or argument arrays;
- helper-daemon command names;
- arbitrary filesystem read/write operations;
- native libraries, ioctl numbers or byte payloads;
- APK URLs, signer hashes or new update artifacts;
- executable expressions with network, filesystem, process, reflection or clock access;
- credentials, Home Assistant tokens or MQTT configuration.

Declaring a capability does not prove it works.

## Match rules

The panel takes the first of these that applies:

1. a valid profile you chose, pinned to an exact revision;
2. a bundled profile (built into the app) that matches the product exactly;
3. a bundled compatibility fallback;
4. Generic.

Among matching bundled profiles, the highest matched group priority wins. `match.priority` breaks a remaining tie. An exact tie gives Generic.

The panel never picks an imported profile automatically, whatever its priority. You must choose it, and its rules must match the panel.

On panel app 1.0, save the profile, then select **Activate** on the **Profile** page. Someone must be at the panel. See [Panel app 1.0](/reference/profiles/#panel-app-10).

In Panel Assistant 1.1, open **All panels** → **Profiles** to choose a profile for one panel or a panel type. Saving a change to a shared profile there updates the panels that use it automatically.

## Compatibility behaviour

An incompatible profile does not stop the panel app from starting.

- Schema-1 revisions can be listed, exported and deleted, but not activated.
- An unknown required driver or transform prevents activation.
- The panel checks its local revisions again after an app update.
- An incompatible selected revision gives way to the last-known-good one, a matching bundled profile or Generic.
- A failed activation returns to the last-known-good revision.
- If no panel-specific profile can run, the panel uses the bundled `generic.yaml`.
- If that file is missing or corrupt, the local management pages stay available without any hardware features.

## Compatibility checklist for authors

Before sharing a new revision, confirm that:

- every field and required driver works on the oldest panel app version the file claims;
- each claimed model and firmware family has an exact match test;
- the file does not match a different product with the same SoC;
- any named strategy, such as `nspanel-variant`, is tested just below, at and above its transition;
- each exact match group outranks its broad fallback, and collisions with other profiles are tested;
- missing optional hardware or access does not block startup;
- you can still roll back to the previous revision.
