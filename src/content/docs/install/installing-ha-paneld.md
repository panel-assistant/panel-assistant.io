---
title: Add a panel
description: Adding a panel from Home Assistant, over the network or over a USB cable.
---

Adding a panel is done from Home Assistant, with no command line. There are two routes, and both end with the panel appearing as a device.

Whichever you take, work through [Prepare the panel](/install/prepare-a-panel/) first.

On a new Sonoff NSPanel Pro, open the built-in eWeLink app on the panel at least once before starting either installer.

## Over the network

For a panel that is already on your network. Go to **Settings**, **Devices and services**, add **Panel Assistant**, and give it the panel's address, which your router's list of connected devices shows. The integration checks what is on the panel, asks you to approve a debugging prompt on the panel's own screen if required, asks you to confirm the install, installs the panel app, starts it, waits while you finish the panel's own setup wizard, and only then creates the device. If the panel is already running the app, it adopts it instead, which is quicker. If Panel Assistant says the panel still runs the old app, [replace that first](/home-assistant/repairs/#old-app-needs-090). Replacing a broken panel? Read [Replace a broken panel](/manage/replace-a-panel/) first.

## Over USB

For a panel that is still in the box, or whose vendor software makes network access awkward. Plug it into your laptop and install from your browser over the USB cable. Your browser stays connected to Home Assistant, which supplies the verified release; the panel does not need network ADB. Start it from **Settings**, **Devices and services**, **Add integration**, **Panel Assistant**, **Install using USB on this computer**; it needs a Chromium-based browser. See [Install over USB](/install/install-over-usb/).

Either installer can also request a verified compatible browser-engine update on supported panels. An update that cannot finish does not prevent setup or pairing; see [Prepare the panel](/install/prepare-a-panel/) for recovery.

## What the installer protects

Both routes check the panel before changing anything. The network route adopts an existing app rather than reinstalling it. USB does not overwrite a different existing installation; if the exact selected build is already installed, it finishes that build's setup. The USB installer can resume saved progress for the same panel and release if its checks pass. For backups before an app update, see [Updates and recovery](/manage/updates-and-recovery/).

## What setup changes

### On the panel

Panel Assistant makes these changes only during an install or update you start, or when you confirm the Repairs issue that finishes one. Home Assistant's regular check of the panel, a reconnect or a restart never makes them again, except to finish an install you started, so a setting you change back on the panel stays as you left it until the next update. The exceptions are the accessibility service and network debugging on rooted panels, described below.

- **Home screen.** The app becomes the panel's home screen, and each install or update sets it again.
- **Permissions.** The camera and microphone where the panel has them, notifications on Android 13 or later, and the rights to modify system settings, display over other apps, install its own updates and change secure settings. A permission you turned off is left off. On many panels with a microphone, the voice assistant starts on and listens for a wake word. If you do not want that, turn off **Voice assistant** on the **Voice** card of the panel's **Configure** page; see [Voice assistant](/manage/voice-assistant/#turn-it-on).
- **Network debugging.** Panel Assistant updates the app over network debugging (ADB on port 5555). A fresh USB install tries to turn it on. Whether network debugging stays on after a restart depends on the panel’s firmware and how it was enabled. From panel app 1.0.5, a rooted panel leaves network debugging as its firmware has it. Turning on the panel's own **Keep ADB off** setting (off by default) closes the port once the panel connects to Home Assistant and keeps it closed, because Panel Assistant works over the app's own connection.
- **Device administrator.** After setup, Panel Assistant can give the panel app permission to lock the screen. The app needs this permission only if the panel can use Android's screen lock to turn off the screen, even as a fallback.
- **Accessibility service.** Turned on, and turned back on each time the app starts. If it is turned off while the app is running, the app usually turns it back on within seconds. The app uses it to:
  - send hardware button presses to Home Assistant
  - show Back and Recents on panels without navigation keys
  - take screenshots (on Android 11 or later) and taps from the panel page on panels without root access
  - choose itself when Android asks which app is the home screen
  - press Install when Android asks to confirm the app's own update
  - on a Meta Portal, close Meta's overlay request at startup and set the device name
- **Browser engine.** On panels that need it, an install or update can update Android's WebView, the engine that draws your dashboard, as described above.
- **Display and text size.** Set once, on models that need it.
- **Meta Portal.** Meta's screensaver is turned off, Meta's control centre stops drawing its swipe-up bar over other apps, and Android's package verifier is turned off so the app can update itself. That last one is a security change: the Portal stops checking that new apps were signed by Meta before installing them.
- **Shelly Wall Display.** Shelly's launcher stops drawing its corner overlay over other apps.

Two things run on their own. After a rooted panel restarts, Home Assistant starts the app's root helper again if it has stopped; the helper looks after network debugging. If Shelly's firmware stops the app on a Wall Display X2i, Home Assistant checks the panel over network debugging and presses Home once to bring the app back. It does not do this on other Shelly models.

On its first start, the app also sets Android's screen timeout to its longest so the firmware does not dim the screen. You can turn this off in the app's settings with **Prevent idle dim**. On a rooted panel, the app also mutes the ring and notification volumes, which silences the boot chime; to turn that off, use **Silence boot chime**. Without root, Android does not let the app finish this change, so the chime may still sound, and the setting is not shown.

To undo setup, choose **Remove from this panel** in Panel Assistant's options for the panel. It puts back the home screen, display and text size, and vendor settings it changed; network debugging and the updated browser engine stay as they are.

### On your network and online

- **Devices that announce themselves.** Any Android device that announces network debugging is offered as a panel you can install onto. So is a Shelly Wall Display that announces itself on your network, even with network debugging off.
- **Panels other apps know.** Panels that Fully Kiosk, Shelly, ESPHome or the Companion app already know are looked for when you open Add panel, which briefly checks their network debugging and app ports.
  - From version 1.1, Panel Assistant also makes this check by itself in the background, once each time Home Assistant starts. This is on by default; to turn it off, use _Look for them after Home Assistant starts_ (sidebar, **All panels**, **Settings**, under _Panels other apps know_). The background check runs:
    - at least 15 minutes after Home Assistant has started, and only once it is not busy; if it stays busy for an hour after that, the check is skipped until Home Assistant next starts
    - four devices at a time, for at most seven seconds each
    - never contacting an address you have already added
    - showing each panel it finds under Discovered, and stopping when Home Assistant stops or you turn the setting off
- **Online.** The USB installer page loads from install.panel-assistant.io, and every six hours Home Assistant checks panel-assistant.io, or GitHub if that list is unavailable, for new releases of the panel app. WebView updates download from panel-assistant.io.

## After it is installed

Next you finish in the panel's own setup wizard, where you name the panel and choose its dashboard. Once that is done, Home Assistant adds the panel as a device with a status sensor and diagnostics, and it appears on the Panel Assistant page in the sidebar. Until setup is finished, the panel's own screen shows a QR code and a **Set up** button, so you can also finish from a phone or on the panel itself. To change the dashboard later, open the panel's device page in Home Assistant and select **Visit**. If you open the panel's address directly, use its reported HTTP port; the default is 8888.

Continue with [Connect a panel](/home-assistant/connect-a-panel/).
