---
title: Updates and recovery
description: Keeping the app on a panel current, and what can be recovered when something goes wrong.
---

## Updating a panel

**From Home Assistant.** Each panel has an update entity. When a newer version is published the entity offers it, and installing is a button press; Panel Assistant installs the update and confirms the panel came back healthy. This is the route to use. The [release notes](/release-notes/) say what changed in each version.

In Panel Assistant 1.1, **Update panels automatically** on the **System** card under **All panels → Settings** decides who starts an update. While it is on, updating Panel Assistant also installs the matching panel app on every panel, one at a time, and a panel that is off gets it when it comes back. It starts on for a new installation, and off if you already had panels before 1.1. With it off, and in Panel Assistant 1.0, an update starts only when you ask for it.

The panel app does not install scheduled updates. Install panel-app updates through Home Assistant. The panel's **Install** tab no longer offers a separate app version picker.

A panel-app update started from Home Assistant can also install a verified compatible System WebView on supported panels. If the browser-engine stage remains unfinished, use the update Repair's **Try again** action. It checks existing work before requesting another attempt; there is no scheduled retry. Other panels still need the Play Store, vendor firmware or the manual route described in [updating the system WebView](/hardware/guides/update-the-webview/).

From panel app 1.0.5, a supported rooted panel leaves network ADB as its firmware has it, and its owner can turn on Keep ADB off on the panel's own settings page to keep it off; Panel Assistant manages the panel through its authenticated app connection either way. App updates and supported maintenance use that connection and the panel's privileged installer. The local recovery service can reopen network ADB if the app connection stops being renewed or recovery requires it.

### Panels that need ADB

When you install an update from Home Assistant, Panel Assistant uses ADB automatically for panels that cannot install the update themselves. If the panel accepts the connection without an on-screen tap, your original consent to install Panel Assistant also covers creating and storing an ADB key for future updates. If the panel requires approval on its screen, Home Assistant raises a Repair that names the panel and starts authorization. Follow the Repair to approve the prompt on that panel. The approval lets Home Assistant install and update the app, and the panel remembers it; [prepare a panel](/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) says how to withdraw it.

### A panel that cannot be updated

Some panels can only be updated over ADB, because they have no way to install an app themselves. On those, ADB is not a convenience: it is the whole update path, and if it stops working the panel keeps running normally while quietly staying on the version it has. Home Assistant shows a Repair naming the panel when it finds this out. In Panel Assistant 1.1, for a panel that is connected to Home Assistant, that is usually when an update is tried and fails, so the update may still be offered until then.

The usual cause is a change made on the panel rather than in Home Assistant. A vendor firmware update, a factory reset, or a vendor option that restores the shipped software can all switch Android's developer options back off, and that takes ADB with it. Nothing warns you at the time, because from the panel's point of view nothing is wrong.

Turning developer options and USB debugging back on restores the update path on most panels, and the steps are the same ones used when first preparing that panel: see [prepare a panel](/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Panels differ in how those settings are reached, and some vendors hide them behind a sequence of taps on an About screen.

If the Repair stays, or the panel switches network debugging off by itself, such as a Meta Portal after a restart or a Shelly Wall Display after a reset, plug the panel into your computer by USB and start the USB installer from Home Assistant, as in [install over USB](/install/install-over-usb/#it-starts-inside-home-assistant). Nothing has to be removed first: on a panel that already has the app the installer installs nothing. If the panel asks, tick **Always allow from this computer** and tap **Allow**; the installer then turns network debugging back on and says Panel Assistant can reach the panel again. Home Assistant offers the panel's update from there, and the update keeps its settings and history.

If Home Assistant also shows **Allow updates on …** for the panel, it can be reached but has not accepted this Home Assistant yet. Open that Repair, or go to **Settings**, **Devices and services**, **Panel Assistant**, select **Configure** for the panel and choose **Allow updates**, then, when the panel asks, tick **Always allow from this computer** and tap **Allow**.

## What an update protects

Panel Assistant checks the panel before it changes anything. Before updating the panel app from Home Assistant, it tries to make and check a backup of the panel's settings. If that backup fails, Panel Assistant 1.0 stops the update. Panel Assistant 1.1 stops if the panel stays busy, but in most other cases it goes ahead without a fresh backup and shows a **Pre-update backup failed** notification in Home Assistant. To be certain you have a backup, make one yourself before you start the update.

Panel Assistant 1.0 keeps up to five backups per panel. Panel Assistant 1.1 keeps backups by age and also retains up to five of the most recent pre-update snapshots per panel.

Before a change you are unsure about, make a backup yourself: choose the panel in the Panel Assistant sidebar in Home Assistant, open **Install**, choose **Download backup** under **Backup & restore**, and keep the downloaded file. A passphrase creates an encrypted `.hpb` file. If you explicitly choose an unencrypted backup, you get a `.zip` file. To use a backup on a different panel, see [Replace a broken panel](/manage/replace-a-panel/).

In Panel Assistant 1.1, a restore that does not complete turns the panel's **REST API** setting on, so the panel stays reachable over your network while you check the restore result and try again. This covers a restore that fails, one that applies only part of the backup, and one that is interrupted, where the panel app turns the setting on when it next starts. If the panel cannot save the change, the restore result says so and the panel app tries again when it next starts. A restore that completes keeps your current REST API setting.

To turn **REST API** off again, open **Configure** on the panel itself, or choose the panel in the Panel Assistant sidebar in Home Assistant and open **Configure** there. The setting is under **System**, among the advanced settings. You cannot change it from a page opened at the panel's address on another device.

## Recovery

A dashboard that will not load after an update is usually the system WebView or the dashboard itself, and the panel has its own [startup and recovery](/manage/built-in-renderer/#startup-and-recovery) behaviour for that. [Troubleshooting](/manage/troubleshooting/) covers the usual causes.

If a buttonless wall panel is stuck on a black screen, a frozen launcher or a boot loop, start with [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/), which covers safety checks, non-destructive recovery and each panel's vendor recovery route.

Recovery below the app is a different matter. Panel Assistant never touches a panel's firmware, but some rooted panels can have their firmware partitions backed up and restored by hand, and that is documented in [firmware backup and restore](/hardware/guides/firmware-backup-and-restore/).

:::danger
Firmware restore is experimental and has not been tested against a bricked device. Treat partition-level work on a panel as something that can leave it unusable, and read that document in full before starting.
:::
