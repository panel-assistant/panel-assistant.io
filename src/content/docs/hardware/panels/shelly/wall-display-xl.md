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
**Do not upgrade to firmware 2.8.6 or later yet.** Versions 2.8.6 and 2.8.7 replace the home screen you chose with Shelly's. This happens whenever Shelly's app runs or the home app changes.

You cannot undo the upgrade from Shelly's Settings menu, because **Uninstall all updates** is gone. See the [firmware advisory](/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

## Install Panel Assistant

### Initial debugging access

Installing needs USB debugging, and no way to turn it on is confirmed for the XL. Network ADB on TCP port 5555 without a computer is not established either.

1. Ask Shelly how to turn on USB debugging for your model and firmware. The [procedure for the X2i](/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode), a smaller Shelly panel, is confirmed only on that model.
2. Once USB debugging works over a USB data connection, use the [USB installer](/install/install-over-usb/).

## What to expect

Nobody has yet confirmed button actions, waking on approach or relay switching on an XL.

- **Buttons and waking on approach:** support is in panel app 1.0.1 and later. It needs the [Accessibility service](/install/installing-ha-paneld/#on-the-panel), which the app turns on when it starts.
- **Relay (the built-in switch):** needs panel app 1.1. The app offers it only when it can read and write the relay's file without root. It does nothing while the panel runs on USB power.
- **Screen:** [X2i findings](/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) include full screen-off without root, and Back and Home buttons without Recents. These are unchecked on an XL.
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
