---
title: Smatek S9E
description: Hardware facts for the Smatek S9E, a 10.1 inch Rockchip RK3566 in-wall panel with two mains relays, four LED-backlit buttons, radar proximity, Zigbee, Ethernet and RS485.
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

No vendor firmware release notes were found for the two versions documented here. Their comparison is based on those images.

:::note
Specifications come from Smatek's listing. Control paths come from [seaky/nspanel_pro_tools_apk issue 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), the Home Assistant community thread and owner reports. An owner has switched the relays and button LEDs from Home Assistant on firmware 1.1.0 ([issue 93](https://github.com/panel-assistant/android/issues/93)). The bundled S9E profile is experimental. The firmware images and owner reports confirm individual paths on the firmware noted below; they do not establish full support for all S9E units.
:::

A 10.1 in **1920×1200** RK3566 in-wall panel, the same SoC family as the TPA10, with **two on-board mains relays**, four LED-backlit buttons, a radar proximity sensor, and **Zigbee, Ethernet and RS485**.

## Initial debugging access

Both examined stock firmware builds (`S9_Android_1.0.2` / `20240712` and `S9_Android_1.1.0` / `20251202`) ship stock Android 11 (`Launcher3QuickStep` and stock Settings, with no vendor kiosk lock-in) and start **network ADB on TCP port 5555 automatically at every boot**. Connect the panel to Wi-Fi or Ethernet, read its IP address in Android Settings, then choose **Add a panel on your network** in Panel Assistant and enter that address without a port. Panel Assistant tries port 5555 by itself.

If you prefer USB, standard Android 11 **Settings → About tablet → Build number** (tap seven times) → **System → Developer options → USB debugging** is the usual way to turn it on, for use with a data-capable cable and the [USB installer](/install/install-over-usb/). USB debugging has not been confirmed on a real S9E, so try the network route first. Where the USB port is, and whether USB alone powers the panel, is not recorded here; disconnect mains power before connecting a computer. Root access and initial debugging access are separate questions. If a panel becomes stuck, see [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/).

## Also sold as

Smatek S9E, Smatek S9, S9E-NZ (without the Zigbee gateway), S9PE, S9PE-NZ (PoE variant), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 and S9_Android_1.1.0.

