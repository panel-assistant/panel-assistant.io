---
title: Third-party tools
description: The external tools the panel hardware pages use, and where to get them.
sidebar:
  label: Third-party tools
  order: 2
---

Start with [your panel's hardware page](/hardware/) for the known setup steps. Some panels and firmware need an access tool to turn on debugging before Panel Assistant can be installed.

## Access and shell

| Tool                           | Used for                                                                                                                                                                                                                                                                                                                                                             | Where                                                                                     |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| **adb** (Android Debug Bridge) | Running commands, installing apps (APKs) and [copying partition images](/hardware/guides/firmware-backup-and-restore/) over USB or the network (port 5555). The Home Assistant SSH add-ons do not include it. To use it from there, add `android-tools` in the add-on's configuration: under `apks` in Terminal & SSH, or `packages` in Advanced SSH & Web Terminal. | [Android developer documentation](https://developer.android.com/tools/adb)                |
| **SuperSU `su` 2.76**          | [Giving the panel app root on the Sonoff NSPanel Pro](/hardware/panels/sonoff/#gaining-adb-and-root-access).                                                                                                                                                                                                                                                         | Not linked; a static binary copied with `adb push`                                        |
| **ultra-small-launcher**       | Reaching developer options on NSPanel Pro firmware where the eWeLink app does not offer developer mode. Also recovers a panel stuck on the vendor QR screen. **The recovery boot used to install it erases the panel's apps and settings.** Read [Gaining adb and root access](/hardware/panels/sonoff/#gaining-adb-and-root-access) first.                          | [Download from blakadder](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) |
| **Tuya diagnostics app**       | [First access to the Tuya TPA10](/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). While it is open, adb over USB works without the password.                                                                                                                                                                                                               | On the panel, in Developer options                                                        |

## WebView builds

The WebView draws your dashboard. See [Updating the system WebView](/hardware/guides/update-the-webview/) for which build suits each panel, with links to the files.

| Tool                          | Used for                                                                                                                                                                                                                                  | Where                                                                                                                                                                                    |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LineageOS System WebView**  | The recommended replacement (`com.android.webview`): version 138 for Android 8.1 (NSPanel Pro), 150 for Android 10 and later (TPA10). Home Assistant camera streams autoplay with it. No replacement has been verified on the Smatek S9E. | [Panel WebView mirror release](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                                   |
| **Cromite SystemWebView**     | A fallback (Cromite 147 on the TPA10). It blocks autoplay, so camera streams need a tap to start. Use the SystemWebView build, not the Cromite browser app.                                                                               | [Panel WebView mirror release](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                                   |
| **APKMirror**                 | Another source for the LineageOS WebView 138 APK.                                                                                                                                                                                         | [APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download) |
| **Magisk OpenWebView**        | A community-reported route for the Smatek S9E.                                                                                                                                                                                            | Not linked                                                                                                                                                                               |
| **Shelly WebView update ZIP** | Installing `com.google.android.webview` 119 on the original Wall Display (`SAWD-0A1XX10EU1`). Apply it **before** firmware `2.8.x`, or re-apply `2.8.x` afterwards, to keep the `ISRG Root X2` certificate.                               | [repo.shelly.cloud](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip)                                                                         |

## Rockchip flashing and recovery

| Tool                              | Used for                                                                                                                                                                                          | Where                                                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **rkdeveloptool**                 | Restoring a partition over USB on the TPA10 and WF1589T only. [Setting up rkdeveloptool](/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) covers macOS, Linux and Windows. | [rockchip-linux/rkdeveloptool](https://github.com/rockchip-linux/rkdeveloptool)                          |
| **RKDevTool** and **AndroidTool** | Older Windows-only Rockchip tools that need a special driver. Community reports of raw NSPanel Pro reflashes over USB use AndroidTool in Maskrom mode, with **RKDumper** (not linked).            | [Radxa's overview of Rockchip flashing tools](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools) |

## Firmware analysis

You do not need these tools to set up a panel.

| Tool                | Used for                                                                                    | Where                                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **curl** and **od** | [Checking an NSPanel Pro firmware address](/hardware/firmware/nspanel-pro/#cdn-url-scheme). | [curl](https://curl.se/)                                                                                           |
| **brotli**          | Decompressing `.new.dat.br` system images, such as in Smatek S9E firmware.                  | [google/brotli](https://github.com/google/brotli)                                                                  |
| **lpunpack**        | Unpacking the Android `super` image.                                                        | [AOSP partition tools](https://android.googlesource.com/platform/system/extras/+/refs/heads/main/partition_tools/) |
