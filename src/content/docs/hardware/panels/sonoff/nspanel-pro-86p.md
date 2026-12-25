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

The **86P** is the square variant of the [Sonoff NSPanel Pro](/hardware/panels/sonoff/) line, named for the EU 86 mm wall box. This page carries only its own specification and the facts that differ from the [120P](/hardware/panels/sonoff/nspanel-pro-120p/); everything else (root process, WebView update, LED, sensors, Zigbee gateway, firmware quirks) is documented once on the [family page](/hardware/panels/sonoff/), which this page's sections link back to.

## Also sold as

Sonoff lists the white 86P as **NSPanel86PW** and the dim gray 86P as **NSPanel86PB**. [Sonoff model list](https://sonoff.tech/en-us/pages/eu-data-act).

NSPanel Pro 86, NSPanel Pro 86P, NSPanel120P (86P listings occasionally reuse this string), NSPanel Pro Gen1, px30_evb, SN-RKPX30-NSP-01, nspanel-pro. The [NSPanel Pro Gen2 86](/hardware/panels/sonoff/nspanel-pro-gen2-86/) has its own page; not to be confused with the Tuya S6E and T6E boards, which are separate hardware.

|          |                                                                                                                                                                                                                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **PX30**                                                                                                                                                                                                                                                                           |
| CPU      | 4× **Cortex-A35** at up to **1.512 GHz** (idles at 408 MHz)                                                                                                                                                                                                                                 |
| GPU      | **Mali-G31** (device-confirmed)                                                                                                                                                                                                                                                             |
| Display  | **480×480 square** (1:1), about 4 in, 160 dpi (mdpi, well matched to about 170 physical ppi), 60 Hz, a **480×480 dp** canvas                                                                                                                                                                |
| RAM      | **2 GB** (about 1960 MB usable)                                                                                                                                                                                                                                                             |
| Storage  | eMMC; `/data` about 3.5 GB                                                                                                                                                                                                                                                                  |
| Android  | 8.1 (API 27)                                                                                                                                                                                                                                                                                |
| ABI      | arm64-v8a                                                                                                                                                                                                                                                                                   |
| Radios   | **Zigbee 3.0** (Silicon Labs EFR32 coordinator, see the [family page](/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. No NFC, IR, Ethernet or cellular.                                                                                                                        |
| Audio    | Built-in **microphone** and **speaker**; the microphone is tested on this model and works with the [voice assistant](/manage/voice-assistant/)                                                                                                                                              |
| Released | About September 2022 (est.); pre-orders opened in August 2022 with shipping scheduled from 20 September 2022 ([pre-order coverage, CNX Software, August 2022](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

`ro.product.model` and `ro.product.device` both report `px30_evb`, a shared Rockchip board name and _not_ a reliable way to tell the 86P from the 120P; `ro.product.version` reports the 86P-specific `NSPanel86P_x.y.z` form, or `s6_android_x.y.z` on some firmware. Full ROMs are indexed up to **3.0.0** and for **4.0.12**; the other indexed releases are diffs or app-only updates (see the [firmware page](/hardware/firmware/nspanel-pro/)). The 86P's proximity firmware **restored ranged readings at 4.0.12** (the 120P stayed binary on 4.x); see [Sensors](/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) on the family page.

:::note
The Cortex-A35 is an efficiency core with markedly lower per-clock throughput than the A55 (TPA10) or A72 (WF1589T). With 2 GB RAM, the NSPanel Pro line is the **entry-level performer** of the fully supported panels; see the [performance comparison](/hardware/#performance-comparison).
:::

## Initial debugging access

Network ADB on TCP port 5555 without a computer depends on the installed firmware; no universal switch is established. Follow the [NSPanel Pro initial ADB steps](/hardware/panels/sonoff/#gaining-adb-and-root-access), including the firmware-specific USB procedure when network access is unavailable. The USB port is inside the case, so try the network steps first. The later root steps require an existing debugging connection.
