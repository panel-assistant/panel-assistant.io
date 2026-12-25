---
title: Shelly Wall Display X2
description: Hardware facts for the Shelly Wall Display X2, a 6.9 inch SC7731E panel on Android 8.1, codename Pegasus.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6.9 in, 1440 × 720
support: Untested
root: Not established on this model
webview_ships_with: 'Not established'
webview_can_reach: 'Not established — no verified provider update route for this model'
released: '2025-01 (est.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
---

**No unit of this model has been tested.** Ask Shelly how to turn on USB debugging for your model and firmware. Once it is on, use the [USB installer](/install/install-over-usb/) with a USB data cable.

## Initial debugging access

The [X2i unlock procedure](/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) is confirmed on the X2i only. Installing without a computer, through network ADB on TCP port 5555, is not established on the X2.

## Panel profile

From panel app 1.0.10 the X2 has its own profile, based on Shelly's firmware and unconfirmed on a real panel. The app picks it by the codename or model number below. A panel reporting only its board name, `e500_7731e`, gets the shared legacy Shelly profile.

## Specifications

|                |                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------- |
| Model number   | SAWD-2A1XX10EU1                                                                                         |
| Codename       | Pegasus                                                                                                 |
| Device ID      | e500_7731e_32u_o                                                                                        |
| SoC            | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                |
| Display        | **1440×720**, 6.9 in                                                                                    |
| Android        | 8.1                                                                                                     |
| ABI            | armeabi-v7a                                                                                             |
| Audio          | **Microphone** and 0.8 W **speaker** documented; voice untested                                         |
| Sensors        | Temperature, humidity, ambient light and proximity documented; whether apps can read them is unverified |
| Relay          | 1 output; see [relay control](/hardware/panels/shelly/#built-in-sensors-and-relay)                      |
| Root           | Not established                                                                                         |
| Firmware track | **WallDisplay** (legacy)                                                                                |
| Released       | January 2025 (est.)                                                                                     |

Firmware updates and access: [Wall Display family](/hardware/panels/shelly/).

## Source

- [Shelly X2 knowledge base](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Shelly's CES 2025 press page](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
