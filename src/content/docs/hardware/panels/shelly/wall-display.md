---
title: Shelly Wall Display (original)
description: Hardware facts for the original Shelly Wall Display, a 4 inch MT6580 panel on Android 7, codename Stargate.
vendor: Shelly
model: Wall Display (original)
soc: MT6580
android: '7.0'
screen: 4 in, 480 × 480
support: Research
root: Not established; userdebug base build, unconfirmed
webview_ships_with: 'Factory version not established'
webview_can_reach: 'Chromium 119.0.6045.194 through Shelly’s official WebView ZIP; Android 7 major ceiling'
released: '2023-09 (est.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (original)
  order: 1
---

**Panel Assistant cannot be installed on this model.** Its Android 7.0 is below the minimum supported version. On firmware 2.3.0 or later, you can still use Shelly's [built-in Home Assistant browser](/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

No unit of this model has been tested. Firmware and updates are on the [Wall Display family page](/hardware/panels/shelly/).

## Initial debugging access

No way in is confirmed on this model. That covers USB debugging, the vendor-menu unlock, and network ADB on TCP port 5555 without a computer.

The [X2i procedure](/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) is confirmed on the X2i only. Shared firmware does not prove it works here. Ask Shelly for the procedure for your model and firmware.

## Specification

|                          |                                                                                                                                                                                                       |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model                    | SAWD-0A1XX10EU1                                                                                                                                                                                       |
| Firmware                 | Codename **Stargate**, device ID `k400_mt6580_32_n`, legacy **WallDisplay** OTA track, shared with the [X2](/hardware/panels/shelly/wall-display-x2/)                                                 |
| SoC                      | MediaTek **MT6580**                                                                                                                                                                                   |
| Display                  | **480×480 square**, 4 in                                                                                                                                                                              |
| Android                  | 7.0                                                                                                                                                                                                   |
| ABI                      | armeabi-v7a                                                                                                                                                                                           |
| Audio                    | Whether it has a **microphone** or **speaker** is not established                                                                                                                                     |
| Sensors                  | Temperature, humidity and ambient light documented; Android API exposure unverified                                                                                                                   |
| Relay                    | 1 output                                                                                                                                                                                              |
| WebView (browser engine) | Not in the standard OTA; [Shelly's separate ZIP](/hardware/panels/shelly/#webview) installs `com.google.android.webview` **119.0.6045.194**, the newest for Android 7                                 |
| Root (full control)      | Not established. The OTA declares a `userdebug` base build (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), so `adb root` may work **if** adb can connect; unconfirmed on a unit.      |
| Released                 | September 2023 (est.); first shown at IFA Berlin that month ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/)) |

## Source

[Shelly Wall Display knowledge base](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
