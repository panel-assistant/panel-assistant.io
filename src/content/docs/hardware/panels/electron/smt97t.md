---
title: SMT97T
description: Hardware facts for the Electron SMT97T, a 9.7 inch Rockchip rk3566 wall panel with two relays and an app-direct RGB LED, identified by its ZX-SMT97 build string.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9.7 in
support: Owner report only
root: Not established
webview_ships_with: 'Not established'
webview_can_reach: 'Not established'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
---

Ask the supplier how to turn on USB debugging for your exact firmware. Ask them to confirm that the panel has a USB data port. A charging port may not carry data.

If USB debugging is available, use the [USB installer](/install/install-over-usb/) with a computer and a USB data cable.

This panel needs panel app 1.0.5 or later, which adds its `zx-smt97` profile.

These facts about the 9.7 in **Electron** (ELC) panel come from [an owner's hardware report](https://github.com/panel-assistant/ha-integration/issues/37).

## Initial debugging access

- **Network ADB on TCP port 5555 without a computer:** not established; no way is known yet.
- **Initial USB debugging procedure:** not established; ask the supplier.
- **Root:** not established. Root checks need an already working ADB connection.

## What the owner reported

|                     |                                                                                  |
| ------------------- | -------------------------------------------------------------------------------- |
| Profile fingerprint | model and device `rk3566_t`; firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106` |
| SoC                 | Rockchip rk3566                                                                  |
| Android             | 13 (API 33), `userdebug` build, SELinux permissive                               |
| Dashboard           | works in portrait, including a live camera card                                  |
| Brightness, sleep   | work from Home Assistant; the power button is not yet reported there             |
| RGB LED             | works, with colour and effects                                                   |
| Light sensor        | reports coarse steps only                                                        |
| Proximity           | no readings; no wake on hand wave                                                |
| Speaker, microphone | work, with the on-device wake word                                               |
| Relays              | **two**, GPIO 4 (relay 1) and GPIO 5 (relay 2) on `/dev/gpio_control`            |

The [SMT156](/hardware/panels/electron/smt156/) reports the same model and device. On the SMT97T, the firmware name (`ro.build.display.id`) starts with `ZX-SMT97`.

## Relays

The panel app switches both relays from 1.0.5, without root or a helper. Nobody has confirmed this yet on an SMT97T running Panel Assistant. The relays appear in Home Assistant only when the vendor's relay interface, `/dev/gpio_control`, is present.

Please [tell us](https://github.com/panel-assistant/android/issues/new/choose) whether both relays switch and report their state.
