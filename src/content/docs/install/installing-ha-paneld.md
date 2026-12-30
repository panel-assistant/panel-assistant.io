---
title: Add a panel
description: Adding a panel from Home Assistant, over the network or over a USB cable.
---

Replacing a broken panel? Read [Replace a broken panel](/manage/replace-a-panel/) first.

First, [prepare the panel](/install/prepare-a-panel/). On a new Sonoff NSPanel Pro, also open the built-in eWeLink app on the panel at least once.

If the panel is still in the box, or its vendor software makes network access awkward, [install over USB](/install/install-over-usb/).

## Over the network

1. In Home Assistant, go to **Settings**, **Devices and services**, and add **Panel Assistant**.
2. Enter the panel's address. Your router's list of connected devices shows it.
3. If the panel asks to allow debugging, tick **Always allow from this computer** and tap **Allow**.
4. Confirm the install in Home Assistant.
5. Finish the setup wizard on the panel's screen, or scan its QR code to finish from a phone. You name the panel and choose its dashboard.

Home Assistant then adds the panel as a device.

If Panel Assistant says the panel still runs the old app, [replace that first](/home-assistant/repairs/#old-app-needs-090). If the install stops partway, see [Troubleshooting](/manage/troubleshooting/#a-network-install-stopped-partway).

Next, [connect the panel](/home-assistant/connect-a-panel/) to use its hardware in Home Assistant.

## What setup changes

### On the panel

Panel Assistant makes its changes only during an install or update, or a Repair you confirm to finish one. From version 1.1, updates can be [automatic](/manage/updates-and-recovery/#automatic-updates).

A setting you change back stays that way until the next update. The accessibility service, and network debugging on rooted panels, are exceptions, described below.

- **Home screen.** Each install or update makes the app the panel's home screen, unless you chose another dashboard app.
- **Permissions.** A permission you turned off is left off. The app gets:
  - the camera and microphone, where the panel has them; the [camera stream](/reference/security/#what-the-panel-opens) is off by default
  - notifications, on Android 13 or later
  - the rights to modify system settings, display over other apps, install its own updates and change secure settings
- **Voice assistant.** On many panels with a microphone, it starts on and listens for a wake word. To stop it, turn off [**Voice assistant**](/manage/voice-assistant/#turn-it-on) on the **Voice** card of the panel's **Configure** page.
- **Network debugging.** Panel Assistant updates the app over ADB on port 5555, and a fresh USB install tries to turn it on. On some panels it does not stay on after a restart.
  - From panel app 1.0.5, a rooted panel leaves network debugging as its firmware has it.
  - On supported rooted panels, you can turn on **Keep ADB off** in the panel's own settings. It closes the port while the panel is connected to Home Assistant. Panel Assistant then works over the app's own connection.
- **Device administrator.** Where Android's screen lock can turn the screen off, the app may get permission to lock it.
- **Accessibility service.** The app turns it on at every start, and usually within seconds if you turn it off. It is used to:
  - send hardware button presses to Home Assistant
  - show Back and Recents on panels without navigation keys
  - take screenshots (on Android 11 or later) and taps from the panel page, on panels without root access
  - choose itself when Android asks which app is the home screen
  - press Install when Android asks to confirm the app's own update
  - close Meta's overlay request at startup and set the device name, on a Meta Portal
- **Browser engine.** On supported panels that need it, Android's WebView, which draws your dashboard, may be updated. If that fails, you can [still finish setup](/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Display and text size.** Set once, on models that need it.
- **Screen timeout.** Set to the longest on first start. To stop this, turn off **Prevent idle dim** in the app's settings.
- **Boot chime.** On a rooted panel, the first start mutes the ring and notification volumes. To stop this, turn off **Silence boot chime**.
- **Meta Portal.**
  - Meta's screensaver is turned off.
  - Meta's control centre stops drawing its swipe-up bar over other apps.
  - Panel Assistant tries to turn off Android's package verifier so the app can update itself. If that works, the Portal stops checking that new apps were signed by Meta before installing them.
- **Shelly Wall Display.** Shelly's launcher stops drawing its corner overlay over other apps.

Home Assistant also acts on its own:

- After a rooted panel restarts, it starts the app's root helper again if that has stopped.
- If Shelly's firmware stops the app on a Wall Display X2i, it reopens it by pressing Home over network debugging.

Before you undo setup, read [Before you remove ha-paneld](/manage/removal-risks/). Removal deletes the app and its settings. Some panels are left with no way back to Android Settings.

Then open the panel's **Configure** menu in Home Assistant and choose **Remove from this panel**. It tries to put back the home screen, display and text size, and vendor settings it changed.

Removal does not turn off network debugging. From 1.1.0-rc2, it also undoes a browser engine update installed with panel app 1.1.0-rc2 or later. Any other stays.

### On your network and online

- **Devices that announce themselves.** Any Android device announcing network debugging is offered as a panel. So is any Shelly Wall Display that announces itself.
- **Panels other apps know.** Opening Add panel looks for panels known to Fully Kiosk, Shelly, ESPHome or the Companion app. It briefly checks their network debugging and app ports.
- **Background check.** From version 1.1, that check also runs at least 15 minutes after Home Assistant starts, unless it stays busy. Panels it finds appear under Discovered.
  - To stop it, open **All panels**, **Settings** in the sidebar. Under _Panels other apps know_, turn off _Look for them after Home Assistant starts_.
- **Online.**
  - The USB installer page loads from install.panel-assistant.io.
  - Home Assistant checks panel-assistant.io, or GitHub if that fails, for app releases every six hours.
  - WebView updates download from panel-assistant.io.
