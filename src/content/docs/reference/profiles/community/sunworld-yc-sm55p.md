---
title: Sunworld YC-SM55P
description: How to choose a profile for the 5.5-inch Sunworld YC-SM55P on the Portworld P76S01 board, and what is still unconfirmed.
---

On the panel, open **Settings → About tablet** and read **Build number**. If it starts with `P76S01-`, panel app 1.0.10 or later recognises the panel and needs no import. The bundled profile is `sunworld-p76s01`, and it covers the YC-SM55P and the 8-inch YC-SM08P.

The community profile below is imported by hand, and the project has not validated it. It is based on one owner's report and a vendor firmware image from GitHub [#129](https://github.com/panel-assistant/android/issues/129).

## Try the community profile

Try the bundled profile first. Confirm that your panel is the 5.5-inch YC-SM55P before you import. The community profile can also match a different P76S01 panel.

1. Download the file for your version:
   - Panel app 1.1: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - Panel app 1.0: [revision `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. With someone at the panel who can see and touch it, follow the [steps for trying a community profile](/reference/profiles/community/#trying-a-community-profile-safely).
3. When the panel app returns, confirm that it runs `Unofficial Sunworld YC-SM55P (P76S01)` at the revision you tried.
4. Check brightness, screen off and touch wake from both the panel and Home Assistant.
5. Check the volume keys, audio and any microphone.
6. Before you leave the panel unattended, test going back to the previous profile.
   - Panel app 1.0: use **Rollback** on the **Profile** tab when available.
   - Panel Assistant 1.1 with the 1.1 panel app: find the panel under **Your panels**. Choose **Automatic** or the profile it used before.

## Motion sensor

In Panel Assistant 1.1, the bundled profile reads the motion input. The community profile does not. Live readings come from a YC-SM08P.

To choose when the screen sleeps, see [Screen sleep](/manage/adaptive-proximity/#screen-sleep).

Portworld's `com.portworld.humansensor` app can also control the screen. With `persist.sys.humansensor.switch=true`, it puts the screen to sleep 30 seconds after motion clears. When Panel Assistant controls the screen, keep that property `false` or disable the app.

## Hardware not confirmed

The owner says the panel has no camera or proximity sensor. The vendor firmware lists these parts, which are unconfirmed and not in the community profile:

- AHT20 temperature and humidity sensor
- EM3071x light and proximity sensor
- GC2145 camera

## Panel facts

|                         |                                                                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Community profile match | Model `rk3576s_u`, device `rk3576s_u` and product version `1.0.0`                                                               |
| Board                   | Portworld YC-P76S01                                                                                                             |
| Variants                | 5.5-inch `YC-SM55P` (`P76S01-…-55P-…`) and 8-inch `YC-SM08P` (`P76S01-…-SM08P-…`)                                               |
| YC-SM08P also sold as   | Wiren Board "Wall panel 8 inches Portworld", ALLNET "Touch Display Tablet 8 Zoll" and herry-24 "Android Panel 8 Zoll POR-Serie" |
| SoC                     | Rockchip RK3576S, four Cortex-A72 plus four Cortex-A53 cores                                                                    |
| Android                 | Android 14 (API 34), userdebug, `arm64-v8a` only                                                                                |
| WebView                 | `com.google.android.webview` only                                                                                               |
| Reported firmware       | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                               |
| Inspected vendor image  | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                   |
| Display                 | 720×1280, 5.5 inches; logical 240 dpi on the reported panel                                                                     |
| RAM / storage           | 3.8 GB / 62.5 GB on the reported panel                                                                                          |
| Root                    | Magisk, installed by the owner; app-accessible `su` and the ha-paneld root helper were active in the report                     |
| Touch / keys            | CHSC capacitive touch, standard Android volume keys                                                                             |
| Motion input            | `/sys/ex_ctl/human`: `"0"` = motion, `"1"` = clear. Raw reads end in `\n\0`; trim both                                          |
| LED                     | No panel RGB LED                                                                                                                |
| Screen off              | Community profile: `brightness-zero`. PWM backlight confirmed, panel power-off untested                                         |

To report your results, follow [What to record](/reference/profiles/testing/#what-to-record).
