---
title: Install safety
description: What Panel Assistant checks before it changes a panel, why an interrupted install is safe to run again, and what it backs up before an update.
---

Panel Assistant installs and updates panels from Home Assistant, and it is built so that an install gives the same result whether it runs once or is run again after an interruption. This page sets out what it checks and what it keeps.

## Checked before anything changes

Both installers look at the panel before they change it. The network installer checks what is already on the panel and asks you to confirm the install, and a panel that already runs the panel app is adopted rather than reinstalled. The USB installer does not overwrite a different existing installation: if the exact selected build is already installed, it finishes that build's setup, and if another build is installed, it reconnects that build to Panel Assistant without installing an update.

The release comes from your own Home Assistant. Home Assistant checks it before handing it to the installer, so nothing reaches the panel that Home Assistant has not verified. [Install over USB](/install/install-over-usb/) and [Add a panel](/install/installing-ha-paneld/) describe each route.

## Safe to run again

An install that stops part way can be run again. Over USB, the installer keeps its progress in your browser, checks any step it was interrupted on before doing anything else, and carries on from there rather than starting over. Over the network, adding the panel again with the same address makes Home Assistant check the panel again before it changes anything; if the panel app is already installed, Home Assistant connects it and installs nothing.

When Home Assistant cannot tell how far an install got, it stops rather than guess, and its message says so. [Troubleshooting](/manage/troubleshooting/#a-network-install-stopped-partway) explains each message and what to do next.

<span id="backed-up-before-every-update"></span>

## Backed up before app updates

Before updating the panel app from Home Assistant, Panel Assistant tries to make and check a backup of the panel's settings. If that backup fails, Panel Assistant 1.0 stops the update. Panel Assistant 1.1 stops if the panel stays busy, but in most other cases it goes ahead without a fresh backup and shows a **Pre-update backup failed** notification in Home Assistant. To be certain you have a backup, make one yourself before you start the update.

Panel Assistant 1.0 keeps up to five backups per panel. Panel Assistant 1.1 keeps backups by age and also retains up to five of the most recent pre-update snapshots per panel. After the app update, Panel Assistant checks that the panel came back healthy.

Before a change you are unsure about, and always before removing the app or clearing its data, make a full backup yourself: choose the panel in the Panel Assistant sidebar in Home Assistant, open **Install**, choose **Download backup** under **Backup & restore**, and check that the downloaded backup is not empty. A passphrase creates an encrypted `.hpb` file. If you explicitly choose an unencrypted backup, you get a `.zip` file.

The backup carries settings, durable panel state and the profile catalogue. If **Include Home Assistant Companion login** is available and checked, it also includes that login. Both formats can contain credentials, so store the backup securely. The learned entity catalogue and the proximity and ambient histories are learned again rather than restored. Restore it from **Install**, then **Restore**, on the same page.

## What Panel Assistant leaves alone

Panel Assistant does not reflash or root a panel, and it never touches the panel's firmware. Firmware-level backup and restore on some rooted panels is a separate, manual job, described in [firmware backup and restore](/hardware/guides/firmware-backup-and-restore/). [Updates and recovery](/manage/updates-and-recovery/) covers what can be recovered when something goes wrong.
