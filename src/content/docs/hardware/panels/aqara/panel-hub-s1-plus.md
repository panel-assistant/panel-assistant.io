---
title: Aqara Panel Hub S1 Plus
description: The Aqara Panel Hub S1 Plus is locked and unsupported on stock firmware. Hardware facts for owners who already run their own Android on it.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Research
root: None on stock firmware; locked bootloader and production user build
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Requires modern 32-bit armeabi-v7a WebView upgrade on owner-prepared Android'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
---

Panel Assistant does not support this panel on its stock Aqara firmware. [Choose a supported panel](/install/supported-panels/) if you are still shopping.

These facts are for owners already running their own Android on it. They come from firmware `4.5.80_0016.0017`; we have not tested a live panel. There is no bundled profile, so the panel app would use Generic, without relay or Zigbee radio control.

## Stock firmware

The panel has a locked bootloader and a locked production build of Android 10. Its settings app, `LumiSettings`, has no user-facing Developer Options or ADB toggle, and there is no rootless ADB installation path. We provide no unlocking, flashing or elevated-access instructions.

## Models

| Detail                              | Value                                                |
| ----------------------------------- | ---------------------------------------------------- |
| Model ID, global (EU, US, AU, KR)   | `lumi.switch.agl003`                                 |
| Model ID, China                     | `lumi.switch.acn034`                                 |
| Product code, Wi-Fi                 | `JYMKP01LM`                                          |
| Product code, USB Ethernet (`eth0`) | `JYMKP02LM`                                          |
| Board                               | `Allwinner/peony_evb2/peony-perf1`, platform `peony` |

## Apps, WebView and HTTPS

- **Apps:** only 32-bit `armeabi-v7a` builds run, not `arm64-v8a`.
- **WebView:** stock Chromium `74.0.3729.186` is too old for modern Home Assistant dashboards. Replace it with the modern `armeabi-v7a` build in [this panel's row](/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements), which we have not confirmed here. Panel Assistant's built-in renderer needs it too.
- **HTTPS:** the stock certificate store has `ISRG Root X1` but omits `ISRG Root X2`. If you use Let's Encrypt, your certificate chain must anchor in `ISRG Root X1`, directly or through a cross-sign. [Fix a certificate error](/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

## Replacing the Aqara apps

At every boot, `com.lumi.systemmanager` runs `setprop sys.gateway.config 3` to start the proximity sensor. Only disable the app if something else runs that command at boot, or the sensor never starts.

Keep `com.lumi.settings`: there is no standard Android Settings app.

Static firmware analysis identifies these candidates to disable, all untested on a live panel. `com.lumi.ota` is the update app.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Other:** `com.goodix.rawdata`, `com.android.gallery3d`

## Relays and power metering

First stop the vendor `ha_*` daemons (`sys.svc.gateway=100`), which compete for the serial port. The detachable wall base controls the relays over `/dev/ttyS3` at `115200 8N1`, with no direct GPIO or sysfs nodes.

Command: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| Resource ID                  | Function                                                                |
| ---------------------------- | ----------------------------------------------------------------------- |
| `4.1.85`, `4.2.85`, `4.3.85` | Relays 1 to 3                                                           |
| `0.12.85`                    | Load power (W)                                                          |
| `0.13.85`                    | Total energy                                                            |
| `8.0.2014`                   | Protection: `0` normal, `1` overheat (`85 °C`), `2` overload (`2200 W`) |
| `8.0.2022`                   | Wall base firmware version                                              |

## Zigbee and Thread radio

Stop the vendor `zigbee_*` daemons (`sys.zigbee.ota=21`) before you use the radio directly. It is a Silicon Labs EFR32MG Multi-PAN radio co-processor (RCP).

| Connection | Value                                                  |
| ---------- | ------------------------------------------------------ |
| SPI        | `/dev/spidev2.0`, `4 MHz` running, `2 MHz` for updates |
| Interrupt  | `PH19` / `gpio243`                                     |
| Wake       | `PB8` / `gpio40`                                       |
| Reset      | `PB7` / `gpio39`                                       |

## Sensors, sound and screen

- **Proximity:** `VI5300`, Android `TYPE_PROXIMITY`, **inverted binary** (`1.0` = near, `0.0` = far). After a reboot it stays idle until `/system/bin/vi5300 -s` runs (`setprop sys.gateway.config 3`).
- **Distance in millimetres:** `/dev/vi5300`. `ioctl` `0x8010700c` reads the 16-byte range struct; `0x4004700f` sets the trigger threshold.
- **Ambient light:** `MK6212`, `TYPE_LIGHT`.
- **Sound:** speaker and 4-channel digital microphone array (`AudioRecord`; microphone controls `0` to `3` on ALSA card `1`).
- **Screen:** `720x1440` portrait or `1440x720` landscape, density `240`.
- **Backlight:** `Settings.System.screen_brightness`, `0` to `255`. `/sys/class/leds/lcd-backlight/brightness` is open only to `system`.
- **Processor temperature:** `/sys/class/thermal/thermal_zone0/temp`, in thousandths of a °C.
- **Not fitted:** camera, accelerometer, gyroscope, magnetometer, temperature or humidity sensors.
