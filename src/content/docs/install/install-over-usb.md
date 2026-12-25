---
title: Install over USB
description: Install the panel app from your browser with a USB cable, before the panel goes on the wall.
---

Install the panel app from your browser with a USB cable. The panel does not need network ADB.

If the panel is wired into the mains, switch off the breaker before you take it off the wall. Keep it off while the panel is connected to a computer.

## What you need

- The [Panel Assistant integration](/home-assistant/custom-integration/) and a Home Assistant administrator account.
- Chrome, Edge or another Chromium-based browser. Firefox and Safari do not work.
- A USB data cable.
- [**USB debugging** turned on](/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) in the panel's developer options.
- Access to the USB port, which can be inside the case. Check your model's [hardware page](/hardware/) or ask the seller. Initial USB access is unverified on some models.

## It starts inside Home Assistant

1. Connect the panel to the computer running your browser, not to the Home Assistant server.
2. In Home Assistant, go to **Settings**, **Devices and services**, **Add integration** and choose **Panel Assistant**.
3. Choose **Install using USB on this computer**, then **Open the USB installer**.
4. Keep the recommended version and press **Continue**.
5. In the new window, press **Find my panel** and pick the panel from the list.
6. If the panel asks to allow USB debugging, tick **Always allow from this computer** and approve it.
7. Confirm the installation when asked.
8. If the installer opens the panel's Wi-Fi settings, join your network there or skip this for now.
9. Until the installer reports that installation is complete, keep the cable connected, its window open and Home Assistant reachable.

When the computer is on the same network, the panel's setup wizard opens automatically. If the installer stops or says the panel is signed in to another Home Assistant, follow its instructions. If it asks, finish setup on the panel's screen.

## If something goes wrong

- **The panel is not in the list:** check USB debugging, then try another cable. Windows may also need a USB driver.
- **The cable came out:** plug it back in and wait for the panel to start. If asked to retry, press **Try again**, then **Find my panel**.
- **The installer window closed:** reopen it from Home Assistant in the same browser and choose the same version.

## Afterwards

If you skipped Wi-Fi, open **Network settings** on the panel and join your network. Setup needs it.

If the panel does not appear in Home Assistant after setup, choose **Add integration** and **Panel Assistant** again. Then choose **Add a panel on your network** and enter the panel's address.

The USB installer does not update a panel that already has the app. See [Updates and recovery](/manage/updates-and-recovery/).
