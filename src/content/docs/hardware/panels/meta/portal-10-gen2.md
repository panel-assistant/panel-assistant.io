---
title: Meta Portal 10" (2nd gen)
description: Hardware facts and buying advice for the Meta Portal 10 inch (2nd gen), model WD50JM, a Qualcomm QCS605 smart display on Android 10, measured on a physical unit running Panel Assistant without root.
vendor: Meta
model: Portal 10" (2nd gen), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10.1 in, 1280 × 800
support: Preliminary
root: No root; Meta's ADB switch is enough for setup
webview_ships_with: 'Meta WebView, Chromium 131.0.6778.39 on firmware 3051355900018050'
webview_can_reach: 'Chromium 138 — vendor only: Meta updated its WebView to 16.0.1 in November 2026; no other provider is accepted. This major no longer receives Chromium security fixes'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2nd gen)
  order: 1
---

:::note
**The stock Panel Assistant setup and behaviour on this page were measured on one retail Portal 10" (2nd gen)** on Meta's firmware `QKQ1.210213.001.3051355900018050` (Android 10, security patch 2020-08-05), running Panel Assistant with no root. Portal support needs version 1.0 or later of the panel app. Nothing here has been checked on another Portal model; see the [Meta Portal family page](/hardware/panels/meta/) for how the others are handled.
:::

The Portal 10" (2nd gen), model **WD50JM**, is a 10.1 in landscape smart display on a Qualcomm QCS605 with about 3 GB of RAM, a 13 MP camera with its own camera light, two microphones, a speaker and a physical privacy slider. Meta's [ADB switch](#enabling-adb) is all Panel Assistant needs: the panel app installs over USB, recognises the Portal and loads its own hardware profile, and the dashboard, camera, microphone, wake word, spoken replies, light sensor and a real screen-off all work without root.

It is a good panel with an unusual set of conditions attached, most of them Meta's. The ones that matter before you spend money are in [Before you buy](#before-you-buy).

:::tip
The most-needed facts: **keep the Meta account signed in**, because the ADB switch is behind its PIN. **The ADB switch looks the same on and off**, so check your computer to see which state it is in. **ADB may be off again after a restart**, and network debugging never survives one, but the panel app can still install its own updates without either. To factory reset, hold **both volume buttons while plugging in power, with no computer connected by USB**.
:::

## Also sold as

Meta Portal, Facebook Portal, Portal (2nd gen), Portal 10", model WD50JM. Android reports model `Portal`, device and board `omni`, product `omni_prod`, manufacturer and brand `Facebook`, hardware platform `atlas`.

|            |                                                                                                                                                                                                      |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Qualcomm **QCS605**, 8 cores                                                                                                                                                                         |
| RAM        | About **3 GB** (Android reports 2.85 GB)                                                                                                                                                             |
| Storage    | 6.7 GB for apps and data, about 3.9 GB free after setup; no memory card slot                                                                                                                         |
| Display    | **1280×800** landscape, 10.1 in, **about 149 ppi**, at Android's 160 dpi base density. FocalTech touch controller with double-tap to wake                                                            |
| Android    | 10 (API 29), production `user` build, SELinux enforcing; arm64-v8a                                                                                                                                   |
| WebView    | Meta's own WebView, Chromium **131** at the factory and **138** after Meta's November 2026 update; vendor only, no other provider is accepted. This major no longer receives Chromium security fixes |
| Sensors    | **Accelerometer** and tilt; **ambient light with colour**. **No proximity sensor**                                                                                                                   |
| Camera     | **13 MP** sensor at the top left of the bezel, with a **green camera light** beside it. Apps such as the panel app are offered 1280×720                                                              |
| Audio      | **Two microphones**, one speaker                                                                                                                                                                     |
| Privacy    | **Three-position slider**: camera on and microphones on; camera covered; camera covered and microphones off                                                                                          |
| Buttons    | Volume up and volume down. No power button                                                                                                                                                           |
| Radios     | Wi-Fi, Bluetooth with **Bluetooth Low Energy**                                                                                                                                                       |
| Connectors | **USB-C**, used for ADB                                                                                                                                                                              |
| Root       | None. No `su`, no known bootloader unlock. ADB comes from Meta's own Debug setting                                                                                                                   |
| Released   | 2019 (announced September, on sale October)                                                                                                                                                          |

## Before you buy

None of these is a reason not to buy a Portal, but each one is easier to know in advance.

