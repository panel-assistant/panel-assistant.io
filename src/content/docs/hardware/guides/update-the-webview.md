---
title: Updating the system WebView
description: Update an outdated Android System WebView so a Home Assistant dashboard can display on your wall panel.
sidebar:
  label: Update the WebView
  order: 2
---

If your dashboard is blank or broken, misses cards or says "browser not supported", update the panel's **Android System WebView**. It draws the dashboard.

## Update from Home Assistant

1. Open **Settings → System → Updates** and choose the panel's update. If it shows **+ WebView** after the version number, only the WebView will change.
2. Install the update. On an NSPanel Pro 86P or 120P, it can include the WebView; a TPA10 on `2.6.8-beta.33` needs its root swap first.
3. If the update does not finish, open **Settings → System → Repairs**. Choose **Try again** in the panel's update [Repair](/home-assistant/repairs/).

If your panel has **Google Play**, update _Android System WebView_ from the Play Store.

To see your version, select **Visit** on the panel's Home Assistant device page. Open **Dashboard** and find _System WebView_.

Aim for a WebView above Home Assistant's [modern frontend floor](/hardware/guides/home-assistant-frontend-floor/). Below it, the dashboard is older and slower, or may not display.

## If the WebView cannot be updated

From 1.1.0-rc2, Panel Assistant can install an app with its own browser engine, GeckoView, on some panels. It does this itself on a Fire HD 10, or when the WebView of an NSPanel Pro or TPA10 is too old and refuses the update. The panel needs about 1.5 GB of free storage. To choose it, set **Renderer for next update** to **GeckoView** on the panel's card in **All panels**, where offered.

From 1.1.0-rc3, a Meta Portal or Portal+ (1st gen), Portal+ (2nd gen), Portal Go, Smatek T6E or S6E, or Sznaner 86M, FX or F7 can use GeckoView in the same way as an NSPanel Pro. We expect it to work on these panels, but we have not tested it on them yet.

With GeckoView, panel notifications do not work, calls from the Broadcast card do not ring, and video calls send sound only.

## Stock versions and known-working replacements

If Home Assistant offers no WebView, use the route in this table. We have not confirmed entries marked "unconfirmed" on a panel.

