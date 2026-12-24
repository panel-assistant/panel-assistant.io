---
title: Install over USB
description: Getting a brand-new panel running from your browser with a USB cable, before it goes on the wall.
---

The USB route is for a panel that is still in the box, or one whose vendor software makes network access awkward. Plug the panel into the computer you are sitting at and your browser installs the panel app straight down the cable. The panel does not need network ADB. Your browser must stay connected to Home Assistant, which supplies the verified release. Most people use it exactly once, before the panel is mounted.

## It starts inside Home Assistant

The USB installer is started from Home Assistant by an administrator: go to **Settings**, **Devices and services**, **Add integration**, choose **Panel Assistant**, then **Install using USB on this computer**. The **Add panel** link on the Panel Assistant page in the sidebar opens the same choice. Home Assistant checks the release and hands it to the installer, which opens in its own secure window. This is why there is no install button on this site: the page that does the work only accepts a release from your own Home Assistant, so nothing gets onto your panel that Home Assistant has not verified.

## What you need

- The [integration](/home-assistant/custom-integration/) installed, and an administrator account.
- A Chromium-based browser such as Chrome or Edge. Firefox and Safari cannot talk to USB devices.
- A USB cable that carries data, from the panel to the computer running that browser. Not to the Home Assistant server.
- A way to reach the panel's USB port. On a wall panel it can be on the back or inside the case, so check your model's [hardware page](/hardware/) first. If that page does not say where the port is, ask the seller. If the panel is wired into the mains, switch off the breaker before you take it off the wall, and keep it off while the panel is connected to a computer.
- USB debugging turned on in the panel's developer options. If the panel shows an authorisation prompt when you connect, someone at the panel needs to accept it; some panels never ask. The [hardware pages](/hardware/) give the known debugging procedures and identify models whose initial USB access is still unverified.

## What happens

1. Select **Open the USB installer**. On the page that opens, keep the recommended version and press **Continue**. Home Assistant offers the newest compatible versions it can verify. Test versions are marked and are offered when the running integration permits them.
2. The installer opens in a new window and verifies the release. Press **Find my panel** and pick the panel from your browser's list.
3. If the panel asks you to allow USB debugging, tick **Always allow from this computer** and approve it on the panel's screen. Some panels do not ask, and the installer carries straight on.
4. For a new installation, confirm before the app is copied or installed. If the exact selected build is already installed, Continue finishes its setup. If another build of the app is already installed, the installer reconnects it to Panel Assistant by enabling network ADB when needed; it does not install an update.
5. Keep the cable connected and the installer window open until it reports that installation is complete. If the panel is not on Wi-Fi yet, the installer opens Wi-Fi settings on the panel over USB and waits while you connect it there, then carries on into setup in the same tab once the panel gets an address on your network. You can also skip that step and connect Wi-Fi later from the panel’s screen. When the computer is on the same network, the installer opens the panel’s setup wizard automatically; if it asks you to finish on the panel’s screen or says the panel is signed in to another Home Assistant, follow the instructions it shows.

If the panel is not in your browser's list, check that USB debugging is on, then try another cable: some cables power the panel but carry no data. On Windows, a missing USB driver can also keep the panel off the list; Mac and Linux computers do not normally need one.

If the cable comes out part way, plug it back in and wait for the panel to start. If the error message asks you to retry, press **Try again** and then **Find my panel**. If the installer window was closed, reopen it from Home Assistant in the same browser and choose the same version. The USB installer can resume saved progress for the same panel and release if its checks pass. Follow the on-screen instructions if it stops.

## Afterwards

The panel is now running the app. If you skipped joining Wi-Fi during the install, use **Network settings** on the panel’s screen (or the panel’s own Settings app) to join your network: its setup wizard and its connection to Home Assistant both need it. If the panel does not appear in Home Assistant once its setup is finished, go to **Settings**, **Devices and services**, **Add integration**, choose **Panel Assistant**, then **Add a panel on your network**, and enter the panel's address. The USB installer does not update a panel that already has the app; for that see [Updates and recovery](/manage/updates-and-recovery/).
