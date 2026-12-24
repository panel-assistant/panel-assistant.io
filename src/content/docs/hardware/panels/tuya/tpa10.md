---
title: Tuya TPA10
description: Hardware facts for the Tuya TPA10, a 10.1 inch Rockchip rk3566 panel with an RGB LED, five buttons, a camera and temperature, humidity and proximity sensors.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10.1 in, 1920 × 1200
support: Full
root: 'Firmware-dependent. Full hardware control was verified with the root helper on 2.6.8-beta.33.'
webview_ships_with: 'Chromium 83 on the tested 2.6.8-beta.33 build'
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

No vendor firmware release notes were found for this panel. The hardware and full Panel Assistant support were verified on a rooted Android 11 unit running `2.6.8-beta.33`. The newer firmware observations below come from owner reports.

A roomy **10.1 in 1920×1200** rk3566 panel with a single front RGB LED, a monochrome button backlight, a rich sensor set (time-of-flight proximity, temperature and humidity, ambient light), a camera and five physical buttons. It has no NFC or IR.

## Also sold as

Tuya TPA10, TPA10, TPA10-M2 (M2A, M2E, M2U, M2X), TPA10 Control Panel MAX, Control Panel MAX, Panel MAX, T2E, MOES 10.1-Inch Smart Control Panel Max (CCP-TY10), rk3566 Tuya panel, SmartOS Xinch (vendor packages `com.smartos.xinch.setting`, `com.smartos.xinch.hardware`, `com.smartos.xinch.platform.ethernet`), `com.tuya.devicetest`.

