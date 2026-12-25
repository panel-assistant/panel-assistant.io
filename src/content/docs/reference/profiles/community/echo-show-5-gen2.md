---
title: Echo Show 5 Gen 2 (LineageOS owner report)
description: What one owner reported on a 2021 Echo Show 5 with LineageOS 18.1, and what remains unverified.
---

If you are buying a Home Assistant dashboard, choose another panel from the [panel guide](/install/supported-panels/). Check the exact model and firmware before buying. Wall panels may also need a mounting box, mains wiring and an installer.

If you already own a 2021 Echo Show 5 (2nd generation, `cronos`), check what it runs:

- **Stock Fire OS:** unsupported, so use it as an Echo. The project does not support installing LineageOS, maintaining community ROMs or recovering the device.
- **LineageOS 18.1 (Android 11):** you can try a draft profile. One owner reported that ha-paneld ran well, but Panel Assistant has yet to confirm it on a device.

## Try the draft profile

1. Download the `cronos` draft for your panel app version:
   - **1.1.0-rc1 or newer:** this [linked file](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) is the 1.1 draft. Panel app 1.0 refuses it.
   - **1.0:** the older [1.0 draft](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) also uses `brightness-zero` screen-off, but lacks the LineageOS identity checks and zero-root posture. It matches only if Android reports the model as `AMZN Echo Show 5 (2nd Generation)`, including `AMZN`.
2. Follow the [manual import steps](/reference/profiles/community/).
3. After the restart, check the active profile and the Home Assistant connection. Test each display feature you need before leaving the panel unattended.

## What is unverified

The July 2026 reports cover one unit. The app ran with the Generic profile, and a later preliminary built-in profile recognised the device. These remain unverified:

- Home Assistant connection, dashboard and touch
- dimming, sleep and wake
- ambient-light readings
- the current draft profile
- other Echo Show models and the Kids edition

The reported backlight values do not establish a supported brightness driver or safe hardware limits. The reported unit has a 5.5-inch display and 1 GB of RAM.

Read the owner's [first report](https://github.com/panel-assistant/android/issues/28), [follow-up diagnostic](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) and [raw observations](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

## Profiles in Panel Assistant 1.1

Three import-only profiles cover the MT8163 family:

| Profile                                       | Revision | Models                                                             | Notes                                                                                         |
| --------------------------------------------- | -------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `community-cronos-lineageos18.yaml`           | `1.2.0`  | `cronos`                                                           | `setting_defaults.dashboard_zoom: 85` for the 960×480 display                                 |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0`  | Echo Show 5/8 models `checkers`, `cronos` and `crown`              | Solteam `JSA1214` sensor                                                                      |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0`  | 1st-generation Echo Spot `rook`, 2.5-inch 480×480 circular display | TI `OPT3001` ambient-light-only sensor, `sensors.proximity: false`, no camera shutter service |

`rook` is not the Echo Show 8 (2nd generation). All three profiles share these rules:

- **Matching:** `ro.product.system.device` must pair with a LineageOS build identity (`ro.build.display.id` or `ro.lineage.device`). Stock Fire OS never matches.
- **Control:** they run in zero-root posture (`platform.su_form: none`, `platform.app_can_su: false`). Android `AccessibilityService` handles remote tap, screenshots and navigation bar control.
- **Screen-off:** the default is `brightness-zero`. Whether `accessibility-lock` wakes on touch or needs a volume button is untested.
- **Camera shutter:** the physical privacy switch on Show 5/8 is strictly read-only.
