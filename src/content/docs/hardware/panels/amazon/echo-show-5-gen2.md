---
title: Amazon Echo Show 5 (2nd generation, LineageOS report only)
description: One owner report on LineageOS 18.1 for the 2021 Echo Show 5. Panel Assistant has not verified this on a device, and stock Fire OS is unsupported.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5.5-inch 960×480
android: '11'
support: Owner report only
root: None on stock Fire OS; owner-installed LineageOS 18.1 userdebug provides rooted debugging
webview_ships_with: 'AOSP System WebView on LineageOS 18.1 (Android 11)'
webview_can_reach: 'Current Android 11 System WebView (com.android.webview or com.google.android.webview, 32-bit armeabi-v7a only)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2nd generation, cronos), 5.5-inch 960×480, one owner report on LineageOS 18.1'
covers:
  - name: Echo Show 5 (1st generation)
    note: Codename checkers, 5.5-inch 960×480 display, MT8163, LineageOS 18.1 firmware analysis only (untested on live hardware)
  - name: Echo Show 8 (1st generation)
    note: Codename crown, 8.0-inch 1280×800 display, MT8163, LineageOS 18.1 firmware analysis only (untested on live hardware)
  - name: Echo Spot (1st generation)
    note: Codename rook, 2.5-inch 480×480 circular display, TI OPT3001 ambient-light-only sensor (no proximity sensor), no camera shutter service, MT8163, LineageOS 18.1 firmware analysis only (untested on live hardware)
ownerReports:
  - schemaVersion: 1
    id: android-28-generic
    source: https://github.com/panel-assistant/android/issues/28
    observed: '2026-07-10'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.0
      appBuild: '158'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: untested
        notes: The owner said the app worked well on Generic. The report does not describe a dashboard, touch or Home Assistant connection test.
    limitations:
      - The report covers one community LineageOS 18.1 image. Panel Assistant has no supported installation route for stock Fire OS.
  - schemaVersion: 1
    id: android-28-profile
    source: https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989
    observed: '2026-07-15'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.2-rc1
      appBuild: '200'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: echo-show-5-gen2
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: The owner reported Android's backlight range as 10 to 255; dimming from Home Assistant was not separately reported.
      - behavior: light
        outcome: untested
        notes: Android reports an ambient-light input; a response to real light changes was not established.
      - behavior: proximity
        outcome: untested
        notes: No proximity sensor was reported.
      - behavior: leds
        outcome: untested
        notes: No LEDs were reported.
      - behavior: relays
        outcome: untested
        notes: No relays were reported.
    limitations:
      - The owner's July 12 diagnostic showed that the preliminary profile matched while it was bundled. Since v0.9.5 the draft has been available for manual import. This report predates that draft.
      - Both reports came from the same owner, 2021 second-generation unit and LineageOS image.
---

One owner reported running ha-paneld on an Echo Show 5 (2nd generation, 2021, `cronos`) with LineageOS 18.1. The project has yet to confirm this on a device. Stock Fire OS is unsupported. Static analysis of the community LineageOS 18.1 images also documents the sibling MediaTek MT8163 models (`checkers`, `crown` and `rook`, listed above), which remain untested on live hardware; Kids editions and newer generations (such as Echo Show 8 Gen 2 or Echo Show 5 Gen 3) are not covered.

We recommend choosing a different panel for a Home Assistant dashboard. If you already own one of these MT8163 Echo models running LineageOS 18.1, see the [community profile and buying guide](/reference/profiles/community/echo-show-5-gen2/) for what the owner reported, the limits of the draft profiles and better-supported options.

## Stock firmware limits

Stock Amazon Fire OS on Echo Show and Echo Spot devices does not provide a usable Developer Mode or normal third-party Android installation route, so stock firmware is unsupported. Panel Assistant does not provide bootloader-unlocking, flashing or custom operating-system installation instructions. In Panel Assistant 1.1, the import-only community profiles require owner-installed LineageOS 18.1 builds (`ro.product.system.device` in `checkers`, `cronos`, `crown` or `rook`, paired with a LineageOS build identity), so stock Fire OS never matches them (the earlier `cronos` draft published with the 1.0 panel app predates those LineageOS guards).

