---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Hardware and setup notes for the import-only community profile covering the Lenovo Smart Clock 2 (CD-24502F, Helios) running stock Android 10 Go.
---

:::caution
This is an import-only community profile derived from static analysis of stock Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`) firmware. It is not bundled, automatically selected or validated on hardware by the project. Panel Assistant does not ship bootloader-unlock, BROM/EDL or flashing tooling.
:::

The Lenovo Smart Clock 2 (`LenovoCD-24502F`, board `Helios`) is a 4.0-inch countertop smart clock running stock Android 10 Go (`QP1A.190711.020`, `ro.config.low_ram=true`) with 1 GB RAM and a pure 32-bit `armeabi-v7a` userspace. Because the retail housing exposes no USB port (USB data is routed to the rear magnetic dock pogo contacts) and stock `user/release-keys` firmware provides no `su`, this profile targets a strictly owner-provisioned, non-root launcher and kiosk setup.

|                          |                                                                                                                            |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Profile fingerprint      | model `lenovocd-24502f`                                                                                                    |
| SoC                      | MediaTek MT8167S (`mt8167s-som`)                                                                                           |
| Android                  | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                   |
| Userspace ABI            | Pure 32-bit `armeabi-v7a` only (`ro.product.cpu.abilist64` is empty)                                                       |
| Display                  | 480×800 WVGA, 4.0 inches, `ro.sf.lcd_density=240`                                                                          |
| RAM                      | 1 GB (`low_ram`)                                                                                                           |
| Root                     | None (`su_form: none`, `app_can_su: false`)                                                                                |
| Sensors                  | Dual-source Android ambient light and proximity (`stk3x1x` / `ltr559`), plus tap/snooze accelerometer (`mc3416` / `da213`) |
| Physical controls        | Volume up, volume down and rear active-low mic mute slider (`KEY_MICMUTE`, keycode 248)                                    |
| Camera / relays / radios | No front camera (`camera: false`), no on-board relays and no Zigbee or Thread radio                                        |
| Screen off               | `brightness-zero` (conservative default; stock Android 10 Go also supports standard Android sleep)                         |

## Memory, WebView and TLS trust

With 1 GB RAM and Android 10 Go low-RAM restrictions, heavy Home Assistant dashboards or simultaneous WebView and camera streaming can trigger out-of-memory kills. Keep dashboards lightweight, such as a bedside clock or compact tile cards sized for the 480×800 screen.

All APKs, Built-in Renderer bundles and native helpers must provide `armeabi-v7a` binaries because 64-bit `arm64-v8a` binaries cannot run. Stock AOSP `com.android.webview` on API 29 is outdated, and the system CA store includes `ISRG Root X1` (`6187b673.0`) but lacks `ISRG Root X2` (`8794b4e3.0`). Upgrade `armeabi-v7a` `com.android.webview` (avoid older Bromite builds with reverse-proxy regressions). The built-in renderer draws with this same system WebView, so it needs the upgrade too.

## Vendor packages

When Panel Assistant is the owner-selected launcher, the following stock packages are safe to disable or tame:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast receiver)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) and `com.tonly.helios.ota` (`AsseccoryOTA`, dock OTA)

Keep `com.google.oem` enabled unless verified unused on the target unit.

## First activation

Follow the [community catalogue procedure](/reference/profiles/community/) to import `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` (in Panel Assistant 1.1), validate it and activate it while somebody can see and touch the clock. After restart:

1. Confirm that the Profiles page shows `Unofficial Lenovo Smart Clock 2 (CD-24502F)` as active and does not roll back to Generic.
2. Check brightness dimming, screen off and wake from both the panel UI and Home Assistant.
3. Verify that ambient light and proximity readings respond to real changes, and check the volume keys and rear mic-mute slider.
4. Before relying on the profile unattended, practise going back. On the Profiles page, under **Your panels**, change the clock to **Automatic**, check that its profile changes, then choose this profile again. **Roll back to last working profile**, under **Recovery**, is not available while a profile is chosen for the clock.