:::tip
The **relays switch mains loads** (root sysfs, reported working by an owner on firmware 1.1.0). The bundled [S9E profile](#buttons-f1-to-f4-keyevents-app-direct) captures the four **F1 to F4** buttons through the root helper. Check the WebView first: the 2024-07 firmware ships **Chromium 83**.
:::

|                 |                                                                                                                                                                                                                                                                                                       |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC             | Rockchip **RK3566** (quad Cortex-A55), the same SoC family as the TPA10                                                                                                                                                                                                                               |
| RAM and storage | **2 GB** RAM, **16 GB** eMMC                                                                                                                                                                                                                                                                          |
| Display         | **10.1 in**, **1920×1200** multi-touch                                                                                                                                                                                                                                                                |
| Android         | 11                                                                                                                                                                                                                                                                                                    |
| Connectivity    | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485** (a PoE variant, the **S9PE**, also exists)                                                                                                                                                                                                 |
| Sensors         | proximity **radar**, ambient **light**, **temperature and humidity**                                                                                                                                                                                                                                  |
| Audio           | **Four microphones** and two 2 W **speakers**, per Smatek's listing; no voice test on this model is recorded here                                                                                                                                                                                     |
| Inputs          | **4 physical buttons** with individual LEDs                                                                                                                                                                                                                                                           |
| Relays          | **2 on-board mains relays**                                                                                                                                                                                                                                                                           |
| Root            | the vendor app contains a root-command path (`execRootCmd`). An owner reports that `su` worked from the app sandbox on firmware 1.1.0. App-side root access and the helper route are unverified on other firmware.                                                                                    |
| Released        | Not confidently dated; the RK3566 SoC family did not reach the market until around 2021, the best lower bound found for this panel ([RK3566 datasheet coverage, CNX Software, December 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)) |

:::danger
The control surfaces below are **root sysfs** writes, and the relays switch **mains loads**. An owner reports the relays and button LEDs working on 1.1.0; factory image inspection confirms 1.0.2 and 1.1.0 share the identical Linux 4.19.232 `st_relay`/`st-relay-timer` driver in `boot.img` and U-Boot `ralaysave` `vendor_storage` power-on restore in `uboot.img`, while live 1.0.2 hardware remains unverified, so validate on your S9E before relying on it.
:::

:::tip
The older firmware ships **Chromium 83**. The 2025-12 firmware ships Chromium 131. No WebView replacement has been verified on this model. Root and a userdebug build alone do not prove replacement compatibility. See [Updating the system WebView](/hardware/guides/update-the-webview/).
:::

:::tip
The S9E has four front function buttons and no documented power-and-volume recovery combination. Network ADB on TCP port 5555 is enabled at boot on both 1.0.2 and 1.1.0. Note that **1.1.0 U-Boot removes the 5-interrupted-boot `smatekrepair`/`user_reboot_count` recovery trigger** (present in 1.0.2 U-Boot), and 1.1.0 adds `storage_detection.sh`, which triggers a recovery `/data` wipe if `/data` free space falls below 100 MB and boot does not complete within 180 s. See [Firmware backup and restore](/hardware/guides/firmware-backup-and-restore/#per-panel-notes) before attempting partition-level work.
:::

## Firmware versions

Two stock images have been analysed. They are block-based OTA `.zip` files in AOSP dynamic-partition format: decompress each partition's `.new.dat.br` with `brotli -d`, turn the result into an image with `sdat2img` and its `.transfer.list`, open the image with `debugfs`, then search `build.prop` and the init `.rc` files with `strings`. Both report `Build.MODEL` **`S9`** and `Build.DEVICE` **`rk3566_r`**, Android 11; the vendor build code is in **`ro.product.version`**:

| Image                              | `ro.product.version` | Build                        | Relay class           |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**The relay sysfs class changed between the two documented firmware images.** The 1.0.2 image uses `/sys/class/st_relay`, and the 1.1.0 image uses `/sys/class/strelay`. The latter also appears in [an owner report](https://github.com/panel-assistant/android/issues/3). The panel app probes both class names and uses whichever the panel exposes. See [Relays](#relays-strelay-or-st_relay-class-root).
:::

Both images were shared by the reporter from Smatek: `S9_1920x1200_20240712_Android_US` (**1.0.2**) and `S9_1920x1200_20251202_Android_US` (**1.1.0**). The original Smatek download links at `docs.smatek.store:10001` are no longer reachable; contact Smatek support or the reporter for a copy.

Both images have an S9-prefixed product version. The bundled profile uses that prefix as one of its match rules. A matching profile does not verify the hardware paths on another firmware.

## Relays: `strelay` or `st_relay` class (root)

The panel app exposes the two mains relays as `switch.<panel>_relay_1` and `switch.<panel>_relay_2`, only on a panel that has the relay sysfs class.

:::note
**The class name depends on firmware** (see [Firmware versions](#firmware-versions)): `st_relay` in the documented 1.0.2 image and `strelay` in the documented 1.1.0 image. Factory image inspection confirms both versions share the identical Linux 4.19.232 `st_relay`/`st-relay-timer` driver in `boot.img` and U-Boot `ralaysave` `vendor_storage` power-on restore in `uboot.img`, and the panel app probes **both** names. Live operation on 1.0.2 hardware remains unverified.
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

## Buttons: `F1` to `F4` through the root helper

From panel app 1.0.0, with the bundled experimental S9E profile, the root helper reads the four keys through evdev. Home Assistant receives `KEYCODE_F1` to `KEYCODE_F4` on `event.<panel>_button`, with a corresponding `_RELEASED` event when each key is released. The profile grabs the keys to avoid reporting each press twice through Android accessibility.

## LED: per-button GPIO backlight

Each button has an LED at `/sys/class/gpio/gpio<16+keycode>/value`, which is GPIO **147 to 150** for buttons F1 to F4. Each is on or off, monochrome. The panel app exposes them as `light.<panel>_button_led_1` to `light.<panel>_button_led_4` (switched through `su`), counted from the profile's `hardware.button_led_gpio_base`. The LEDs are **not** under `/sys/class/leds`, which holds only the `mmc2::` SD card LED on the S9E; they are raw GPIOs.

:::note
**Firmware analysis:** a start-up script in both documented images exports the button LED pins, **gpio147 to gpio150**. On one real panel, though, **only `gpio113`** was found exported after a boot, so the LED pins' `/sys/class/gpio/gpioNNN/value` nodes may not exist until exported. The panel app exports each pin on demand, and sets it to output, before the first write, which is why the LEDs work even when they are not exported at boot.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
The firmware also carries an **RGB status LED** (`led_r`, `led_g`, `led_b`), a **vibration motor** and **Ethernet activity LEDs**. The panel app does not expose any of them.
:::

## Sensors: proximity comes from GPIO 18, not `SensorManager`

:::caution
A proximity sensor is registered in `SensorManager` with `Proximity=yes · Binary · 0/1 cm`. On the reporter's S9E it delivered no events, while the light sensor worked (about 46 lx). The reporter confirmed proximity through `gpio18`. [Follow-up report](https://github.com/panel-assistant/android/issues/5).
:::

The app's S9E profile reads proximity from GPIO 18 through the root helper.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

The S9E profile declares `sensors.proximity_gpio: 18`. The root helper holds the value descriptor open and streams changes immediately where the kernel supports GPIO edges. Otherwise, it rechecks the same descriptor twice a second. Losing the descriptor is reported explicitly, so Home Assistant shows the sensor as unavailable until the recovered helper stream supplies its current value. The signal uses the same guided setup and saved calibration as Android sensors. Calibrated presence and gesture output become available after setup succeeds. A reporter confirmed that GPIO 18 reads **0 far, 1 near**, and guided setup measures the endpoints. Ambient light uses `SensorManager`. In the bundled profile, room temperature and humidity use the root helper's direct I²C sensor path.

## Access model summary

- **Relays:** `switch.<panel>_relay_1` and `switch.<panel>_relay_2` through the relay sysfs class (root); both `strelay` and `st_relay` are probed.
- **Buttons:** `event.<panel>_button` with `KEYCODE_F1` to `KEYCODE_F4` and corresponding `_RELEASED` events through the root helper.
- **Button LEDs:** `light.<panel>_button_led_1` to `light.<panel>_button_led_4` through `su` (GPIO 147 to 150, exported on demand).
- **Proximity:** a calibrated `binary_sensor.<panel>_proximity` and a normalised `sensor.<panel>_proximity_level` from the root helper's held `gpio18` event stream.
- **Light:** `sensor.<panel>_illuminance` through `SensorManager`, as reported working.
- **Room temperature and humidity:** read by the root helper through the profiled direct I²C path.
- **Screen off:** the bundled profile selects `su-blpower` to turn off the backlight while leaving Android interactive. The app tries the root helper first and can use app-side `su` if the helper does not answer.

## Sources

- [The Smatek S9E report on GitHub](https://github.com/panel-assistant/android/issues/3): the reporter's `/diag` (detection strings, `SensorManager` proximity), the relay class rename from `st_relay` to `strelay`, and the two firmware images.
- Smatek S9E stock firmware shared by that reporter: 1.0.2 (20240712) and 1.1.0 (20251202), the two images analysed. The original Smatek download links (`docs.smatek.store:10001`) are no longer reachable.
- [seaky/nspanel_pro_tools_apk issue 98, "Add Smatek S9E Support"](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): the relay (`st_relay`), button (keycodes 131 to 134), button LED (GPIO 147 to 150) and proximity (GPIO 18) control paths.
- [Home Assistant community: "Smatek S9E Touch Panel"](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): WebView update, GPIO 18 proximity scripts, integration notes.
- [Smatek S9E product page](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ mains variant](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ PoE variant](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E specification sheet (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): an image-only scan that cannot be text-extracted, but the source datasheet.
