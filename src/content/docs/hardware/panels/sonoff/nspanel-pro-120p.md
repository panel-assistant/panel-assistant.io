---
title: Sonoff NSPanel Pro 120P
description: Hardware facts for the Sonoff NSPanel Pro 120P, a 750×1334 portrait Rockchip RK3326-S panel with a built-in Zigbee radio.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4.7 in, 750 × 1334, portrait, landscape available
support: Full
root: userdebug, no adb password; su for backlight-off
webview_ships_with: 'Chromium 129.0.6668.70 on firmware 4.0.12; other firmware not established'
webview_can_reach: 'Chromium 138 — verified sideload on open userdebug firmware; Android 8/9 major ceiling'
released: '2024-08 (est.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
---

The **120P** is the tall [Sonoff NSPanel Pro](/hardware/panels/sonoff/), named for the EU 120 mm wall box. It is fully supported.

The [NSPanel Pro page](/hardware/panels/sonoff/) covers root access, the WebView update and Zigbee. To choose between the two sizes, [compare it with the square 86P](/hardware/panels/sonoff/#variants-86p-and-120p).

## Turn on debugging

To install apps from your computer, follow the [NSPanel Pro adb steps](/hardware/panels/sonoff/#gaining-adb-and-root-access). Try the network steps first. Whether network adb (TCP port 5555) is available depends on the installed firmware.

:::caution
On one 120P, powering the panel through its USB port started a factory update that erased its apps and settings. Use USB only if network access is unavailable and you are prepared to set the panel up again. The port is hidden inside the case.
:::

## Specification

|          |                                                                                                                                                                     |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, device tree `rockchip,px30`)                                                                                     |
| CPU      | 4× **Cortex-A35** at up to **1.512 GHz** (idles at 408 MHz)                                                                                                         |
| GPU      | **Mali-G31**                                                                                                                                                        |
| Display  | **750×1334** portrait, **240 dpi** (override 250); landscape available; about 1 cm narrower and longer than the [86P](/hardware/panels/sonoff/nspanel-pro-86p/)     |
| RAM      | **2 GB** (about 1960 MB usable)                                                                                                                                     |
| Storage  | eMMC; `/data` about 3.5 GB                                                                                                                                          |
| Android  | 8.1 (API 27)                                                                                                                                                        |
| ABI      | arm64-v8a                                                                                                                                                           |
| Radios   | **Zigbee 3.0** (Silicon Labs EFR32 coordinator, see [Zigbee gateway](/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. No NFC, IR, Ethernet or cellular. |
| Audio    | Built-in **microphone** and **speaker**; the microphone works with the [voice assistant](/manage/voice-assistant/)                                                  |
| Released | Around 14 August 2024 (est., [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                        |

The NSPanel Pro line is the **entry-level performer** of the fully supported panels. See [what to expect from your dashboard](/hardware/panels/sonoff/#performance-expectations) and the [performance comparison](/hardware/#performance-comparison).

## Check which model you have

Run `adb shell getprop ro.product.version`. On a 120P the answer starts with `NSPanel120P_`. Ignore `ro.product.model` and `ro.product.device`: the 86P reports the same `px30_evb`.

## Firmware differences

- **Proximity:** reports only near or far on 4.x firmware. See [Sensors](/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **Full ROM:** only **4.0.12** is listed on the [firmware page](/hardware/firmware/nspanel-pro/). The other releases there are partial (diff) or app-only updates.

## Also sold as

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. The 86P is sold as Gen1 too. The [NSPanel Pro Gen2](/hardware/panels/sonoff/nspanel-pro-gen2-86/) and the Tuya S6E and T6E boards are separate hardware.
