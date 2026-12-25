---
title: Updates and recovery
description: Keeping the app on a panel current, and what can be recovered when something goes wrong.
---

## Updating a panel

1. To be certain you have a backup, [make one](#make-a-backup) first.
2. In Home Assistant, open **Settings → System → Updates** and find the panel's update entity.
3. If it offers a newer version, install it. Panel Assistant confirms the panel came back healthy.

On supported panels, the update can also install a compatible System WebView, which draws your dashboard. If that part stays unfinished, use **Try again** in the panel's update [Repair](/home-assistant/repairs/). For other panels, see [updating the system WebView](/hardware/guides/update-the-webview/).

### Automatic updates

Panel Assistant 1.0 updates a panel only when you ask. In Panel Assistant 1.1, open **All panels → Settings** and find **Update panels automatically** under **System**.

- **On:** updating Panel Assistant also installs the matching panel app version on every panel, one at a time. A panel that is off gets it when it comes back.
- **Off:** updates start only when you ask.

It starts on for new installations, and off if you had panels before 1.1.

### Panels that need ADB

Some panels cannot install app updates themselves. Panel Assistant updates those over ADB, Android's debugging connection.

If a panel needs approval, Home Assistant shows a Repair that names it. Follow the Repair and approve the prompt on that panel.

You can [withdraw the approval](/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) later.

### A panel that cannot be updated

If ADB stops working on a panel that needs it, the panel keeps running its current version. Home Assistant shows a Repair naming the panel when it finds this out. In Panel Assistant 1.1, for a connected panel, that is usually after an update fails.

A vendor firmware update, a factory reset or a vendor option that restores the shipped software can switch ADB off. On most panels, turning developer options and USB debugging back on restores updates; see [prepare a panel](/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Use a USB cable if the Repair stays, or if the panel turns network debugging off by itself. Examples are a Meta Portal after a restart and a Shelly Wall Display after a reset.

On a Sonoff NSPanel Pro 120P, USB can erase the panel's apps and settings, so [try the network first](/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. If the panel is wired into the mains, switch off the breaker before you take it off the wall. Keep it off while the panel is connected to a computer.
2. Plug the panel into your computer by USB.
3. Start the USB installer from Home Assistant, as in [install over USB](/install/install-over-usb/#it-starts-inside-home-assistant). You do not need to remove the app first.
4. If the panel asks, tick **Always allow from this computer** and tap **Allow**. Wait until the installer says Panel Assistant can reach the panel again.
5. Install the panel's update from Home Assistant. Its settings and history are kept.

If Home Assistant also shows **Allow updates on …**, the panel has not accepted this Home Assistant yet:

1. Open that Repair. Or go to **Settings**, **Devices and services**, **Panel Assistant**, select **Configure** for the panel and choose **Allow updates**.
2. When the panel asks, tick **Always allow from this computer** and tap **Allow**.

## What an update protects

Before a panel-app update from Home Assistant, Panel Assistant tries to make and check a backup of the panel's settings. If that backup fails:

- **Panel Assistant 1.0** stops the update.
- **Panel Assistant 1.1** stops if the panel stays busy. In most other cases it goes ahead without a fresh backup and shows a **Pre-update backup failed** notification.

See [what the backups contain and how to restore one](/manage/install-safety/#backed-up-before-app-updates).

### Make a backup

Do this before any change you are unsure about.

1. In the Panel Assistant sidebar, choose the panel and open **Install**.
2. Under **Backup & restore**, choose **Download backup**. Enter a passphrase for an encrypted `.hpb` file, or choose an unencrypted `.zip` file, and keep the download.

To use a backup on a different panel, see [Replace a broken panel](/manage/replace-a-panel/).

### If a restore does not complete

In Panel Assistant 1.1, a failed, partial or interrupted restore turns the panel's **REST API** setting on. You can then still reach the panel over your network to try again.

After an interruption, this happens when the app next starts. If the panel cannot save the change, the restore result says so. The app then tries again when it next starts.

To turn it off, open **Configure** on the panel or on its page in the Panel Assistant sidebar. **REST API** is under **System**, in the advanced settings. You cannot change it from a page opened at the panel's address on another device.

## Recovery

- **The dashboard will not load after an update:** see [Troubleshooting](/manage/troubleshooting/).
- **A black screen, frozen launcher or boot loop on a buttonless wall panel:** see [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/).
- **Firmware:** Panel Assistant never touches it. On some rooted panels you can [back up and restore the firmware](/hardware/guides/firmware-backup-and-restore/) by hand.

:::danger
Firmware restore is experimental and has not been tested against a bricked device. Any partition-level work can leave a panel unusable. Read that guide in full before starting.
:::
