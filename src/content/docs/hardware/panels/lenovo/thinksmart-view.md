---
title: Lenovo ThinkSmart View
description: What one owner reports working on a Lenovo ThinkSmart View running LineageOS 15.1 (Android 8.1), and its hardware details.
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

Before you can use Panel Assistant, Lenovo's software must be replaced with LineageOS 15.1 (Android 8.1). Stock firmware is unsupported on both editions, Teams and Zoom. Panel Assistant has no instructions for unlocking or reflashing it.

[One owner reports](https://github.com/panel-assistant/android/issues/130) that basic dashboard use works on LineageOS 15.1.

1. Do not set a PIN, pattern or password. With one set, the panel only dims when it should turn off.
2. Grant the panel app the [**Modify system settings** permission](/home-assistant/repairs/#panel-permissions) so it can dim the screen.
3. [Import and activate the community profile](/reference/profiles/community/lenovo-thinksmart-view/#first-activation) so the screen can turn fully off. Brightness zero alone leaves it lit.
4. Turn **Screen** off or on from Home Assistant. Touch does not wake the panel, but either volume button does.

## Community profile version

The community profile is revision `0.4.1`. It needs panel app 1.1.0-rc1 or newer. It matches only LineageOS builds that report `ro.lineage.device=starfire`.

To check yours, run `adb shell getprop ro.lineage.device`.

The earlier `0.3.0` revision has no LineageOS check. If you imported it, it stays active after an app update until you import and activate the newer file.

## Stock firmware limits

Stock firmware is locked to its meeting app (Microsoft Teams on the Teams edition, or Zoom on the Zoom edition). It has no normal way to install Android apps.

## Hardware details

These details come from the owner reports above and from inspecting the LineageOS image `lenovo-thinksmart-view-lineage-15.1-20240531`. Anything not marked as working in those reports is unverified.

- **Model:** `CD-18781Y`. The Teams and Zoom editions are the same hardware.
- **Processor:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). It runs 32-bit `armeabi-v7a` apps only.
- **WebView:** Android 8.1 (API 27) accepts only `com.android.webview`, up to Chromium 138.
- **Screen:** 8.0-inch 1280×800 capacitive touchscreen. The profile turns it off with `KEYCODE_SLEEP`.
- **Sensors:** Ambient light, proximity and movement of the panel itself. No owner report confirms live readings.
- **Camera:** 5 MP front camera with a sliding shutter.
- **Audio:** Two microphones with a hardware mute switch, and a 10 W speaker. No owner report confirms that the camera or microphones work.
- **Not available:** On-board relays, Zigbee or Thread radios.