| Panel                                           | ABI                     | Stock WebView                                                                                          | How to update                                                                                                                                                                                                                                                                                                                                                |
| ----------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| NSPanel Pro 86P (PX30)                          | arm64-v8a               | Chromium **107.0.5304.105** on firmware 1.5.0 and 3.5.1; **131.0.6778.200** on 4.0.12                  | **Sideload** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), verified |
| NSPanel Pro 120P (RK3326-S)                     | arm64-v8a               | Chromium **129.0.6668.70** on firmware 4.0.12; other firmware not established                          | **Sideload** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), verified                                                                                                                                                                                            |
| Smatek T6E / S6E and Sznaner 86M (PX30)         | arm64-v8a + armeabi-v7a | `com.android.webview` on Android 8.1                                                                   | **Sideload** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (unconfirmed)                                                                                                                                                                                        |
| Lenovo ThinkSmart View (LineageOS 15.1)         | **armeabi-v7a only**    | `com.android.webview` on Android 8.1                                                                   | **Sideload** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (unconfirmed)                                                                                                                                                                                        |
| Aqara Panel Hub S1 Plus (R818)                  | **armeabi-v7a only**    | Chromium **74.0.3729.186** (too old)                                                                   | **Sideload** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) only if you already run your own Android on it (unconfirmed)                                                                                                                                     |
| Amazon Echo Show 5/8 Gen 1 & 2 (LineageOS 18.1) | **armeabi-v7a only**    | `com.android.webview` on Android 11                                                                    | **Sideload** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk); mind the 1 GB of RAM (unconfirmed)                                                                                                                                                              |
| Tuya TPA10 (rk3566)                             | armeabi-v7a             | **Chrome 83** (too old) on 2.6.8-beta.33; **141.0.7390.111** on 3.6.023 (reported by an owner)         | On 2.6.8-beta.33, [one-time root swap](/hardware/panels/tuya/tpa10/#webview-update-this-first) to [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk); a plain sideload is rejected. A same-signer update then reached 156.0.8078.47                              |
| Electron WF1589T (rk3576)                       | arm64-v8a               | Google Play WebView                                                                                    | **Google Play**                                                                                                                                                                                                                                                                                                                                              |
| ZHICAI SMT1019 / WF2489T (rk3576)               | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** on Android 14                                          | **Google Play**. Do not sideload `com.android.webview`: the panel may not select it                                                                                                                                                                                                                                                                          |
| ZX-SMT156 (RK3566_T)                            | arm64-v8a               | Google WebView **149.0.7827.164** (reported by an owner)                                               | **Google Play**                                                                                                                                                                                                                                                                                                                                              |
| Sunworld YC-SM55P (P76S01)                      | **arm64-v8a only**      | `com.google.android.webview` on Android 14                                                             | **Google Play**. Never sideload `com.android.webview`: Android ignores it                                                                                                                                                                                                                                                                                    |
| Shelly Wall Display, original (MT6580)          | armeabi-v7a             | **Unknown** (Android 7)                                                                                | [Official Shelly ZIP](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (unconfirmed). Apply it **before** `2.8.x`, or re-apply `2.8.x` afterwards, to keep the `ISRG Root X2` certificate. See [Shelly WebView](/hardware/panels/shelly/#webview)               |
| Shelly Wall Display X2 (SC7731E)                | armeabi-v7a             | **Unknown** (Android 8.1)                                                                              | Not established                                                                                                                                                                                                                                                                                                                                              |
| Shelly Wall Display X2i (RK3326-S)              | arm64-v8a               | Chromium **131.0.6778.200** on factory firmware 2.5.4                                                  | Stays at **131**, vendor only, before 2.8.5. Firmware 2.8.5 adds an owner-selectable WebView in its settings, but the providers it offers are unverified                                                                                                                                                                                                     |
| Shelly Wall Display X1i                         | arm64-v8a               | **Unknown** (Android 11)                                                                               | Not established                                                                                                                                                                                                                                                                                                                                              |
| Shelly Wall Display XL                          | arm64-v8a               | Google WebView **131.0.6778.105** (reported by an owner)                                               | Not established                                                                                                                                                                                                                                                                                                                                              |
| Smatek S9E (rk3566)                             | **arm64-v8a**           | Chromium **83.0.4103.120** on 2024-07 firmware; **131.0.6778.200** on 2025-12 firmware                 | Not established                                                                                                                                                                                                                                                                                                                                              |
| Meta Portal Gen 1, Gen 2, Go, Plus Gen 2        | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`; Chromium **131.0.6778.39** on 10-inch 2nd gen firmware 3051355900018050 | **Meta updates only**. Meta’s updater installed WebView 16.0.1 (Chromium **138.0.7204.180**) on a tested 10-inch 2nd gen; other models are unverified                                                                                                                                                                                                        |
| Amazon Fire HD 10 (11th Gen, `KFTRWI`)          | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** on Fire OS 7.3.3.1 (`PS7331.4494N`)                    | **Amazon OTA or Appstore only**. Do not sideload `com.android.webview` or `com.google.android.webview`                                                                                                                                                                                                                                                       |

Chromium 138 is the last major version for Android 8 and 9, and no longer receives security fixes. Android version alone does not establish whether a panel accepts a newer WebView. If your row says **Not established**, we know of no working replacement, so do not sideload one.

If your panel is not listed, we have no confirmed replacement.

## Provider regimes

Android ignores or refuses a WebView your firmware does not accept. Install only the package named in your panel's row.

### Vendor-locked panels

Meta Portal and Fire HD 10 accept only their vendor's own WebView. Only a vendor update can replace it.

### Shelly Wall Display V2

On V2 panels (X1i, X2i, XL, U1 and D1) with firmware 2.8.5 or later, use the firmware's WebView settings.

## Manual fallback

Follow these steps only if the table says **Sideload**. You need a computer with Android's `adb` tool. [Turn on debugging](/install/prepare-a-panel/) on the panel, then [install `adb` and connect it](/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

## Sideload and verify

1. Download the build linked in your panel's row.

   Any other **Android System WebView** you choose must have the package name **`com.android.webview`**. Its ABI must match the table, and it must be signed with the same key as the installed WebView. The 150 builds need Android 10 or later.

   Cromite 147 blocks autoplay, so Home Assistant camera streams do not start by themselves.

2. Install it, using the name of the file you downloaded:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: the panel cannot accept this build. Stop here. The TPA10 root swap is not a general route for other panels.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: the file has the wrong ABI.

3. Check the active WebView and its version on the `Current WebView package` line:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. If the old WebView is still active, open **Developer options → WebView implementation**. If it lists more than one, select the new one there or run:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
