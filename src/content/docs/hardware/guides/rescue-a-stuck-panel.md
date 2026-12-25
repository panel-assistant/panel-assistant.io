---
title: Rescue a stuck panel
description: Recovery steps for a stuck Android wall panel, starting with electrical safety and fixes that keep your data.
sidebar:
  label: Rescue a stuck panel
  order: 4
---

Black screen, frozen home screen or stalled update? Read the safety steps below first.

Plug in a USB keyboard and try [Option A](#option-a-plug-in-a-usb-keyboard). If that fails, use [Option B](#option-b-recover-over-adb) with a computer.

## Safety and cables first

:::danger
**Switch off the mains breaker** and take the panel off its wall backbox. Do this before you open a rear cover or plug in a computer USB cable. If the USB port sits behind the mains backplate, never connect mains power and computer USB together.
:::

- **Use a data-capable USB cable.** A computer cannot detect a panel through a charge-only cable.
- **Use the OTG port for a computer.** It is often USB-C or a recessed micro-USB.

## Stage 1: rescue without wiping

### Option A: plug in a USB keyboard

Plug any standard USB keyboard into the panel's USB or OTG port, with an adapter if needed.

- **`Win + I`**: open Android Settings (Android 14 and newer).
- **`Win + N`**: on older panels, open the notification shade, then click the gear icon for Settings.
- **`Alt + Tab`**: switch away from a stuck app.
- **`Win + Backspace`** and **`Win + Enter`**: Back and Home.
- **Up and Down arrow keys** and **Enter**: move through the Android Recovery menus.

### Option B: recover over ADB

ADB sends commands from a computer to the panel. Install Android Platform Tools (`adb`) on your computer:

- **Windows**: download the [Platform Tools ZIP](https://developer.android.com/tools/releases/platform-tools). Extract it to `C:\platform-tools`, then open **PowerShell** in that folder.
- **macOS**: run `brew install --cask android-platform-tools` in Terminal.
- **Linux (Debian/Ubuntu)**: run `sudo apt install adb fastboot`.

If **Keep ADB off** is on in the panel's own settings, turn that setting off. While the panel is connected to Home Assistant, it blocks ADB over both the network and USB.

Run **one** block below, for your computer and connection. It sets `TARGET`, which later commands use. Your router's device list shows its IP address.

Network ADB is already on at boot on these panels:

- Smatek S9E on `1.0.2` and `1.1.0`
- Sunworld YC-SM55P on Android 14 `V0.02` (USB ADB is on too)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro with Developer Mode enabled

On any other panel, open Settings with [Option A](#option-a-plug-in-a-usb-keyboard), then [turn on debugging](/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS and Linux, network:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS and Linux, USB-OTG:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, network:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, USB-OTG:**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Your panel should be listed as `device`. If it says `unauthorized`, tap **Allow** on the panel's screen. If the list is empty, recheck your cable and OTG port.

Run only the group of commands that matches your symptom. None of them erase app data.

On Windows, use `.\adb.exe -s $TARGET` in place of `adb -s "$TARGET"`, and `$VAR = "value"` in place of `VAR=value`.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## Removing a broken app or standalone WebView update

Uninstalling **permanently deletes that app's local settings and data**. Try `pm disable-user` above first. Uninstall only a broken third-party app or standalone WebView update whose data you do not need.

To remove Panel Assistant itself, use **Remove from this panel** in Home Assistant instead. First read [what to check before you remove it](/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Stage 2: vendor recovery routes

Use these only when Stage 1 cannot reach the panel. **A factory restore or full image flash erases user data on the panel.**

On a Sonoff, Smatek S9E or Tuya TPA10, ADB may still answer. If so, run `adb -s "$TARGET" reboot recovery` or `adb -s "$TARGET" reboot loader`. Otherwise, find your panel below.

After a firmware restore, wait **3 to 5 minutes** for the first Android boot without cutting power. Interrupting it can re-trigger recovery loops on Sonoff and Smatek boards. Disconnect the computer USB cable before you put the panel back on its wall backbox.

### Sonoff NSPanel Pro 86P, 120P and Gen2 86

- **If ADB does not answer:** use **5 interrupted power cycles** to start a factory restore. **This erases the panel, including Panel Assistant and its settings.** It returns to the firmware in its recovery partition, often the older version it shipped with.
  1. Keep the case closed and USB unplugged. Switch power off during the boot logo, before Android finishes loading.
  2. Wait 5 seconds, then switch power back on.
  3. Repeat 5 times.
- **USB recovery (86P or 120P only):** disconnect mains, connect USB-OTG and follow the [per-panel firmware notes](/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Do not use `rkdeveloptool` on any of these panels.
- **Never erase** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` or `misc`.
- **Never flash** Gen 1 MG21 `.gbl` radio files onto a Gen2 MG24 panel.

More: [Sonoff panels](/hardware/panels/sonoff/).

### Smatek S9E

- **On `1.0.2` only:** switching power off during boot 5 times starts recovery. **`1.1.0` removes this.**
- **Check your power type** before connecting USB-OTG: mains (`100–240 V`) or PoE/DC (`S9PE-NZ`).
- **If ADB does not answer:** disconnect mains and restore a full factory `.img` over USB-OTG with [`RKDevTool` on Windows](#setting-up-rockchip-tools-rockchip-panels-only). Ask Smatek support for your exact model's image.
- **On `1.1.0`, keep at least 100 MB free on `/data`.** With less, `storage_detection.sh` can wipe `/data` if start-up does not finish within 180 seconds.
- **Never erase** `vendor_storage`, `security`, `trust` or `baseparameter`.

More: [Smatek S9E](/hardware/panels/smatek/s9e/).

### ZHICAI SMT1019, Electron WF2489T and SMT156

**Never wipe or format the `updatekey` partition.**

1. Set up the [Rockchip tools](#setting-up-rockchip-tools-rockchip-panels-only).
2. If ADB still answers, click **Switch** in `RKDevTool` or run `adb -s "$TARGET" reboot loader`.
3. If not, hold the recessed **pinhole upgrade button** with a paperclip or SIM tool while plugging USB-OTG into the computer. Release it when `RKDevTool` shows `Found One LOADER Device`, or `rkdeveloptool ld` shows `Loader`.
4. Flash your supplier's full factory `.img` for this exact model with `RKDevTool` (`Upgrade Firmware`) on Windows.

More: [Electron WF2489T](/hardware/panels/electron/wf2489t/).

### Electron WF1589T

If ADB answers, you can [restore your own backup](/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). If not, no recovery route is known.

### Sunworld / Portworld YC-SM55P

- **If ADB does not answer:** disconnect power and open the rear cover. Hold the internal `RECOVERY` switch while powering over USB-OTG to enter Loader/Recovery. The `MASKROM` switch is for low-level Rockchip rescue.
- **32-bit APKs will not install.** This is normal, because Android 14 `V0.02` is `arm64-v8a` only.

More: [Sunworld YC-SM55P](/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Do not press the recessed pin-hole.**
- **For Android Recovery:** hold the **bottom-right physical button** while powering on from the **wall backplate**.
- **For Rockchip Loader mode:** take the panel off the wall backplate. Hold the same button while connecting **USB-C power only**. Then use `RKDevTool` over USB-C OTG, or [restore your own backup](/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Never erase `vendor_storage`.** Never mix `boot`, `dtbo` and `vbmeta` images from different hardware revisions.
- **Before accepting a vendor update**, check the [TPA10 page](/hardware/panels/tuya/tpa10/). Vendor `2.9.604` and `3.x` updates replace the `2.6.8` build.

### Shelly Wall Display family

- **If the panel is on the network:** use Shelly's on-device reset or local HTTP `POST /rpc/Shelly.FactoryReset`.
- **If ADB answers:** disable or remove the broken app and re-enable `cloud.shelly.stargate`.
- **On firmware `2.8.6` and `2.8.7`:** a factory reset does **not** downgrade `/system/priv-app` to `2.8.5`. `Shelly.UninstallAllUpdates` is removed.
- Shelly publishes no official full Rockchip or MediaTek factory recovery images.
- **V2 / X2i:** five interrupted power cycles do **not** start recovery.
- **Never copy** `security` or `trust` partitions between units.

More: [Shelly Wall Displays](/hardware/panels/shelly/).

### Meta Portal family

**Do not factory reset a working Meta Portal** unless you have verified that Meta's sign-in servers still activate your account. A reset wipes provisioning and traps the panel at online Meta sign-in.

Restart the panel, or recover it over USB-C ADB (`Settings → Debug → ADB enabled`). The bootloader is locked, so you cannot flash an image.

More: [Meta Portal](/hardware/panels/meta/).

### Lenovo ThinkSmart View and Amazon Echo Show (LineageOS)

Only for units already running LineageOS.

1. Hold **Volume Up** (or **Volume Down**, depending on the model) at power-on to enter LineageOS Recovery.
2. Choose **Apply update → Apply from ADB**.
3. Run `adb -s "$TARGET" sideload lineage.zip`. This repairs the system without wiping your data.

More: [Lenovo ThinkSmart View](/hardware/panels/lenovo/thinksmart-view/) and [Amazon Echo Show](/hardware/panels/amazon/echo-show-5-gen2/).

### Setting up Rockchip tools (Rockchip panels only)

- **Windows**: install Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), then **reboot Windows**. Open [`RKDevTool`](/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) and look for `Found One LOADER Device` or `Found One MASKROM Device`.
- **Debian or Ubuntu**: run `sudo apt install rkdeveloptool`.
- **macOS**: build it as described in [Setting up rkdeveloptool](/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool).

On macOS and Linux, `rkdeveloptool ld` prints `Loader` or `Maskrom` when the panel is connected. It cannot install a full factory image. Use `RKDevTool` on Windows for that.

Before you write a single partition, read [Firmware backup and restore](/hardware/guides/firmware-backup-and-restore/). Never erase `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` or `updatekey`, or flash them from another panel.

If none of these routes works, see [Replace a broken panel](/manage/replace-a-panel/).
