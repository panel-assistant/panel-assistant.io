---
title: Prepare the panel
description: What a panel needs before Panel Assistant can install on it, and the WebView update that decides whether the first dashboard looks right.
---

One thing needs to be true before you add a panel, and a second decides whether the first dashboard looks right. The route depends on your model and firmware.

## 1. Developer options and debugging are on

The installer talks to the panel through Android's debugging interface, which vendors may disable or restrict. On most panels you switch it on in the panel's own Settings, and nothing needs installing on your computer: open **Settings**, then **About**, and tap **Build number** seven times until the panel says you are a developer; **Developer options** then appears in Settings. Some vendors hide or rename this, and the [hardware pages](/hardware/) give the known steps and mark procedures that are unverified. Some Sonoff NSPanel Pro firmware needs the eWeLink phone app, or a computer with adb, first; [its hardware page](/hardware/panels/sonoff/#gaining-adb-and-root-access) gives the steps.

In developer options, turn on **USB debugging** for the [USB route](/install/install-over-usb/), or **network ADB on TCP port 5555** for the network route. Not every panel has a network ADB switch; the hardware page for your model says whether it does, and if it has none, use the USB route once USB debugging is available. If USB access is also unverified, ask the supplier for instructions for your model and firmware before choosing either installer.

Root access is a separate matter, and Panel Assistant does not need it to install. Android's paired Wireless debugging feature is a different connection method and is not supported by this installer.

If the panel asks you to authorise the connection, someone has to accept that prompt on the panel's own screen; it cannot be accepted remotely. Tick **Always allow from this computer**, then tap **Allow**. This lets Home Assistant install and update the panel's app.

The panel remembers the approval, even if you remove the app, until you withdraw it. Newer Android versions can also drop it after seven days without use. To withdraw it on most panels, open **Developer options** and select **Revoke USB debugging authorizations**. This withdraws the approval of every computer the panel has allowed. If Home Assistant needs the approval again, it asks you.

The panel does not need a fixed address: Panel Assistant follows a panel whose address changes.

## 2. The system WebView is current

The dashboard is drawn by the panel's system WebView, also called its browser engine. An old WebView can leave a dashboard blank or partly drawn.

Both the network and USB installers can request a verified compatible browser-engine update on supported panels. If that update cannot finish, setup and pairing remain available. An unfinished attempt can be continued from the panel's update Repair in Home Assistant: choose **Try again**. It checks existing work before requesting another attempt; failed updates are not retried on a schedule.

The setup wizard warns when the built-in browser engine is too old. You can finish setup and pairing, but the dashboard may still fail to display. If the panel cannot install the update, follow [Updating the system WebView](/hardware/guides/update-the-webview/).

## Before you change anything irreversible

Panel Assistant itself does not reflash or root anything. Some panels can be rooted or reflashed by hand, and some of that is recoverable and some of it is not. If you are going down that route, read [firmware backup and restore](/hardware/guides/firmware-backup-and-restore/) first, and see [Updates and recovery](/manage/updates-and-recovery/) for what can be backed up and what cannot.