- **You need a Facebook account.** Meta's setup will not reach Settings without a sign-in. It offers Facebook or WhatsApp; the WhatsApp QR code never appeared for us, and Facebook sign-in worked. A new account made for the panel is fine.
- **The account has to stay signed in.** Turning ADB on asks for the PIN of the Meta account created during setup. With no account signed in, we found no way to turn ADB back on, and Meta's on-screen factory reset stopped working too; only the [hardware reset](#recovery-factory-reset) brought the Portal back. Do not remove the account, and do not disable Meta's setup app.
- **ADB does not stay on.** Meta's ADB setting is reported to switch itself off at every restart, and network debugging was lost at every restart we tried. [Updates](#updates) to the panel app do not normally need either one. If you want USB debugging to come back after a restart, turn on **Keep USB ADB on** in the advanced **System** settings on the panel's **Configure** page. It is off by default.
- **Decline the firmware download during setup if you can.** Meta's setup offers to download an update. We declined it, so everything on this page was tested on the firmware build named at the top. Whether a later Meta firmware changes ADB access is not known, and Meta publishes no way to go back.
- **Meta is winding Portal down.** Meta stopped selling Portals in 2022 and has withdrawn features since. Expect more of Meta's own services, and possibly sign-in methods, to stop working. The panel app does not rely on any of them.
- **A computer with a Chromium-based browser and a USB-C data cable** are needed to install, as on any panel installed [over USB](/install/install-over-usb/).

## Enabling ADB

Meta documents the procedure for every Portal ([Meta, Portal setup for Android apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)):

1. On the Portal, open **Settings › Debug**. If the panel app is already installed, the **Settings** tile in its launcher opens Android's own settings, which have no **Debug** page. Use the launcher's **Developer options** tile instead, turn on **USB debugging** there, and go to step 3.
2. Tap **ADB Enabled**, and enter the Meta account PIN when asked.
3. Connect the Portal to the computer over USB-C.
4. The first time, tap **Allow** on the Portal to trust the computer.

:::caution
**The ADB Enabled item looks exactly the same whether ADB is on or off, and every tap switches it.** Meta's settings do not tell you its state. Once the panel app is installed and running, it shows **USB debugging: on** or **USB debugging: off** at the top of the screen for a few seconds each time the switch changes. Before that, the only proof is on the computer: the Portal appearing in the browser's USB device list, or in `adb devices`. If it is not there, tap the item once more and check again rather than tapping several times.
:::

There is no verified way to enable network ADB on TCP port 5555 without a computer. Use the USB route above first; enabling Meta’s ADB switch alone is not a verified network-install route. The USB installer prepares network debugging for later updates. No root is needed.

## Installing Panel Assistant

Install the panel app from Home Assistant with the [USB installer](/install/install-over-usb/), with the Portal connected to your computer by USB-C and ADB switched on as above. Panel Assistant is required: it is how the app is installed, connected and updated. On the tested Portal the installer completed normally, the app came up on the dashboard setup screen, and on first start it selected the Portal 10" (2nd gen) profile on its own.

For a Portal, Panel Assistant also prepares the panel during installation: it makes the panel app the home screen, grants the microphone permission, and turns off Meta's screensaver and Meta's swipe-up bar, none of which can be changed from Meta's own Settings app. It grants the camera permission too, but the camera stays off until you turn it on. The Portal asks for the permission on its screen only if it is missing when you turn the camera on.

One setting is yours to choose: **dashboard zoom**. At the Portal's native density the dashboard draws larger than on other landscape panels. The panel's profile sets **Zoom (%)** to **85** by default, which keeps Android's own screens sharp; change it in the [built-in renderer](/manage/built-in-renderer/) settings if you prefer another size.

Then [add the panel](/install/installing-ha-paneld/) in Panel Assistant as usual.

## What works

- **The dashboard**, smoothly, in Meta's own WebView (Chromium 131, and 138 since Meta's November 2026 update).
- **Camera.** Off by default, like on every panel, and turned on from the **Camera** card in Configure. It then serves a 1280×720 stream and still images to Home Assistant, and the Portal's green camera light comes on while it is in use.
- **Microphones, wake word and spoken replies.** The wake word was recognised and Home Assistant's voice pipeline answered through the Portal's speaker. See [voice assistant](/manage/voice-assistant/).
- **Ambient light**, including colour, as a normal Android sensor, for adaptive brightness and Home Assistant.
- **A real screen-off without root.** The panel app switches the screen off through Android's own sleep timeout, so the backlight goes fully dark rather than to its lowest level. Lowering the brightness to zero is not enough on a Portal: the picture stays visible. If the timeout does not take, the app first tries Android's device-admin screen lock. It dims the screen if neither method works.
- **Waking**: a double tap on the screen wakes it, and so does Meta's own motion detection when someone moves nearby.
- **The Launcher button** in the panel app's navigation goes to the app's own launcher. The profile tells it to skip Meta's launcher, which is a clock face rather than an app list.

## Current limitations

