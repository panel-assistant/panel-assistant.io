---
title: Lenovo Smart Clock 2 (CD-24502F)
description: How to try the community profile for the Lenovo Smart Clock 2 (CD-24502F, Helios) running stock Android 10 Go.
---

Use this community profile on a Lenovo Smart Clock 2 (`LenovoCD-24502F`, board `Helios`) that you have already prepared yourself. It is based on stock `1.2.2` firmware; the project has not tested it on a real clock.

Panel Assistant does not ship tools to unlock or flash the clock. USB data uses the magnetic dock contacts; there is no USB port. The clock has no root access, front camera, relays, or Zigbee or Thread radio.

## First activation

1. Within reach of the clock, follow the [community catalogue procedure](/reference/profiles/community/#trying-a-community-profile-safely) to import, check and activate `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`. It needs Panel Assistant 1.1; the [catalogue](/reference/profiles/community/#catalogue) links to the file's folder.
2. After the restart, check that the Profiles page shows `Unofficial Lenovo Smart Clock 2 (CD-24502F)` as active, not Generic.
3. Check dimming, screen off and wake from both the panel UI and Home Assistant.
4. Check that light and proximity readings change, then try the volume keys and the rear mic-mute slider.
5. Before you leave the clock unattended, practise going back. On the Profiles page, under **Your panels**, choose **Automatic**, check that the profile changes, then choose this profile again.

**Roll back to last working profile**, under **Recovery**, is not available while a profile is chosen for the clock. Choose **Automatic** instead.

## WebView and memory

Upgrade the system WebView, `com.android.webview`, with a 32-bit `armeabi-v7a` build. The stock one is outdated. Avoid older Bromite builds: they have reverse-proxy regressions.

The built-in renderer uses this same WebView, so it needs the upgrade too. The project has not confirmed a build or an install method on this clock.

Keep dashboards light, such as a bedside clock or compact tile cards sized for the 480×800 screen. With 1 GB of RAM, a heavy dashboard, or a dashboard alongside a camera stream, can make Android close apps.

## Vendor packages

With Panel Assistant as your launcher, these stock packages are safe to disable:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast receiver)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) and `com.tonly.helios.ota` (`AsseccoryOTA`, dock OTA)

Keep `com.google.oem` enabled unless you have verified your clock does not use it.

## Hardware and software

|                          |                                                                                                                            |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Profile fingerprint      | model `lenovocd-24502f`                                                                                                    |
| SoC                      | MediaTek MT8167S (`mt8167s-som`)                                                                                           |
| Android                  | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                   |
| Userspace ABI            | 32-bit `armeabi-v7a` only (`ro.product.cpu.abilist64` is empty); `arm64-v8a` apps cannot run                               |
| Display                  | 480×800 WVGA, 4.0 inches, `ro.sf.lcd_density=240`                                                                          |
| RAM                      | 1 GB (`low_ram`)                                                                                                           |
| Root                     | None (`su_form: none`, `app_can_su: false`)                                                                                |
| Sensors                  | Dual-source Android ambient light and proximity (`stk3x1x` / `ltr559`), plus tap/snooze accelerometer (`mc3416` / `da213`) |
| Physical controls        | Volume up, volume down and rear active-low mic mute slider (`KEY_MICMUTE`, keycode 248)                                    |
| Camera / relays / radios | No front camera (`camera: false`), no on-board relays and no Zigbee or Thread radio                                        |
| Screen off               | `brightness-zero` by default (stock Android 10 Go also supports standard sleep)                                            |

The system certificate store includes `ISRG Root X1` (`6187b673.0`) but lacks `ISRG Root X2` (`8794b4e3.0`).
