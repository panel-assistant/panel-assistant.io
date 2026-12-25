---
title: Amazon Fire HD 10 (11th generation)
description: Hardware facts and wall-panel setup guide for the Amazon Fire HD 10 (11th generation, 2021, KFTRWI / trona) on Fire OS 7.3.3.1, covering Smart Suspend, Doze, lockscreen restrictions, Show Mode, Hall sensor placement, battery care and safe vendor package taming.
vendor: Amazon
model: Fire HD 10 (11th Gen), KFTRWI
soc: MediaTek MT8183
android: '9'
screen: 10.1 in, 1200 × 1920
support: Untested
root: None on stock Fire OS (locked bootloader, enforcing SELinux); USB ADB is enough for setup
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 on Fire OS 7.3.3.1'
webview_can_reach: 'Locked to com.amazon.webview.chromium; updates come only from Amazon OTA or Amazon Appstore (below Home Assistant 2026.12 modern floor of Chromium 132)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: Fire HD 10 (11th Gen)
  order: 1
---

:::note
**Untested.** Everything on this page comes from static analysis of stock Fire OS 7.3.3.1 (`PS7331.4494N`, Android 9 / API 28) and published hardware specifications; no physical unit has been run on our bench yet. In Panel Assistant 1.1 the bundled `amazon-fire-hd-10-trona` profile matches model `KFTRWI` on board `trona` automatically. It does not match the 11th-generation Fire HD 10 Plus (`KFTRPWI`) or other Fire generations.
:::

The Amazon Fire HD 10 (11th generation, 2021, model `KFTRWI`, codename `trona`) is a 10.1-inch 1200×1920 consumer tablet on a MediaTek MT8183 with 3 GB of RAM, 32 GB of internal eMMC storage, an ambient light sensor, an accelerometer, a 6300 mAh battery, dual microphones and front and rear cameras. Unlike Fire OS Echo Show units, stock Fire OS on the Fire HD 10 provides Developer Options and USB debugging, so Panel Assistant can install directly over USB without unlocking or reflashing the tablet.

Running a Fire tablet as a 24/7 Home Assistant wall panel requires working around several Fire OS power, lockscreen and launcher defaults. Work through the [wall-panel setup](#wall-panel-setup-on-fire-os-7331) checklist below before mounting the tablet on a wall.

## Hardware summary

|            |                                                                                                                                                                  |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model      | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, package `com.amazon.trona.android.os`)                                                            |
| SoC        | MediaTek **MT8183**, 8 cores (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                             |
| RAM        | **3 GB** (about 2.86 GB usable, no swap)                                                                                                                         |
| Storage    | **32 GB** eMMC (`24 GiB` `/data`, ext4 with `noatime`, no `dirsync`, no `discard`); enforcing SELinux denies eMMC sysfs wear nodes, so telemetry uses `StatFs`   |
| Display    | **1200×1920** native portrait IPS LCD, 10.1 in, 240 dpi base density, 60 Hz, auto-rotation supported; brightness via `Settings.System` (`3`–`255`, default `77`) |
| Android    | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), production `user` build, SELinux enforcing, `arm64-v8a` + `armeabi-v7a`                                   |
| WebView    | **`com.amazon.webview.chromium` only** (Chromium **120** on `PS7331.4494N`); Google Play and AOSP `com.android.webview` cannot be selected                       |
| TLS roots  | 134 system CAs including **ISRG Root X1** (`6187b673.0`); **ISRG Root X2** (`8794b4e3.0`) is absent                                                              |
| Sensors    | **Ambient light** (`TYPE_LIGHT`, MTK), **accelerometer** (`TYPE_ACCELEROMETER`, MTK), **Hall magnetic cover switch**. **No proximity sensor, gyro or compass**   |
| Cameras    | **2 MP front** (`Camera2 FULL`, 1600×1200, optional camera stream) and **5 MP rear** (`Camera2 FULL`, 2592×1944, obstructed when flush-mounted)                  |
| Audio      | Dual built-in microphones, speakers, 3.5 mm jack, USB-C and Bluetooth audio; **25 media volume steps** (`ro.config.media_vol_steps=25`) with safe volume active  |
| Battery    | **6300 mAh** Li-ion exposed via `BatteryManager` (level, status, temperature, health and external power entities in Home Assistant)                              |
| Radios     | Dual-band Wi-Fi (`wlan0`), Bluetooth / BLE; wired Ethernet possible via USB-C OTG Ethernet/PD splitter                                                           |
| Connectors | **USB-C** (ADB, charging, OTG, liquid detection), microSD slot, 3.5 mm audio jack                                                                                |
| Buttons    | Power, Volume Up, Volume Down; no haptic vibrator                                                                                                                |
| Root       | None on stock Fire OS (locked bootloader, `ro.adb.secure=1`, enforcing SELinux)                                                                                  |

