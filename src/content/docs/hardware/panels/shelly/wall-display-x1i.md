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
**Do not upgrade your Shelly Wall Display X1i to firmware 2.8.6 or 2.8.7 until qualified.** Firmware 2.8.6 (and 2.8.7) removes the per-model device-owner skip guard and adds an `ACTION_PREFERRED_ACTIVITY_CHANGED` watchdog that unconditionally re-pins Shelly's Stargate launcher as persistent preferred HOME whenever Stargate's main activity runs or the HOME app changes, and removes **Uninstall all updates**. See the [family firmware advisory](/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**No unit of this model has been tested.** See the [Wall Display family page](/hardware/panels/shelly/) for sourcing, the firmware OTA mechanism, access model and security notes shared across the whole line.
:::

The Wall Display X1i, firmware codename **Cally**, is a 4 in 720×720 panel on a Rockchip RK3326-S (Cortex-A35), Android 11. It is on the modern **WallDisplayV2** (arm64-v8a) OTA track, alongside the [X2i](/hardware/panels/shelly/wall-display-x2i/), [XL](/hardware/panels/shelly/wall-display-xl/), Maverick and Dayna, and has access to the built-in AppStore.

## Initial debugging access

**Network ADB on TCP port 5555 without a computer: not established on this model.** Initial USB debugging and the vendor-menu unlock are also unverified here. The [X2i procedure](/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) is confirmed on the X2i only; shared firmware does not prove that it works here. Ask Shelly for the procedure for your model and firmware. Use the [USB installer](/install/install-over-usb/) only once USB debugging and a USB data connection are available. A root-capable build alone does not enable debugging.

## Also sold as

Shelly Wall Display X1i, firmware codename Cally.

|          |                                                                                                                                                                                                                                                                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC      | Rockchip **RK3326-S**, Cortex-A35                                                                                                                                                                                                                                                                                                          |
| Display  | **720×720 square**, 4 in                                                                                                                                                                                                                                                                                                                   |
| Android  | 11                                                                                                                                                                                                                                                                                                                                         |
| ABI      | arm64-v8a                                                                                                                                                                                                                                                                                                                                  |
| Audio    | **Microphone** and 1 W **speaker** documented; voice not tested on this model                                                                                                                                                                                                                                                              |
| Sensors  | Ambient light and proximity documented; no temperature or humidity sensor; Android API exposure unverified                                                                                                                                                                                                                                 |
| Relay    | Interchangeable base: 1 output as standard, optional 2-output base                                                                                                                                                                                                                                                                         |
| Root     | Not established on this model; the modern OTA declares no build type. On a [Wall Display X2i](/hardware/panels/shelly/wall-display-x2i/) tested on factory firmware 2.5.4, developer options and USB debugging unlock from the Settings app and adb then connects, still without root; whether the same applies to this model is untested. |
| Released | About July 2026 (est.); Shelly announced the X1i on 15 July 2026 ([launch coverage, TechBuzz Ireland, July 2026](https://techbuzzireland.com/2026/07/15/shelly-expands-its-smart-home-portfolio-with-wall-display-x1i-and-blu-motion-zb/))                                                                                                 |

From panel app 1.0.10 the X1i has its own profile, which carries what the [X2i](/hardware/panels/shelly/wall-display-x2i/) showed about this firmware: full screen-off without root, and Back and Home without Recents. It also offers up to two relays when the app can read and write the relay files without root, but nobody has yet confirmed relay switching on an X1i. Its own sensors are checked on the panel when Panel Assistant starts. No X1i has been confirmed yet, so a report from an owner is welcome; see [What the X2i means for the rest of the line](/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line).

See the [Wall Display family page](/hardware/panels/shelly/) for the full access-model reasoning, the OTA update endpoints (`WallDisplayV2` track) and the firmware version history.

## Source

[Shelly Wall Display X1i knowledge base](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
