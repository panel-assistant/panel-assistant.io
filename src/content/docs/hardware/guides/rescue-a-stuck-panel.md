---
title: Rescue a stuck panel
description: Plain-English recovery steps for buttonless Android wall panels, starting with electrical safety and non-destructive fixes before vendor recovery routes.
sidebar:
  label: Rescue a stuck panel
  order: 4
---

Most Android recovery guides start with "hold Volume Down and Power". Wall panels rarely have those buttons, so when a screen goes black, a launcher freezes or an update stalls, it is easy to assume the hardware is ruined.

In most cases it is not. Start with the safety checks below, try the non-destructive fixes first, and only use destructive app removal or a vendor recovery route if the panel cannot be reached any other way.

:::caution
This guide covers owner recovery using standard Android tools, a USB keyboard and the maker's own recovery modes. It does not cover unlocking bootloaders, gaining root access or bypassing vendor security.
:::

## Safety and cables first

Check power safety and your USB cable before you touch any recovery tool.

:::danger
**Switch off the mains breaker** and remove the panel from its wall backbox before opening any rear cover or plugging a USB cable into a computer. Never connect mains power and computer USB at the same time on a panel whose USB port sits behind the mains backplate.
:::

- **Use a data-capable USB cable.** Charge-only cables are the most common reason a computer never detects a panel. If you are unsure, test the cable with a phone first and confirm it transfers data.
- **Use the OTG port.** Many wall panels have one USB port for peripherals (host-only) and a separate **OTG** port (often USB-C or recessed micro-USB) for talking to a computer. Connect your computer to the OTG port.

## Stage 1: rescue without wiping

Most stuck wall panels are software stalls rather than hardware failures: a frozen third-party launcher, a broken WebView update, a disabled home app or a bad display size setting. Android is often still running underneath, so try these reversible fixes first without deleting app data or flashing firmware.

### Option A: plug in a USB keyboard (no computer needed)

If the touchscreen is frozen or ADB is turned off, plug any standard USB keyboard into the panel's USB or OTG port (using a USB-A to USB-C adapter if needed).

- **`Win + I`**: opens Android Settings directly (Android 14 and newer). On older panels use `Win + N` below.
- **`Win + N`**: pulls down the notification shade so you can click the gear icon for Settings.
- **`Alt + Tab`**: switches away from a stuck foreground app.
- **`Win + Backspace`** and **`Win + Enter`**: Back and Home.
- **Inside Android Recovery**: use the **Up and Down arrow keys** and **Enter** to move through menus when the panel has no Volume or Power buttons.

### Option B: recover over ADB from a computer

Install Google's free Android Platform Tools (`adb`) on your computer:

- **Windows**: download the official [Android SDK Platform Tools ZIP](https://developer.android.com/tools/releases/platform-tools), extract it to a simple folder such as `C:\platform-tools`, and open **PowerShell** in that folder.
- **macOS**: run `brew install --cask android-platform-tools` in Terminal.
- **Linux (Debian/Ubuntu)**: run `sudo apt install adb fastboot`.

Next, connect to the panel and save its exact target ID in `TARGET` (or `$TARGET` in PowerShell) so every command reaches only that panel even if another Android device is connected. Use **either** the network block **or** the USB-OTG block for your computer.

**macOS and Linux (Terminal), over the network** (network ADB is already on at boot on Smatek S9E, Sunworld YC-SM55P on Android 14 V0.02, ZHICAI SMT1019 V2.0, and Sonoff NSPanel Pro with Developer Mode enabled):

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS and Linux (Terminal), over USB-OTG** (run `adb devices` first to read the panel's USB serial, then set `TARGET`):

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell, inside `C:\platform-tools`), over the network:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell, inside `C:\platform-tools`), over USB-OTG** (run `.\adb.exe devices` first to read the panel's USB serial, then set `$TARGET`):

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Look for your target listed as `device` (not `unauthorized`). If it says `unauthorized`, look at the panel's screen and tap **Allow**. If the list is empty, recheck your cable and OTG port.

If you turned on **Keep ADB off** for this panel, turn it off on the panel's own settings page first. While the panel is connected to Home Assistant, that setting closes ADB over both the network and USB.

Once the panel answers, run only the reversible command that matches your symptom. On Windows PowerShell, use `.\adb.exe -s $TARGET` and `$VAR = "value"` in place of `adb -s "$TARGET"` and `VAR=value`. None of these commands erase app data:

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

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

## Removing a broken app or standalone WebView update (deletes that app's data)

:::caution
`adb uninstall` **permanently deletes that app's local settings and data**. Try `pm disable-user` above first. Use uninstall only for a broken third-party app or standalone WebView update whose data you do not need to keep. To remove Panel Assistant itself, use **Remove from this panel** in Home Assistant instead (see [Before you remove ha-paneld](/manage/removal-risks/)).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Stage 2: vendor recovery routes

Use these routes only when Stage 1 cannot reach the panel. A factory restore or full image flash erases user data on the panel.

### Setting up Rockchip tools (Rockchip panels only)

Most wall panels below use a Rockchip processor. You only need these tools if ADB cannot reach the panel and you are restoring an official factory firmware image over USB-OTG.

- **Windows**: install Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), then **reboot Windows**. Windows will not bind the Rockchip USB device reliably until you restart. After rebooting, launch `RKDevTool` (`v3.30`) and look for `Found One LOADER Device` (or `Found One MASKROM Device`) in the bottom status bar.
- **macOS and Linux**: install `rkdeveloptool` with `sudo apt install rkdeveloptool` on Debian or Ubuntu, or build it on a Mac as described in [Setting up rkdeveloptool](/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool). Check detection with `rkdeveloptool ld`, which prints `Loader` or `Maskrom` when connected. It can write single partitions but cannot install a full factory image; use `RKDevTool` on Windows for that.