- **Auto sleep is off by default, and we recommend leaving it off.** The Portal has no proximity sensor, so the panel app cannot tell whether someone is in front of it. Sleeping after a period without touch turned the screen off under a person sitting at the panel, and Meta's motion detection then woke it again, over and over. That motion detection wakes on any movement, including someone walking past, occasionally woke the screen with nobody in the room, and is not readable by other apps, so the panel app cannot use it as a presence signal. You can still switch the screen off and on from Home Assistant.
- **Two camera indicators.** The panel app draws its own camera-on indicator at the top centre of the screen, while the Portal's lens and green camera light are at the top left. The on-screen indicator is redundant here and cannot be turned off.
- **Meta's volume slider does not change media volume**, which is the volume spoken replies and announcements use. Media volume can start at zero, which makes the first reply silent. Set it with the volume control of the panel's **Media player** entity in Home Assistant.
- **Android's settings are hidden behind Meta's.** Meta puts its own reduced Settings app in front of Android's, but Android's is still there. To open it, tap **Launcher** in the panel app's navigation, then **Settings**. The same launcher has a **Developer options** tile if Android offers that screen. Panel Assistant sets what the panel app needs during installation.

:::danger
**Do not disable Meta's setup app (`com.facebook.alohaapps.devicesetup`) or remove the Meta account.** With the account removed and that app disabled, the tested Portal lost both the ADB switch and Meta's on-screen factory reset, and only the [hardware reset](#recovery-factory-reset) recovered it. Leave Meta's account, settings and setup apps alone.
:::

## Updates

From version 1.0, the panel app can install its own updates without root and without network debugging, so updates keep working after a restart. Start the update from Home Assistant. The panel app can confirm Android's install prompt itself; if the prompt stays on the Portal's screen, tap **Install**.

Panel Assistant still needs network debugging if the panel app is not allowed to install updates. The Portal switches network debugging off at every restart, including after a power cut. The panel then keeps working on the version it has, and Home Assistant shows a Repair, as described in [Updates and recovery](/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

To let Panel Assistant update it again, switch [ADB](#enabling-adb) on, plug the Portal into your computer by USB and start the USB installer from Home Assistant, as described in [a panel that cannot be updated](/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). The installer installs nothing on a Portal that already has the app; it turns network debugging back on so Panel Assistant can update it. After the update, check that the Portal still opens the dashboard as its [home screen](#installing-panel-assistant).

## Privacy

A Portal remains a Meta device with Meta's software on it, and the panel app does not change that. What follows is what we measured on the tested unit, not a full audit.

**Meta's software.** In about 25 minutes after a factory reset, all of Meta's apps together uploaded about 3 MB, and Meta's camera analysis and presence services each sent less than 0.05 MB. Continuous video upload would be far larger, so no video upload was seen in that window; that is a short test, and it does not rule out occasional uploads. Several Meta services keep connections open to Meta's servers, and Meta's system software logs analytics events, including each use of the privacy slider and the state of the camera light.

**Meta's camera analysis does not light the green light.** Meta's own motion and presence detection watches the room through a separate, reduced camera stream that runs continuously without switching the camera light on. The green light reports only the camera stream that other apps use. The panel app cannot open Meta's analysis stream, so whenever the panel app uses the camera, the green light is on.

**The privacy slider works for the panel app.** With the slider at the camera position, Android reports the camera as unavailable and the panel app's camera stops delivering images. At the microphone-off position the panel app's voice assistant heard nothing.

From 1.0 the panel app also follows Meta's privacy event alongside Android's mute state, and reports the microphone as muted while the slider is at the microphone-off position. On the tested unit this was right at all three slider positions, and when the app started with the microphone already off. That test read the panel app itself, not Home Assistant.

**The panel app.** The camera is off until enabled. While enabled, its stream is available to clients on your local network, with room audio where microphone access is permitted. Assist and the Home Assistant entities use your own Home Assistant connection.

## Recovery: factory reset

The Portal's hardware reset works without Meta's apps, a working screen or ADB:

1. Unplug power, and **disconnect any USB cable to a computer**.
2. Hold **both volume buttons** and plug power back in, keeping them held until the Portal shows that it is erasing.

The reset erases everything, including the panel app and its settings. Afterwards, go through Meta's setup again, [enable ADB](#enabling-adb) and [install Panel Assistant](#installing-panel-assistant).

:::caution
**With a USB cable to a computer attached, the same button combination does not reset the Portal.** It starts Qualcomm's emergency download mode instead, which appears on the computer as a Qualcomm USB device. Nothing is changed in that mode. Unplug power to leave it, disconnect the USB cable, and try again.
:::

## Firmware

Community research reports this model on `omni`, firmware `3051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

See the [Portal 10" (2nd gen) firmware catalogue](/hardware/firmware/builds/meta-portal-10-gen2/) for indexed builds, original Meta download URLs and Internet Archive copies.

## Source

[Meta for Developers: Portal setup for Android apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): the ADB procedure and the supported model list.
