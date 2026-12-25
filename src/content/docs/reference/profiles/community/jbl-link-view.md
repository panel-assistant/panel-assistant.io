---
title: JBL Link View (opal)
description: Hardware and setup notes for the import-only community profile covering owner-provisioned JBL Link View (opal) units running Android Things 8.1.
---

:::caution
This is an import-only community profile derived from static analysis of owner-provisioned JBL Link View (`opal`, Android Things 8.1.0 `OIMK.211005.001`) firmware. It is not bundled, automatically selected or validated on hardware by the project. Panel Assistant does not ship bootloader-unlock, EDL or flashing tooling.
:::

The JBL Link View (`opal`) is an 8.0-inch countertop smart display with dual 10 W stereo speakers and a 5 MP front camera behind a physical privacy shutter slider. It runs Android Things 8.1.0 (`OIMK.211005.001`) on a Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`) with a pure 32-bit `armeabi-v7a` userspace.

|                     |                                                                                                                                    |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Profile fingerprint | model `iot_msm8x53_som`, device `msm8x53_som` and `ro.oem.product.brand` `jbl`                                                     |
| SoC                 | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), eight Cortex-A53 cores                                                            |
| Android             | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                   |
| Userspace ABI       | Pure 32-bit `armeabi-v7a` only (`ro.product.cpu.abilist64` is empty)                                                               |
| Display             | 800×1280 MIPI-DSI landscape, 8.0 inches, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                |
| Root                | None required (`su_form: none`, `app_can_su: false`)                                                                               |
| Sensors             | Android ambient light (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                       |
| Camera / audio      | 5 MP front camera with bezel privacy shutter, dual DMIC array and dual 10 W stereo speakers (capture undeclared until live-tested) |
| Relays / radios     | No on-board relays and no Zigbee or Thread radio                                                                                   |
| Screen off          | `brightness-zero` (brightness `0` plus a transparent full-screen tap-to-wake layer)                                                |

## Brand disambiguation on `iot_msm8x53_som`

JBL Link View shares `ro.product.model=iot_msm8x53_som` and `ro.product.device=msm8x53_som` with Lenovo Smart Display 8 and 10 (`amber` / `blueberry`). The profile requires `ro.oem.product.brand=JBL` alongside both base properties so it never matches a Lenovo Smart Display or an unbranded `iot_msm8x53_som` board.

## Android Things `OIMK` quirks and keep-list

- **Screen off:** `OIMK.211005.001` refuses standard Android `PowerManager.goToSleep()` and `lockNow()` calls. Screen off sets the backlight brightness to `0` and adds a transparent full-screen layer that catches the tap to wake (`brightness-zero`).
- **Keep `com.google.android.things.sparrow.oem`:** That package hosts the Android Things user-space PIO driver for ambient light sensing and physical buttons. Never disable it; disabling `sparrow.oem` breaks ALS.
- **Dual-DMIC gain in `mixer_paths.xml`:** Stock `/system/etc/mixer_paths.xml` omits `DEC1 Volume` and `DEC2 Volume` on `speaker-dmic-endfire-TERT_MI2S_TX`, leaving capture at 0 dB (too quiet for wake word or Assist voice control). Owner-provisioned `userdebug` installations need `DEC1 Volume=108` and `DEC2 Volume=108` added to restore usable gain.
- **Frozen 2021 `tzdata`:** Stock `/system/usr/share/zoneinfo/tzdata` uses 2021 rules and can drift by one hour in regions with post-2021 daylight-saving changes unless updated by the owner.

## WebView and TLS trust

Userspace is pure 32-bit `armeabi-v7a` only, and `config_webview_packages.xml` allows `com.android.webview` only on API 27. Stock AOSP `com.android.webview` is outdated, and the system CA store includes `ISRG Root X1` (`6187b673.0`) but lacks `ISRG Root X2` (`8794b4e3.0`). Upgrade `com.android.webview` with an `armeabi-v7a` build for API 27 (Chromium 138 is the newest this profile allows). The built-in renderer draws with this same system WebView, so it needs the upgrade too.

## First activation

Follow the [community catalogue procedure](/reference/profiles/community/) to import `docs/profiles/unofficial/community-jbl-link-view.yaml` (in Panel Assistant 1.1), validate it and activate it while somebody can see and touch the display. After restart:

1. Confirm that the Profiles page shows `Unofficial JBL Link View (opal)` as active and does not roll back to Generic.
2. Check brightness dimming, brightness-zero screen off and tap-to-wake from both the panel UI and Home Assistant.
3. Confirm that ambient light readings respond to light changes (verifying `com.google.android.things.sparrow.oem` remains enabled).
4. Test the way back before relying on the profile unattended: on the Profiles page, under **Your panels**, change this panel to **Automatic**, confirm that its profile changes, then choose this profile again.
