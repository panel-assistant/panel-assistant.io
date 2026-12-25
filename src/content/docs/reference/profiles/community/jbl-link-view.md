---
title: JBL Link View (opal)
description: Import and check the community profile for owner-provisioned JBL Link View (opal) units running Android Things 8.1.
---

Use this community profile on a JBL Link View (`opal`) that you have already provisioned yourself. It comes from static analysis of firmware `OIMK.211005.001`, and the project has not tested it on hardware. Panel Assistant ships no unlocking or flashing tools.

## Try the profile

Do this while somebody can see and touch the display.

1. Follow the [community catalogue procedure](/reference/profiles/community/#trying-a-community-profile-safely) to import, validate and activate `docs/profiles/unofficial/community-jbl-link-view.yaml` (in Panel Assistant 1.1).
2. After the restart, confirm that the Profiles page shows `Unofficial JBL Link View (opal)` as active.
3. Check dimming, screen off and tap-to-wake from both the panel UI and Home Assistant.
4. Confirm that light readings change with the light. Never disable `com.google.android.things.sparrow.oem`: it runs the light sensor and physical buttons.
5. Before leaving the panel unattended, test the way back. On the Profiles page, under **Your panels**, choose **Automatic**, confirm the profile changes, then choose this one again.

## Update WebView

Upgrade the outdated stock WebView, which the built-in renderer also uses. Use an `armeabi-v7a` build of `com.android.webview` for API 27; this firmware accepts no other package. Chromium 138 is the newest this profile allows.

System certificates include `ISRG Root X1` (`6187b673.0`) but not `ISRG Root X2` (`8794b4e3.0`).

## Known problems

- **Quiet microphones:** stock capture is too quiet for a wake word or Assist voice control. On a `userdebug` installation, add `DEC1 Volume=108` and `DEC2 Volume=108` to `speaker-dmic-endfire-TERT_MI2S_TX` in `/system/etc/mixer_paths.xml`.
- **Wrong clock:** `/system/usr/share/zoneinfo/tzdata` dates from 2021. Update it if your daylight-saving rules have changed since, or the clock can be an hour out.

## Hardware and profile facts

|                     |                                                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Profile fingerprint | model `iot_msm8x53_som`, device `msm8x53_som` and `ro.oem.product.brand` `jbl`                                            |
| Not matched         | Lenovo Smart Display 8 and 10 (`amber` / `blueberry`)                                                                     |
| SoC                 | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), eight Cortex-A53 cores                                                   |
| Android             | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                          |
| Userspace ABI       | 32-bit `armeabi-v7a` only (`ro.product.cpu.abilist64` is empty)                                                           |
| Display             | 800×1280 MIPI-DSI landscape, 8.0 inches, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                       |
| Root                | None required (`su_form: none`, `app_can_su: false`)                                                                      |
| Sensors             | Android ambient light (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)              |
| Camera / audio      | 5 MP front camera with privacy shutter, two microphones, dual 10 W stereo speakers (capture undeclared until live-tested) |
| Relays / radios     | No relays, Zigbee or Thread                                                                                               |
| Screen off          | `brightness-zero`: brightness `0` plus a tap-to-wake layer, as the firmware refuses Android sleep                         |
