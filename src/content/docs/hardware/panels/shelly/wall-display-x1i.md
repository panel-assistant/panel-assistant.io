---
title: Shelly Wall Display X1i
description: Hardware facts for the Shelly Wall Display X1i, a 4 inch RK3326-S panel on Android 11, codename Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 in, 720 × 720
support: Untested
root: Not established on this model
webview_ships_with: 'Not established'
webview_can_reach: 'Not established — no verified provider update route for this model'
released: '2026-07 (est.)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
---

:::danger[Hold firmware at 2.8.5 or earlier]
**Do not upgrade to firmware 2.8.6 or later yet.**

Versions 2.8.6 and 2.8.7 replace Panel Assistant with Shelly's home screen. This happens whenever Shelly's launcher runs or the home app changes. They also remove **Uninstall all updates**, so you cannot go back from Shelly's settings.

See [Current firmware and compatibility](/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**No unit of this model has been tested.**

## Initial debugging access

How to turn on USB debugging is unverified for the X1i.

1. Ask Shelly how to enable USB debugging on your model and firmware. The [X2i unlock](/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) is confirmed on the X2i only.
2. Once USB debugging and a USB data connection work, use the [USB installer](/install/install-over-usb/).

**Network ADB on TCP port 5555 without a computer: not established.**

## What to expect

The X1i has its own profile from panel app 1.0.10, based on the [X2i](/hardware/panels/shelly/wall-display-x2i/). None of this is confirmed on an X1i:

- The screen can switch fully off without root.
- Back and Home work. There is no Recents button.
- Up to two relays (switched outputs) are offered, when the app can read and write the relay files without root. Otherwise, use [Home Assistant's Shelly integration](/hardware/panels/shelly/#built-in-sensors-and-relay).

## Hardware

|                   |                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- |
| Firmware codename | **Cally**                                                                                                           |
| SoC               | Rockchip **RK3326-S**, Cortex-A35                                                                                   |
| Display           | **720×720 square**, 4 in                                                                                            |
| Android           | 11                                                                                                                  |
| ABI               | arm64-v8a                                                                                                           |
| Firmware track    | **WallDisplayV2**, with the built-in AppStore                                                                       |
| Audio             | **Microphone** and 1 W **speaker** documented; voice not tested                                                     |
| Sensors           | Ambient light and proximity documented; whether apps can read them is unverified; no temperature or humidity sensor |
| Relay             | Interchangeable base: 1 output as standard, optional 2-output base                                                  |
| Root              | Not established                                                                                                     |

## Source

[Shelly Wall Display X1i knowledge base](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
