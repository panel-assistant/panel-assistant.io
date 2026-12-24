---
title: Shelly Wall Display X2i
description: Hardware facts for the Shelly Wall Display X2i, a 6.9 inch RK3326-S panel on Android 11, codename Jenna, measured on a physical unit.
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
**Do not upgrade your Shelly Wall Display X2i to firmware 2.8.6 or 2.8.7 until qualified.** Firmware 2.8.6 (and 2.8.7) removes the per-model device-owner skip guard and adds an `ACTION_PREFERRED_ACTIVITY_CHANGED` watchdog that unconditionally re-pins Shelly's Stargate launcher as Device Owner persistent preferred HOME whenever Stargate's main activity runs or the HOME app changes. Firmware 2.8.6 also removes **Uninstall all updates**, so an upgrade cannot be rolled back from Settings. See the [family firmware advisory](/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**This is the one Shelly Wall Display that has been examined on real hardware.** Historical measurements come from a single retail unit on factory firmware 2.5.4 and then 2.7.4. Selected operations have since been checked on 2.8.2, 2.8.3, 2.8.4 and 2.8.5 during development of the 1.0 release; the [firmware section](#firmware-and-why-the-shipped-version-matters) records their limits. The specification table mixes those measurements with Shelly's own product data. What the X2i taught us about Shelly's firmware also shapes the [X1i](/hardware/panels/shelly/wall-display-x1i/) and [XL](/hardware/panels/shelly/wall-display-xl/) support, as the [family page](/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) explains; the hardware details here belong to the X2i alone.
:::

The Wall Display X2i, firmware codename **Jenna**, is a 6.9 in 1440×720 panel on a Rockchip RK3326 (four Cortex-A35), Android 11, arm64-v8a. Shelly's specification names the RK3326-S variant; the chip itself reports only the RK3326 family, which is consistent with that. It is on the modern **WallDisplayV2** OTA track alongside the X1i, XL, Maverick and Dayna, and has access to the built-in AppStore.

Panel Assistant runs on it as an ordinary Android app. **The measured setup and everyday controls work without root**: installing, granting its own permissions, the sensors, brightness, taking over the home screen and switching the screen fully off and waking it again. The [2.8.2 development checks](#firmware-and-why-the-shipped-version-matters) cover only the operations listed there. Root would still buy a few privileged extras, listed under [What this firmware does not have](#what-this-firmware-does-not-have). That makes the X2i the least restrictive Shelly Wall Display documented here and the only one with a confirmed installation path.

## Also sold as

Shelly Wall Display X2i, firmware codename Jenna.

|            |                                                                                                                                                                                                                                                                                                                 |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | RK3326-S per Shelly's specification; the chip reports the RK3326 family, four Cortex-A35                                                                                                                                                                                                                        |
| Display    | **1440×720**, 6.9 in, 240 dpi                                                                                                                                                                                                                                                                                   |
| Android    | 11 (API 30), arm64-v8a, `user` build                                                                                                                                                                                                                                                                            |
| WebView    | Chromium **131.0.6778.200** as shipped, above Panel Assistant's minimum; vendor only before 2.8.5, with no newer Shelly-signed provider; the selectable WebView implementations Shelly introduced in 2.8.5 have not been verified on this X2i. Chromium 131 no longer receives upstream Chromium security fixes |
| Sensors    | Proximity and ambient light, both ordinary Android sensors needing no permission; **no temperature or humidity sensor**                                                                                                                                                                                         |
| Microphone | Built in; the wake word and voice commands work close to the panel, and pickup across a room is weak                                                                                                                                                                                                            |
| Speaker    | Built in                                                                                                                                                                                                                                                                                                        |
| Relay      | Interchangeable base: 1 output as standard, optional 2-output base. Confirmed switching without root; direct Panel Assistant control is available from panel app 1.0.1; see [Relays](#relays)                                                                                                                   |
| Root       | None needed. Setup uses USB debugging; see the firmware-dependent [developer-mode unlock](#unlocking-developer-mode)                                                                                                                                                                                            |
| Released   | About December 2025 (est.); Shelly quietly released the X2i in Europe around 22 December 2025 ([launch coverage, Notebookcheck, December 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                        |

## Unlocking developer mode

The hidden unlock below was confirmed on an X2i running earlier firmware, including 2.5.4. Its availability depends on firmware: an [owner report on 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) says the About Device sequence no longer opens developer mode. That report does not establish permanent removal or the behaviour of every model. If it is unavailable, ask Shelly for the supported developer-mode procedure for your exact model and firmware before attempting installation.

On the confirmed firmware, open **Settings → General → About Device** and tap the **values** at the right of these two rows, in this order:

> **FW Version:**, **Hardware Revision:**, **FW Version:**, **FW Version:**, **Hardware Revision:**, **FW Version:**, **Hardware Revision:**, **Hardware Revision:**

![The X2i's About Device screen. A Hardware Information card lists serial number, device ID, numeric device ID and hardware revision, with the first three values blanked out in this capture; a Software Information card below it lists FW Version, FW Date, WebView and WebView Version. In the Hardware Revision row of the upper card and the FW Version row of the lower one, the value on the right has a solid outline and the label on the left has a dashed outline. Below the cards sit a crash reports switch and a Check for update button.](../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Tap the two values with solid outlines. If nothing opens, repeat the same sequence on the two labels with dashed outlines.** We have unlocked one X2i that responded only to the values and another that responded only to the labels. Both ran firmware 2.5.4, and we do not know why they differ.

The card headings "Hardware Information" and "Software Information" do nothing. Correct tap targets do not guarantee that the unlock is available on your firmware.

The screen returns to the home view after a few seconds of inactivity, so tap at a steady pace rather than pausing to check between taps.

On the measured earlier firmware, Developer options and USB debugging then appeared in Settings. A USB-A to USB-C cable connected the panel to adb, with **no authorisation prompt to accept on the screen**. Those observations do not establish the same setup behaviour on later firmware.

There is no known way to turn on network ADB on the X2i without a computer, so, once USB debugging is available, install it over USB with the [browser installer](/install/install-over-usb/).

:::caution
A USB-C to USB-C cable does **not** power or enumerate the panel. The USB port is wired for legacy host power, so a USB-C source never raises its supply. Use a USB-A to USB-C cable, as Shelly's own documentation specifies. That cable also powers the panel, so it can be set up on a desk without mains. Where the port sits on the case is not recorded here.

**Cable type is not the whole story, and this is the one that wastes an afternoon.** A cable that powers this panel perfectly well may still not carry data, and the screen lights either way. It took five cables here. See [Connecting a panel to a computer](/hardware/panels/shelly/#connecting-a-panel-to-a-computer) on the family page.

Note also that **the relay terminals are inert while the panel runs on USB power**. Relay behaviour can only be checked with the panel on mains through its power base.
:::

## Installing Panel Assistant

The [browser installer](/install/install-over-usb/) completed against a factory unit over USB with no root: it sideloaded the app and granted every permission it needs, including accessibility, write-settings and overlay access. From there, Panel Assistant 1.0 finishes setting the X2i up for you:

- **It grants the one extra permission full screen-off needs.** Shelly's firmware keeps the screen on while the panel is powered, and the app needs permission to lift that while the screen is off and restore it afterwards. Panel Assistant grants it at setup and again after every update.
- **It sets the display size and text size** that suit this screen, so the dashboard and the panel's own pages are the right scale from the first boot.
- **It switches off Shelly's corner overlay**, the small Shelly control that the firmware otherwise draws over every app, so the dashboard is clean. With the navigation bar shown and its launcher set to **Auto**, open **Launcher** and select Shelly's app if it appears in the app drawer, as it did on the measured X2i.
- **It walks you through proximity setup.** A few hand movements in front of the panel teach it what near and clear look like, which is what lets a wave wake the screen.

Two setup details are worth knowing before you start:

- **Wi-Fi is joined on the panel during the install.** A boxed panel has no network yet. Once the app is installed, the USB installer opens Wi-Fi settings on the X2i over the cable, waits while you connect it there, and then continues straight into setup in the same browser tab. If you skip that step, you can join Wi-Fi later from **Network settings** on the panel's screen.
- **Setup tries to make Panel Assistant the home app and checks the result.** Follow any remaining chooser instruction if needed. Setting it as the home app works without root, and it holds home reliably afterwards. Shelly's return-to-home watchdog does not take it back.

## Screen off and waking

From Panel Assistant **1.0**, the panel app switches the X2i's backlight fully off through Shelly's local Stargate API without root, while Android stays awake. The first wake gesture is consumed so it does not also operate the dashboard. Earlier releases could only dim the screen.

**If Shelly’s password protection is enabled**, its screen API requires Digest authentication. If the local API cannot switch the screen off, the panel app tries Android’s screen timeout, then device-admin screen lock if available. If neither works, it can dim the screen instead. Home Assistant can request screen-on after Android sleep. In the [firmware check](#firmware-and-why-the-shipped-version-matters), the screen came back after Shelly’s password protection was removed.

The wake controls are:

- **Touch.** A single touch wakes the panel; no double-tap is needed.
- **A wave or an approach.** Panel Assistant watches the proximity sensor and wakes the panel when someone comes near. This requires proximity calibration through setup.
- **Home Assistant.** Turn the panel's screen on manually or from an automation.

Proximity calibration also lets the panel stay awake while someone remains nearby. These capabilities were established in the earlier measurements; the [2.8.2 development checks](#firmware-and-why-the-shipped-version-matters) cover injected wake and Home Assistant recovery, with physical touch and proximity checks still outstanding. The X2i has no physical button or lock screen to get past after waking.

## Sensors

Proximity and ambient light are both exposed through the standard Android sensor API and need no permission. Panel Assistant reported reading proximity through its raw Sensortek route rather than the Android sensor, which its own diagnostics name as `driver_raw16`, and reports it as a ranged signal rather than a near or far flag. Either way it reads them as an ordinary app, with no privilege involved. The proximity sensor is registered as a wake-up sensor, and it keeps reporting while the screen is fully off, which is what makes waking on a wave possible. Both parts are Sensortek STK3A5x devices on the same I²C address.

The X2i has **no physical buttons**. The XL's F1–F4 front-button map does not apply to this model.

The X2i has **no temperature or humidity sensor**, so no room-climate readings are available from the panel itself.

## Relays

The X2i's power base exposes `/sys/class/strelay/relay1` and `relay2`, with world-readable and world-writable permissions. Unprivileged writes audibly switched the contacts on the measured unit. **Direct Panel Assistant relay control is available from panel app 1.0.1**, using these files as an ordinary app when the selected profile declares the route and the running app can read and write it. This does not establish relay control on every Shelly model.

Two conditions apply to this measured route:

- Relays are inert while the panel is powered over USB. They need mains through the power base.
- The measured firmware is permissive. A firmware update that enforces a policy denying access can block the app even if the file permissions look unchanged.

The relay controls appear in Home Assistant when the panel's profile and running firmware support them.

## What this firmware does not have

- **No Recents at all.** The firmware ignores the Recents key, and Android's accessibility Recents action does nothing either, each tested with an ordinary app and with Settings in front. The reason is below both of them: the system logs that the recents task directory does not exist, so no route can produce a task switcher. Panel Assistant offers Back and Home on this panel, and no Recents control.
- **No camera.** The firmware declares camera features that no hardware backs, and Android enumerates no camera. Nothing declares a camera in the profile either, so Panel Assistant correctly offers none here.
- **No root.** There is no `su` or supported way to become root from the stock shell. Setting the panel up and using it day to day does not need root, and Panel Assistant installs and updates the app on this panel without it. Rebooting from the panel app still needs root. The navigation bar can open Shelly’s interface on the measured firmware as described under [Installing Panel Assistant](#installing-panel-assistant). Android 11 or newer can also provide screenshots and taps through the enabled Accessibility service without root. Remote taps remain subject to security settings. The onboard relays are covered above.

## Firmware, and why the shipped version matters

The unit examined here arrived factory-fresh on **2.5.4** and was later updated to **2.7.4**, **2.8.2** and **2.8.3**; the checks below are from those versions. It was later checked on 2.8.4 and 2.8.5, recorded on the [family page](/hardware/panels/shelly/#firmware-versions-that-affect-third-party-apps). The observed 2.7.4 update changed device ownership without interrupting Panel Assistant:

- On 2.5.4 there is **no device owner and no device administrator at all**.
- **2.7.4 installs Shelly's launcher as the device owner.** On the unit examined here that took nothing from Panel Assistant: it stayed the home screen, kept running and stayed online in Home Assistant, and the device owner imposes no restrictions on other apps. From 2.7.4, Shelly's launcher is a protected package and cannot be disabled; factory 2.5.4 behaved differently, so do not rely on it.
- **2.8.3 keeps the same device owner, still with no restrictions.** Its ownership files are unchanged from 2.7.4, and Shelly's launcher does not stop other apps from being installed, using adb or running an accessibility service. On **2026-10-15** a fresh install of a Panel Assistant 1.0 preview build through Home Assistant's network route completed on 2.8.3, and the panel went on to show its Home Assistant dashboard.
- **The 2.8.5 security package**, a separate download from the standard 2.8.5 update, turned on adb key authorisation on the X2i tested: adb then asked for the key to be accepted on the screen. This does not describe the standard package, older firmware or other models.

As checked on **2026-10-12**, both firmware tracks offer **stable 2.8.3**, build `20261012-141904/2.8.3-48174502c`, with no beta offered. On **2026-10-13**, one X2i running **2.8.3**, build `20261012-141904/2.8.3-48174502c`, was checked with a signed build during development of Panel Assistant **1.0**. The vendor firmware update preserved the app settings, home-screen selection and Home Assistant connection. The measured operations below were also checked on 2.8.2, build `20261008-101206/2.8.2-7bb488885`:

- **Settings restore:** 84 supported settings restored, with boot-chime suppression and network ADB explicitly unavailable and skipped. No restore failure or rollback failure was reported. An actual restore was checked on 2.8.3 after the vendor update.
- **Updating through Panel Assistant, on 2.8.2 only:** a normal in-place update completed through Home Assistant, with Android's Install confirmation accepted. The app kept its settings and remained the home screen, and Home Assistant reported it healthy afterwards. No reboot, reset or uninstall was needed. This route has not been qualified on 2.8.3.
- **Startup and reboot brightness:** the requested brightness survived startup and reboot. After API screen-off and an injected wake, brightness held at 5 and 30 seconds; when brightness commands overlapped, the newest command won. The first injected gesture was consumed rather than opening the dashboard menu beneath it.
- **Screen control:** API screen-off worked with Shelly authentication disabled. With password protection enabled, Android sleep provided the fallback and Home Assistant screen-on recovered the panel after password protection was removed. An injected tap did not wake the sleeping panel in that test; physical touch wake with password protection remains unqualified.

These tests cover those operations only; the screen-control fixes shipped in 1.0. They do not establish full compatibility with either firmware. Real-finger touch and paired near/far proximity and ambient-light measurements remain to be qualified. The proximity driver was healthy, but still required calibration. Include your firmware version when reporting a problem after an update.

Between **2.8.0** and **2.8.5**, modern models offered **Uninstall all updates** to return to their shipped vendor-app version; **firmware 2.8.6 removes this option** and adds an unconditional Device Owner HOME lockdown across all WallDisplayV2 models (`X2i`, `X1i`, `U1`, `D1` and `XL`, retained in 2.8.7; Gen 1 `WallDisplay` compiles a no-op `DeviceAdminBridge` stub). Hold your X2i at **2.8.5 or earlier** until 2.8.6+ is qualified. This unit's shipped 2.5.4 is older than 2.6.2, so Shelly says that operation also resets factory defaults. Keep separate Panel Assistant and Shelly settings backups first; neither is a complete Android restore image. Preservation of Panel Assistant through the operation has not been verified. See the [family recovery notes](/hardware/panels/shelly/#returning-to-the-shipped-version) for the exact limits.

See the [Wall Display family page](/hardware/panels/shelly/) for the OTA endpoints on the `WallDisplayV2` track and the firmware version history.

## Lower-level access

For completeness, and not because Panel Assistant needs any of it:

- `adb reboot loader` puts the panel into Rockchip loader mode, where the partition table reads out cleanly. **32 MiB readback trap:** reads at or beyond absolute LBA `65536` (`32.0 MiB`) silently return `0xCC` filler while still reporting exit 0 — truncating `boot` after 7 MiB and corrupting `recovery`, `super`, `stback` and `userdata` dumps — so this route cannot produce trustworthy full-partition images. Check magic bytes rather than trusting an exit status, and never write `security` or `trust` across units.
- Maskrom mode refuses an unsigned loader: the boot ROM enforces a signature.
- The bootloader reports itself as secure and locked. The community root approach changes the running boot partition, and there is no verified recovery image for restoring that partition on the unit examined here. Panel Assistant uses no such modification.

## Source

[Shelly Wall Display X2i knowledge base](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