## Wall-panel setup on Fire OS 7.3.3.1

### 1. Enable USB debugging and install Panel Assistant

1. Open **Settings › Device Options › About Fire Tablet** and tap **Serial Number** seven times to unlock Developer Options.
2. Open **Settings › Device Options › Developer Options** and turn on **Enable ADB** (USB debugging).
3. Connect the tablet to your computer with a USB-C data cable, accept the debugging prompt on screen, and install Panel Assistant with the [USB installer](/install/install-over-usb/).

Because stock Fire OS is rootless and clears network ADB across restarts, expect to reconnect over USB if a restart drops network debugging before an app update (see [a panel that cannot be updated](/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)).

### 2. Disable Fire OS Smart Suspend (prevents overnight Wi-Fi shutoff)

Fire OS enables **Smart Suspend** by default (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, predefined overnight schedule). When left enabled, the tablet disconnects Wi-Fi during idle and overnight periods, dropping the panel offline in Home Assistant.

Turn Smart Suspend off in **Settings › Battery › Smart Suspend**. Where permitted over ADB, you can also confirm `smartsuspend_enabled=0` and `smartsuspend_auto_wifi_enabled=0`, or keep the tablet awake on wall power.

### 3. Exempt Panel Assistant from Doze (Fire OS Smart Idle)

Fire OS sets `config_AmazonSmartIdle_bypass_motion=true`, which lets a stationary wall-mounted tablet enter Deep Doze rapidly even if motion sensors are quiet. Exempt Panel Assistant from battery optimisation in Fire OS settings, or add it to the Doze whitelist over USB ADB:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Lockscreen overlay restriction and Special Offers ads

Fire OS sets `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`, preventing third-party apps from displaying over the lock screen (`FLAG_SHOW_WHEN_LOCKED`). Ad-supported Fire tablets also run Special Offers (`com.amazon.kindle.kso`), which injects lockscreen ads and cannot be disabled with `pm disable-user` on Fire OS 7.3.2.2+.

For reliable wake-to-dashboard behaviour, use an ad-free lockscreen (remove Special Offers via your Amazon account or device settings) and set **Screen Lock** to **None**. If you cannot remove lockscreen ads, keep the screen awake on wall power and dim it to Panel Assistant's minimum brightness (`3` on the `3`–`255` `Settings.System` scale) rather than letting Android sleep to the keyguard.

### 5. Disable Show Mode, Alexa Hands-Free and Screen Saver (Dreams)

