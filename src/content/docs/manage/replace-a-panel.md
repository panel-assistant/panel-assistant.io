---
title: Replace a broken panel
description: What to do when a wall panel has died and a different one takes its place, so that your automations, dashboards and history carry on.
---

**Do not delete the old panel from Home Assistant yet.** Deleting it also deletes the backups Panel Assistant 1.0 keeps for it.

To Home Assistant, the new panel is a new device. With the same name and area, it can have the same entity IDs, such as `sensor.hallway_wall_panel_temperature`. Dashboards and automations that use those IDs then work again, and history carries on. [Some things are always lost](#what-you-have-to-redo).

## 1. Make sure it is dead

Try [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/) first. If the panel's own web page still opens, go to **Install**, **Backup & restore** and choose **Download backup**.

## 2. Write down what you have

Open the old panel's device page in Home Assistant and write down:

- its name, and its Panel ID if you know it (a dead panel may show the ID, such as `wall_panel`, as its name)
- its area
- the full IDs of a few entities you use
- any entities you renamed, hid or turned on

## 3. Save its last backup

Skip this if step 1 gave you a backup.

Panel Assistant 1.0 makes a backup before each app update you start from Home Assistant, and keeps the newest five. They are `.zip` files in `panel_assistant/backups`, inside Home Assistant's configuration folder. Use a file-sharing add-on to copy the whole folder to your computer. Keep it private: it holds unencrypted sign-in details.

No backup? Carry on and choose the settings by hand. Entity IDs and history do not depend on it.

## 4. Delete the old panel

1. Go to **Settings**, **Devices and services**, **Panel Assistant**.
2. Open the old panel's three-dot menu and choose **Delete**.

Do not use **Remove from this panel**, which needs a working panel. Delete the old one first, because two panels cannot share entity IDs.

## 5. Add the new panel

[Add the new panel](/install/installing-ha-paneld/). In its setup wizard:

1. Enter the same **Panel ID** and **Friendly name** as before.
2. Sign in to Home Assistant.
3. Choose the same dashboard and, on the same page, the same area.

## 6. Put the settings back

Skip this if the new panel is a different model and you had picked the old panel's hardware profile by hand. The backup would bring that profile with it.

1. Select **Visit** on the new panel's device page.
2. Open **Install** and find **Backup & restore**.
3. Select **Choose backup (.hpb or .zip)…** and pick a file. The date is in its name.
4. Check that **Panel** in the preview shows the old Panel ID. The folder holds every panel's files: try others until it does, then use the newest.
5. Select **Restore this bundle now**.

Sensor calibration, learned sleep times and settings the new panel does not support are left out. If the preview shows an error, choose the settings by hand.

## 7. Check the entity IDs

If the new panel's entity IDs differ from your notes:

1. On the new panel's device page, check the name and set the area.
2. Open the three-dot menu, choose **Recreate entity IDs** and confirm.

History then carries on under the old IDs, without the new panel's readings so far. An ID you once typed by hand does not come back; type it again.

## What you have to redo

Home Assistant does not carry these over:

- names, icons, labels, aliases and areas you gave to single entities
- entities you turned on or hid
- which entities Assist may use: one you kept from Assist may be available to it again
- automations that use the panel as a device: open each one, choose the new panel and save

Home Assistant turns off an automation triggered by the old device and says so in **Repairs**. An automation that only sends an action to the old device does nothing, **with no warning**.

## In the 1.1 prerelease

With the 1.1 panel app, Panel Assistant 1.1 backs up connected panels daily and keeps a deleted panel's backups for 30 days. If **All panels**, **Backups** in the Panel Assistant sidebar shows one for the old panel, skip step 3.

For step 6, use **Restore from another panel** on the new panel's card there. It leaves out panels it knows are a different model.

Still check the entity IDs. The panel's [notify action](/manage/notifications/) also has a new name, so change it in your automations.

## If the old panel works again

It cannot rejoin by itself. Add it as a new panel, with a different name.

## How this was checked

The entity ID, history and automation results come from test panels on Home Assistant 2026.8 with a development version of Panel Assistant. Recreating entity IDs was also checked on 2026.12.
