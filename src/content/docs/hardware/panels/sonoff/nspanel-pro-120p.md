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

The **120P** is the tall variant of the [Sonoff NSPanel Pro](/hardware/panels/sonoff/) line, named for the EU 120 mm wall box. This page carries only its own specification and the facts that differ from the [86P](/hardware/panels/sonoff/nspanel-pro-86p/); everything else (root process, WebView update, LED, sensors, Zigbee gateway, firmware quirks) is documented once on the [family page](/hardware/panels/sonoff/), which this page's sections link back to.

## Also sold as

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. Not to be confused with the NSPanel Pro Gen2 or the Tuya S6E and T6E boards, which are separate hardware.

|          |                                                                                                                                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC      | Rockchip **RK3326-S** (same PX30/RK3326 family as the 86P; `ro.board.platform=rk3326`, device tree `rockchip,px30`)                                                                                          |
| CPU      | 4× **Cortex-A35** at up to **1.512 GHz** (idles at 408 MHz)                                                                                                                                                  |
| GPU      | **Mali-G31** (device-confirmed)                                                                                                                                                                              |
| Display  | **750×1334** portrait, **240 dpi** (override 250); landscape available; about 1 cm narrower and longer than the 86P                                                                                          |
| RAM      | **2 GB** (about 1960 MB usable)                                                                                                                                                                              |
| Storage  | eMMC; `/data` about 3.5 GB                                                                                                                                                                                   |
| Android  | 8.1 (API 27)                                                                                                                                                                                                 |
| ABI      | arm64-v8a                                                                                                                                                                                                    |
| Radios   | **Zigbee 3.0** (Silicon Labs EFR32 coordinator, see the [family page](/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. No NFC, IR, Ethernet or cellular.                                         |
| Audio    | Built-in **microphone** and **speaker**; the microphone is tested on this model and works with the [voice assistant](/manage/voice-assistant/)                                                               |
| Released | About August 2024 (est.); went on sale on Sonoff's site around 14 August 2024 ([launch coverage, haade.fr, August 2024](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site)) |

`ro.product.model` and `ro.product.device` both report `px30_evb`, a shared Rockchip board name and _not_ a reliable way to tell the 120P from the 86P; `ro.product.version` reports the 120P-specific `NSPanel120P_x.y.z` form (OTA channel `nspanel-pro-ver120`, full ROM `SN_3326S_750X1334_…`). The only full ROM indexed is **4.0.12**; the other indexed releases are diffs or app-only updates (see the [firmware page](/hardware/firmware/nspanel-pro/)). The 120P's proximity firmware **stayed binary on 4.x** (the 86P restored ranged readings at 4.0.12; the kernels diverge per model); see [Sensors](/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) on the family page. Verified live on a 120P (firmware `NSPanel120P_3.7.1`): `wm size` 750×1334, density 240, `ro.board.platform=rk3326`.

:::note
The Cortex-A35 is an efficiency core with markedly lower per-clock throughput than the A55 (TPA10) or A72 (WF1589T). With 2 GB RAM, the NSPanel Pro line is the **entry-level performer** of the fully supported panels; see the [performance comparison](/hardware/#performance-comparison).
:::

## Initial debugging access

Network ADB on TCP port 5555 without a computer depends on the installed firmware; no universal switch is established. The USB port is hidden inside the case, and on one 120P, powering the panel through it started a factory update that erased its apps and settings. Try the network steps first, and use USB only if you are prepared to set the panel up again. Follow the [NSPanel Pro initial ADB steps](/hardware/panels/sonoff/#gaining-adb-and-root-access), including the firmware-specific USB procedure when network access is unavailable. The later root steps require an existing debugging connection.
