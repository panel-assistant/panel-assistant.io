---
title: Smatek S9E
description: Connect a Smatek S9E, a 10.1 inch Rockchip RK3566 in-wall panel with two mains relays, four lit buttons, Zigbee, Ethernet and RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10.1 in, 1920 × 1200
support: Community-tested
root: Relays, button LEDs, proximity (app su reported working)
webview_ships_with: 'Chromium 83 on 2024-07 firmware; 131 on 2025-12 firmware'
webview_can_reach: 'Not established — root and userdebug alone do not verify a replacement'
released: 'not before 2021 (est., RK3566 SoC)'
sold_as_note: 'Zigbee (Tuya) version with two mains relays, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Android version without the Zigbee gateway: RS485, four buttons, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'As the S9E-NZ, powered over Ethernet (PoE) or DC 9-24 V instead of mains'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
---

## Initial debugging access

1. Connect the panel to Wi-Fi or Ethernet.
2. Read its IP address in Android Settings.
3. In [Panel Assistant](/install/installing-ha-paneld/#over-the-network), choose **Add a panel on your network** and enter that address without a port.

Firmware 1.0.2 and 1.1.0 both start network ADB on TCP port 5555 automatically at every boot. Panel Assistant tries that port by itself.

If the network route fails, try USB. It has not been confirmed on a real S9E, and the USB port's location is not recorded.

1. Open **Settings → About tablet** and tap **Build number** seven times.
2. Turn on **System → Developer options → USB debugging**.
3. Disconnect mains power before connecting a computer. It is not recorded whether USB alone powers the panel.
4. Connect a data-capable cable and follow the [USB installer](/install/install-over-usb/).

If the panel stops responding, see [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/).

## What works in Home Assistant

An owner has switched the relays and button LEDs from Home Assistant on firmware 1.1.0. An owner also reports the light sensor and the raw proximity signal working.

The app's S9E profile is experimental, and support is not confirmed for every S9E or firmware.

The relays switch **mains loads**. Test them on your own S9E before relying on them. They are unverified on a real panel running 1.0.2.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Control                       | In Home Assistant                                                                   |
| ----------------------------- | ----------------------------------------------------------------------------------- |
| Relays                        | `switch.<panel>_relay_1` and `_relay_2`                                             |
| Buttons F1 to F4              | `event.<panel>_button`: `KEYCODE_F1` to `KEYCODE_F4`, each with a `_RELEASED` event |
| Button LEDs                   | `light.<panel>_button_led_1` to `_button_led_4`, on or off                          |
| Proximity                     | `binary_sensor.<panel>_proximity` and `sensor.<panel>_proximity_level`              |
| Light                         | `sensor.<panel>_illuminance`                                                        |
| Room temperature and humidity | `sensor.<panel>_room_temperature` and `_room_humidity`, read by the root helper     |
| Screen off                    | Backlight off, Android stays on                                                     |

- Everything here except the light sensor uses root access.
- The buttons need panel app 1.0.0 or newer.
- Proximity needs the [guided setup](/manage/adaptive-proximity/#guided-setup) first.
- The app does not expose the RGB status LED, vibration motor or Ethernet activity LEDs.

## Hardware

|                 |                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------ |
| SoC             | Rockchip **RK3566** (quad Cortex-A55)                                                      |
| RAM and storage | **2 GB** RAM, **16 GB** eMMC                                                               |
| Display         | **10.1 in**, **1920×1200** multi-touch                                                     |
| Android         | 11                                                                                         |
| Connectivity    | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485**                                 |
| Sensors         | Proximity **radar**, ambient **light**, **temperature and humidity**                       |
| Audio           | **Four microphones** and two 2 W **speakers**; no voice test is recorded                   |
| Root            | An owner reports `su` working from the app on firmware 1.1.0; unverified on other firmware |

Specifications come from Smatek's listing.

## Dashboard looks broken

Check the WebView, which draws the dashboard: firmware 1.0.2 ships Chromium 83, and 1.1.0 ships Chromium 131. No replacement has been verified on this model. See [Updating the system WebView](/hardware/guides/update-the-webview/).

## Also sold as

Smatek S9, S9E-NZ (without the Zigbee gateway), S9PE and S9PE-NZ (PoE). Android reports `Build.MODEL` `S9` and `Build.DEVICE` `rk3566_r`.

## Firmware versions

No vendor firmware release notes were found for these two versions. To see yours, run `adb shell getprop ro.product.version`.

| Image                              | `ro.product.version` | Build                        | Relay class           |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Both images contain the same relay driver and a power-on relay restore, neither tested on a real panel running 1.0.2. The app checks for both relay class names.

The original Smatek download links no longer work. Contact Smatek support or [the owner who shared the images](https://github.com/panel-assistant/android/issues/3) for a copy.

:::caution
Firmware 1.1.0 can erase the panel. It wipes `/data` if free space there falls below 100 MB and start-up does not finish within 180 seconds.
:::

Firmware 1.0.2 has a recovery trigger after five interrupted boots; 1.1.0 removes it. Neither has a documented power-and-volume recovery combination. Read [Firmware backup and restore](/hardware/guides/firmware-backup-and-restore/#per-panel-notes) before any partition-level work.

## Sources

- [The Smatek S9E report on GitHub](https://github.com/panel-assistant/android/issues/3): the two firmware images.
- [Relays and button LEDs working on firmware 1.1.0](https://github.com/panel-assistant/android/issues/93) and [proximity through GPIO 18](https://github.com/panel-assistant/android/issues/5): owner reports.
- [seaky/nspanel_pro_tools_apk issue 98, "Add Smatek S9E Support"](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): control paths.
- [Home Assistant community: "Smatek S9E Touch Panel"](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Smatek S9E product page](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ mains variant](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ PoE variant](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E specification sheet (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