Fire OS activates Screen Saver / Dreams on dock or power transitions by default (`config_dreamsActivatedOnDockByDefault=true`), and Show Mode (`com.amazon.alexa.multimodal.gemini`) can pull foreground focus away from Home Assistant when power cycles. Turn off **Alexa Hands-Free**, **Show Mode** and **Screen Saver / Dreams** in Fire OS settings, and optionally disable `com.amazon.alexa.multimodal.gemini` using the [safe vendor app taming](#safe-rootless-vendor-app-taming-fire-os-7322) list below.

### 6. Avoid magnetic mounts near the Hall sensor and humid-room USB-C ports

The Fire HD 10 includes a magnetic cover **Hall sensor** with `config_lidControlsSleep=true`. A magnetic wall mount placed near the Hall sensor triggers immediate screen sleep and fights keep-awake settings. Test magnet positions with the screen on before final mounting, or use a non-magnetic wall frame.

Fire OS also enables **USB-C liquid detection** (`com.amazon.feature.liquiddetection`), which can suspend USB-C charging if moisture is sensed in the port. Take care when mounting in humid bathrooms or kitchens and keep the USB-C connector dry and well-ventilated.

### 7. Protect the 6300 mAh battery with a smart plug (20–80%)

Stock Fire OS provides no root charge-limit sysfs control, so leaving a 6300 mAh Li-ion tablet plugged in at 100% continuously accelerates battery swelling. In Panel Assistant 1.1, the `amazon-fire-hd-10-trona` profile declares the real battery and exposes **Battery level**, **Battery status**, **Battery temperature**, **Battery health** and **External power connected** entities to Home Assistant.

Power the tablet's charger through a Home Assistant smart plug and automate it to turn charging off at **80%** and back on at **20%**. Keep an eye on the battery temperature entity inside enclosed wall frames.

## Display, audio, sensors, WebView and HTTPS

- **Brightness (`3`–`255`, `Settings.System`):** The tablet exposes no `/sys/class/backlight` node. Brightness runs through Android `Settings.System.SCREEN_BRIGHTNESS` with hardware floor `3` (default `77`), so the profile sets `min_brightness: 3` and `backlight.route: setting`.
- **Media volume (25 steps):** Fire OS configures `ro.config.media_vol_steps=25` instead of AOSP's 15, with safe media volume active. Panel Assistant queries `AudioManager.getStreamMaxVolume()` dynamically so Home Assistant volume percentages map cleanly across all 25 steps.
- **Sensors and optional front camera:** Ambient light (`TYPE_LIGHT`) supports adaptive brightness and Home Assistant lux reporting, and the accelerometer supports portrait or landscape mounting. There is **no hardware proximity sensor**, gyroscope, magnetometer or vibrator; use touch or external Home Assistant presence triggers instead. You can view the optional 2 MP front camera (`Camera2 FULL`, off by default in Configure) in Home Assistant, but Panel Assistant does not detect motion from it.
- **Storage telemetry:** `/data` (`24 GiB`, ext4 without `dirsync` or `discard`) carries lower flash-wear risk than 8 GB `dirsync` wall panels. Because enforcing SELinux blocks ordinary apps from reading `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`, Panel Assistant degrades cleanly to `StatFs("/data")` free and total headroom without repeated error logs. Note that `/cache` (`519 MiB`) can sit near 98% full from staged Fire OS OTA images; that is normal on stock firmware.
- **WebView (`com.amazon.webview.chromium` only) and Let's Encrypt TLS:** `config_webview_packages.xml` allowlists **`com.amazon.webview.chromium` only**. Never attempt to sideload `com.android.webview` or `com.google.android.webview` — Android ignores them, and Panel Assistant refuses them under this profile. Fire OS `7.3.3.1` ships Chromium **120**, which draws Home Assistant dashboards today but sits below Home Assistant's [modern frontend floor](/hardware/guides/home-assistant-frontend-floor/) (Chromium 132 in 2026.12), so Home Assistant serves the legacy build unless Amazon ships a newer WebView via OTA or Amazon Appstore. For HTTPS reverse proxies, serve a standard **ISRG Root X1**-chained certificate (`6187b673.0` is present); **ISRG Root X2** (`8794b4e3.0`) is absent from Fire OS 7.3.3.1's CA store.

## Safe rootless vendor app taming (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 and later (including 7.3.3.1) enforce `LauncherHijackPreventer` and `ControlProtectedPackagesCallback` in `system_server`. Trying to run `pm disable-user --user 0` on Amazon's protected packages fails by design. Panel Assistant's Fire HD 10 profile excludes all protected packages from its taming presets so onboarding never hits spurious failures.

- **Protected on Fire OS 7.3.2.2+ (do not attempt to disable):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Leave Fire Launcher enabled. To bring the dashboard back when another app is left open, use the [built-in renderer](/manage/built-in-renderer/) and turn on **App watchdog** in the advanced **Behaviour** settings on the **Configure** page; it returns to the dashboard after about five minutes. **Lock Android to dashboard** needs root, so it does not work on this tablet.
- **Keep enabled (required for OS, WebView and UI stability):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Recents/Overview), `com.amazon.platform`, and `com.amazon.venezia` (if relying on Amazon Appstore for `com.amazon.webview.chromium` updates).
- **Safe to disable over USB ADB for dedicated wall-dashboard use (reversible with `pm enable <pkg>`):**
  - _Recommended (Show Mode, Alexa, Retail Demo and telemetry):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Optional (consumer media, browser, kids and office apps):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```
