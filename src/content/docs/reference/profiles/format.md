---
title: Profile format and compatibility
description: An annotated overview of schema-2 panel profiles, with the validation, matching and compatibility rules the panel app enforces.
---

Runtime panel profiles are YAML documents with a closed, versioned schema. This page is an annotated overview. The running panel app owns the machine-readable authoring descriptor and driver catalogue. On released panel app 1.0, use the standalone **Profile** page. In Panel Assistant 1.1, with the 1.1 panel app, choose a panel under **Check on** in **All panels** → **Profiles**. The editor uses that panel’s schema and **Check** validates on that panel.

## Document model

Every profile contains these conceptual sections:

| Section                  | Purpose                                                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| Schema                   | Selects the profile document language understood by ha-paneld.                                                     |
| Identity                 | Stable profile ID and independently versioned profile content.                                                     |
| Metadata                 | Human name, author, source, display-only links, licence, maturity, tested firmware and known limitations.          |
| Requirements             | Minimum compatible ha-paneld core and the compiled drivers/features the document requires.                         |
| Match                    | Bounded rules over the panel fingerprint.                                                                          |
| Capabilities and drivers | Hardware facts plus compiled driver selections and typed parameters.                                               |
| Named strategies         | Optional core-owned rules for the small set of supported firmware/model-dependent values.                          |
| Provisioning intent      | Software/display recommendations, package desired state and selected core-owned recipes; never a permission grant. |

