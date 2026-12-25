---
title: Shelly Wall Display XL
description: Hardware facts for the Shelly Wall Display XL, a 10.1 inch RK3566 panel on Android 11, codename Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10.1 in
support: Untested
root: Not established on this model
webview_ships_with: 'Google WebView 131.0.6778.105 on reporter firmware'
webview_can_reach: 'Not established — installed signer and update route remain unverified'
released: '2025-09 (est.)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
---

:::danger[Hold firmware at 2.8.5 or earlier]
**Do not upgrade to firmware 2.8.6 or 2.8.7 until qualified.** Both make Shelly's own launcher the home screen again whenever it runs or the home app changes. Both also lack **Uninstall all updates**.

See the [firmware advisory](/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

## Installing Panel Assistant

1. Ask Shelly how to turn on USB debugging for your model and firmware. The [X2i procedure](/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) is confirmed only on the X2i.
2. Once USB debugging works over a USB data connection, use the [USB installer](/install/install-over-usb/).

Turning on network ADB (TCP port 5555) without a computer is not established.

## What to expect

- **Buttons and proximity:** panel app 1.0.1 and later support them once you enable its Accessibility service. Button actions and waking on approach are unconfirmed on an XL.
- **Relay:** Panel Assistant 1.1 offers the relay only when the panel app can read and write its file without root. Switching is unconfirmed on an XL.
- **Relay power:** the terminals do nothing on USB power.
- **Screen:** [X2i findings](/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) include full screen-off without root, and Back and Home without Recents. These are unchecked on an XL.
- **Reboot:** restarting from Panel Assistant without root or a privileged helper is not established.
- **Shelly's built-in Home Assistant browser:** it had [display problems](https://github.com/home-assistant/frontend/issues/28755) with Home Assistant frontend 2025.12 and a 2026.1 pre-release. An app using the system WebView displayed correctly.

## Specifications

[Shelly knowledge base](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|                |                                                                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3566**, Cortex-A55                                                                                                             |
| Display        | 10.1 in, 1280×800                                                                                                                           |
| Android        | 11                                                                                                                                          |
| ABI            | arm64-v8a                                                                                                                                   |
| WebView        | Google WebView 131.0.6778.105 on reported firmware                                                                                          |
| Firmware track | **WallDisplayV2**, with the built-in AppStore                                                                                               |
| Audio          | **Four microphones** and two 2 W **speakers** documented; no voice test recorded                                                            |
| Sensors        | Light and wake-up proximity                                                                                                                 |
| Relay          | 1 output                                                                                                                                    |
| Root           | Not established                                                                                                                             |
| Released       | [European launch around 10 September 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

## Owner-reported hardware

From [owner diagnostics and input captures](https://github.com/panel-assistant/android/issues/165). The panel identifies itself as **Shelly Blake**.

| Input device   | Reported events    | What is established                            |
| -------------- | ------------------ | ---------------------------------------------- |
| `adc-keys`     | `KEY_F1`–`KEY_F4`  | Four front buttons, top to bottom              |
| `rk805 pwrkey` | `KEY_F10`          | Screen power button                            |
| `gpio_keys`    | `KEY_F5`, `KEY_F6` | Motion events; F5 near and F6 far are inferred |

- **Light sensor:** gives readings without a permission.
- **Proximity sensor:** listed, no permission needed. Calibrated readings and wake behaviour are not established.
- **Raw proximity file:** `/sys/class/st_psensor/psensor_value` was absent.
- **Relay file:** `/sys/class/strelay/relay1`, inverted (`0` switches it on).
