---
title: Install safety
description: How to back up a panel, what is backed up before an update, and why an interrupted install is safe to run again.
---

<span id="backed-up-before-every-update"></span>

## Backed up before app updates

Always make a full backup before removing the app or clearing its data. Make one before an app update too, because the automatic backup can fail.

1. In Home Assistant, choose the panel in the Panel Assistant sidebar.
2. Open **Install**. Under **Backup & restore**, choose **Download backup**.
3. Set a passphrase to get an encrypted `.hpb` file. An unencrypted backup is a `.zip` file.
4. Check that the downloaded file is not empty, and store it securely. Both formats can contain credentials.

To restore it, open **Install**, then **Restore**.

The backup holds settings, durable panel state and the profile catalogue. It also holds the Home Assistant Companion login if **Include Home Assistant Companion login** is available and checked. After a restore, the panel learns its entity catalogue and its proximity and ambient histories again.

Panel Assistant tries to back up settings before each app update from Home Assistant. If that backup fails:

- **Panel Assistant 1.0** stops the update. It keeps up to five backups per panel.
- **Panel Assistant 1.1** stops if the panel stays busy. In most other cases it updates without a fresh backup and shows a **Pre-update backup failed** notification. It keeps backups by age, plus up to five of the most recent pre-update snapshots per panel.

## If an install stops part way

If Home Assistant cannot tell how far an install got, it stops and says so. [Find your message in Troubleshooting](/manage/troubleshooting/#a-network-install-stopped-partway) before you try again.

Otherwise, run it again:

- **Over USB:** the installer keeps its progress in your browser. It checks the interrupted step, then carries on.
- **Over the network:** add the panel again with the same address.

## If the panel app is already installed

- **Over the network:** Home Assistant connects the panel and installs nothing.
- **Over USB:** the installer finishes setup if the exact selected build is installed. It reconnects any other build without updating it.

## What Panel Assistant leaves alone

Panel Assistant never roots a panel or changes its firmware. On some rooted panels you can [back up the firmware yourself](/hardware/guides/firmware-backup-and-restore/).
