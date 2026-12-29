---
title: Sonoff NSPanel Pro Gen2 86
description: Hardware facts for the Sonoff NSPanel Pro Gen2 86, the dual-relay NSPanel Pro on the same Rockchip platform and firmware line as the 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3.95 in, 480 × 480
support: Owner report only
root: Yes, userdebug build with su (owner report)
webview_ships_with: '131.0.6778.200 on firmware 4.10.0 (one owner report)'
webview_can_reach: '155.0.8059.39 with adb install (one owner report)'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: The report covers hardware and proximity; it does not describe the dashboard.
      - behavior: proximity
        outcome: fails
        notes: Worked as a binary Android sensor under the first-generation NSPanel Pro profile. After 1.0.6 moved both units to the Gen2 profile, the saved calibration no longer applied and guided setup could not be completed. The raw value in /sys/class/st_psensor/psensor_value responds to distance.
    limitations:
      - Sonoff's own panel app removed Panel Assistant's accessibility service when it started, so the owner keeps it disabled.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
---

## Initial debugging access

1. Turn on **eWeLink Developer Mode** in the eWeLink phone app, not on the panel. Use the [steps for firmware 1.3.2 and later](/hardware/panels/sonoff/#gaining-adb-and-root-access), because the Gen2's USB port location is not recorded.
2. This turns on **network ADB on TCP port 5555** and USB debugging. Both come back after every reboot.
3. [Install over the network](/install/installing-ha-paneld/#over-the-network).

This route was confirmed by inspecting international firmware `4.8.0` to `4.9.6`, without testing it on a panel. Checks on real panels come only from owner reports on `4.6.0` and `4.7.0`. If a panel becomes stuck, see [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/).

## What works

- **Installing:** one owner reported a smooth, working install before panel app 1.0.5. An owner also has 1.0.6 installed on two panels.
- **Relays:** Panel Assistant's panel app 1.0.5 or later recognises the Gen2 and switches both. They appear as `switch.<panel>_relay_1` and `_relay_2`.
- **Zigbee:** the panel app has no Zigbee control on the Gen2. You lose the 86P's [Zigbee router switch](/hardware/panels/sonoff/#zigbee-gateway), which extends a Zigbee network.
- **Proximity (waking as you approach):** use panel app 1.0.7 or later, then run [guided setup](/manage/adaptive-proximity/#guided-setup). That version adds the light and proximity sensors to the Gen2 profile and can reuse a compatible saved calibration.
- **Proximity on 1.0.6:** an owner could not complete setup on two panels after they moved from the first-generation profile. No owner report here covers 1.0.7.

If your Gen2 behaves differently, send a [bug report or support report](https://github.com/panel-assistant/android/issues/new/choose).

## Specifications

Sold for the EU 86 mm wall box as NSPanel Pro Gen2 in black (NSPanel86PB-Relay) and white (NSPanel86PW-Relay). The older 86P runs Android 8.1.

|         |                                                                                                                                                   |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **RK3326-S**: 4× Cortex-A35 at up to 1.5 GHz, Mali-G31 (advertised)                                                                      |
| Display | **480×480 square**, 3.95 in (advertised)                                                                                                          |
| RAM     | 2 GB (advertised)                                                                                                                                 |
| Storage | 32 GB eMMC (advertised)                                                                                                                           |
| Android | **11** (API 30), `userdebug` build with `su`, SELinux permissive (owner report)                                                                   |
| Relays  | **Two**, 5 A per gang, 10 A total resistive load (advertised)                                                                                     |
| Radios  | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, where the [86P](/hardware/panels/sonoff/nspanel-pro-86p/) has an MG21), dual-band Wi-Fi, Bluetooth LE |
| Audio   | **Microphone** and **speaker** (advertised); the microphone passed the voice check on an owner's two units                                        |
| Sensors | Light and proximity (advertised)                                                                                                                  |
| Source  | [Sonoff product page](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                   |

## Reported by an owner

fxsml reported these facts from two units in [android #227](https://github.com/panel-assistant/android/issues/227).

|                                                        | Gen2 86 (both units)                                                                                |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| Firmware                                               | `ns_relay_4.6.0` on one, `ns_relay_4.7.0` on the other                                              |
| Product                                                | `PX30_Android11`                                                                                    |
| Light and proximity                                    | `2-0048`: `ls_stk3acx` and `ps_stk3acx` (Sensortek)                                                 |
| Touch                                                  | `1-002e`: `chsc_cap_touch`                                                                          |
| Proximity signal                                       | binary 0 or 1 through Android's sensor; a ranged raw value in `/sys/class/st_psensor/psensor_value` |
| [System WebView](/hardware/guides/update-the-webview/) | 131.0.6778.200 installed                                                                            |

The resting proximity value differs between units, so only the change from rest matters.

Another owner, pete1, [reports on the eWeLink forum](https://forum.ewelink.cc/t/209666) that firmware `4.10.0` comes with WebView 131.0.6778.200. They replaced it with 155.0.8059.39 using `adb install`, and the Home Assistant app stopped crashing.
