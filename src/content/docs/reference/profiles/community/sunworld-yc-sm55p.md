---
title: Sunworld YC-SM55P
description: Evidence notes for the community profile covering one contributor's 5.5-inch Sunworld YC-SM55P on the Portworld P76S01 board.
---

:::caution
This is an import-only community profile based on one contributor's diagnostic report and a vendor firmware image supplied through GitHub [#129](https://github.com/panel-assistant/android/issues/129). It is not bundled, automatically selected or validated by the project.
:::

The reported panel is sold as a 5.5-inch Sunworld YC-SM55P and uses the Portworld YC-P76S01 board. It runs Android 14 on a Rockchip RK3576S and was rooted by its owner with Magisk. The submitted vendor image confirms the board, display, touch and key hardware without relying only on the running Android system. The same P76S01 board family also ships in the 8-inch **YC-SM08P** (`P76S01-…-SM08P-…`, also rebranded as Wiren Board "Wall panel 8 inches Portworld", ALLNET "Touch Display Tablet 8 Zoll" and herry-24 "Android Panel 8 Zoll POR-Serie"), which shares the `rk3576s_u` build identity, pure 64-bit `arm64-v8a` userspace, `com.google.android.webview`-only WebView allowlist, and active-low `/sys/ex_ctl/human` motion input.

|                        |                                                                                                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profile fingerprint    | model `rk3576s_u`, device `rk3576s_u` and product version `1.0.0` (since panel app 1.0.10, the bundled `sunworld-p76s01` profile matches `P76S01-*`)                  |
| Variants               | 5.5-inch `YC-SM55P` (`P76S01-…-55P-…`) and 8-inch `YC-SM08P` (`P76S01-…-SM08P-…`)                                                                                     |
| SoC                    | Rockchip RK3576S, four Cortex-A72 plus four Cortex-A53 cores                                                                                                          |
| Android                | Android 14 (API 34), userdebug                                                                                                                                        |
| Reported firmware      | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                                     |
| Inspected vendor image | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                         |
| Display                | 720×1280, 5.5 inches; logical 240 dpi on the reported panel                                                                                                           |
| RAM / storage          | 3.8 GB / 62.5 GB on the reported panel                                                                                                                                |
| Root                   | Owner-installed Magisk; app-accessible Android-style `su` and the ha-paneld root helper were active in the report                                                     |
| Touch / keys           | CHSC capacitive touch and standard Android volume keys                                                                                                                |
| Human motion input     | `/sys/ex_ctl/human` (active-low: `"0"` = motion detected, `"1"` = clear; raw reads include trailing `\n\0` NUL bytes that must be trimmed alongside ASCII whitespace) |
| LED                    | No panel RGB LED. The firmware's eMMC activity LED is not a user-facing panel light and is left alone                                                                 |
| Screen off             | `brightness-zero`; the PWM backlight is confirmed, but a true panel-power route has not been tested                                                                   |

## Why it is import-only

The firmware identifies itself as `rk3576s_u` with product version `1.0.0`. Those are generic Rockchip build values rather than a unique retail-product fingerprint, so bundling this profile would risk selecting it on a different P76S01 panel. Manual import keeps that choice with an owner who can confirm the product in front of them. Since panel app 1.0.10, the bundled `sunworld-p76s01` profile matches the board-specific `P76S01-` build display prefix across both `YC-SM55P` and `YC-SM08P`, so a panel reporting that prefix is recognised without an import.

The profile deliberately does not declare a physical display density. The retail listing gives a 5.5-inch diagonal, but the firmware's panel dimensions appear to be generic board data rather than a reliable measurement of the finished product.

## Hardware still to confirm

The vendor image contains device-tree entries for AHT20 temperature and humidity, EM3071x light and proximity, and a GC2145 camera. Matching entries also appear on the running I2C buses, but a device-tree node does not prove that a component is fitted, exposed to Android or usable by ha-paneld. The reporter says the finished product has no camera or proximity sensor, so this draft declares none of those optional devices.

The firmware also includes Portworld's `com.portworld.humansensor` (`BodyInductionService`) utility, which polls `/sys/ex_ctl/human` every 2 seconds and puts the screen to sleep 30 seconds after motion clears when `persist.sys.humansensor.switch=true`. Live hardware on `YC-SM08P` confirms `/sys/ex_ctl/human` returns active-low `"0\n\0"` (motion detected) or `"1\n\0"` (clear) with a trailing NUL byte (`0x00`). In Panel Assistant 1.1, the panel app reads this motion input, and trims that byte alongside ASCII whitespace, when the bundled `sunworld-p76s01` profile is running. The community profile on this page does not turn the motion input on. Keep `persist.sys.humansensor.switch=false` or disable `com.portworld.humansensor` when Panel Assistant owns screen wake and sleep.

## First activation

Follow the [community catalogue procedure](/reference/profiles/community/) for your installed version to check and try [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). That file needs panel app 1.1. On the released panel app 1.0, use the [earlier revision `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) instead. Have someone at the panel who can see and touch it. When the panel app returns:

1. Confirm that the running profile is `Unofficial Sunworld YC-SM55P (P76S01)` at the revision you tried. Verify that the app has not restored the previous profile.
2. Check brightness, screen off and touch wake from both the panel UI and Home Assistant.
3. Check the volume keys, audio playback and microphone if the retail unit includes one.
4. Record whether ambient light, proximity, temperature, humidity or camera data is physically available. A device entry on the I2C bus does not establish that it is fitted.
5. While someone is still at the panel, verify and test recovery before relying on the profile unattended. In the released panel app 1.0, use **Rollback** on the **Profile** tab when available. In Panel Assistant 1.1 with the 1.1 panel app, find the test panel under **Your panels** and choose **Automatic**, or the profile it used before. **Roll back to last working profile**, under **Recovery**, stays off while the panel has a profile you chose for it.

Add a firmware build to `tested_firmware` only after testing the exact revision on that build and recording the outcome. Declare an optional device only when a live test confirms that it is fitted and usable.
