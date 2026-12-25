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

Buying a panel for Home Assistant? Choose a different one from the [panel guide](/install/supported-panels/).

If your Echo is [listed below](#models) and already runs LineageOS 18.1, see the [community profile guide](/reference/profiles/community/echo-show-5-gen2/) for its settings file. The guide's steps cover only the Echo Show 5 (2nd generation).

The other three models need Panel Assistant 1.1. Download the [`checkers` and `crown` file](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) or the [`rook` file](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml), then [import it](/reference/profiles/community/).

Fire OS, the software an Echo comes with, is unsupported. It has no usable Developer Mode or normal way to install third-party Android apps. Panel Assistant has no instructions for unlocking the bootloader or replacing Fire OS with LineageOS.

## What has been tested

[One owner reported](https://github.com/panel-assistant/android/issues/28) running the panel app (ha-paneld) on an Echo Show 5 (2nd generation, `cronos`) with LineageOS 18.1. The project has yet to confirm this on a device.

The other three models are untested on live hardware. Kids editions are not covered. Newer generations, such as Echo Show 8 (2nd generation) or Echo Show 5 (3rd generation), are not covered either.

## Models

In Panel Assistant 1.1, the community profiles check `ro.product.system.device` and the LineageOS build identity. The earlier `cronos` draft for the 1.0 panel app has no LineageOS check.

| Model                        | `ro.product.system.device` | Screen                    | LineageOS image analysed                     |
| ---------------------------- | -------------------------- | ------------------------- | -------------------------------------------- |
| Echo Show 5 (1st generation) | `checkers`                 | 5.5-inch 960×480          | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2nd generation) | `cronos`                   | 5.5-inch 960×480          | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1st generation) | `crown`                    | 8.0-inch 1280×800         | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1st generation)   | `rook`                     | 2.5-inch 480×480 circular | `amazon-rook-lineage-18.1-rook-v0.3`         |

## Hardware details

These details come from examining the four LineageOS images. They have not been checked on a live device.

- **Processor:** MediaTek MT8163, Android 11. Only 32-bit `armeabi-v7a` apps run.
- **WebView:** `com.android.webview` or `com.google.android.webview`.
- **Screen off:** The 1.1 profiles default to `brightness-zero`, intended to keep touch-wake available pending live bench evidence. Waking by touch is unproven, as is whether `accessibility-lock` wakes on touch or needs a volume button.
- **Touch:** `goodix-ts.idc` does not declare `touch.wake = 1` on `checkers`, `cronos` and `rook`. The `crown` touch controller is unconfirmed.
- **Root:** The 1.1 profiles run in zero-root posture, so the app has no root access. Enable Android `AccessibilityService` for remote tap, screenshots and navigation bar control. `/system/bin/adb_root` is for ADB debugging only.
- **Dashboard size:** `community-cronos-lineageos18.yaml` sets `dashboard_zoom: 85`. Echo Show 8 fits standard dashboards at 100%; Echo Spot needs a glance or clock card layout.
- **Camera shutter:** Panel Assistant treats the physical switch as read-only on `checkers`, `cronos` and `crown`. Echo Spot has no camera shutter service.
- **Camera and microphone:** Unproven on all four models.
- **Echo Show 5 and 8 sensors (live readings unverified):** The images expose ambient light and proximity (`JSA1214`). The owner report lists no proximity sensor on the Echo Show 5 (2nd generation).
- **Echo Spot sensors (live readings unverified):** An `OPT3001` light sensor and no optical proximity sensor.
- **Buttons and audio:** Volume keys, microphone mute button and standard Android audio.
- **Not fitted:** Relays, Ethernet, PoE, Zigbee and Thread.
