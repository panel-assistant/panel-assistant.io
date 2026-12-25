---
title: Lenovo Smart Display 7, 8 and 10
description: Community profiles for owner-prepared Lenovo Smart Display 7 (ivy), 8 (amber) and 10 (blueberry) units.
---

These profiles work only on displays whose owner has already installed a `userdebug` Android Things 8.1 build. The locked retail software is unsupported, and neither profile matches it. Panel Assistant does not unlock or flash these displays.

The profiles come from firmware analysis and are untested on hardware. The panel app never selects them automatically.

## Import the profile

Both profiles need Panel Assistant 1.1.

1. Compare your panel's device facts with **Must all match** below, ignoring capital letters. The **Check** button in step 3 does not test this.

   The [community page](/reference/profiles/community/#trying-a-community-profile-safely) shows where to find the main ones. For `oem_product_name`, run `adb shell getprop ro.oem.product.name`.

2. Download the file for your model from [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Follow the [community profile steps](/reference/profiles/community/#trying-a-community-profile-safely) to import it.
4. Activate it only while you can see and touch the panel.

## Models and match rules

|                | Smart Display 8 (`amber`) and 10 (`blueberry`)                                                                                                                                                               | Smart Display 7 (`ivy`)                                                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profile file   | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                   | `community-lenovo-smart-display-7.yaml`                                                                                                             |
| Model numbers  | `SD-8501F` (8"), `SD-X701B` / `SD-X701F` (10")                                                                                                                                                               | `CD-17302F` (7")                                                                                                                                    |
| Must all match | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` or `sd-x701f` + `build_display` starting `oimk` + `build_type: userdebug` or `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` starting `oimc` + `build_type: userdebug` or `eng` |
| Chip           | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                               | MediaTek `MT8167S` (`mt8516` board)                                                                                                                 |
| Android        | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                          | Android Things 8.1 (`OIMC`, API 27)                                                                                                                 |
| Display        | 800×1280 (8.0") or 1200×1920 (10.1")                                                                                                                                                                         | 600×1024 (7.0")                                                                                                                                     |

All three models:

- **Apps:** 32-bit `armeabi-v7a` only.
- **Light sensor:** `TYPE_LIGHT` via `com.google.android.things.sparrow.oem` (VCNL4200 on the 7).
- **Screen off:** the firmware refuses normal sleep, so the profile uses `brightness-zero`. The backlight goes fully dark; tap to wake. On the 8 and 10, powering the screen off instead also disables touch wake.
- **WebView:** `com.android.webview` only, up to Chromium 138.

An 8-inch unit may call itself `Lenovo Smart Display 10`. The same profile covers both sizes.

Two versions do not match:

- **Japanese M10 (`SD-X501F`):** cannot play sound through a loudspeaker.
- **Smart Display 7 with `ivy-aosp81`:** you need your own copy of the profile. Change its match rules, screen-off route, package advice and WebView limit to suit. This build supports standard Android sleep.

## Packages you can disable

Never disable `com.google.android.things.sparrow.oem`. The light sensor and the volume buttons stop working without it. On the 8 and 10, also keep `com.google.assistant.gallium.client.androidthingshost`.

Safe to disable on all three models:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Safe on some models only:

- **Smart Display 8 and 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` and `com.google.assistant.core`

## Known problems

- **Old WebView:** [update the WebView](/hardware/guides/update-the-webview/). The app's built-in renderer uses it too. That guide has no confirmed build for these displays.
- **Let's Encrypt certificates:** the system lacks `ISRG Root X2`. A reverse proxy should serve the default certificate chained to `ISRG Root X1`.
- **Microphone too quiet for voice control on the 8 and 10:** edit `/system/etc/mixer_paths.xml`. Add `DEC1 Volume=108` and `DEC2 Volume=108` to `speaker-dmic-endfire-TERT_MI2S_TX`.
- **No on-screen keyboard:** Lenovo's keyboard may fail to appear on the 10-inch `SD-X701B` with `OIMK`. Use another keyboard app or ADB Wi-Fi setup.
- **Clock one hour out:** daylight saving can be wrong until you update `/system/usr/share/zoneinfo/tzdata`.
