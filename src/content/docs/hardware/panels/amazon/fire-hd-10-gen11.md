---
title: Amazon Fire HD 10 (11th generation)
description: How to set up the Amazon Fire HD 10 (11th generation, 2021, KFTRWI / trona) on Fire OS 7.3.3.1 as a wall panel, with its hardware facts.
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

Do this before you mount the tablet. **Untested:** we have not run this tablet. These facts come from the stock Fire OS 7.3.3.1 firmware and published specifications.

Panel Assistant 1.1 recognises model `KFTRWI` automatically and uses its `amazon-fire-hd-10-trona` profile. That profile does not match the Fire HD 10 Plus (`KFTRPWI`) or other Fire generations.

## Set up the tablet

### 1. Install Panel Assistant over USB

1. Open **Settings › Device Options › About Fire Tablet** and tap **Serial Number** seven times.
2. Open **Settings › Device Options › Developer Options** and turn on **Enable ADB** (USB debugging).
3. Connect the tablet to your computer with a USB-C data cable and accept the debugging prompt.
4. Install Panel Assistant with the [USB installer](/install/install-over-usb/).

A restart turns network debugging off. If an app update then fails, [reconnect over USB](/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

### 2. Turn off Smart Suspend

Turn off **Settings › Battery › Smart Suspend**. It disconnects Wi-Fi when the tablet is idle and overnight.

### 3. Exempt Panel Assistant from battery optimisation

Otherwise Fire OS can quickly put the tablet into deep sleep. Change it in Fire OS settings, or run this command over USB. [Install `adb` on your computer](/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) first.

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Remove the lock screen and its ads

1. Remove Special Offers (the ads) through your Amazon account or the device settings.
2. Set **Screen Lock** to **None**. Fire OS stops other apps from showing over the lock screen.

If you cannot remove the ads, set minimum brightness (`3` of `255`) and keep the screen on. The [built-in renderer](/manage/built-in-renderer/#setting-it-up) keeps it on while **Prevent idle dim** is on and **Auto-sleep** is off, their defaults.

### 5. Turn off Show Mode, Alexa and the screen saver

In Fire OS settings, turn off **Alexa Hands-Free**, **Show Mode** and **Screen Saver / Dreams**. Show Mode and the screen saver can cover your dashboard when the power switches on or off.

### 6. Limit charging to 80%

Staying at 100% charge makes the battery swell sooner. Panel Assistant cannot limit charging on stock Fire OS.

1. Plug the charger into a Home Assistant smart plug.
2. In Panel Assistant 1.1, use the **Battery level** entity to turn the plug off at **80%** and on at **20%**.
3. Watch the **Battery temperature** entity in an enclosed frame.

### 7. Check the mount

- A magnet near the cover sensor turns the screen off. Use a frame without magnets, or test their position with the screen on.
- Keep the USB-C port dry and ventilated. Moisture there can stop charging.

## Return to the dashboard automatically

Use the [built-in renderer](/manage/built-in-renderer/#setting-it-up), which draws your Home Assistant dashboard. Its page shows how to sign in, choose a dashboard and open **Configure**.

On the **Configure** page, turn on **App watchdog** in the advanced **Behaviour** settings. It returns to the dashboard about five minutes after another app is left open.

**Lock Android to dashboard** needs root access, which stock Fire OS does not give, so it does not work here.

## WebView and HTTPS

Never sideload `com.android.webview` or `com.google.android.webview`. Android ignores them and Panel Assistant refuses them. Updates come only through Fire OS or the Amazon Appstore.

Fire OS 7.3.3.1 has Chromium 120, which shows Home Assistant dashboards today. It is below the [Chromium 132 floor](/hardware/guides/home-assistant-frontend-floor/) in Home Assistant 2026.12, so Home Assistant serves the slower legacy build.

From 1.1.0-rc2, Panel Assistant installs [its own browser engine](/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated) instead, if there is room. A tablet that still runs a 1.0 app gets it one update later.

If you use HTTPS with a Let's Encrypt certificate, it must chain to **ISRG Root X1**. Fire OS 7.3.3.1 does not include **ISRG Root X2**.

## Disable Amazon apps (optional)

These commands run over USB on Fire OS 7.3.2.2 and later. To undo one, run `adb shell pm enable <package>`.

In Windows PowerShell, the block below does not work. Run `.\adb.exe shell pm disable-user --user 0 <package>` once for each name instead.

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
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

Leave enabled:

- **Needed by the tablet:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Needed for Appstore WebView updates:** `com.amazon.venezia`
- **Protected by Fire OS:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Trying to disable these fails.

## Hardware

|            |                                                                                                                                                  |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Model      | `KFTRWI`, codename `trona`                                                                                                                       |
| Processor  | MediaTek **MT8183**, 8 cores (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` and `armeabi-v7a`                                                       |
| Memory     | **3 GB** RAM, **32 GB** eMMC storage (24 GiB for apps and data), microSD slot                                                                    |
| Display    | 10.1 in IPS LCD, **1200×1920** portrait, 240 dpi, 60 Hz; portrait or landscape mounting                                                          |
| Brightness | Android setting, `3` to `255`, default `77`                                                                                                      |
| Android    | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                             |
| Sensors    | Ambient light, accelerometer, Hall magnetic cover switch. **No proximity sensor, gyroscope or compass**; wake it by touch or from Home Assistant |
| Cameras    | 2 MP front (optional stream, off by default, no motion detection); 5 MP rear, blocked when flush-mounted                                         |
| Audio      | Two microphones, speakers, 3.5 mm jack, USB-C and Bluetooth audio; 25 volume steps                                                               |
| Battery    | 6300 mAh Li-ion                                                                                                                                  |
| Network    | Dual-band Wi-Fi, Bluetooth / BLE; wired Ethernet possible through a USB-C Ethernet and power splitter                                            |
| Buttons    | Power, Volume Up, Volume Down; no vibrator                                                                                                       |
| Root       | None on stock Fire OS (locked bootloader, enforcing SELinux)                                                                                     |
