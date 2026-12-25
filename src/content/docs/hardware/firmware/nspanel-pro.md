---
title: Sonoff NSPanel Pro firmware and flashing
description: Which Sonoff NSPanel Pro firmware to choose for a Home Assistant panel, and how to flash it.
sidebar:
  label: NSPanel Pro
  order: 1
---

Use only [firmware files](/hardware/firmware/builds/) for your model. The **86P** has a square 480×480 display; the **120P** has a tall 750×1334 one.

The square, dual-relay [Gen2 86](/hardware/panels/sonoff/nspanel-pro-gen2-86/) is a different model, not covered here. [Tell the models apart](/hardware/panels/sonoff/#variants-86p-and-120p) before you download.

## Choosing a build for a Home Assistant panel

- **Late 3.x** suits a dashboard-only panel and keeps Web Shortcut. A modern dashboard may need a [WebView update](/hardware/panels/sonoff/#webview-update-this-first).
- **4.0.12** is the conservative choice for directly installed apps. To stay on it, use **Settings → About → Block Firmware Updates** on the panel.
- **Newer builds** add vendor features. Check the [reported problems](#what-changes-by-version), then try one recoverable panel first. Nothing after 4.4.0 has been flashed here.

## Flashing a panel (hardware-verified through 4.4.0)

This works over the network and keeps apps, settings, ADB and an updated WebView. It took a 120P from 3.7.1 to 4.0.12, then to 4.4.0.

You need a computer with `adb` and a [rooted panel](/hardware/panels/sonoff/#gaining-adb-and-root-access). Before the commands, set `DEV=<panel-ip>:5555` with your panel's address.

### Pick your files

A full ROM is the complete firmware. A diff updates one exact version to another.

- **From 3.x or an early 4.0.x:** flash the 4.0.12 full ROM first. For a newer build, then flash the diff from 4.0.12 to it.
- **To another 3.x build:** use diffs. The only full ROMs found are 4.0.12 for both models and, for the 86P, versions up to 3.0.0. Do not count on the panel refusing a wrong or older file.
- **From 4.0.12 or later:** look in the [build index](/hardware/firmware/builds/) for a diff from your installed version to your target.
- **App-only releases** have no ROM diff, such as 4.5.3 on the 86P and 4.6.2 on both models.

### Flash

:::danger
Never use firmware for the other model. Never downgrade from 3.5.0 or later to below 3.0.0 ([warning from seaky, a community maintainer](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Back up before you flash.
:::

1. **Check the panel.** Run these with `adb -s $DEV shell`:

   - `getprop ro.product.version` starts with `NSPanel120P` on a 120P. On an 86P it starts with `NSPanel86P` or `s6_android`. The number after it is not the firmware version.
   - `getprop ro.build.display.id` shows the firmware version.
   - `getprop ro.crypto.state` must return `unsupported`.
   - `su 0 id` must show `uid=0`, which means you have root.

2. **Back up each partition except `userdata`.** Include `STSN`, `keypart` and `smatek`, which hold the panel's identity.

   - On the panel, as root, run `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img`, with the partition's name for `<p>`. Then copy the file with `adb pull`.
   - Check that its size matches `blockdev --getsize64`.
   - Do not stream a partition through `adb exec-out` or `adb shell ... dd`. That silently corrupts the backup.

3. **Copy the firmware ZIP to the panel.** Stop if the checksum differs from your computer's copy.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Apply it:** check the `head` output against its comment before you go on.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   The panel restarts to a progress screen. A full ROM takes about 5 minutes and a diff about 13. The panel then restarts by itself.

5. **Reconnect and check the version** with `getprop ro.build.display.id`.

6. **Flash the diff, if you need one,** by repeating steps 3 to 5. Diffs past 4.4.0 are experimental.

## What changes by version

"Reported" means owners reported it; many reports are not reproduced here. A dash means the model is not stated. Use the version shown in eWeLink.

[Sonoff's changelog](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) covers vendor features.

| Firmware                                                                                                                    | Model     | What you may notice                                                                                                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 and later 1.x                                                                                                         | 86P       | Reported: the stock shell has [fewer commands](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Check yours before relying on scripts or backup instructions. ([BusyBox notes](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))                                            |
| 1.10.0 and later                                                                                                            | 86P       | Reported: [one touch wakes the display](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Apps [receive no touch gestures](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470) while it is off.                                                                                   |
| About 3.0.0 to 3.4 (reports differ)                                                                                         | 86P       | Reported: proximity changes from graded readings, observed at 1.11.0, to [near/far only](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                          |
| 3.5 to 3.7                                                                                                                  | –         | Reported: one [failed update](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11) ended at a recovery menu asking for volume and power buttons.                                                                                                                                                                                                              |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Installs apps directly, supports F-Droid and bundles Termux. Web Shortcut is phased out, so a dashboard needs an installed app.                                                                                                                                                                                                                                       |
| Early 4.x                                                                                                                   | –         | Reported: with a different Home app, the [Zigbee gateway stayed offline](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958) until the stock app ran or the [vendor startup script](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164) ran as root. Panel Assistant uses that script.                  |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Reported: random restarts, power-on problems, the screensaver failing while the Home Assistant Companion app runs, a [floating button](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924) that cannot be hidden, and a [touch-test overlay](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16) that clears after the tests. |
| 4.0.12                                                                                                                      | 86P, 120P | [Graded proximity](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984) returns on the 86P. Reported: the 120P still gives [near/far only](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                          |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Adds Matter Bridge and shares Zigbee devices with Home Assistant over MQTT. Reported: entities go blank after a broker restart until their next change.                                                                                                                                                                                                               |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Adds App Switcher, a Home App choice and auto-start. Reported: freezing, restarts and slower Zigbee rebuilding.                                                                                                                                                                                                                                                       |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Adds display, speaker and light-level entities over MQTT. Reported: awkward taps, and heating schedules reset by configuration changes.                                                                                                                                                                                                                               |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Adds wake-on-proximity, and microphone recording and speaker playback over MQTT. The 120P still reports near/far only. Reported: heating not shutting off at its setpoint, and ticking from proximity. Turning off Touch Sounds or proximity may stop the ticking.                                                                                                    |
| 4.5.1 and 4.5.2                                                                                                             | 86P, 120P | Reported: restart loops about every 10 to 60 minutes.                                                                                                                                                                                                                                                                                                                 |
| 4.6.0                                                                                                                       | –         | Adds a local Web Portal.                                                                                                                                                                                                                                                                                                                                              |
| 4.7.0                                                                                                                       | –         | Reported: [sub-devices lose connection](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) after updating. A reboot fixed some, but not all.                                                                                                                                                                                                               |
| 4.8.0                                                                                                                       | –         | No feedback found; stability unknown.                                                                                                                                                                                                                                                                                                                                 |

If proximity changes after an update, run guided proximity setup in Panel Assistant.

For USB Ethernet, [one owner](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) got two adapters working on a 120P, firmware not stated. A Ugreen adapter failed on their 86P at 2.2 and 3.5.

## CDN URL scheme

You need this only to check a download address yourself.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Model    | SoC      | `<channel>`          | Diff filename                   |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` is a serial for each build and cannot be worked out from the version. All diffs to the same target share one index.

Check an address:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

After a **403**, the build may still exist at another address.