Root fields include `schema`, `id`, `version`, `display_name`, `soc_class`, `soc`, `metadata`, `requires`, `match`, `platform`, `hardware`, `sensors`, `identity`, `input`, `cpu`, `display` and `provisioning`. Field names are lowercase `snake_case`; values are case-sensitive unless their field description says otherwise. See the [minimal community example](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

The exact allowed enum values and driver/artifact vocabulary are defined by the schema and driver catalogue served by the running version. Validate against the same release that will activate the profile.

## Closed schema

Unknown fields are errors. This catches misspellings that would otherwise silently remove a safety property or leave a capability unconfigured. Schema 2 has no free-form extension area. Put author, HTTPS source, SPDX-style licence, `draft`/`experimental`/`verified` maturity, tested firmware and limitations in `metadata`; those values cannot define matching, drivers, access or runtime behaviour.

Duplicate YAML keys, aliases and recursive keys are errors. Exactly one YAML document is allowed. YAML tags cannot construct application or Java objects, and profiles cannot contain regular-expression predicates. The loader accepts at most 20 nesting levels, 20,000 parser events, 512 entries in any one map or list, and 16,384 characters in any one string. Keep documents simple and explicit even when a YAML editor supports more elaborate syntax.

Each YAML revision is limited to 128 KiB. The imported catalogue on each panel (separate from the Home Assistant library) is bounded to 128 revisions total, 16 revisions for one profile ID and 4 MiB of YAML. These limits keep an exchanged-profile workflow from exhausting panel storage or making startup parse an unbounded catalogue.

In 1.0, export and delete obsolete inactive local revisions on the panel’s **Profile** page before saving more. Active, pending and last-known-good revisions remain protected. In 1.1, once a panel has applied a new revision from Panel Assistant, it removes older revisions with the same ID that it no longer needs. **Delete this version…** in Panel Assistant removes only the copy in the Home Assistant library.

Required fields cannot be null. For optional fields, the current reader generally treats null as absent, but authors should omit unknown values to keep intent clear. Empty strings, empty lists/maps, zeroes and false are real values and can differ from omission or a documented default.

## Identity and versions

Use a stable, distinguishable profile ID of 1 to 128 lowercase ASCII letters or digits with dots and hyphens only in the interior. Consecutive dots are not allowed. Prefer an author or organisation prefix when a generic model name might collide, for example `org.example.wallpanel-x1`. Do not put a firmware number in the ID when one profile and its named strategies can cover the hardware family.

The profile content version belongs to the author and changes when the profile's knowledge or behaviour changes. Use semantic versioning if the profile will be shared:

- patch: clarifications or metadata that do not change matching or runtime behaviour;
- minor: additive capability knowledge, a new compatible firmware variant or a safer recommendation;
- major: changed matching identity, driver selection, privilege needs or another change that deserves deliberate migration.

The schema version belongs to ha-paneld. Authors must not increment it to version their own profile.

## Annotated schema-2 field overview

“Required” means the key must be present with the stated type. “Optional; default …” means omission (or null for an optional field) produces that value. `metadata.maturity`, a predicate’s `field` and `op`, and a package’s `desired_state` and `importance` can be left out but not set to null. Unknown keys at every level are errors. All integers must fit a signed 32-bit value before the narrower field range is checked, and all numbers must remain finite when converted to a 32-bit float where the field uses a number.

### Root fields

| Field          | Presence                 | Type and validation                                                                                                                                                                                                                 |
| -------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Required                 | Integer; exactly `2`. Schema 1 is not accepted.                                                                                                                                                                                     |
| `id`           | Required                 | String, 1 to 128 characters; lowercase ASCII letters/digits, with `.` or `-` only in the interior; `..` is forbidden.                                                                                                               |
| `version`      | Required                 | Profile content version: exactly three dot-separated components, each `0` or 1 to 9 digits without a leading zero; optional dot-separated prerelease identifiers made from ASCII letters, digits and `-`; no build-metadata suffix. |
| `display_name` | Required                 | Non-blank string, 1 to 100 characters.                                                                                                                                                                                              |
| `soc_class`    | Required                 | Non-blank string, 1 to 100 characters.                                                                                                                                                                                              |
| `soc`          | Optional; default absent | Structured, profile-evidenced SoC facts; fields below.                                                                                                                                                                              |
| `metadata`     | Required                 | Mapping; fields below.                                                                                                                                                                                                              |
| `requires`     | Required                 | Mapping; fields below.                                                                                                                                                                                                              |
| `match`        | Required                 | Mapping; fields below.                                                                                                                                                                                                              |
| `platform`     | Required                 | Mapping; fields below.                                                                                                                                                                                                              |
| `hardware`     | Required                 | Mapping; fields below.                                                                                                                                                                                                              |
| `sensors`      | Optional; default `{}`   | Mapping; fields below.                                                                                                                                                                                                              |
| `identity`     | Optional; default `{}`   | Mapping; fields below.                                                                                                                                                                                                              |
| `input`        | Optional; default `{}`   | Mapping; fields below.                                                                                                                                                                                                              |
| `cpu`          | Optional; default `{}`   | Mapping; fields below.                                                                                                                                                                                                              |
| `display`      | Optional; default `{}`   | Physical display facts; fields below.                                                                                                                                                                                               |
| `provisioning` | Required                 | Provisioning intent mapping; fields below.                                                                                                                                                                                          |

### `metadata` and `requires`

| Field                       | Presence                  | Type and validation                                                                                                                                                                                                                                |
| --------------------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Required                  | Non-blank string, 1 to 100 characters.                                                                                                                                                                                                             |
| `metadata.source`           | Optional; default absent  | Absolute HTTPS URL, at most 500 characters, with a non-empty host and no user-information component.                                                                                                                                               |
| `metadata.links`            | Optional; default `[]`    | List of at most eight display-only external links. ha-paneld never fetches, preloads or uses them for provisioning. URLs and labels must be unique and a link cannot repeat `metadata.source`.                                                     |
| `metadata.links[].label`    | Required per item         | Non-blank display label, 1 to 48 characters, without control or Unicode format characters. The panel Dashboard also shows the destination hostname in an isolated text run.                                                                        |
| `metadata.links[].url`      | Required per item         | Absolute HTTPS URL using the same 500-character, host and no-user-information rules as `metadata.source`.                                                                                                                                          |
| `metadata.license`          | Required                  | SPDX-style string consisting of one or more 1 to 64 character identifiers matching `[A-Za-z0-9][A-Za-z0-9.+-]*`, separated only by `AND` or `OR`. Parentheses, `WITH` and arbitrary prose are not accepted.                                        |
| `metadata.maturity`         | Optional; default `draft` | `draft`, `experimental` or `verified`.                                                                                                                                                                                                             |
| `metadata.tested_firmware`  | Optional; default `[]`    | List of at most 32 non-blank strings, each at most 120 characters.                                                                                                                                                                                 |
| `metadata.limitations`      | Optional; default `[]`    | List of at most 32 non-blank strings, each at most 500 characters.                                                                                                                                                                                 |
| `requires.min_core_version` | Optional; default absent  | Dotted release version, at most 64 characters: 1 to 4 numeric components of 1 to 6 digits each, with an optional dot-separated ASCII alphanumeric/`-` prerelease suffix. The running core must compare equal or newer, including prerelease order. |
| `requires.drivers`          | Required                  | List of core driver IDs. Unknown IDs are errors; a driver required by a populated capability must be listed. An otherwise unused driver produces a warning.                                                                                        |

### `soc`

`soc_class` remains the required broad family label. The optional structured block records facts that Android generally cannot identify reliably, such as whether a nominally quad-core panel uses Cortex-A35 or Cortex-A55 cores. The panel Dashboard and released 1.0 **Profile** page can show these values. The terse public `/diag` report omits them. Add only facts supported by a public source or hardware evidence; omit unknown fields rather than guessing.

| Field                          | Presence                       | Type and validation                                                                                                                                    |
| ------------------------------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `soc.model`                    | Required when `soc` is present | Non-blank model name, 1 to 100 characters, without C0 or DEL controls.                                                                                 |
| `soc.introduced_year`          | Optional; default absent       | Integer 1970 to 2100. Use the SoC's public introduction year, not the panel release year.                                                              |
| `soc.cpu_cores`                | Optional; default `[]`         | At most eight architecture clusters and 256 cores in total. An empty list means the model is known but the CPU topology is not sufficiently evidenced. |
| `soc.cpu_cores[].architecture` | Required per item              | Non-blank core architecture, 1 to 64 characters, without controls; architectures must be unique ignoring case.                                         |
| `soc.cpu_cores[].count`        | Required per item              | Integer 1 to 128.                                                                                                                                      |

### `match`

`match.any` is OR across groups; one group’s `all` list is AND across predicates; one predicate’s `values` list is OR. Comparisons are case-sensitive against build facts that ha-paneld has already lowercased.

| Field                      | Presence                   | Type and validation                                                                                                                                                                                                                                                                                      |
| -------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Required                   | Integer 0 to 1000; tie-breaks profiles after matched group priority.                                                                                                                                                                                                                                     |
| `match.fallback`           | Required                   | Boolean. `true` is valid only for the bundled profile whose ID is `generic`; imported/community profiles cannot be fallbacks.                                                                                                                                                                            |
| `match.any`                | Required                   | List of at most 64 group objects. A non-fallback profile requires at least one group; bundled Generic may use an empty list.                                                                                                                                                                             |
| `match.any[].priority`     | Required                   | Integer 0 to 1000; branch specificity used before profile priority.                                                                                                                                                                                                                                      |
| `match.any[].all`          | Required                   | List of 1 to 8 predicate objects.                                                                                                                                                                                                                                                                        |
| `match.any[].all[].field`  | Optional; default `model`  | `model`, `device`, `product_version` or `build_display`. Panel app 1.0.10 and later also accept `smatek_show_navigationbar`. Panel app 1.1 also accepts `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` and `product`. |
| `match.any[].all[].op`     | Optional; default `equals` | `equals`, `starts_with` or `contains`. Panel app 1.1 also accepts `not_equals`. In 1.1 a group needs at least one predicate that does not use `not_equals`.                                                                                                                                              |
| `match.any[].all[].values` | Required                   | List of 1 to 32 non-blank lowercase strings; each is at most 100 characters and cannot contain C0 or DEL control characters.                                                                                                                                                                             |

### `platform` and `hardware`

| Field                                    | Presence                     | Type and validation                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Required                     | `none`, `android` or `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `platform.app_can_su`                    | Required                     | Boolean. Must be `false` when `su_form` is `none`; an `android` or `toolbox` form may still be declared with `false` for a sandbox-walled app.                                                                                                                                                                                                                                                                                                                                      |
| `platform.has_recents`                   | Optional; default `true`     | Boolean.                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `platform.has_native_navbar`             | Optional; default absent     | Omit to probe the firmware's navigation-bar visibility. Explicit `true` or `false` overrides that probe.                                                                                                                                                                                                                                                                                                                                                                            |
| `platform.launcher.vendor_home_packages` | Optional; default empty      | List of at most 8 Android package names, no duplicates. Vendor apps that register as Android's Home screen but are not app drawers, such as a manufacturer's control app. The navigation bar's Launcher button skips them and, when nothing else qualifies, opens Panel launcher, which still lists them as apps.                                                                                                                                                                   |
| `hardware.led`                           | Required                     | Mapping containing the LED fields below.                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `hardware.led.mechanism`                 | Required                     | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` or `sysfs-daemon`. Daemon-only mechanisms are rejected when `platform.app_can_su` is `true`.                                                                                                                                                                                                                                                                                                                            |
| `hardware.led.transfer`                  | Optional; default `identity` | Selects a compiled transfer curve. Examples include `identity`, `rk3576-four-bit`, `perceptual`, `gamma` and measured `points`; use the served schema for parameters.                                                                                                                                                                                                                                                                                                               |
| `hardware.screen_off`                    | Required                     | Selects a compiled screen-off driver, such as `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin` or `vendor-rpc`. `vendor-rpc` also needs `platform.launcher.vendor_service`, a mapping with the vendor app’s `activity` (such as `com.example.app/.MainActivity`) and the local TCP `port` it listens on. Authority and local wake requirements depend on the selected route; use the served schema and verify the route on hardware. |
| `hardware.has_button_backlight`          | Optional; default `false`    | Boolean; selects the bounded helper-backed button-backlight capability when true.                                                                                                                                                                                                                                                                                                                                                                                                   |
| `hardware.local_wake`                    | Optional; default absent     | List of unique values from `touch`, `proximity` and `button`: the ways a fully dark panel can be woken at the panel itself. `touch` means any touch wakes it, `proximity` means a wave wakes it once proximity has been calibrated, and `button` means a hardware button wakes it. Omit it when unknown; an empty list, or the key written with no value, declares that only Home Assistant wakes the panel. Home Assistant can always wake it, so it is never listed.              |
| `hardware.zigbee_gateway_dir`            | Optional; default absent     | Exact allowlisted path `/vendor/bin/siliconlabs_host`; no other path is accepted.                                                                                                                                                                                                                                                                                                                                                                                                   |
| `hardware.relay_base`                    | Optional; default absent     | One exact allowlisted path: `/sys/class/relay`, `/sys/class/st_relay` or `/sys/class/strelay`. Panel app 1.0.7 and later also accept `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                  |
| `hardware.relay_base_fallbacks`          | Optional; default `[]`       | List of at most three paths from the same relay allowlist. Entries must be unique and must not repeat `relay_base`.                                                                                                                                                                                                                                                                                                                                                                 |
| `hardware.button_led_gpio_base`          | Optional; default absent     | Integer 0 to 4092, representing the first GPIO in a four-GPIO block.                                                                                                                                                                                                                                                                                                                                                                                                                |
| `hardware.camera`                        | Optional; default absent     | Boolean with three states: omission permits Android enumeration, `true` declares a candidate even when enumeration fails, and `false` suppresses the camera. Capture always requires an attached on-screen indicator; while the display is off it also requires live LED indication. Without off-display indication, capture stops when the display turns off.                                                                                                                      |
| `hardware.microphone`                    | Optional; default absent     | `true` declares a proven microphone, `false` suppresses it, and omission uses Android built-in microphone enumeration followed by a capture check before listening. Independent of camera presence.                                                                                                                                                                                                                                                                                 |
| `hardware.camera_lens_offset_px`         | Optional                     | Integer; screen pixels from the top of the active display area up to the centre of the camera lens. The camera-in-use light is drawn as an arc centred on the lens, so this is what positions it; it is a bezel measurement and differs between boards. Omit it if you have not measured it and the light falls back to a default.                                                                                                                                                  |
| `hardware.touch_click_gain`              | Optional; default `0.2`      | Number from 0.05 through 1.0; scales the touch-click feedback volume for a board whose click is too loud or too quiet at the system default.                                                                                                                                                                                                                                                                                                                                        |

### `sensors` and `identity`

| Field                           | Presence                         | Type and validation                                                                                                                          |
| ------------------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Optional; default absent         | Non-blank string, 1 to 100 characters, without C0 or DEL controls. When present it declares Android proximity sensor use.                    |
| `sensors.proximity_gpio`        | Optional; default absent         | Integer 0 to 4095 for the supported root-backed binary GPIO route.                                                                           |
| `sensors.light_technology`      | Optional; default absent         | Non-blank string, 1 to 100 characters, without C0 or DEL controls. When present it declares Android ambient-light sensor use.                |
| `sensors.vi530x`                | Optional; default `false`        | Boolean; exposes a helper-started VI530x time-of-flight range source, started over ioctl and then polled. Requires the authenticated helper. |
| `sensors.cht8305`               | Optional; default `false`        | Boolean; enables an exact core-supported CHT8305-compatible room-climate input through the authenticated helper route.                       |
| `sensors.room_temp_offset_c`    | Optional; default `0.0`          | Finite number from -30 through 30 °C.                                                                                                        |
| `identity.manufacturer`         | Optional; default absent         | Non-blank string, 1 to 100 characters, without C0 or DEL controls; absence means infer at runtime.                                           |
| `identity.model`                | Optional; default absent         | Non-blank string, 1 to 100 characters, without C0 or DEL controls; absence means infer at runtime.                                           |
| `identity.model_label_strategy` | Optional; default `display-name` | `display-name` or `nspanel-product-version`.                                                                                                 |

A stored schema-2 revision may contain `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` or `proximity_graded_strategy`. The loader accepts these retired keys only as compatibility tombstones: they are ignored when loading and omitted when a profile document is serialised. Exporting an immutable stored revision preserves its original bytes. The separate `sensors.proximity_calibration` field can supply measured calibration defaults for eligible live sources. The runtime checks the source before reporting normalised values and can use calibration saved through guided setup.

### `input`, `cpu` and `display`

| Field                               | Presence                             | Type and validation                                                                                                                                                                            |
| ----------------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Optional; default `[]`               | List of at most 32 evdev mapping objects. Duplicate `(sw, code)` pairs are rejected even if their nodes differ. Mappings with different `device_name` values may share a pair.                 |
| `input.evdev_buttons[].node`        | Required unless `device_name` is set | String matching `/dev/input/eventN`, where `N` is 1 to 3 decimal digits. No other device path is accepted.                                                                                     |
| `input.evdev_buttons[].device_name` | Required unless `node` is set        | Exact Android input device name, at most 128 characters. Keys arrive through Android’s `AccessibilityService`, without the helper. Cannot be combined with `node`, `grab: true` or `sw: true`. |
| `input.evdev_buttons[].code`        | Required per item                    | Integer Linux input/switch code 1 to 767.                                                                                                                                                      |
| `input.evdev_buttons[].grab`        | Required per item                    | Boolean; true requests exclusive `EVIOCGRAB`.                                                                                                                                                  |
| `input.evdev_buttons[].event_type`  | Required per item                    | String of at most 64 characters matching `KEYCODE_[A-Z0-9_]+`.                                                                                                                                 |
| `input.evdev_buttons[].sw`          | Optional; default `false`            | Boolean; false selects `EV_KEY`, true selects `EV_SW`.                                                                                                                                         |
| `input.evdev_buttons[].release`     | Optional; default `false`            | Boolean; true also reports the key's release, as the `event_type` value followed by `_RELEASED`.                                                                                               |
| `cpu.governors`                     | Optional; default absent             | Mapping whose only allowed keys are `Performance`, `Efficiency` and `Auto`. Each value is a 1 to 32 character governor name matching `[a-z][a-z0-9_-]*`.                                       |
| `display.physical_ppi`              | Optional; default absent             | Integer 50 to 1000.                                                                                                                                                                            |

### `provisioning`

| Field                                         | Presence                                                   | Type and validation                                                                                                                                                                          |
| --------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Retired compatibility field                                | Old values are accepted and ignored. They provide no runtime access route.                                                                                                                   |
| `provisioning.software`                       | Optional; default `{}`                                     | Core-owned software policy mapping.                                                                                                                                                          |
| `provisioning.software.webview.artifact`      | Optional; default absent                                   | A core-owned ID from the table below. A profile cannot provide the URL, version or signer hash.                                                                                              |
| `provisioning.software.companion.max_version` | Required when `provisioning.software.companion` is present | Dotted release version using the same syntax and 64-character bound as `requires.min_core_version`.                                                                                          |
| `provisioning.display.density`                | Optional; default absent                                   | Integer 80 to 640 dpi, or the named strategy `nspanel-variant`.                                                                                                                              |
| `provisioning.display.font_scale`             | Optional; default absent                                   | Finite number from 0.5 through 1.5.                                                                                                                                                          |
| `provisioning.packages`                       | Optional; default `[]`                                     | List of 0 to 128 package desired-state objects.                                                                                                                                              |
| `provisioning.packages[].package`             | Required per item                                          | Unique Android package name matching `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                              |
| `provisioning.packages[].desired_state`       | Optional; default `disabled`                               | `disabled`. This describes the target state and is not execution consent.                                                                                                                    |
| `provisioning.packages[].importance`          | Optional; default `optional`                               | `recommended` or `optional`. Importance controls presentation only and never means apply by default.                                                                                         |
| `provisioning.packages[].tags`                | Optional; default `[]`                                     | List of at most eight tags. Each is 1 to 24 characters, starts with a lowercase ASCII letter and then contains only lowercase letters, digits or `-`.                                        |
| `provisioning.packages[].note`                | Optional; default empty string                             | String at most 500 characters. Notes are supplementary explanations, not procedures.                                                                                                         |
| `provisioning.recipes`                        | Optional; default `[]`                                     | List of at most 32 core-owned recipe selections.                                                                                                                                             |
| `provisioning.recipes[].id`                   | Required per item                                          | Unique registered ID. Schema 2 knows `nspanel-pro.watchdog-e2big-repair` and `tpa10.vendor-stack-minimize`. Recipe entries cannot contain arguments, commands, URLs or workflow definitions. |

The WebView IDs below resolve to the following core-owned builds and compatibility metadata:

| Artifact ID           | Core-owned build                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------------------ |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`; ARM ABIs `armeabi-v7a` and `arm64-v8a`; Android 8–9.         |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`; ARM ABI `armeabi-v7a`; Android 10 or newer.                  |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`; ARM ABIs `armeabi-v7a` and `arm64-v8a`; Android 10 or newer. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`; ARM ABI `armeabi-v7a`; Android 10 or newer.                  |

The WebView artifact field selects a build whose download, checksum, package, version and signer are compiled into the core. A panel-app update started from Home Assistant can also install a compatible WebView. If that update remains unfinished, use its update Repair to try again. Importing or activating a profile does not start an update. See [Update the WebView](/hardware/guides/update-the-webview/).

### Conditional driver requirements

Every driver selected by populated fields must appear in `requires.drivers`. The served driver catalogue states each driver's authority requirements; several Android and vendor-service routes work without root.

| Profile condition                                                        | Required driver             |
| ------------------------------------------------------------------------ | --------------------------- |
| `platform.su_form: android` and `platform.app_can_su: true`              | `access.android-su`         |
| `platform.su_form: toolbox` and `platform.app_can_su: true`              | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                     | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                   | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                            | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                   | `led.sysfs-daemon`          |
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

### Syntax and storage quotas

| Scope                              | Limit                                                   |
| ---------------------------------- | ------------------------------------------------------- |
| One raw YAML revision              | 128 KiB of UTF-8 bytes.                                 |
| YAML document count                | Exactly one; empty input is invalid.                    |
| YAML aliases                       | Zero.                                                   |
| Nesting                            | At most 20 collection levels.                           |
| Parser work                        | At most 20,000 parser events.                           |
| Any one map or list                | At most 512 entries before narrower field limits.       |
| Any one string                     | At most 16,384 characters before narrower field limits. |
| Panel imported catalogue           | At most 128 revisions admitted.                         |
| One imported profile ID on a panel | At most 16 revisions admitted.                          |
| Imported YAML storage on a panel   | At most 4 MiB total.                                    |

## Requirements

A profile declares the minimum core behaviour and compiled drivers it needs. Validation fails closed when a requirement is unavailable. An unavailable requirement is different from a failed live probe: the former means this ha-paneld build does not know the requested mechanism; the latter means the mechanism exists in core but was not reachable on this panel.

Do not broaden requirements pre-emptively. Requiring an unused privileged driver makes the profile harder to run and review without adding capability.

## Match rules

Match rules operate only on the immutable `match.any[].all[].field` facts exposed by ha-paneld. A `match.any` list is OR; predicates in one group's `all` list are AND. Predicates support `equals`, `not_equals` (1.1), `starts_with` and `contains` over lowercase expected values, never regular expressions.

Every group has a branch `priority` from 0 to 1000. The matching bundled profile with the highest matched group priority wins; profile-level `match.priority` breaks a remaining tie, and an exact tie fails closed to Generic. Use higher group priorities for exact product identities and lower priorities for broad compatibility fallbacks. A rule matching only `px30`, `rk3326`, `rk3566`, `rk3576` or a similarly reused reference name is not enough evidence for hardware-specific controls.

Matching chooses a candidate profile; it does not prove a capability. Drivers still perform their live availability checks, and the conservative result wins when evidence and declaration disagree.

## Named model strategies

The schema has no generic expression language or arbitrary conditional patch section. Its named strategies are deliberately small and core-owned:

- `identity.model_label_strategy: nspanel-product-version` decodes the NSPanel variant and firmware label;
- `provisioning.display.density: nspanel-variant` selects the documented 86P/120P density;
- the default `display-name` and fixed integer values avoid those transforms.

`hardware.relay_base_fallbacks` is ordinary bounded data for known supported relay-class renames, not an expression or arbitrary path search.

Strategies are compiled, bounded transformations named in the schema, not scripts from the profile. They cannot invoke I/O or drivers. The served schema names the supported strategies. Both NSPanel strategies read the panel’s product version.

Create separate profiles when no named strategy covers the difference, or when the products need different compiled drivers, authority tiers, recovery expectations or independently maintained evidence.

## Capabilities and compiled drivers

A capability declaration contains hardware facts and, where needed, a driver ID with typed parameters. Driver IDs name implementations compiled into ha-paneld. The driver owns validation of paths, ranges, event codes, package names and other security-sensitive input. Privileged paths are selected from core allowlists. The retained `provisioning.software.webview.artifact` metadata names a URL, version, artifact checksum and signer hash compiled into and audited with the core; a profile cannot redefine that trust root. An owner-started update checks the installed provider and its compatibility before using that artifact; the profile cannot supply a different download or trust root.

Profiles cannot supply:

- shell commands or argument arrays;
- helper-daemon command names;
- arbitrary filesystem read/write operations;
- native libraries, ioctl numbers or byte payloads;
- APK URLs, signer hashes or new update artifacts;
- executable expressions with network, filesystem, process, reflection or clock access;
- credentials, Home Assistant tokens or MQTT configuration.

A declared capability is a candidate until the driver confirms it. The UI and diagnostics should distinguish **declared**, **available**, **unavailable** and **authority missing** rather than treating the YAML as proof.

## Compatibility behaviour

ha-paneld treats compatibility failures as inactive profile problems, not panel-startup failures:

- Schema `2` is the only accepted document language. Stored schema-1 revisions remain listable, exportable and deletable but cannot activate; a selected incompatible revision falls back to a compatible schema-2 last-known-good, matching bundled profile or bundled `generic.yaml`.
- An unknown required driver or transform prevents activation.
- Installed local revisions are revalidated after an app update.
- The original YAML and its content hash remain identifiable after validation and normalisation.
- An activation failure returns to the last-known-good revision.
- If no panel-specific profile can run, ha-paneld starts with the conservative bundled `generic.yaml` behaviour. If that bundled fallback is missing or corrupt, a capability-empty emergency contract keeps the local management UI available without asserting panel hardware.

Content hashes and any separately published signatures answer different questions. In the panel’s native activation transaction, the revision hash identifies the exact YAML saved and selected. An external signature may help identify a publisher, but it is not an authority signal interpreted by the profile loader. Neither grants root or permission to bypass validation and confirmation.

## Matching precedence

The resolution policy protects known products from community files becoming active implicitly:

1. an explicit, valid administrator selection pinned to an exact bundled or local revision;
2. automatic exact bundled matching;
3. automatic bundled compatibility fallbacks;
4. Generic.

Local/community match rules never enter automatic selection, so importing or saving a file on the panel cannot override bundled detection. Activating one there always requires an explicit pinned selection, and its rules must match the panel.

Panel Assistant 1.1 can also choose a profile for a panel, or for every panel of one type, in **All panels** → **Profiles**. Saving a change to a shared profile there updates the panels that use it automatically.

## Compatibility checklist for authors

Before sharing a new revision, confirm:

- schema `2` and every field validate on the oldest core version claimed by the file;
- every required driver is present on that version;
- exact fingerprint fixtures cover each claimed model and firmware family;
- a near-miss fixture does not match a different product using the same SoC;
- every named strategy boundary has been tested immediately below, at and above the transition where applicable;
- every exact match group has a higher branch priority than its broad fallback, with cross-profile collision fixtures;
- the profile works with unavailable optional hardware and missing authority without blocking startup;
- the previous active revision remains a usable rollback target.
