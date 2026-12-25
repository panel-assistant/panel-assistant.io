---
title: Prepare the panel
description: Turn on debugging before you add a panel, and check that its WebView can show your dashboard.
---

Check your panel's [hardware page](/hardware/) first. Steps depend on model and firmware.

## 1. Developer options and debugging are on

1. On most panels, open **Settings**, then **About**. Tap **Build number** seven times until the panel says you are a developer.
2. In Settings, open **Developer options**.
3. To install with a cable (the [USB route](/install/install-over-usb/)), turn on **USB debugging**. To install over your network, turn on **network ADB on TCP port 5555**.
4. If the panel asks you to authorise the connection, you can only accept on its own screen. Tick **Always allow from this computer**, then tap **Allow**. This lets Home Assistant install and update the panel's app.

Some vendors hide or rename these settings. Some Sonoff NSPanel Pro firmware first needs [the eWeLink phone app, or a computer with adb](/hardware/panels/sonoff/#gaining-adb-and-root-access).

Your model's hardware page says whether it has a network ADB switch. If it has none, use the USB route. If the page says USB access is also unverified, ask the supplier for instructions before you install.

Android's paired Wireless debugging is a different connection method and is not supported by this installer.

You do not need root access to install, or a fixed address. Panel Assistant follows a panel whose address changes.

### Withdraw the approval

The panel remembers the approval, even if you remove the app. Newer Android versions can drop it after seven days without use. If Home Assistant needs it again, it asks you.

To withdraw it on most panels, open **Developer options** and select **Revoke USB debugging authorizations**. This withdraws the approval of every computer.

## 2. The system WebView is current

The system WebView draws your dashboard. An old one can leave it blank or partly drawn. The setup wizard warns you if it is too old.

Both the network and USB installers can request a verified compatible update on supported panels. If it does not finish, you can still complete setup, but the dashboard may not display. To retry, open the panel's update Repair in Home Assistant and choose **Try again**.

If the update cannot install, follow [Updating the system WebView](/hardware/guides/update-the-webview/).

## Before you root or reflash a panel

Panel Assistant does not root or reflash panels. If you do it by hand, some changes cannot be undone. First read [firmware backup and restore](/hardware/guides/firmware-backup-and-restore/) and [what can be backed up](/manage/updates-and-recovery/).
