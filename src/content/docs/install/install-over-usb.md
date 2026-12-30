---
title: Install over USB
description: Install the panel app from your browser with a USB cable, before the panel goes on the wall.
---

Install the panel app from your browser with a USB cable. You do not need to turn on network debugging (ADB) on the panel.

If the panel is wired into the mains, switch off the breaker before you take it off the wall. Keep it off while the panel is connected to a computer.

On a Sonoff NSPanel Pro 120P, USB can erase the panel's apps and settings, so [try the network first](/hardware/panels/sonoff/#gaining-adb-and-root-access).

## What you need

- The [Panel Assistant integration](/home-assistant/custom-integration/) and a Home Assistant administrator account.
- Chrome, Edge or another Chromium-based browser. Firefox and Safari do not work.
- A USB cable that carries data. Some cables only supply power.
- [**USB debugging** turned on](/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) in the panel's developer options.
- Access to the USB port, which can be inside the case. Check your model's [hardware page](/hardware/) or ask the seller. If that page says USB access is unverified, ask the supplier for instructions before you install.

## It starts inside Home Assistant

1. If the panel is wired into the mains, check the breaker is off. Connect the panel to the computer running your browser, not to the Home Assistant server.
2. In Home Assistant, go to **Settings**, **Devices and services**, **Add integration** and choose **Panel Assistant**.
3. Choose **Install using USB on this computer**, then **Open the USB installer**.
4. Keep the recommended version and press **Continue**.
5. A new window opens. Keep it open, the cable connected and Home Assistant reachable until it reports that installation is complete.
6. Press **Find my panel** and pick the panel from the list.
7. If the panel asks to allow USB debugging, tick **Always allow from this computer** and approve it.
8. Confirm the installation when asked.
9. If the panel is not on Wi-Fi, choose your network in the installer. If the installer opens the panel's Wi-Fi settings instead, join there. You can skip this and join later, but setup needs it.

When the computer and the panel are on the same network, the installer opens the panel's setup wizard automatically. If the installer stops or says the panel is signed in to another Home Assistant, follow its instructions. If it asks, finish setup on the panel's screen.

## If something goes wrong

- **The panel is not in the list:** check that USB debugging is on, then try another cable. Press **Find my panel** again.
  - On Windows, a missing USB driver can also keep the panel off the list. Mac and Linux computers do not normally need one.
- **The cable came out:** plug it back in and wait for the panel to start. If asked to retry, press **Try again**, then **Find my panel**.
- **The installer window closed:** reopen it from Home Assistant in the same browser and choose the same version. If its checks pass, it resumes the saved progress.

## Afterwards

If you skipped Wi-Fi, open **Network settings** on the panel's screen, or the panel's own Settings app. Join your network there.

If the panel does not appear in Home Assistant after setup, choose **Add integration** and **Panel Assistant** again. Then choose **Add a panel on your network** and enter the [panel's address](/install/installing-ha-paneld/#over-the-network).

The USB installer can run again on a panel that has the app, but does not update it. To update, see [Updates and recovery](/manage/updates-and-recovery/).
