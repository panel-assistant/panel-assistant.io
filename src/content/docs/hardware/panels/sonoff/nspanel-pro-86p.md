---
title: Sonoff NSPanel Pro 86P
description: Hardware facts for the Sonoff NSPanel Pro 86P, a 480×480 square Rockchip PX30 panel with a built-in Zigbee radio.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480, portrait only
support: Full
root: userdebug, no adb password; su for backlight-off
webview_ships_with: 'Chromium 107 on firmware 1.5.0 and 3.5.1; 131 on 4.0.12'
webview_can_reach: 'Chromium 138 — verified sideload on open userdebug firmware; Android 8/9 major ceiling'
released: '2022-09 (est.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
---

## Turn on debugging

To connect a computer, follow the [NSPanel Pro debugging steps](/hardware/panels/sonoff/#gaining-adb-and-root-access) for your firmware. Try the network steps first, because the USB port is inside the case. If the panel does not connect over the network, use the USB steps.

The [NSPanel Pro page](/hardware/panels/sonoff/) also covers the WebView update, LED, sensors, Zigbee and firmware quirks.

## Specifications

|          |                                                                                                                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **PX30**                                                                                                                                                                           |
| CPU      | 4× **Cortex-A35** at up to **1.512 GHz**                                                                                                                                                    |
| GPU      | **Mali-G31**                                                                                                                                                                                |
| Display  | **480×480 square** (1:1), about 4 in, 160 dpi (mdpi; about 170 physical ppi), 60 Hz, a **480×480 dp** canvas                                                                                |
| RAM      | **2 GB** (about 1960 MB usable)                                                                                                                                                             |
| Storage  | eMMC; `/data` about 3.5 GB                                                                                                                                                                  |
| Android  | 8.1 (API 27)                                                                                                                                                                                |
| ABI      | arm64-v8a                                                                                                                                                                                   |
| Radios   | **Zigbee 3.0** ([Silicon Labs EFR32 coordinator](/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. No NFC, IR, Ethernet or cellular.                                             |
| Audio    | Built-in **microphone** and **speaker**; the microphone works with the [voice assistant](/manage/voice-assistant/)                                                                          |
| Released | Shipping was scheduled from 20 September 2022 ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

The NSPanel Pro line is the entry-level performer of the fully supported panels. See the [performance comparison](/hardware/#performance-comparison).

## Check which model you have

The **86P** is the square, first-generation NSPanel Pro, named for the EU 86 mm wall box. The [120P](/hardware/panels/sonoff/nspanel-pro-120p/) is the tall one. The [NSPanel Pro Gen2 86](/hardware/panels/sonoff/nspanel-pro-gen2-86/) is also square, but it has two relays and runs Android 11.

- **86P or 120P, in software:** run `adb shell getprop ro.product.version`. An 86P shows `NSPanel86P_x.y.z`, or `s6_android_x.y.z` on some firmware. Ignore `ro.product.model` and `ro.product.device`: both panels report `px30_evb`.
- **Sonoff model numbers:** **NSPanel86PW** is white and **NSPanel86PB** is dim gray ([Sonoff model list](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Also sold as:** NSPanel Pro 86 and NSPanel Pro Gen1. The 120P is sold as Gen1 too.
- **Other names:** SN-RKPX30-NSP-01 and nspanel-pro. 86P listings occasionally say NSPanel120P, so check that the screen is square.

The Tuya S6E and T6E boards are different hardware. A suspected S6E [also showed `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) after its firmware was replaced.

## Firmware

Full ROMs are indexed up to **3.0.0** and for **4.0.12**. Other releases on the [firmware page](/hardware/firmware/nspanel-pro/) are diffs or app-only updates.

Firmware **4.0.12** restored ranged [proximity readings](/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) on the 86P.
