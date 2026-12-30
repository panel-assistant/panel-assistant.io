---
title: Tuya TPA10
description: Open ADB and replace the old WebView on the Tuya TPA10, a 10.1 inch Rockchip rk3566 wall panel, and check what works on each firmware.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10.1 in, 1920 × 1200
support: Full
root: 'Firmware-dependent. Full hardware control was verified with the root helper on 2.6.8-beta.33. Owners report no root on 3.6.023, where the app runs without it.'
webview_ships_with: 'Chromium 83 on the tested 2.6.8-beta.33 build; 141.0.7390.111 on 3.6.023 (owner report)'
webview_can_reach: 'Chromium 156.0.8078.47 verified on 2.6.8-beta.33 after a root swap and a same-signer update. No final ceiling established.'
released: '2023-08 (est.)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: "Tuya's catalogue name for it"
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Retail and FCC listing name'
  - brand: Tuya
    name: 'T2E'
    note: 'Model name on trade and marketplace listings'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'MOES retail listing, SKU CCP-TY10; an owner reports the unit inside as a TPA10-M2E'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
---

Check the panel's firmware version before you start. These steps were tested on a [rooted](/hardware/guides/root-access/) Android 11 unit running `2.6.8-beta.33`.

1. On that build, [open ADB over USB](#gaining-adb-and-root-access).
2. [Replace the WebView](#webview-update-this-first), the browser engine that draws your dashboard. The stock one is too old for a current Home Assistant dashboard.
3. [Install the panel app](/install/installing-ha-paneld/).

On firmware `3.6.023`, the WebView is new enough and you do not need root, but the panel refuses apps sent over ADB. From 1.1.0-rc2, Panel Assistant [installs through the panel's Files app](#install-on-firmware-36023) and tells you what to tap.

On any other build, read [Firmware and root access](#firmware-and-root-access) first. It may have no root, and the WebView steps need it.

Not planning to root it? Check [what works without root](#using-panel-assistant-without-root) before you buy or install.

The TPA10 is also sold as TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX and SmartOS Xinch. Its FCC ID is [2A789-TPA10](https://fccid.io/2A789-TPA10), listed as "Control Panel MAX". Its vendor apps have package names starting `com.smartos.xinch`.

## Gaining adb and root access

These steps were verified on `2.6.8-beta.33`. You need a computer with [`adb`](/hardware/tools/) and a USB cable. The USB-C port can power the panel while it is off its wall backplate.

**1. Turn on Developer options.** Open Settings, _About_, and tap the build or version number seven times.

**2. Open Tuya's diagnostics app** from Developer options (its text is only in Chinese). While it is open, ADB over USB works without the panel's ADB password.

**3. Connect USB and check root.** Do not press the recessed pin-hole button beside the USB-C port.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Stop here if the second command does not show `uid=0`.

**4. Keep ADB on after a restart.** Save the script below as `persist-adb.sh`.

Replace the `PASTE` line with the contents of `~/.android/adbkey.pub` from each computer you will use, one key per line.

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

Keep the diagnostics app open and run the script:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Connect over Wi-Fi.** With the panel on Wi-Fi, run `adb connect <panel-ip>:5555` from one of those computers.

A factory reset clears this, so run the script again afterwards.

The community "Enable ADB" password recipe [did not work](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) on the tested unit.

:::danger
Disabling the vendor `com.smartos.xinch.*` packages too early can lock you out of the panel. Do it last, once ADB is reliable and you have a replacement for the hardware buttons. The panel app has **Back** and **Dashboard** actions, and button backlight and LED entities.
:::

If ADB still works, you can [turn a disabled package back on](/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) with `pm enable`.

## WebView: update this first

The stock WebView on `2.6.8-beta.33` is **Chrome 83**. These steps replace it with **LineageOS System WebView 150** and need root. No replacement without root has been verified, and Panel Assistant cannot make this first swap for you. Firmware `3.6.023` does not need them: owners report that it ships WebView 141.

A plain `adb install -r` fails the first time with `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. A `com.google.android.webview` build installs but is never selected.

Before you start, [back up the firmware](/hardware/guides/firmware-backup-and-restore/).

**1. Download the WebView** to your computer:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Connect and check root.** Keep this terminal open for all the steps.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Turn off verity**, once, if the panel's system was never modified.

Connect the USB cable first. `adb root` is more dependable over USB than over the network. The command below restarts the panel, so repeat step 2 afterwards.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Copy the new WebView over and back up the old files.** Do not continue unless both backups succeed.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Replace the WebView file.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Remove the old WebView's entry from `packages.xml`.** Do not edit the file by hand, and stop if the script reports an error.

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. Put the file back and restart.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Check the engine.** Open any "what's my user agent" page on the panel and look for `Chrome/150.0.7871.63`.

Android's own WebView settings may still show `83.0.4103.120` after a successful swap.

**If anything goes wrong**, copy the backups from step 4 to their original places, then restart:

- `/data/local/tmp/webview.bak` to `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` to `/data/system/packages.xml`

Use the same `mount`, `chown`, `chmod` and `restorecon` commands as in steps 5 and 7. If the panel does not answer, see [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/).

Later LineageOS versions install with `adb install -r`. The update to **156.0.8078.47** worked on the tested build. [Cromite 147](/hardware/tools/) is a fallback, but camera streams then need a tap to start.

Several live 720p camera cards can drop frames. Use lower-resolution streams or fewer autoplay cards.

## Firmware and root access

No vendor firmware release notes were found for this panel. Except for `2.6.8-beta.33`, this table comes from owner reports.

| Firmware        | Root access and WebView                                                                                                                                                                                                                                                                                                                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33` | Tested. `userdebug` build with shell `su`.                                                                                                                                                                                                                                                                                                                                                                                      |
| `2.8.0beta9`    | [One owner](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) runs a rooted panel on it. [Another](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) describes TPA10 `userdebug` firmware with `su` that blocks apps from using it.                                                                                                           |
| `2.9.604`       | [The vendor update](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) removed `su`, disabled `adb root` and restored the older stock WebView. Magisk results are mixed: [root restored](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346), [root lost on the second boot](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`       | [A TPA10-M3 owner](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) reports no `su`, rejected `adb disable-verity` and a WebView signature mismatch.                                                                                                                                                                                                                                          |
| Other `3.x`     | [A TPA10-M2A owner](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) reports that the ADB password worked but gave no root.                                                                                                                                                                                                                                                                   |
| `3.6.023`       | [Two TPA10-M2E owners](https://github.com/panel-assistant/android/issues/249) report no root, WebView 141.0.7390.111, and that ADB installs fail with `SHELL Not Allowed`. The app [installs from the Files app](#install-on-firmware-36023).                                                                                                                                                                                   |

If you rely on root or a replacement WebView, [skip the vendor update](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540) unless you can confirm it keeps them.

Before you change firmware, read the [TPA10 backup and recovery notes](/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Never erase `vendor_storage`, and never mix `boot`, `dtbo` and `vbmeta` files from different hardware revisions, such as M2E and M3.

A supplier lists the TPA10-M2E and TPA10-M2U as [compatible with building intercoms](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). An owner reports that the video intercom bundled with their panel [stops working after a firmware change or reset](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

### Install on firmware 3.6.023

This firmware refuses every app sent over ADB, with the error `SHELL Not Allowed`. The panel's own Files app can still install one, without root. spsneo found this route and Jonnyboyraver installed Panel Assistant 1.0.11 with it, each on their own TPA10-M2E ([android #249](https://github.com/panel-assistant/android/issues/249)). We have not tested it ourselves.

[spsneo's guide](https://diy.spsneo.com/tpa10-home-assistant/) shows how to turn on ADB on this firmware, including its password. From 1.1.0-rc2, once ADB is on, [install as usual](/install/installing-ha-paneld/) and follow the message about the Files app.

With an earlier version, or if Panel Assistant cannot open the Files app, install by hand. You need a computer with [`adb`](/hardware/tools/) and a USB cable.

1. Download the panel app's `.apk` from the [latest release](https://github.com/panel-assistant/android/releases/latest) and rename it `panel-assistant.apk`.
2. Wake the panel, then copy the file to it, let the Files app install apps, and open that app:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. On the panel, tap **☰**, **TPA10**, **Download**, then the file, then **Install**, then **Open**. Do not use the **Downloads** shortcut: nothing happens when you tap the file there. If **TPA10** is missing, tap **⋮**, then **Show internal storage**.
4. Allow what the app needs, including installing its own updates:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. In the panel's Android settings, allow the app **Display over other apps**, so the screen can go fully black. Turn on its accessibility service for the side buttons.
6. To tidy up, delete the copy and take the Files app's permission back. This step is ours, not from the owners' reports:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Add the panel](/install/installing-ha-paneld/#over-the-network) in Home Assistant.

Updates should then need one tap on the panel. Nobody has reported one on this firmware yet, so please [tell us how yours goes](https://github.com/panel-assistant/android/issues/249).

Jonnyboyraver reports that these work: screen on, off and brightness, the four side buttons, proximity, light level and camera snapshots. The app cannot control the LED or the button backlight there. Tuya's firmware also still changes the brightness and volume when you press a side button. The dashboard came back by itself after a full power-off.

### Using Panel Assistant without root

The firmware must allow app installation, or let the Files app do it, as on [`3.6.023`](#install-on-firmware-36023).

**The dashboard:** the stock WebView on `2.6.8-beta.33` is [too old for a current dashboard](/hardware/guides/home-assistant-frontend-floor/), and no replacement without root has been verified. Owners report that the one on `3.6.023` is new enough. The table covers everything else. Newer builds may not offer every sensor or permission below.

| Feature                                                | Without root                                                                          |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Proximity and ambient light                            | Works                                                                                 |
| Room temperature and humidity                          | Works from panel app 1.1                                                              |
| Screen brightness                                      | Needs the **Modify system settings** permission                                       |
| Four side buttons and Back                             | Need Accessibility turned on                                                          |
| Camera and microphones                                 | Need Android permissions                                                              |
| Turning the screen fully off                           | Needs **Display over other apps** (owner report on `3.6.023`); otherwise it only dims |
| RGB LED and button backlight                           | Need the root helper                                                                  |
| Orange switch event (`KEYCODE_MUTE`) in Home Assistant | Needs the root helper                                                                 |

The root helper is [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), a small service that runs as root.

## Hardware

| Part                     | Details                                                                                                                                                                                                                 |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Processor                | Rockchip **rk3566**, 32-bit apps (`armeabi-v7a`)                                                                                                                                                                        |
| Display                  | 10.1 in, **1920×1200** landscape, 56 Hz. Android density is **240 dpi**; 212 is recommended                                                                                                                             |
| Audio                    | **Microphones** and **speaker**; works with the [voice assistant](/manage/voice-assistant/) at close range. Far-field pickup and listening over music are not verified                                                  |
| Radios                   | Wi-Fi, Bluetooth and BLE. **No NFC, IR or cellular.** An owner reports [Zigbee on a MOES TPA10-M2E](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695); Panel Assistant does not use it |
| Wired network            | Ethernet with PoE, through the vendor's `com.smartos.xinch.platform.ethernet`                                                                                                                                           |
| Proximity                | Evisionics **VI5300** time-of-flight                                                                                                                                                                                    |
| Temperature and humidity | **CHT8305**                                                                                                                                                                                                             |
| Ambient light            | **CG5256**                                                                                                                                                                                                              |
| Camera                   | GalaxyCore **GC05A2 / GC5035**, 2592×1944, no flash or autofocus. H.264 hardware encoder, no hardware HEVC encoder                                                                                                      |
| Released                 | About August 2023 (est.), from the [FCC ID 2A789-TPA10 grant](https://fccid.io/2A789-TPA10)                                                                                                                             |

## LED

The front RGB LED is at `/sys/class/leds/avs-pwm-led/`. Write to it with `avsux_animation`. Writing `custom_animation` to `avsux_select` can **reboot the panel**.

## Sensors

To correct for the panel's own warmth, set **Room temperature offset** in Configure, Sensors, in the Advanced view.

For proximity, run the guided setup on the panel.

## Buttons

- **Four side buttons:** send `F1` to `F4`.
- **Orange button:** a switch that physically mutes the microphones.
- **Pin-hole button:** do not press it. Its function is not confirmed, so do not rely on it to recover the panel.

## Camera

The camera is **off by default**. Turn on **Camera** on the Camera card in Configure. It starts at 720p, 15 fps and 2000 kbps.

The stream is H.264 at `rtsp://<panel>:8554/live`, with room audio if the microphone is available and permitted.

A red light flashes at the top of the screen when the camera opens. The flashes slow to about one a minute, so seeing no light does not mean the camera is closed.

While the screen is off, the RGB LED lights red instead, and the camera stops if the LED cannot light.

Do not show this panel's camera on its own dashboard.