## Models and board identity

- **Echo Show 5 (1st generation):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5.5-inch 960×480 landscape (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2nd generation):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5.5-inch 960×480 landscape (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1st generation):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8.0-inch 1280×800 landscape (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1st generation):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, 2.5-inch 480×480 circular display (`amazon-rook-lineage-18.1-rook-v0.3`). Codename `rook` is the 1st-generation Echo Spot and does not cover the Echo Show 8 (2nd generation).

## Owner-provisioned-tier hardware reference

The hardware details below come from static analysis of the four community LineageOS 18.1 images and have not been verified on a live bench unit.

- **SoC and ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, permissive SELinux), **32-bit `armeabi-v7a` userspace only** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` is empty). 64-bit (`arm64-v8a`) binaries cannot run. Android 11 framework configuration whitelists both `com.android.webview` and `com.google.android.webview` (`armeabi-v7a`).
- **Display backlight and screen-off:** Brightness uses standard `Settings.System.screen_brightness` (`0`–`255`) over `mediatek,lcd-backlight`. Because `mediatek,lcd-backlight` uses the MediaTek LED class rather than a Linux backlight `bl_power` node and `goodix-ts.idc` on the images with a confirmed Goodix touch controller (`checkers`, `cronos` and `rook`; the `crown` touch controller is unconfirmed in static analysis) does not declare `touch.wake = 1`, in Panel Assistant 1.1 the community profiles default to `brightness-zero` (zero-root, intended to keep touch-wake available pending live bench evidence) until live bench testing confirms whether Android 11 `accessibility-lock` (`GLOBAL_ACTION_LOCK_SCREEN`) wakes on touch or requires a physical volume button.
- **Zero-root posture:** Stock LineageOS 18.1 provides `/system/bin/adb_root` for ADB debugging only, not app-callable `su`. In Panel Assistant 1.1, the community profiles run in zero-root posture (`platform.su_form: none`, `platform.app_can_su: false`), using Android `AccessibilityService` (once enabled on the panel) for remote tap, screenshots and navigation bar control without app-level `su`.
- **Viewport defaults:** `community-cronos-lineageos18.yaml` sets `setting_defaults.dashboard_zoom: 85` for the wide, short 5.5-inch 960×480 viewport; Echo Show 8 (`1280×800`) fits standard dashboards at 100%, and Echo Spot (`480×480` circular) requires a dedicated glance or clock card layout.
- **Camera privacy shutter (read-only):** On `checkers`, `cronos` and `crown`, `EchoParts` manages hardware switch `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant treats the physical shutter switch as strictly read-only and never grabs or writes to it. The Echo Spot (`rook`) has no `EchoParts` camera shutter service.
- **Sensors:** On Echo Show 5/8 (`checkers`, `cronos`, `crown`), ambient light and proximity are exposed via Android `SensorManager` (Solteam `JSA1214`, I2C `0x44`). On Echo Spot (`rook`), the board fits a TI `OPT3001` ambient-light-only sensor (I2C `0x44`) with no optical proximity sensor, so its dedicated profile suppresses proximity probing. Live readings remain uncharacterised.
- **Buttons, audio and thermal:** Volume keys and physical microphone mute button via `gpio-keys` / `mute-gpio`; standard Android `AudioRecord` / `AudioTrack` (`amazon_wrapper`, with TI TAS5805M speaker amplifier on `cronos`); standard MediaTek thermal zones at `/sys/class/thermal/thermal_zone*/temp` (millidegrees C); standard LineageOS 18.1 rooted debugging (`/system/bin/adb_root`) when enabled by the owner in Developer Options.
- **Not available:** Stock Fire OS installation, built-in app-callable `su` on stock LineageOS 18.1, optical proximity sensor on Echo Spot (`rook`), 64-bit (`arm64-v8a`) execution, and on-board relays, Ethernet/PoE or Zigbee/Thread radio hardware.
