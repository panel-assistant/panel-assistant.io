---
title: Lenovo Smart Display 7, 8 and 10
description: Evidence notes for the cordoned-off community profiles covering owner-provisioned Lenovo Smart Display 7 (ivy), 8 (amber) and 10 (blueberry) units.
---

:::caution
These are import-only community profiles derived from static firmware analysis of owner-provisioned Android Things 8.1 (`OIMK` / `OIMC`) `userdebug` builds. They belong strictly to the cordoned-off community tier and are not bundled, automatically selected or validated on hardware by the project. Panel Assistant ships zero bootloader-unlock, EDL or flashing tooling; provisioning, recovery and ROM maintenance remain outside the project.
:::

Cloud-abandoned Lenovo Android Things smart displays fall into two hardware families that share pure 32-bit `armeabi-v7a` Android 8.1 (API 27) userspace and Android Things peripheral behaviour: the Qualcomm Snapdragon 624 8-inch and 10-inch models (`amber` and `blueberry`) and the MediaTek MT8167S 7-inch model (`ivy`).

|                     | Smart Display 8 (`amber`) & 10 (`blueberry`)                                                                                                                                            | Smart Display 7 (`ivy`)                                                                                                                                                              |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Profile file        | `community-lenovo-smart-display-8-10.yaml` (in Panel Assistant 1.1, under [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (in Panel Assistant 1.1, under [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Model numbers       | `SD-8501F` (8"), `SD-X701B` / `SD-X701F` (10"), `SD-X501F` (M10 Japan, no speaker amp)                                                                                                  | `CD-17302F` (7")                                                                                                                                                                     |
| Profile fingerprint | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                          | `model: iot_mt8167s_xl` + `device: mt8167s_xl`, or `oem_product_name: cd-17302f`, or `model: cd-17302f`                                                                              |
| SoC                 | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                          | MediaTek `MT8167S` (`mt8516` board)                                                                                                                                                  |
| Android / ABI       | Android Things 8.1 (`OIMK`, API 27, `userdebug`); `armeabi-v7a` only                                                                                                                    | Android Things 8.1 (`OIMC`, API 27, `userdebug`) or community `ivy-aosp81`; `armeabi-v7a` only                                                                                       |
| Display             | 800×1280 (8.0", `amber`) or 1200×1920 (10.1", `blueberry`)                                                                                                                              | 600×1024 (7.0", `ivy`)                                                                                                                                                               |
| Ambient light       | Android `TYPE_LIGHT` via `com.google.android.things.sparrow.oem`                                                                                                                        | VCNL4200 `TYPE_LIGHT` via `com.google.android.things.sparrow.oem` (`OIMC`) or `ivy-aosp81` driver                                                                                    |
| Screen off          | `brightness-zero` (backlight 0 + black tap-to-wake overlay)                                                                                                                             | `brightness-zero` on `OIMC`; standard Android sleep available on `ivy-aosp81`                                                                                                        |
| WebView / TLS       | `com.android.webview` only (`armeabi-v7a`, capped at Chromium 138) or Built-in Renderer; `ISRG Root X1` present, `ISRG Root X2` absent                                                  | `com.android.webview` only (`armeabi-v7a`, capped at Chromium 138) or Built-in Renderer; `ISRG Root X1` present, `ISRG Root X2` absent                                               |

## Scope and owner-provisioned boundary

Panel Assistant never unlocks bootloaders, runs EDL loaders or flashes system partitions. These profiles apply only after an owner has already provisioned a `userdebug` Android Things 8.1 (`OIMK` / `OIMC`) or community full-AOSP (`ivy-aosp81`) system on their own hardware. Retail locked firmware is unsupported.

## Screen-off and wake behaviour

On Android Things `OIMK` and `OIMC` builds, `PowerManagerService` rejects all sleep requests (`goToSleep()` and `lockNow()`). Powering off the Himax MIPI-DSI panel on `amber` and `blueberry` also disables touch wake. Both community profiles therefore use `brightness-zero`: setting backlight brightness to `0` turns the backlight completely dark while a full-screen black overlay keeps touch awake for tap-to-wake. Owners running community full-AOSP (`ivy-aosp81`) on the 7-inch model have standard Android sleep available if they prefer to adjust the route locally.

## Keep-list and package disable recommendations

Both profiles include optional and recommended disable entries for unused Google and Android Things shell and telemetry packages, while keeping the OEM peripheral daemon intact:

- **Never disable `com.google.android.things.sparrow.oem`:** on Android Things `OIMK` and `OIMC` builds, `sparrow.oem` hosts the user-space Android Things PIO driver for the ambient light sensor (including the VCNL4200 sensor on `ivy`) and the physical volume buttons. Disabling it kills ambient light sensing and physical volume keys. On `OIMK`, also keep `com.google.assistant.gallium.client.androidthingshost` enabled.
- **Safe-to-disable on `amber` / `blueberry` (`OIMK`):** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` and `com.google.android.things.customcheckin`.
- **Safe-to-disable on `ivy` (`OIMC`):** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` and `com.google.android.things.customcheckin`.

## Hardware notes and known quirks

- **8-inch (`amber`) vs 10-inch (`blueberry`) disambiguation:** owners frequently run the 10-inch `blueberry` `OIMK` image on 8-inch `amber` units, so `ro.oem.product.model` reports `Lenovo Smart Display 10` on both. The profile matches on `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` and `ro.oem.product.brand=Lenovo` (excluding non-Lenovo `iot_msm8x53_som` devices), and distinguishes 8-inch vs 10-inch geometry by physical display resolution (`800×1280` vs `1200×1920`).
- **Speakerless Japan M10 variant:** the `SD-X501F` (Japan M10) combines the `blueberry` board with an 8-inch panel and omits the speaker amplifier, so loudspeaker playback is not available on that variant.
- **Microphone gain on `amber` / `blueberry` (`mixer_paths.xml`):** stock `/system/etc/mixer_paths.xml` leaves `DEC1 Volume` and `DEC2 Volume` unset on `speaker-dmic-endfire-TERT_MI2S_TX` (0 dB default, too quiet for wake-word or Assist voice capture). Owners who want voice capture on `userdebug` builds need to add `DEC1 Volume=108` and `DEC2 Volume=108` in `/system/etc/mixer_paths.xml`.
- **Pure 32-bit `armeabi-v7a` userspace and TLS trust:** `ro.product.cpu.abilist64` is empty on all three models, so 64-bit `arm64-v8a` APKs and native bundles cannot run. System WebView upgrades are limited to `armeabi-v7a` `com.android.webview` builds up to Chromium 138 on Android 8.1 (API 27); otherwise use the `armeabi-v7a` Built-in Renderer. The system CA store includes `ISRG Root X1` (`6187b673.0`) and lacks `ISRG Root X2` (`8794b4e3.0`), so reverse proxies serving Let's Encrypt certificates should serve the default `ISRG Root X1`-chained certificate.
- **IME and timezone database:** on 10-inch `SD-X701B` units running `OIMK`, Lenovo's on-screen keyboard may fail to appear; use an alternative IME or ADB Wi-Fi setup. Stock `OIMK` (2021) and `OIMC` (2019) builds carry frozen `/system/usr/share/zoneinfo/tzdata` files that can cause 1-hour DST drift unless refreshed by the owner.

## First activation

Follow the [community catalogue procedure](/reference/profiles/community/) to import either `community-lenovo-smart-display-8-10.yaml` or `community-lenovo-smart-display-7.yaml` from [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) (available in Panel Assistant 1.1), confirm the preview matches your device facts, and activate it while you can see and touch the panel.
