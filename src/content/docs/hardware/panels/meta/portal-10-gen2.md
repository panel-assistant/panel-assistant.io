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

The Portal 10" (2nd gen), model **WD50JM**, works as a Home Assistant panel without root. Sign in with Facebook, then [turn on ADB](#enabling-adb), which lets your computer install the app. Then [install over USB](#installing-panel-assistant).

Portal support needs version 1.0 or later of the panel app.

:::caution
**Keep the Meta account signed in, and do not disable Meta's setup app (`com.facebook.alohaapps.devicesetup`).** Without them, the tested Portal lost both the ADB switch and Meta's on-screen factory reset. Only the [hardware reset](#recovery-factory-reset) recovered it, and that erases everything.
:::

## Enabling ADB

You need a computer with Chrome, Edge or another Chromium-based browser, and a USB-C data cable.

1. During Meta's setup, sign in with Facebook. Decline the firmware download if you can, because Meta publishes no way back.
2. On the Portal, open **Settings › Debug**.
3. Tap **ADB Enabled** once. When asked, enter the PIN of the Meta account you signed in with.
4. Connect the Portal to the computer over USB-C.
5. The first time, tap **Allow** on the Portal. With the USB installer, the message appears after you press **Find my panel**.

**ADB Enabled looks the same on and off, and every tap switches it.** To check, start the [USB installer](/install/install-over-usb/) and press **Find my panel**. If the Portal is not in the list, tap **ADB Enabled** once more and check again.

If the panel app is already installed, replace steps 2 and 3. Tap **Launcher** in the app's navigation, open **Developer options** and turn on **USB debugging**.

There is no verified way to turn on network debugging (ADB over your network) without a computer.

## Installing Panel Assistant

1. Start the [USB installer](/install/install-over-usb/) from Home Assistant.
2. When the dashboard setup screen appears on the Portal, [add the panel](/install/installing-ha-paneld/) in Panel Assistant.

The installer makes the panel app the home screen and grants the microphone and camera permissions. It also turns off Meta's screensaver and swipe-up bar.

It also tries to turn off Android's package verifier. If that works, the Portal stops checking that new apps were signed by Meta.

If the dashboard is the wrong size, change **Zoom (%)** in the [built-in renderer](/manage/built-in-renderer/) settings.

## Before you buy

- **You need a Facebook account.** A new one made for the panel is fine. WhatsApp sign-in did not work for us.
- **The account must stay signed in.** Without it, we found no way to turn ADB back on.
- **ADB does not stay on.** It is reported to turn off at every restart, and network debugging was lost whenever we restarted. Normal [updates](#updates) need neither.
- **Meta is winding Portal down.** Its services, and possibly sign-in methods, may stop working.

If you want USB debugging to come back after each restart, turn on **Keep USB ADB on**. It is on the panel's **Configure** page, under advanced **System** settings.

## What works

We tested one retail Portal without root, on firmware `QKQ1.210213.001.3051355900018050` (security patch 2020-08-05). It has since updated to firmware `3051392000021050`, and the app still works on it.

- **Dashboard:** runs smoothly.
- **Camera:** off by default. Turn it on from the **Camera** card in Configure.
- **Voice:** the microphones, wake word and spoken replies work with the [voice assistant](/manage/voice-assistant/).
- **Ambient light:** brightness and colour.
- **Screen off:** the backlight goes fully dark.
- **Waking:** double-tap the screen. Movement nearby also wakes it.

## Current limitations

- **Leave auto sleep off, as it is by default.** The screen can turn off while you are in front of it, then wake again, over and over.
- **The first spoken reply may be silent.** Media volume can start at zero. Set it with the panel's **Media player** entity in Home Assistant.
- **Meta's Settings app hides Android's.** To open Android's, tap **Launcher** in the panel app's navigation, then **Settings**.
- **Before panel app 1.1.0-rc2, the app's on-screen camera indicator cannot be turned off.**

## Updates

Start the update from Home Assistant. If Android's install prompt stays on the Portal's screen, tap **Install**. From version 1.0, updates work after a restart, without root or network debugging.

If the panel app is not allowed to install updates, Home Assistant shows a Repair after the Portal restarts. From 1.1.0-rc2, a Repair also appears if Android's package verifier refuses an update. In both cases:

1. Turn on [ADB](#enabling-adb) and connect the Portal to your computer by USB.
2. Start the USB installer from Home Assistant, as in [a panel that cannot be updated](/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). It turns network debugging back on so the update can run.
3. Start the update again, then check that the Portal still opens the dashboard as its home screen.

## Privacy

A Portal still runs Meta's software. This was not a full audit.

- **Meta's camera analysis runs without the green light.** Its motion and presence detection watches the room all the time through a separate, reduced stream.
- **The green light is on whenever the panel app uses the camera.** The app cannot open Meta's stream.
- **Meta's apps contact Meta.** They uploaded about 3 MB in about 25 minutes after a factory reset. We saw no video upload, but the test was too short to rule it out.
- **Meta logs activity,** including privacy slider use and the camera light.
- **The privacy slider works for the panel app.** Covered, the camera gives the app no images. At the microphone-off position, the voice assistant heard nothing.
- **From 1.0, the app reports the microphone as muted at that position.** We have not checked this in Home Assistant.
- **The panel app's camera stream is available on your local network while the camera is on.** It includes room audio where microphone access is permitted.

## Recovery: factory reset

This erases everything, including the panel app and its settings. It works without Meta's apps, a working screen or ADB. Setting up again needs Meta's sign-in, so do not reset a Portal that works.

1. Unplug power, and **disconnect any USB cable to a computer**.
2. Hold **both volume buttons** and plug power back in. Keep holding until the Portal shows that it is erasing.
3. Go through Meta's setup again, [enable ADB](#enabling-adb) and [install Panel Assistant](#installing-panel-assistant).

If the Portal appears on a computer as a Qualcomm USB device, the reset did not start. Nothing has changed. Start again from step 1.

## Specifications

Also sold as Meta Portal, Facebook Portal, Portal (2nd gen) and Portal 10". Android reports model `Portal`, device `omni`.

|         |                                                                                   |
| ------- | --------------------------------------------------------------------------------- |
| SoC     | Qualcomm **QCS605**, 8 cores                                                      |
| RAM     | About **3 GB**                                                                    |
| Storage | 6.7 GB for apps and data, about 3.9 GB free after setup; no memory card slot      |
| Display | **1280×800** landscape, 10.1 in                                                   |
| Android | 10 (API 29), arm64-v8a                                                            |
| Sensors | Accelerometer and tilt; ambient light with colour. **No proximity sensor**        |
| Camera  | **13 MP**. Apps are offered 1280×720                                              |
| Audio   | Two microphones, one speaker                                                      |
| Privacy | Three-position slider: all on; camera covered; camera covered and microphones off |
| Buttons | Volume only. No power button                                                      |
| Radios  | Wi-Fi, Bluetooth with Bluetooth Low Energy                                        |
| Root    | None. No known bootloader unlock                                                  |

## Firmware

The [firmware catalogue](/hardware/firmware/builds/meta-portal-10-gen2/) lists builds and downloads. The bootloader is locked, so you cannot flash an image. For community research on this firmware, see [CVE-2026-43499](/hardware/panels/meta/#cve-2026-43499-and-community-provisioning); Panel Assistant has not tested it.
