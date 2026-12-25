---
title: Lenovo ThinkSmart View (LineageOS)
description: Set up the community profile for a Lenovo ThinkSmart View reflashed with LineageOS 15.1 (Android 8.1).
---

Import this community profile so Home Assistant can turn the screen fully off and on. Zero brightness alone leaves it visibly lit. The profile is only for a ThinkSmart View already running LineageOS 15.1 (Android 8.1), not the retail Lenovo firmware.

The project has not validated this profile, and the panel app never selects it automatically. One contributor [reported it](https://github.com/panel-assistant/android/issues/130) and [confirmed](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655) that Home Assistant can dim the panel, turn it fully off and wake it. That was on the reported firmware in [Hardware details](#hardware-details).

## First activation

Stay in front of the panel throughout.

1. Remove any PIN, pattern or password and do not set one later. With one set, **Screen** off only dims the panel, because it could get stuck at the lock screen on waking.
2. Download [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) for panel app 1.1 or newer. On panel app 1.0, download the [older `0.3.0` draft](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml), which does not check for LineageOS.
3. Import, check and activate the file with the [community profile steps](/reference/profiles/community/#trying-a-community-profile-safely).
4. After the restart, confirm that the active profile is `Unofficial Lenovo ThinkSmart View (LineageOS)`, not Generic. Dimming works only if the panel app has the [**Modify system settings** permission](/home-assistant/repairs/#panel-permissions).
5. Turn **Screen** off from Home Assistant and confirm that the panel sleeps fully. Touch should not wake it.
6. Turn **Screen** on and confirm that the dashboard returns without a lock screen. If it stays off, press either volume button.
7. Check that the ambient-light and proximity values respond to real changes.
8. Before you leave the panel unattended, test going back to the previous profile. This is the last of the community profile steps.

## Which firmware matches

The linked profile is for panel app 1.1 or newer and matches `lenovo starview` / `starfire` only when `ro.lineage.device=starfire` is set. Stock Lenovo firmware never matches it. The older `0.3.0` draft for panel app 1.0 has no such check.

## Hardware details

|                       |                                                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Android identity      | model `lenovo starview`, device `starfire`                                                                                      |
| SoC                   | Qualcomm Snapdragon 624 / MSM8953, eight Cortex-A53 cores (32-bit `armeabi-v7a` userspace only)                                 |
| Android               | LineageOS 15.1 (Android 8.1, API 27), userdebug, permissive SELinux                                                             |
| Reported firmware     | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                         |
| Display               | 1280×800, 8.0 inches (`ro.sf.lcd_density=260`), about 189 ppi                                                                   |
| RAM / storage         | 1.8 GB / 7.8 GB on the reported panel                                                                                           |
| Root                  | App-accessible `su` and the ha-paneld root helper were active in the report                                                     |
| Sensors               | Ambient light and proximity, with no device-specific calibration or thresholds; response to real changes not confirmed          |
| LED                   | None supported                                                                                                                  |
| Screen off            | `keyevent`: `KEYCODE_SLEEP` enters real Android sleep. `brightness-zero` (zero brightness) leaves the screen visibly lit        |
| Wake                  | Home Assistant or either volume button, not touch or `KEYCODE_WAKEUP` alone                                                     |
| Camera and microphone | Listed by Lenovo, unproved here, not in the profile. **Camera** and **Voice assistant** settings, if offered, start off         |
