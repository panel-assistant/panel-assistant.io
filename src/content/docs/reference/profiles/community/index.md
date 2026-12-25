---
title: Community panel profiles
description: Import a community profile, mostly for panels without a built-in one, or enable a camera a profile does not declare.
sidebar:
  label: Overview
  order: 0
---

Find your panel in the [catalogue](#catalogue), download its YAML file, then follow the steps for your version. If it is not listed, you can [write a profile](/reference/profiles/).

The panel app never selects these profiles automatically. A profile may describe a modified panel or a single reported installation. A listing does not mean the panel app, ha-paneld, runs on the panel as sold.

## Trying a community profile safely

Do this only while somebody can see and touch the panel. Follow the [profile testing checklist](/reference/profiles/testing/).

Read the YAML before you import it. Its firmware, modifications and every rule in one complete [match group](/reference/profiles/format/#match) must agree with your panel.

To see your panel's values, open `http://<panel-ip>:8888/diag`. `Device` ends with the model, then the device in brackets. `Firmware` is `build_display`, and `ha-paneld` is the app version. For a value named `ro.…` in the catalogue, run `adb shell getprop` followed by that name.

### Released panel app 1.0

1. In Home Assistant, open the panel's device page, select **Visit**, then open **Profile**. Or open `http://<panel-ip>:8888/profiles` (default port).
2. Export the active revision and [make a full panel backup](/manage/updates-and-recovery/#make-a-backup).
3. Select **Import**, then **Validate YAML**. Stop if the identity match is incomplete, a required driver is missing or an unsafe input mapping is reported.
4. Select **Save revision**.
5. Select **Activate**. The panel app restarts.
6. Check the active revision, then test the controls and the Home Assistant entities. A successful activation does not prove that they all work.
7. Test **Rollback** before you leave the panel unattended. If the app does not start properly, it can return to the last working profile by itself.

**Use automatic** returns the panel to its built-in profile, or to Generic if none matches.

### Panel Assistant 1.1 with the 1.1 panel app

1. [Make a full panel backup](/manage/updates-and-recovery/#make-a-backup).

   In Home Assistant, open **All panels** → **Profiles**, then the active profile. Copy all its text and keep it with the new YAML.

2. Select **New profile** and replace the editor text with the new YAML.
3. Choose the panel under **Check on** and select **Check**. Stop if a required driver is missing or an unsafe input mapping is reported.

   **Check** does not warn you when the profile is for different hardware, so compare the match rules yourself.

4. Select **Save profile**. Editing a shared profile instead can update every panel assigned to it.
5. Use the **Try on** button that names your panel. The panel app restarts.
6. Check the running revision, then test the controls and the Home Assistant entities. A successful activation does not prove that they all work.
7. Test going back before you leave the panel unattended. Under **Your panels**, choose **Automatic** or the panel's previous profile.

In either version, if the screen goes dark or stops responding, follow [these recovery steps](/reference/profiles/testing/#the-panel-is-dark-or-unresponsive).

## Enabling the camera on a panel whose profile does not declare one

Most panels with a working camera need no profile change. If the camera is not offered, open the panel's device page in Home Assistant, select **Visit**, then **Configure**. The Camera card names one of these reasons:

- **The profile suppresses it.** `hardware.camera: false` marks a device that is not a usable room camera, such as HDMI capture. To offer it, remove the line or set it to `true`.
- **Android found no camera.** If the panel has one, set `hardware.camera: true` in its profile.
- **Android has not answered yet.** Wait a few seconds and reload **Configure**.

To change the profile, make an edited copy and use it on the panel: [1.1 steps](/reference/profiles/#panel-assistant-11) or [1.0 steps](/reference/profiles/#panel-app-10). The [format reference](/reference/profiles/format/#platform-and-hardware) covers `hardware.camera`.

If you declare a camera the panel lacks, opening it fails with `no_camera_id`. With the screen off, the camera works only if the panel has a working LED indicator.

The camera is off until you enable it. Turning it on through its Home Assistant entity asks for approval on the panel's screen.

## Catalogue

All of these are drafts. Files without their own link are in [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) and need Panel Assistant 1.1 with the 1.1 panel app.

Unlocking, flashing and ROM maintenance are out of scope.

### Amazon Echo Show 5 / 8 and Echo Spot

For MT8163 units with owner-installed LineageOS 18.1. Stock Fire OS is unsupported. Find your codename in the [model table](/hardware/panels/amazon/echo-show-5-gen2/#models), then read the [evidence notes](/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` and `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

The linked `cronos` draft needs the 1.1 panel app. On 1.0, use the [1.0 version of the `cronos` draft](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), which uses `brightness-zero` screen-off.

The 1.0 version does not check for LineageOS and expects root that apps can use. It matches only the exact Android model name `AMZN Echo Show 5 (2nd Generation)`.

In Panel Assistant 1.1, all three drafts:

- require `ro.product.system.device` plus a LineageOS build identity;
- run in zero-root posture, using Android `AccessibilityService` without app-level `su`;
- turn the screen off with `brightness-zero` by default;
- expect no proximity sensor on `rook`; its `OPT3001` senses ambient light only;
- keep the Show 5/8 camera privacy shutter switch read-only.

The linked `cronos` draft also sets `dashboard_zoom: 85`.

### Aqara MagicPad S1 and S1 Pro

For owner-prepared units. Stock units have no ADB setting an owner can reach. Preparing one needs FEL (S1) or MediaTek BROM/fastboot (S1 Pro).

|                  | MagicPad S1                        | MagicPad S1 Pro                               |
| ---------------- | ---------------------------------- | --------------------------------------------- |
| File             | `community-aqara-magicpad-s1.yaml` | `community-aqara-magicpad-s1-pro.yaml`        |
| Model            | `lumi.controller.a4acn1`           | `lumi.controller.acn002` / `AIP10A`           |
| Processor        | Allwinner R311                     | MediaTek MT8788                               |
| Android          | 8.1                                | 9                                             |
| ABI              | `armeabi-v7a` only                 | `arm64-v8a` + `armeabi-v7a`                   |
| Proximity sensor | Inverted `Si1151` `TYPE_PROXIMITY` | Inverted `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` |
| Radio            | UART `EFR32MG21` on `/dev/ttyS2`   | No Zigbee radio                               |
| Relays           | None                               | None                                          |

### JBL Link View

- `community-jbl-link-view.yaml`: owner-prepared `opal` units running Android Things 8.1 (`OIMK.211005.001`).
- It requires `ro.oem.product.brand` to be `jbl`, in capitals or not, so it never matches a Lenovo Smart Display 8/10.
- It turns the screen off with `brightness-zero`.
- Keep `com.google.android.things.sparrow.oem` enabled. See the [evidence notes](/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: owner-prepared `CD-24502F` (`Helios`) units running stock Android 10 Go.
- It is for a 32-bit `armeabi-v7a` launcher or kiosk setup without root. See the [evidence notes](/reference/profiles/community/lenovo-smart-clock-2/).

### Lenovo Smart Display 7, 8 and 10

- `community-lenovo-smart-display-8-10.yaml`: owner-prepared 8 (`amber`) and 10 (`blueberry`) units running Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: owner-prepared 7 (`ivy`) units running `OIMC` only. It does not match the community `ivy-aosp81` system.
- Check your model number and firmware against the [evidence notes](/reference/profiles/community/lenovo-smart-display/).
- Both are 32-bit `armeabi-v7a` only and turn the screen off with `brightness-zero`.
- Keep `com.google.android.things.sparrow.oem` enabled.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) is for units with owner-installed LineageOS 15.1 (Android 8.1). It matches `lenovo starview` / `starfire`.

- It turns the screen off with `KEYCODE_SLEEP`.
- Touch does not wake the panel; a volume button does.
- The contributor confirmed dimming, screen-off and wake from Home Assistant. See the [set-up steps](/reference/profiles/community/lenovo-thinksmart-view/).

The linked draft (`0.4.1`) needs the 1.1 panel app and requires `ro.lineage.device=starfire`. On 1.0, use the [`0.3.0` draft](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) is for the RK3566, Android 11 version of the [Portworld YC-SM10P](/hardware/panels/portworld/yc-sm10p/). It needs root that apps can use. Use the same file on 1.0 and 1.1.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) is for KonstaKANG LineageOS (Android 16) with a separately bought touchscreen. Touch wakes the screen only after you add an Android input configuration file for it. Use the same file on 1.0 and 1.1.

### Sunworld YC-SM55P

Try the bundled `sunworld-p76s01` profile first. Since panel app 1.0.10 it matches the `P76S01-` build display prefix on both YC-SM55P and YC-SM08P. In 1.1 it also reads the motion sensor, where fitted.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) is based on one contributor's 5.5-inch YC-SM55P with an RK3576S.

- It uses the Portworld P76S01 board, also found in the 8-inch YC-SM08P and its Wiren Board, ALLNET and herry-24 rebrands.
- Optional sensors and the camera stay disabled until tested on a real panel. See the [evidence notes](/reference/profiles/community/sunworld-yc-sm55p/).
- The linked draft needs the 1.1 panel app. On 1.0, use [revision `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
