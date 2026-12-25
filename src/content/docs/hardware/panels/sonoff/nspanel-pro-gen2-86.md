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
webview_ships_with: '131.0.6778.200 on two owner units; whether that is stock is not established'
webview_can_reach: 'Not established for this model'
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

:::note
**Sold as a new product, built on the same platform.** The Gen2 86 is the dual-relay member of the [NSPanel Pro line](/hardware/panels/sonoff/). It runs the same firmware version line as the [86P](/hardware/panels/sonoff/nspanel-pro-86p/), but on Android 11 rather than 8.1. From panel app 1.0.5 it has its own NSPanel Pro Gen2 profile, which recognises the Gen2's `PX30_Android11` product and switches its two relays. An owner, fxsml, has Panel Assistant 1.0.6 installed on two Gen2 units and reported the facts below; thank you, fxsml. If you have a Gen2 that differs, a [bug report or support report](https://github.com/panel-assistant/android/issues/new/choose) helps.
:::

Sonoff markets the NSPanel Pro Gen2 86 as a new panel for the EU 86 mm wall box, in black (NSPanel86PB-Relay) and white (NSPanel86PW-Relay). What changes from the 86P is the hardware around the same platform: two relays, a newer Zigbee radio and the RK3326-S variant of the Rockchip chip. For root and WebView updates, start with the [family page](/hardware/panels/sonoff/). Its Zigbee gateway section covers the original 86P and 120P only: the panel app's Gen2 profile has no Zigbee control, so the Zigbee router switch does not appear on a Gen2. Treat any other difference you find as worth reporting.

## Initial debugging access

Examined international firmware (`4.8.0` to `4.9.6`) uses the same eWeLink Developer Mode flow as the [original 86P and 120P on 4.x](/hardware/panels/sonoff/#gaining-adb-and-root-access). Follow the steps there for firmware 1.3.2 and later, in the eWeLink app on your phone, not on the panel. Turning on Developer Mode enables **network ADB on TCP port 5555** and USB debugging, saves that flag in Rockchip `vendor_storage` and re-applies it on every reboot. Where the USB port is on the Gen2 is not recorded here, so start with this network route.

Live hardware verification still comes from owner reports on `4.6.0` and `4.7.0`, while `4.8.0` to `4.9.6` behaviour is verified from firmware inspection rather than bench hardware. If a panel becomes stuck, see [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/).

## Also sold as

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 dual-channel relay smart home control panel, 86 type.

|         |                                                                                                                                 |
| ------- | ------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **RK3326-S**: 4× Cortex-A35 at up to 1.5 GHz, Mali-G31 (advertised)                                                    |
| Display | **480×480 square**, 3.95 in (advertised)                                                                                        |
| RAM     | 2 GB (advertised)                                                                                                               |
| Storage | 32 GB eMMC (advertised)                                                                                                         |
| Android | **11** (API 30), `userdebug` build with `su`, SELinux permissive (owner report)                                                 |
| Relays  | **Two**, 5 A per gang, 10 A total resistive load (advertised); switched by the Gen2 profile from panel app 1.0.5                |
| Radios  | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, where the 86P has an MG21), dual-band Wi-Fi, Bluetooth LE                           |
| Audio   | **Microphone** and **speaker** (advertised); the microphone passed the voice check on an owner's two units                      |
| Sensors | Light and proximity (advertised)                                                                                                |
| Source  | [Sonoff product page](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type) |

## Reported by an owner

fxsml reported these facts from two Gen2 86 relay units, one on firmware `ns_relay_4.6.0` and one on `ns_relay_4.7.0`, in [android #227](https://github.com/panel-assistant/android/issues/227). They match on both units and differ from the [original NSPanel Pro](/hardware/panels/sonoff/) in several places.

|                     | Gen2 86 (both units)                                                                                  |
| ------------------- | ----------------------------------------------------------------------------------------------------- |
| Firmware            | `ns_relay_4.6.0` and `ns_relay_4.7.0`                                                                 |
| Android             | 11 (API 30), `userdebug`, `su` available, SELinux permissive                                          |
| Product             | `PX30_Android11`                                                                                      |
| Light and proximity | `2-0048`: `ls_stk3acx` and `ps_stk3acx` (Sensortek), where the original panels use `2-0046` `stk3a5x` |
| Touch               | `1-002e`: `chsc_cap_touch`                                                                            |
| Proximity signal    | binary 0 or 1 through Android's sensor; a ranged raw value in `/sys/class/st_psensor/psensor_value`   |
| System WebView      | 131.0.6778.200 installed; whether that is stock or updated is not established                         |

The proximity baseline differs between the two units, as it does on the original panels, so only the change from rest matters. On the 4.7.0 unit the raw value was about 5,780 with nobody in front, about 7,950 standing at operating distance, and 28,000 to 36,000 with a hand about 10 cm away.

On 1.0.6, guided proximity setup could not be completed on either unit after the panel moved from the first-generation NSPanel Pro profile to the Gen2 profile. Panel app 1.0.7 ships Gen2 profile revision 1.0.2, which declares the microphone and the light and proximity sensors. The app can also reuse a compatible proximity calibration saved for the same sensor under the previous profile. The two-unit report predates these changes.

## What carries over from the 86P

Sonoff ships the Gen2 and the original panels on one firmware version line: release 4.7.0 covers both. Before panel app 1.0.5 the panel app's NSPanel Pro profile matched on the RK3326 board name, so a Gen2 was set up like an 86P, and an owner reported that Panel Assistant installed smoothly and worked on one. From 1.0.5 the Gen2 has its own profile, which adds the relays but not the 86P's Zigbee router switch. The Android version, the sensor chip and the touch controller differ from the 86P, as listed above.
