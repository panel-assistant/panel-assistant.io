---
title: Shelly Wall Display X2i
description: Set up the Shelly Wall Display X2i with Panel Assistant, and check what works on this 6.9 inch Android 11 panel.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6.9 in, 1440 × 720
support: Full
root: 'No root needed; setup requires USB debugging, whose unlock depends on firmware'
webview_ships_with: 'Chromium 131.0.6778.200 on firmware 2.5.4'
webview_can_reach: 'Chromium 131 — vendor only as measured before firmware 2.8.5; no newer Shelly-signed provider was available. 2.8.5 adds an owner-selectable WebView; its providers have not been verified on this X2i. Chromium 131 no longer receives upstream Chromium security fixes'
released: '2025-12 (est.)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
---

:::danger[Hold firmware at 2.8.5 or earlier]
**Do not upgrade your X2i to firmware 2.8.6 or later yet.** Versions 2.8.6 and 2.8.7 make Shelly's launcher, its own home screen app, replace Panel Assistant as the home screen. You cannot roll them back from Settings, and the X2i refuses downgrades.

See the [firmware advisory](/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

## Install Panel Assistant

1. [Unlock developer mode](#unlocking-developer-mode) and turn on USB debugging. On a desk, the USB cable in step 2 can power the panel, so you do not need mains power.
2. Connect the panel to your computer with a **USB-A to USB-C** cable that carries data. A USB-C to USB-C cable does not work.
3. Run the [USB installer](/install/install-over-usb/) from Home Assistant. If the panel asks you to accept a key from the computer, accept it.
4. Join Wi-Fi when the installer opens Wi-Fi settings on the panel. If it does not, or you skip this, use **Network settings** on the panel later.
5. If the panel asks you to choose a home app, follow the instruction on screen.
6. Make the hand movements that setup asks for. They teach the panel to notice when someone is near.

If the installer cannot find the panel, [try another cable](/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

From version 1.0, Panel Assistant sets the display and text size. It also switches off the small Shelly control that sits over every app.

To open Shelly's own app, show the navigation bar and leave **Launcher app** on **Configure** on its automatic choice. Then open **Launcher** and select Shelly's app if it is listed.

## Unlocking developer mode

This hidden unlock worked on earlier firmware, including 2.5.4. An [owner reports that it no longer works on 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Open **Settings → General → About Device**.
2. Tap the **values** at the right of these two rows, in the order below. Keep a steady pace, because the screen returns to the home view after a few seconds without a tap.

   > **FW Version:**, **Hardware Revision:**, **FW Version:**, **FW Version:**, **Hardware Revision:**, **FW Version:**, **Hardware Revision:**, **Hardware Revision:**

   ![The X2i's About Device screen. A Hardware Information card lists serial number, device ID, numeric device ID and hardware revision, with the first three values blanked out in this capture; a Software Information card below it lists FW Version, FW Date, WebView and WebView Version. In the Hardware Revision row of the upper card and the FW Version row of the lower one, the value on the right has a solid outline and the label on the left has a dashed outline. Below the cards sit a crash reports switch and a Check for update button.](../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. If nothing opens, repeat the same sequence on the two **labels**, shown with dashed outlines.
4. Turn on USB debugging in **Developer options**, now in Settings.

If the unlock does not work, ask Shelly for the developer-mode procedure for your exact model and firmware. We know no way to turn on network ADB without a computer, so the first installation needs USB.

## Screen off and waking

From Panel Assistant 1.0, the panel app can switch the backlight fully off without root. To wake it:

- **Touch:** touch the screen once.
- **Approach:** wave or walk up to the panel. This needs the hand movements from setup.
- **Home Assistant:** turn the screen on yourself or from an automation.

From 1.1.0-rc2, if Shelly's password protection is on, the panel uses Android's screen timeout or screen lock instead. If neither works, it can only dim the screen.

With a Shelly password set, a simulated tap did not wake our panel. We have not tested a real touch. Home Assistant turned the screen back on after we removed the password.

## Relays

From panel app 1.0.1, Panel Assistant can switch the relays in the power base without root. Switching worked on the X2i we tested. The controls appear in Home Assistant when the panel's profile and firmware support them.

- **The relays do not work while the panel runs on USB power.** They need mains power through the power base.
- A Shelly firmware update can block relay control.
- From 1.1.0-rc2, a push-button switch on the SW terminal turns Relay 1 on or off, even without Home Assistant. On Shelly firmware 2.8.6 or newer, it works only while the screen is on. You cannot turn this off.

## What this panel does not have

- **Recents:** the firmware has no task switcher.
- **Hardware:** no camera, temperature or humidity sensor, or physical buttons.
- **Root:** the stock firmware offers no supported way to get it. Rebooting from the panel app needs root.

Screenshots and remote taps can work without root through the Accessibility service. Remote taps also depend on your security settings.

The community root method changes the boot partition, and we have no verified image to restore it. Never write the `security` or `trust` partition from another unit. Read the [Shelly notes on firmware backup](/hardware/guides/firmware-backup-and-restore/#per-panel-notes) before you copy any partition.

## Firmware, and why the shipped version matters

These results come from one X2i, which shipped with 2.5.4.

| Firmware               | What we found on that panel                                                                                                                                                      |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.4                  | No device owner or device administrator                                                                                                                                          |
| 2.7.4                  | Shelly's launcher takes Android's "device owner" role and can no longer be disabled. It did not restrict other apps. Panel Assistant stayed the home screen and kept running     |
| 2.8.2                  | An app update through Home Assistant kept the settings and home screen                                                                                                           |
| 2.8.3                  | A new installation over the network completed. App updates through Home Assistant were not tested on this version                                                                |
| 2.8.2 and 2.8.3        | Settings restore, brightness after a restart, and screen off (with no Shelly password set) worked. A restore skips the settings for silencing the boot chime and for network ADB |
| 2.8.4 and 2.8.5        | Partly tested; see the [family page](/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                |
| 2.8.5 security package | This separate download, not the standard 2.8.5 update, made the panel ask for the computer's key to be accepted on screen                                                        |

On 2.8.2 and 2.8.3, we have not tested waking by a real finger, or measured the proximity and light sensors.

Firmware 2.8.0 to 2.8.5 has **Uninstall all updates**, which returns Shelly's app to its shipped version. **If your panel shipped with firmware older than 2.6.2, this also resets it to factory defaults.** We have not verified that Panel Assistant survives it.

Save separate Panel Assistant and Shelly settings backups first. Neither is a complete Android backup. Then read the [recovery notes](/hardware/panels/shelly/#returning-to-the-shipped-version).

## Specifications

Firmware codename **Jenna**, on the **WallDisplayV2** update track. It can use Shelly's built-in AppStore.

|            |                                                                                                                                                                                                                                                                  |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | RK3326-S per Shelly's specification; the chip reports the RK3326 family, four Cortex-A35                                                                                                                                                                         |
| Display    | **1440×720**, 6.9 in, 240 dpi                                                                                                                                                                                                                                    |
| Android    | 11 (API 30), arm64-v8a, `user` build                                                                                                                                                                                                                             |
| WebView    | Chromium **131.0.6778.200** as shipped on 2.5.4, above Panel Assistant's minimum. Vendor only before 2.8.5. Firmware 2.8.5 added a selectable WebView, which has not been verified on this X2i. Chromium 131 no longer receives upstream Chromium security fixes |
| Sensors    | Proximity and ambient light (Sensortek STK3A5x); neither needs a permission                                                                                                                                                                                      |
| Microphone | Built in; voice works close to the panel, but pickup across a room is weak                                                                                                                                                                                       |
| Speaker    | Built in                                                                                                                                                                                                                                                         |
| Relay      | Interchangeable base: 1 output as standard, optional 2-output base                                                                                                                                                                                               |
| Released   | Around 22 December 2025 in Europe (est.; [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                               |

Source: [Shelly Wall Display X2i knowledge base](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