After a firmware restore completes, wait **3 to 5 minutes** for the first Android boot without cutting power. Interrupting power during first boot can re-trigger recovery loops on Sonoff and Smatek boards. Disconnect the computer USB cable before remounting the panel on its wall backbox.

### Per-panel recovery table

| Panel family                                                                                                                                         | Buttons or switches                                                                                                           | Buttonless recovery entry                                                                                                                                                                                                                                                                                                                                                        | Bootloader or factory restore                                                                                                                                                                                                                                                                                                                                       | Critical warnings                                                                                                                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **[Sonoff NSPanel Pro 86P, 120P and Gen2 86](/hardware/panels/sonoff/)**                                                                             | None on the front bezel                                                                                                       | **5 interrupted power cycles** start a factory restore. **This erases the panel:** it goes back to the firmware kept in its recovery partition, often the older version it shipped with, and Panel Assistant and its settings are removed. To start it, switch power off during the boot logo before Android finishes loading, wait 5 seconds and power back on. Repeat 5 times. | If ADB answers: `adb -s "$TARGET" reboot recovery` or `adb -s "$TARGET" reboot loader`. Otherwise, on an 86P or 120P, disconnect mains, connect USB-OTG and follow the [per-panel firmware notes](/hardware/guides/firmware-backup-and-restore/#per-panel-notes). They give no USB recovery tool for the Gen2 86. `rkdeveloptool` is not the route for any of them. | Never erase `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` or `misc` (they hold serials, keys, MAC addresses and Gen2 relay persistence). Never flash Gen 1 MG21 `.gbl` radio files onto a Gen2 MG24 panel.                                                                        |
| **[Smatek S9E](/hardware/panels/smatek/s9e/)**                                                                                                       | Four front function buttons (no Volume/Power recovery combo)                                                                  | **Network ADB (`:5555`) is on at every boot** on both `1.0.2` and `1.1.0`, so try `adb connect "$TARGET"` first. `1.0.2` also keeps the 5-power-cycle recovery trigger; **`1.1.0` removes it**.                                                                                                                                                                                  | If ADB answers: `adb -s "$TARGET" reboot recovery` or `adb -s "$TARGET" reboot loader`. Otherwise disconnect mains and restore a full factory `.img` over USB-OTG with `RKDevTool` on Windows; `rkdeveloptool` cannot install one. The original Smatek download links no longer work, so ask Smatek support for the image for your exact model.                     | Check whether your unit is mains (`100–240 V`) or PoE/DC (`S9PE-NZ`) and disconnect mains before USB-OTG. On `1.1.0`, keep at least 100 MB free on `/data` so `storage_detection.sh` does not trigger an automatic `/data` wipe. Never erase `vendor_storage`, `security`, `trust` or `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T and SMT156](/hardware/panels/electron/wf2489t/)**                                                                | Recessed **pinhole upgrade button**                                                                                           | Hold the pinhole button with a SIM ejector tool or paperclip while plugging USB-OTG into the computer until `RKDevTool` shows `Found One LOADER Device` (or `rkdeveloptool ld` shows `Loader`), then release.                                                                                                                                                                    | From Loader mode, flash the full factory `.img` with `RKDevTool` (`Upgrade Firmware`) on Windows; `rkdeveloptool` cannot install one. If ADB still answers, click **Switch** in `RKDevTool` or run `adb -s "$TARGET" reboot loader`.                                                                                                                                | **Never wipe or format the `updatekey` partition.** It holds factory proximity calibration and microphone DSP licence files. On Windows, reboot after installing `DriverAssitant_v5.1.1`.                                                                                                              |
| **[Sunworld / Portworld YC-SM55P](/hardware/panels/sunworld/yc-sm55p/)**                                                                             | Internal PCB switches (`RECOVERY`, `MASKROM`, `RESET`)                                                                        | **USB ADB and network ADB (`:5555`) are on at boot** on Android 14 `V0.02`, so try Stage 1 first.                                                                                                                                                                                                                                                                                | Disconnect power, open the rear cover and hold the PCB `RECOVERY` switch while powering over USB-OTG for Loader/Recovery (or `MASKROM` for low-level Rockchip rescue).                                                                                                                                                                                              | Android 14 `V0.02` is pure 64-bit (`arm64-v8a` only). A 32-bit APK failing to install is normal and not a brick.                                                                                                                                                                                       |
| **[Tuya TPA10](/hardware/panels/tuya/tpa10/)**                                                                                                       | Four side buttons, an orange microphone switch and a recessed pin-hole (no Volume or Power button; do not press the pin-hole) | Hold the **bottom-right physical button** while powering on from the **wall backplate** for Android Recovery, or while connecting **USB-C power only** (detached from the wall backplate) for Rockchip Loader mode.                                                                                                                                                              | Use `adb -s "$TARGET" reboot recovery` or `adb -s "$TARGET" reboot loader` when ADB answers, or `RKDevTool` / `rkdeveloptool` over USB-C OTG.                                                                                                                                                                                                                       | Never erase `vendor_storage` or mix mismatched `boot`, `dtbo` and `vbmeta` images across hardware revisions. Note that vendor `2.9.604` and `3.x` updates replace the `2.6.8` build; check the [TPA10 page](/hardware/panels/tuya/tpa10/) before accepting vendor updates.                             |
| **[Shelly Wall Display family](/hardware/panels/shelly/)**                                                                                           | None (except four front buttons and a screen power button on the XL)                                                          | If the panel is reachable on the network, use Shelly's on-device reset flow or local HTTP `POST /rpc/Shelly.FactoryReset`. If ADB answers, disable or remove the broken app and re-enable `cloud.shelly.stargate`.                                                                                                                                                               | Shelly does not publish official full Rockchip or MediaTek factory recovery images. V2 / X2i firmware does **not** include the 5-power-cycle recovery trigger.                                                                                                                                                                                                      | **Firmware `2.8.6` and `2.8.7` warning:** `Shelly.UninstallAllUpdates` is removed and a factory reset does **not** downgrade `/system/priv-app` back to `2.8.5`. Never copy `security` or `trust` partitions between units.                                                                            |
| **[Meta Portal family](/hardware/panels/meta/)**                                                                                                     | Physical Volume Up, Volume Down and Power/Mute                                                                                | Recover soft stalls over USB-C ADB (`Settings → Debug → ADB enabled`) or physical reboot.                                                                                                                                                                                                                                                                                        | Locked bootloader; no owner-usable image flashing exists.                                                                                                                                                                                                                                                                                                           | **Do not factory reset a working Meta Portal** unless you have verified Meta's online sign-in servers still activate your account. A factory reset wipes provisioning and traps the panel at online Meta sign-in.                                                                                      |
| **[Lenovo ThinkSmart View](/hardware/panels/lenovo/thinksmart-view/) and [Amazon Echo Show](/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Physical Volume Up and Volume Down                                                                                            | Hold **Volume Up** (or **Volume Down**, depending on the model) at power-on to enter LineageOS Recovery.                                                                                                                                                                                                                                                                         | Choose **Apply update → Apply from ADB** and run `adb -s "$TARGET" sideload lineage.zip` to repair the system without wiping your data.                                                                                                                                                                                                                             | Applies only to units already running owner-prepared LineageOS, not locked stock firmware.                                                                                                                                                                                                             |

If none of these routes works, see [Replace a broken panel](/manage/replace-a-panel/).

## Partition-level backup and restore

If you are planning to back up or restore individual partitions on a supported Rockchip panel that already boots, read [Firmware backup and restore](/hardware/guides/firmware-backup-and-restore/) first. When restoring individual partitions instead of a full factory image, never erase or cross-flash `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` or `updatekey`.