A supplier lists the TPA10-M2E and TPA10-M2U as compatible with building intercoms. An owner reports that their bundled video intercom stops working after a firmware change or reset. [Supplier listing](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007), [owner report](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

:::tip
Check the firmware first. The USB diagnostics app enabled ADB access on the tested `userdebug` build. The LED needs the **`hapaneld-helper` root helper daemon**, and so do the room temperature and humidity sensors before panel app 1.1. Writing the front LED's `custom_animation` can **reboot the panel**.

The tested stock WebView is too old for a current Home Assistant dashboard. See [Firmware and root access](#firmware-and-root-access) and [WebView: update this first](#webview-update-this-first).
:::

|          |                                                                                                                                                                                                                                                                                                    |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **rk3566**                                                                                                                                                                                                                                                                                |
| Display  | **1920×1200** (16:10 landscape), about 10.1 in, **about 226 physical ppi**, 56 Hz. Android factory base logical density **240 dpi** (commonly overridden for dashboard sizing; 212 is recommended)                                                                                                 |
| Android  | 11 (API 30)                                                                                                                                                                                                                                                                                        |
| Audio    | Built-in **microphones** and **speaker**; works with the [voice assistant](/manage/voice-assistant/). The orange switch mutes the microphones                                                                                                                                                      |
| ABI      | armeabi-v7a (32-bit userspace)                                                                                                                                                                                                                                                                     |
| Radios   | Wi-Fi, Bluetooth and BLE, plus a vendor `com.smartos.xinch.platform.ethernet` feature (wired, PoE). An owner reports [Zigbee on a MOES TPA10-M2E](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695); Panel Assistant does not use it. **No NFC, IR or cellular.** |
| Root     | Depends on firmware. The `su` shell and root helper were verified on `2.6.8-beta.33`. See [Firmware and root access](#firmware-and-root-access).                                                                                                                                                   |
| Released | About August 2023 (est.); FCC ID 2A789-TPA10, listed as "Control Panel MAX," was granted around 22 August 2023 ([FCC ID 2A789-TPA10 grant record](https://fccid.io/2A789-TPA10))                                                                                                                   |

:::tip
Changing firmware on a panel with no volume-and-power combination? Read [Firmware backup and restore](/hardware/guides/firmware-backup-and-restore/) first. The TPA10 (rk3566, Android 11, 7.28 GB eMMC `mmcblk2`) supports software Loader entry via `adb reboot loader`, hardware Loader entry by holding the **bottom-right physical button** while connecting **USB-C power only** (detached from the wall backplate; an under-powered USB port can drop into Maskrom with a blank screen), and Android Recovery by holding that same **bottom-right physical button** while powering on from the **wall backplate**. Do not rely on the recessed [pin-hole button](#buttons), never erase `vendor_storage` (stores `tuya.uuid`, `tuya.key`, `tuya.fwkey` and `tuya.cmiit`), and never cross-flash mismatched `boot`/`dtbo`/`vbmeta` sets across hardware revisions.
:::

## Firmware and root access

| Firmware                                  | Root access and WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33`                           | Tested on Android 11. The `userdebug` build has shell `su`. Panel Assistant uses the root helper for privileged hardware access. The factory WebView is Chromium 83.                                                                                                                                                                                                                                                                                                                                                                                        |
| `2.8.0beta9`                              | An owner reports running a rooted panel on this build. Another owner in the same thread describes TPA10 `userdebug` firmware that includes `su` but blocks apps from calling it through SELinux. [2.8.0beta9 report](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861), [userdebug and `su` report](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352)                                                                                                                     |
| `2.9.604`                                 | An owner reports that the vendor OTA switched the panel to a production build, removed `su`, disabled `adb root` and restored the older stock WebView. Owners reported mixed results with Magisk, including root disappearing on the second boot. [OTA report](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222), [root restored](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346), [root lost again](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250) |
| `3.0.605` and other reported `3.x` builds | An owner of a TPA10-M3 reports a `3.0.605:user/release-keys` build with no `su`, rejected `adb disable-verity` and a WebView signature mismatch. A TPA10-M2A owner reports that the ADB password worked on their 3.x build but did not give them root. [M3 report](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355), [M2A report](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464)                                                                                                      |

:::caution
If your TPA10 is on `2.8.x` and you rely on root, the helper or a replacement WebView, skip the vendor OTA unless you can confirm that the target build preserves what you use. Check the exact build and hardware variant before updating. [2.9.604 OTA report](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540), [3.0.605 owner report](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355)
:::

### Using Panel Assistant without root

On firmware that allows APK installation, Panel Assistant can use Android's proximity and ambient light sensors, its temperature and humidity sensors (from panel app 1.1), ordinary screen brightness with the **Modify system settings** grant, and the four side keys and Back action with Accessibility enabled. Camera and microphone access use Android permissions. The dashboard still needs a compatible WebView. These are the app's Android routes. Availability on the reported production builds depends on what that firmware exposes and which permissions it lets you grant.

The TPA10 profile uses the root helper for the RGB LED, button backlight, the orange switch's Home Assistant event and full backlight power-off. It also uses the helper first for room temperature and humidity, but from panel app 1.1 it can read them from Android's own sensors when the helper is not running. The orange switch still physically mutes the microphones. When the app has neither direct `su` nor a running helper, the Dashboard shows **Root (su)** as unavailable directly, **Helper daemon** as needed but stopped, and **Screen on/off** as **DIM ONLY**. Dimming still requires the Android permission shown separately under **Screen brightness**.

## Gaining adb and root access

On the tested `2.6.8-beta.33` build, ADB is password-protected and network ADB starts off. The USB diagnostics app allowed local ADB access without the password, and `su` was available to the shell. The steps below were verified on that build. Verify `su` before using the root-only steps. [Owner thread](https://github.com/seaky/nspanel_pro_tools_apk/issues/123)

**Initial route.** There is no verified way to enable network ADB on TCP port 5555 without a computer. Use USB first, following the diagnostics-app procedure below; the later root commands make network ADB persistent only after that first connection. The USB-C port is beside the recessed pin-hole button, and can power the panel while it is off its wall backplate. Do not press the pin-hole button.

**1. Enable Developer options.** Settings, _About_, tap the build or version number seven times.

**2. First access through the USB diagnostics-app backdoor (recommended).** Developer options exposes a Tuya engineering **diagnostics app** with a Chinese-only UI. While that app is open, adb over the **USB** port is allowed _without_ the password, and the session is already rooted. Connect USB and run:

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

The TPA10's adb root is more dependable over the USB port than over the network.

**3. Make adb persist (root, password-free, the reliable route).** With the diagnostics app in the foreground you have a rooted adb session (`su` is present, and `adb root` also works because it is a `userdebug` build). Use it to persist adb so you never need the test app or a password again. This survives the diagnostics app closing **and** a full reboot, verified on a live unit. Push and run as root:

```bash
# persist-adb.sh — run via the diagnostics-app backdoor:
#   adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
settings put global adb_enabled 1                   # USB debugging, persisted in /data
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555 — persist.* survives reboot

# Pre-authorise each controlling machine so NO on-screen "Allow USB debugging" is needed after reboot.
# Append the contents of every workstation's ~/.android/adbkey.pub (one key per line):
mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now (and it auto-starts every boot)
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

The panel must be on Wi-Fi for the network route. From then on, `adb connect <panel-ip>:5555` works from any pre-authorised machine, across reboots, with the vendor apps closed. Wiping `/data` or a factory reset clears `adb_keys` and `adb_enabled`, so run the script again afterwards.

:::caution
**The community recipe for the Developer options "Enable ADB" password did not work on the tested `2.6.8-beta.33` unit.** The USB diagnostics route above worked on that build. An owner of a 3.x M2A reports working password-based ADB with no known root route. [Password discussion](https://github.com/seaky/nspanel_pro_tools_apk/issues/123), [3.x M2A report](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464)
:::

:::danger
Disable the vendor `com.smartos.xinch.*` packages only as the **very last step**, after confirming adb is solid _and_ you have a replacement for the hardware buttons. Disabling the hardware or settings apps before adb is reliable can lock you out. The panel app's remote navigation actions (**Back** and **Dashboard**) and its button backlight and LED entities replace the vendor app's functions.
:::

:::note
The vendor's on-device apps were _not_ a useful reverse-engineering source. `com.tuya.devicetest` is odexed (no dex in the APK), and `com.smartos.xinch.hardware` bundles the Tuya **AVS (Alexa) SDK** (`libLibSampleApp.so`, 17 MB) plus a key reader (`libjnimain.so`). The authoritative source is the device's own self-documenting sysfs nodes.
:::

## WebView: update this first

The stock WebView on the tested `2.6.8-beta.33` build is **Chrome 83**, too old for a current Home Assistant frontend. The manual procedure below needs root and installs **LineageOS System WebView 150** (`armeabi-v7a`), a standard Chromium engine. On that build, a same-signer update from 150 to **156.0.8078.47** also worked. The previously tested Cromite 147 build blocked autoplay, stopping Home Assistant camera streams from starting without a tap. The tested LineageOS 150 and 156 builds let them start on their own.

On a production build without root, check the installed WebView first. The replacement procedure below requires shell `su` and a writable system partition. A rootless replacement has yet to be verified on the firmware builds above. [Owner report of the 3.0.605 signature mismatch](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355)

The TPA10 has limited video decoder headroom inside WebView. Several visible 720p WebRTC cards can drop frames or leave one stream waiting for its first frame even though a single stream is healthy. If that happens, use lower-resolution substreams, fewer simultaneous autoplay cards, or snapshots that switch to live video on tap.

Download it from the mirror (stable URL):

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

### Why a plain install does not work

On the tested build, the WebView is packaged as `com.android.webview`, so it must **replace** the system provider. Both of these routes failed on that build:

- `adb install -r` is rejected with `INSTALL_FAILED_UPDATE_INCOMPATIBLE: signatures do not match`. Android only lets you update `com.android.webview` with an APK signed by the **same key** as the installed one, and each WebView vendor uses a different key. For the same reason, **a plain sideload cannot do this first swap**: it installs through `pm install`, which the panel blocks. The swap below is a **one-time** manual step. Once LineageOS is in place, later LineageOS versions can be sideloaded with `adb install -r`, because they share a signer.
- The ROM's allowlist accepts only `com.android.webview`, not the `com.google.android.webview` variant, so a Google build installs but is never selected.

### Working method with root: replace the file and clear the signature lock

On the tested `2.6.8-beta.33` build, the shell can use `su` (`adb shell su root <cmd>`). The method drops the new APK into the _system_ WebView slot and deletes its entry from the package database, so PackageManager registers it **fresh** on reboot, reading the new APK's own signature with no conflict.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)

# 1. push the new WebView, and back up the current WebView + package database first:
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'

# 2. replace the system WebView APK (remount /product read-write first — verity must already be off;
#    a never-modified panel needs a one-time `adb root && adb disable-verity && adb reboot` beforehand):
adb -s $IP shell su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'

# 3. remove the single <package name="com.android.webview" …>…</package> element from packages.xml.
#    Do NOT hand-edit it — pull it, let a parser remove exactly that element, then push it back:
adb -s $IP shell su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'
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
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'

# 4. reboot — PackageManager registers the new WebView fresh:
adb -s $IP reboot
```

**If anything goes wrong**, revert with the backups from step 1: copy `/data/local/tmp/webview.bak` back over `/product/app/webview/webview.apk` and `/data/local/tmp/packages.xml.bak` back over `/data/system/packages.xml` (with the same `chown`, `chmod` and `restorecon`), then reboot.

:::danger
**The reported WebView version can be wrong after this method, so do not rely on it alone.** `Settings, WebView` and `adb shell dumpsys webviewupdate` may show **`150.0.7871.63`**, or may still show the stock **`83.0.4103.120`** although the engine is 150. Both have been seen on a panel after a successful swap. Check the engine itself by:

- **User-Agent:** open any "what's my user agent" page on the panel; the UA contains `Chrome/150.0.7871.63`.
- **The panel app:** the panel's status page and `/diag`, using its reported HTTP port (8888 by default) show the result under **System WebView**. This is `com.android.webview 150.0.7871.63` when Android reports the new version, or `Chromium 150.0.7871.63 rendering engine` when Android still reports the old one.

A plain adb sideload does **not** work on this signature-locked panel. Cromite 147 remains in the mirror as a fallback, using the same procedure with a different APK.
:::

## LED

### RGB LED: `avsux` driver (root helper daemon)

The front RGB LED is a **single** LED (`avsux_info` reports `led type:[single] nums:[1]`) on the `leds_pwm_avs` platform driver (device `avsux`), exposed at `/sys/class/leds/avs-pwm-led/`.

:::danger
Writing `custom_animation` to `avsux_select` has been observed to **reboot the panel**. Use `avsux_animation` for colour, and treat `avsux_select` and `custom_animation` as read-only unless testing.
:::

There is **no app-accessible `/dev` node** for the LED (compare the [WF1589T](/hardware/panels/electron/wf1589t/)'s `/dev/ledjni`), and the sysfs attributes are `system:system`, so an `untrusted_app` cannot write them. The panel app therefore uses a small **root helper daemon** (`/data/local/hapaneld-helper`, running as root on a Unix socket); `SocketLedController` is the client. See the [helper documentation](https://github.com/panel-assistant/android/blob/main/helper/README.md).

#### `avs-pwm-led` sysfs attributes

| Attribute         | Permissions        | Use                                                       |
| ----------------- | ------------------ | --------------------------------------------------------- |
| `brightness`      | `system:system` rw | overall level 0 to 255                                    |
| `avsux_animation` | `system:system` rw | safe colour or animation write                            |
| `avsux_select`    | `system:system` rw | `custom_animation[][0][0]:<dur_ms>:<RRGGBB>[,…≤12 slots]` |
| `avsux_firmware`  | r                  | lists named animations (`bootanime`, `idle`)              |
| `avsux_info`      | r                  | metadata (LED count and type)                             |

### Button backlight

`/sys/class/leds/button-backlight/brightness` is a **monochrome** PWM output, 0 to 255 (standard `leds_pwm` driver, device `pwmleds`). It is `system:system` 0664, so it is driven through the same `hapaneld-helper` daemon.

## Sensors

Proximity and ambient light are app-direct through `SensorManager`. Temperature and humidity come from the helper daemon where it is running, which needs root. From panel app 1.1, the app reads them through `SensorManager` when the helper is absent, so they can also work without root.

:::tip
The CHT8305 makes this panel a usable **room temperature and humidity sensor** for Home Assistant. The helper daemon reads it with its `CHT8305` verb, an `EVIOCGABS` point read of the driver's `ABS_THROTTLE` input axis that matches the `temperature` and `humidity` input devices by name. The panel app offers **Room temperature** and **Room humidity** sensors in Home Assistant. Reporting is enabled by default; the controls are in Configure, Sensors, in the Advanced view. An advanced **Room temperature offset** setting, or the profile's `sensors.room_temp_offset_c`, corrects for the panel's own warmth.
:::

The TPA10's time-of-flight sensor means proximity is genuinely distance-based, but the Android HAL quantises it. Guided on-panel proximity setup captures and saves the live sensor's clear and near endpoints and direction, then the panel reports the same normalised scale used on every supported panel rather than relying on a fixed device-specific cutoff.

### Sensor chips and access paths

| Sensor                     | Chip                                                                          | Access                                                                                                                                                                                                |
| -------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Proximity (time of flight) | Evisionics **VI5300** (i2c-3 `0x6c`, `proximity_vi5300`, 30 ms poll)          | Android `SensorManager` `TYPE_PROXIMITY`, no root. The raw distance in mm on the driver's I²C node (`…/i2c-3/3-006c`) needs root.                                                                     |
| Temperature and humidity   | **CHT8305** (`temperature_cht8305` at 3-0040, `humidity_cht8305` at 3-0040-1) | Android `SensorManager`, no root; the panel app uses this from version 1.1 when the helper daemon is absent. The helper reads the same chip through the **input subsystem** on I²C, which needs root. |
| Ambient light              | **CG5256** (`light_cg5256`)                                                   | Android `SensorManager` light sensor, no root.                                                                                                                                                        |

## Buttons

The TPA10 has **three classes** of physical button, confirmed on the device with `getevent`:

- **The four side buttons:** `adc-keys`, standard KeyEvents mapped to `F1` to `F4`, captured by the panel app's accessibility key filter with no special path.
- **The fifth (orange) button:** an `EV_SW` _switch_, not a key, read through the root helper daemon's evdev reader and sent to Home Assistant as an event.
- **The pin-hole button** (recessed, beside the USB-C port): not an Android input, so not available to Home Assistant.

### Per-button detail

**1. The four side buttons are `adc-keys` and send standard KeyEvents.** They sit on the rk3566 **SARADC** (`fe720000.saradc`), device `adc-keys1` (`/dev/input/event7`), scancodes `59` to `62`. The stock `Generic.kl` maps them to **`F1` to `F4`**, which become Android `KEYCODE_F1` to `KEYCODE_F4`; the panel app captures them through its accessibility key filter. On a unit with `su` they can be remapped by editing `/system/usr/keylayout/Generic.kl` (for example to `BRIGHTNESS_*` or `VOLUME_*`).

**2. The fifth (orange) button is a switch, not a key.** On `gpio-keys` (`/dev/input/event8`) it reports **`EV_SW` `SW_MUTE_DEVICE`** (switch code `14`), a _latching_ event, **not** an `EV_KEY`. That is why no keylayout entry exists for it and Android accessibility never sees it. It physically mutes the microphones, independently of accessibility key delivery. The panel app reads it through the root helper daemon's evdev reader (`WATCH /dev/input/event8`, `sw=true`) and sends a Home Assistant event (`KEYCODE_MUTE`) on each toggle, validated end to end. This is **stock** behaviour, undocumented elsewhere at the time of writing.

**3. The pin-hole button (recessed, beside the USB-C port) is not an Android input.** It is absent from `getevent`, `gpio-keys` and `dmesg`, so Home Assistant cannot use it. Its electrical role has not been safely confirmed. Its placement and the rk3566 platform suggest a reset or boot-mode function, but there is no verified hold duration, factory-reset behaviour or Maskrom entry procedure.

Do not press or hold the pin-hole button on the assumption that it provides a recoverable reflash path. Use the verified software-entered Loader route while Android still boots, or the bottom-right button route into Loader mode when it does not, and follow the limits in [Firmware backup and restore](/hardware/guides/firmware-backup-and-restore/).

## Camera

GalaxyCore **GC05A2 / GC5035**, a 2592×1944 sensor. Android reports one camera at `LIMITED` hardware level, `BACKWARD_COMPATIBLE` only, `Facing: Back`, with no flash and no autofocus, through the `legacy/0` provider (`device@3.3`).

:::note
The firmware's own feature flags are wrong about it: the panel declares `android.hardware.camera.front` while the HAL reports `Facing: Back`. Decide on the device profile and on what `CameraManager` actually enumerates, never on `hasSystemFeature`.
:::

1280×720 is offered in all three formats, `IMPLEMENTATION_DEFINED`, `YUV_420_888` and `BLOB`, so both preview and still-capture formats are available. The HAL advertises a one-frame stall for a 720p `BLOB` capture at 30 fps. That vendor still-capture figure does not measure the panel app's H.264 stream cost. `android.control.aeAvailableTargetFpsRanges` offers only `[15 30]` and `[30 30]`: there is no locked 15 fps sensor mode, so a 15 fps stream comes from pacing the encoder, not from the sensor.

The only hardware H.264 encoder is `OMX.rk.video_encoder.avc`, served by the OMX IL HAL (this panel has a `media.codec` process and no Codec2 vendor service). It declares `176x144` to `1920x1088` at `16x8` alignment, a bitrate range reported as 1 bps to 10 Mbps, and four concurrent instances. There is **no hardware HEVC encoder**; the only HEVC entry is the software `c2.android.hevc.encoder`, shipped `enabled="false"`.

:::caution
Treat the vendor's `media_codecs_performance.xml` figures as boilerplate, not measurement: the hardware and software AVC encoders report identical `measured-frame-rate` values at both 720×480 and 1280×720, which cannot be a real measurement. Assume 720p until you have measured otherwise on your own panel.
:::

A panel showing camera cards is not idle. On a measured dashboard the panel app held two live `OMX.rk.video_decoder.avc` instances, so an encode session competes with existing decode work on the same Rockchip VPU.

The panel app can serve this camera as a feature that is **off by default**. The **Camera** switch on the Camera card in Configure turns it on, with **Resolution**, **Frame rate** and **Bitrate** defaults (720p, 15 fps, 2000 kbps) and an **Exposure** bias. It serves an H.264 stream at `rtsp://<panel>:8554/live`, with room audio where microphone access is available and permitted. Home Assistant obtains still images through the panel's camera entity from that stream. See the [control reference](/reference/api/) for the camera entity.

When the camera opens, a red light that page content cannot cover flashes about once a second at the top of the screen. If the camera stays open, the flashes become dimmer and less frequent over a few minutes, down to about one a minute, so seeing no light at a given moment does not mean the camera is closed. While the screen is off, the RGB LED lights red instead, and the camera stops if the LED cannot be lit.

:::caution
Do not put a Home Assistant camera card for **this** panel on **this** panel's own dashboard. The panel would decode its own encode in a loop, on the same video engine, for no benefit.
:::

## Other silicon

Camera GalaxyCore **GC05A2 / GC5035**; audio codec **ES7202** (a capture ADC; close-panel speech and Assist have been verified through Android capture after unmuting with the orange hardware button; far-field pickup and background-music performance remain unqualified); Goodix touch; `rk808` and `rk860` PMIC.

## Access model summary

- **LED and button backlight:** root only (`system:system` sysfs), through `hapaneld-helper`.
- **Proximity and ambient light:** app-direct (`SensorManager`).
- **Temperature, humidity:** through the helper daemon where it is running (root); from panel app 1.1, app-direct (`SensorManager`) when it is absent.
- **Buttons:** the four side buttons are app-direct (KeyEvents through accessibility); the fifth orange button is an `EV_SW` switch read through the `hapaneld-helper` evdev watch; the pin-hole button is not an input.
