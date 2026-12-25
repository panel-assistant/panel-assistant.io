---
title: Sonoff NSPanel Pro
description: Hardware facts for the original Sonoff NSPanel Pro 86P and 120P, a Rockchip PX30 panel with a built-in Zigbee radio.
vendor: Sonoff
panelIndex: true
sidebar:
  label: Overview
  order: 0
---

[Turn on adb](#gaining-adb-and-root-access) from the eWeLink app on your phone, then [install the panel app](/install/installing-ha-paneld/).

This page covers the **[86P](/hardware/panels/sonoff/nspanel-pro-86p/)** and the **[120P](/hardware/panels/sonoff/nspanel-pro-120p/)**, not the dual-relay **[NSPanel Pro Gen2 86](/hardware/panels/sonoff/nspanel-pro-gen2-86/)**.

## Gaining adb and root access

:::caution
**On one 120P, powering the panel through its USB port started a factory update that erased its apps and settings.** On a 120P, try the eWeLink route first. Use USB only if you are prepared to set the panel up again.
:::

adb lets a computer or Home Assistant install apps on the panel. There is **no adb password**. For any step with an `adb` command, [install adb on your computer](/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) first.

### 1. Turn on adb

**Firmware 1.3.2 and later, or if you do not know your version:**

1. Link the panel to your eWeLink account.
2. In the **eWeLink app** on your phone, not on the panel, open the panel's _Device Settings_.
3. Tap the **Device ID** eight times, or until _Developer mode_ appears.
4. Turn on adb there.

On some firmware this also turns on network adb, so the case can stay closed.

To check, run `adb connect <panel-ip>:5555` on your computer. Your router's list of connected devices shows the panel's address.

If it connects, skip the commands in step 2. If not, use the USB steps for older firmware. On a 120P, those steps can erase its apps and settings.

**Older firmware:** use the USB port inside the case.

1. Switch off the mains at the breaker. Keep it off while the panel is connected to a computer.
2. On the 86P, remove the back screws and disconnect the touch connector. The port is behind the back cover and the circuit board.
3. Connect the computer by USB. On a 120P, this can erase the panel's apps and settings.

The 120P's port is also inside the case, but step 2 describes only the 86P.

**Only if the eWeLink app does not offer developer mode** (reported on some firmware from 1.4): force a recovery boot. **This erases the panel's apps and settings.** It also restores the recovery partition's firmware, often the older version the panel shipped with.

1. Download [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) to your computer.
2. Switch off the mains at the breaker, then open the case and connect a computer by USB. Keep the mains off while it is connected.
3. Power-cycle the panel **five times** during the Sonoff boot animation. Never use the mains breaker for this while the case is open.
4. While it is in the recovery boot, run `adb install ultra-small-launcher.apk`.
5. After the reboot, set that launcher (home screen app) as default.
6. Tap _Settings, System, About tablet, Build number_ seven times, then turn on USB debugging.

### 2. Switch to network adb

Run these on the computer while adb works over USB:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

To install an app of your own, run `adb -s <panel-ip>:5555 install your-app.apk`.

### 3. Root

Root is optional: the panel app [installs and runs without it](/hardware/guides/root-access/#what-root-is-for). On this panel, root lets the app turn the backlight fully off.

Root is permanent, even after a factory reset. Rooted panels registered with eWeLink also [lose some cloud features for good](/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

For root, the panel app needs a permanent `su`, the program that gives apps root access. **SuperSU `su` 2.76** is the tested build:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Do not disable the eWeLink apps (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) until adb and `su` both work reliably. You also need another way to go home and back, such as the panel app's navigation actions. On firmware 4.x, disabling `com.eWeLinkControlPanel` can leave the Zigbee gateway off unless the [Zigbee router switch](#zigbee-gateway) is on.

Sources: blakadder's [sideload](https://blakadder.com/nspanel-pro-sideload/) and [secrets](https://blakadder.com/nspanel-pro-secrets/) guides.

## WebView: update this first

The system WebView draws your dashboard. Installation and panel-app updates started from Home Assistant can install a verified compatible WebView.

If that update stays unfinished, choose **Try again** in the panel's update Repair. The [manual fallback](/hardware/guides/update-the-webview/#manual-fallback) is an adb update.

An 86P on firmware 3.5.1 came with Chromium 107 (`107.0.5304.105`), too old for a current Home Assistant dashboard. It runs Chromium 138 after an adb update. Check the installed version first.

## Variants: 86P and 120P

|                      | 86P                                                    | 120P                                                               |
| -------------------- | ------------------------------------------------------ | ------------------------------------------------------------------ |
| Display              | **480×480** square, about 4 in, 160 dpi, portrait only | **750×1334** portrait, 240 dpi (override 250), landscape available |
| Chip                 | Rockchip **PX30**                                      | Rockchip **RK3326-S**, same family                                 |
| `ro.product.version` | `NSPanel86P_x.y.z` or `s6_android_x.y.z`               | `NSPanel120P_x.y.z`                                                |
| Full firmware images | Up to **3.0.0**, and **4.0.12**                        | **4.0.12** only                                                    |

Both have:

- Android 8.1 (API 27), arm64-v8a, 2 GB RAM and about 3.5 GB of `/data` storage
- Zigbee 3.0, Wi-Fi and Bluetooth, but no NFC, IR, Ethernet or cellular
- a microphone and speaker that work with the [voice assistant](/manage/voice-assistant/)

Both report the model as `px30_evb`. Tell them apart by the display size, or run `adb shell getprop ro.product.version`.

### Firmware quirks by version

**4.0.12** is the cautious version to stay on, for both models. Try anything newer on one panel first. Flashing is tested on hardware only up to **4.4.0**.

This table uses the version numbers in the eWeLink app, not `ro.product.version`.

| Firmware            | What changes                                                                                                                                                                                                      | What to do                                                                                                        |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **1.4 and later**   | Developer mode was reported removed, but owners report it working on 1.7.0 and 3.4.0. Examined 4.x firmware still includes it                                                                                     | [Try the eWeLink app first](#gaining-adb-and-root-access). The fallback **erases the panel's apps and settings**. |
| **4.0.0**           | Includes the F-Droid app store                                                                                                                                                                                    | Check that **APP** and **OS** versions both read 4.0.0 or later.                                                  |
| **4.5.1 and 4.5.2** | Widespread owner reports of restart loops on both models, about every 10 to 60 minutes; not reproduced here                                                                                                       | Use 4.0.12, or test a later release on one panel.                                                                 |
| **4.5.3**           | Matter auto-discovery. Updates the system firmware on the 120P, but only apps on the 86P                                                                                                                          | No restart-loop evidence specific to this version.                                                                |
| **4.6.0**           | Local Web Portal at `nspanelpro.local`. It covers MQTT Discovery export to Home Assistant and the Matter Bridge, which both [arrived in 4.1.0](/hardware/firmware/nspanel-pro/)                                   | 4.6.2 is an app-only update.                                                                                      |
| **4.7.0**           | On-screen control of the BASIC-1GS switch; [owners report](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) sub-device connection trouble, unverified                                                | A reboot fixed it for some owners, not all.                                                                       |
| **4.8.0**           | Screen rotation, more Zigbee devices and Smart Security control from Home Assistant. eWeLink staff [described an auto-update option](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | Stability is unknown. Check the auto-update setting, or the panel could update itself.                            |
| **4.9.x**           | `com.eWeLinkControlPanel` adds a BTHome Bluetooth gateway                                                                                                                                                         | If the panel runs a Bluetooth proxy, disable that app. First read [when that is safe](#3-root).                   |

See [Sonoff's changelog](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) for release notes and [NSPanel Pro firmware](/hardware/firmware/nspanel-pro/) for downloads and flashing. Before changing firmware, read [Firmware backup and restore](/hardware/guides/firmware-backup-and-restore/#per-panel-notes); do not use `rkdeveloptool` on this panel.

Use firmware for the exact model. The Tuya S6E and T6E are different hardware, and compatibility with them is unverified. Seaky warns that a Sonoff update [may leave a different T6E variant unable to boot](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Owner reports: [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) and [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

## Zigbee gateway

With the panel app installed, the panel can be a Zigbee **router**, extending your existing ZHA or Zigbee2MQTT network. This needs firmware **2.2.0 or later**, which includes Sonoff's own Zigbee gateway software. Without it, the switch below does not appear.

1. Permit joining in ZHA or Zigbee2MQTT.
2. Turn on `switch.<panel>_zigbee_router`.
3. On firmware 4.x, also select **Request join** on the panel app's Configure tab. The switch alone does not search for a network there.

The panel then appears as a router in ZHA or Zigbee2MQTT. If it has not joined after 15 minutes, try again or turn the switch off. Repeated join attempts can use a lot of CPU.

On firmware 3.x and earlier, the panel app can turn the switch off if the gateway misbehaves. The sensor `sensor.<panel>_zigbee_gateway_health` shows the gateway's state. An unrecognised 4.x layout reads `unknown`.

The panel app supports the gateway layout found on 4.0.12. A later 4.x release may need an app update. Community sources: seaky's tools issues [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) and [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255).

No Thread Border Router is documented for this panel.

**High CPU on stock firmware 3.8.0:** an owner [confirmed a fault in the vendor's Zigbee watchdog](https://github.com/panel-assistant/android/issues/34) on a 120P. It can use a whole CPU core and stop Zigbee recovering, and a reboot helps only for a while.

Community checks did not find the fault in 4.0.12 or 4.6.0. The panel app can warn you when it finds this fault. See [Performance tuning](/manage/performance/) before trying a repair.

**Coming from NSPanelTools:** remove it before turning on Panel Assistant's screen and sensor controls. A gateway it installed in `/vendor` stays, and Panel Assistant can use it.

To run a full Zigbee2MQTT or ZHA coordinator on the panel instead, see [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). It replaces the vendor's gateway.

## Sensors: light and proximity are app-direct

The panel app reads light and proximity without root. There is also an accelerometer, but no temperature or humidity sensor.

Run guided proximity setup, because readings differ between units, models and firmware. A high reading at rest is normal.

- **Older firmware:** ranged readings.
- **From about 3.0.0 to 3.4 (reports differ), until 4.0.12:** mostly near or far only. One 86P owner still had ranged readings on 3.7.0.
- **4.0.12:** ranged again on the 86P; the 120P stays near or far only.

Sources: seaky's tools issues [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) and [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262).

## LED

No controllable RGB LED has been found.

## Performance expectations

This is the [entry-level performer](/hardware/#performance-comparison) of the fully supported panels. Large dashboards with many cards, big images or long history graphs can stutter and reload. Start with the automatic dashboard entity filter in [Performance tuning](/manage/performance/).

## Also sold as

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
