---
title: Lenovo ThinkSmart View
description: Owner-reported dashboard compatibility and scoped test evidence for the Lenovo ThinkSmart View running LineageOS 15.1 (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8.0-inch 1280×800
android: '8.1'
support: Community-tested
root: None on stock Lenovo firmware (Teams or Zoom edition); owner-installed LineageOS 15.1 userdebug provides root and network ADB
webview_ships_with: 'Outdated AOSP System WebView on LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Chromium 138 ceiling on Android 8.1 (com.android.webview, 32-bit armeabi-v7a only)'
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
requires_custom_os: true
ownerReports:
  - schemaVersion: 1
    id: android-130-generic
    source: https://github.com/panel-assistant/android/issues/130
    observed: '2026-08-29'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: The owner reported everything working apart from turning the screen off. Touch interaction was not separately established.
      - behavior: brightness
        outcome: works
        notes: Dimming worked after granting Modify system settings.
      - behavior: sleep-wake
        outcome: fails
        notes: On Generic, brightness zero left the dashboard visibly lit; this firmware has no backlight control to switch the display off.
    limitations:
      - Runs a community LineageOS 15.1 (Android 8.1) image with root, not Lenovo's own firmware. Unlocking and reflashing are not covered by Panel Assistant.
  - schemaVersion: 1
    id: android-130-community-profile
    source: https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655
    observed: '2026-09-09'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: unknown
      appBuild: unknown
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.lenovo-thinksmart-view-lineageos
      revision: unknown
    results:
      - behavior: sleep-wake
        outcome: works
        notes: With the community profile, Home Assistant could dim the panel, turn the screen fully off and wake it again. Touch does not wake it; either volume button does.
      - behavior: light
        outcome: untested
        notes: Android reports an ambient-light sensor; a response to real light changes was not reported.
      - behavior: proximity
        outcome: untested
        notes: Android reports a proximity sensor; a response was not reported.
      - behavior: microphone
        outcome: untested
        notes: Not proved on this firmware. The profile does not declare a microphone, so panel app 1.0 and later offer the voice assistant only if Android reports a built-in one, and check that it picks up sound before listening.
    limitations:
      - One owner's panel and firmware build. The profile is import-only and is not selected automatically.
      - Do not set a PIN, pattern or password on the panel; the screen-off route dims a secured panel instead of sleeping it.
---

The ThinkSmart View was sold in Microsoft Teams and Zoom editions; they are the same hardware with different meeting software, so this page covers both. Basic dashboard compatibility is reported by one owner on a ThinkSmart View running LineageOS 15.1 (Android 8.1). Screen off and wake need the import-only [community profile](/reference/profiles/community/lenovo-thinksmart-view/); its page has the activation steps and the full evidence. Individual controls and sensors have separate results in the owner reports; this is not a bench inspection or a claim about Lenovo's own firmware.

## Stock firmware limits

Stock Lenovo ThinkSmart View firmware ships locked to its dedicated meeting client (Microsoft Teams on the Teams edition, or Zoom on the Zoom edition) and exposes no normal Android installation path. Stock firmware is unsupported on both editions. Panel Assistant does not provide bootloader-unlocking, flashing or custom operating-system installation instructions.

The community profile is now revision `0.4.1`. It needs panel app 1.1.0-rc1 or newer, and panel app 1.0 refuses it. It matches only LineageOS builds that report `ro.lineage.device=starfire`, so stock Lenovo firmware never matches it. If you imported the earlier `0.3.0` revision, it stays active when you update the app, but it has no LineageOS check; import and activate the newer file to replace it.

## Models and board identity

- **Marketing names and model ID:** Lenovo ThinkSmart View (`CD-18781Y`, sold in Microsoft Teams and Zoom editions).
- **LineageOS board identity:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Community firmware analysed:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Owner-provisioned-tier hardware reference

The hardware details below come from static analysis of the community LineageOS 15.1 image alongside the single owner report above; items not marked as working in the owner reports have not been verified on live hardware.

- **SoC and ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, permissive SELinux), **32-bit `armeabi-v7a` userspace only** (`ro.product.cpu.abilist=armeabi-v7a`; `abilist64` is empty). 64-bit (`arm64-v8a`) binaries cannot run.
- **WebView runtime ceiling:** Android 8.1 framework configuration permits `com.android.webview` only (`com.google.android.webview` is rejected by the system whitelist), with a Chromium 138 ceiling on API 27.
- **Display, backlight and screen-off:** 8.0-inch 1280×800 (`ro.sf.lcd_density=260`) Goodix (`gt9xx-i2c@14`) capacitive touchscreen. Brightness uses standard `Settings.System.screen_brightness` (`0`–`255`) with **Modify system settings**. Because Android brightness zero remains visibly lit, true screen-off uses `KEYCODE_SLEEP` through the community profile's `keyevent` route; touch does not wake it locally, while a physical volume button does. Do not set a lock-screen PIN, pattern or password.
- **Sensors:** Ambient light, proximity and IMU sensors are exposed through Android `SensorManager` (`sensors.qcom` and `/sys/devices/iio:device*`), though live readings have not been characterised in owner reports.
- **Buttons, camera and audio:** Physical buttons map through standard keylayouts (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); 5 MP front camera with a physical sliding shutter via Android `Camera2`; dual-microphone array with a hardware mute switch and 10 W speaker via standard Android audio APIs (camera and microphone capture remain unverified on the community build).
- **Thermal and debugging:** Standard Linux thermal zones at `/sys/class/thermal/thermal_zone*/temp` (millidegrees C); LineageOS 15.1 includes network ADB (`service.adb.tcp.port=5555`) when enabled by the owner in Developer Options.
- **Not available:** Stock-OS installation, 64-bit (`arm64-v8a`) execution, on-board relays, and Zigbee or Thread radio hardware.
