---
title: Install safety
description: How to back up a panel, what is backed up before an update, and what to do if an install stops part way.
---

<span id="backed-up-before-every-update"></span>

## Backed up before app updates

Always make a full backup before removing the app or clearing its data. Make one before an app update too, because the automatic backup can fail.

1. In Home Assistant, choose the panel in the Panel Assistant sidebar.
2. Open **Install**. Under **Backup & restore**, choose **Download backup**.
3. Set a passphrase to get an encrypted `.hpb` file; a lost passphrase cannot be recovered. An unencrypted backup is a `.zip` file.
4. Check that the downloaded file is not empty, and store it securely. Both formats can contain credentials.

To restore it, open **Install**, then **Restore**. The result appears in the same card.

In Panel Assistant 1.1, you can also restore an automatic backup from **All panels → Backups** in the sidebar.

The backup holds settings, saved panel state and the profile catalogue. It also holds the Home Assistant Companion login if **Include Home Assistant Companion login** is available and checked. After a restore, the panel learns its entity catalogue and its proximity and ambient histories again.

Panel Assistant tries to back up settings before each app update from Home Assistant. If that backup fails:

- **Panel Assistant 1.0** stops the update. It keeps up to five backups per panel.
- **Panel Assistant 1.1** stops if the panel stays busy. In most other cases it updates without a fresh backup and shows a **Pre-update backup failed** notification. It keeps backups by age, plus up to five of the most recent pre-update snapshots per panel.

## If an install stops part way

You can run it again, but check for a message first.

- **Over the network:** if Home Assistant shows a message, [find it in Troubleshooting](/manage/troubleshooting/#a-network-install-stopped-partway) and follow its steps. Otherwise, add the panel again with the same address. Home Assistant checks the panel before it changes anything.
- **Over USB:** follow any instructions the installer shows. If you closed it, reopen it from Home Assistant in the same browser. It checks the interrupted step, then carries on.

## If the panel app is already installed

- **Over the network:** Home Assistant connects the panel and installs nothing.
- **Over USB:** if the panel has the exact version you selected, the installer finishes setup. It reconnects any other version without [updating it](/manage/updates-and-recovery/).

## What Panel Assistant leaves alone

An install makes the app the panel's home screen and changes some Android settings. Read [what setup changes](/install/installing-ha-paneld/#on-the-panel) before you start.

Panel Assistant never roots a panel or changes its firmware. On some rooted panels you can [back up the firmware yourself](/hardware/guides/firmware-backup-and-restore/).
