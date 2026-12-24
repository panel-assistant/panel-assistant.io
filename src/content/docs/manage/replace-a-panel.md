---
title: Replace a broken panel
description: What to do when a wall panel has died and a different one takes its place, so that your automations, dashboards and history carry on.
---

:::caution
Do not delete the old panel from Home Assistant before step 4. Deleting it also deletes the backups Panel Assistant 1.0 keeps for it.
:::

To Home Assistant, the new panel is a new device. With the same name and area, it usually gets the same entity IDs, such as `sensor.hallway_wall_panel_temperature`. Dashboards and automations that use those IDs then work again, and history carries on. [Some things are always lost](#what-you-have-to-redo).

Already deleted the old panel? Write down its entity IDs from your automations and dashboards, and any automation, script or scene that used the panel as a device. Then start at step 5. No backup file? Skip step 6 and choose the settings by hand.

## 1. Make sure it is dead

Try [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/) first. If the panel's own web page still opens, go to **Install**, **Backup & restore**, type a passphrase and choose **Download backup**. Keep the file and the passphrase.

## 2. Write down what you have

Open the old panel's device page in Home Assistant and write down:

- its area, and its name as the entity IDs show it: `wall_panel` in the IDs means Wall Panel. If the page shows a different name, note that too
- the full ID of every entity your automations and dashboards use; select an entity and open its settings to see the ID
- any entities you renamed, hid or turned on, relays you show as a light, lock or fan, and helpers such as statistics
- every automation, script and scene the page lists, because the list goes when you delete the panel

Note how most of the IDs start: with the area (`sensor.hallway_wall_panel_temperature`) or with the panel's name (`sensor.wall_panel_temperature`). A panel you set up before Panel Assistant 1.0 can have both kinds.

## 3. Save its last backup

Skip this if step 1 gave you a backup, or if you have [version 1.1](#in-the-11-prerelease).

Panel Assistant 1.0 makes a backup before each app update you start from Home Assistant. They are `.zip` files in `panel_assistant/backups`, inside Home Assistant's configuration folder. Copy the whole folder to your computer with a file-sharing app from **Settings**, **Apps**. Keep it private: it holds unencrypted sign-in details.

No backup, or cannot reach the folder? You can choose the panel's settings again by hand.

## 4. Delete the old panel

1. Go to **Settings**, **Devices and services**, **Panel Assistant**.
2. Open the old panel's three-dot menu and choose **Delete**.

Do not use **Remove from this panel**, which needs a working panel. Delete the old one before you add the new one, because two panels cannot share entity IDs.

## 5. Add the new panel

If the panel is wired to the mains, switch off the breaker before you swap it. Then [add the new panel](/install/installing-ha-paneld/). In its setup wizard:

1. As the **Friendly name**, enter the name your old entity IDs contain, because it makes the new ones, whatever the wizard says: `sensor.hallway_wall_panel_temperature` comes from the area Hallway and the name Wall Panel. If the name itself starts with the area, look twice: for Porch Panel in the area Porch, `sensor.porch_panel_temperature` starts with the panel's name, and `sensor.porch_porch_panel_temperature` starts with the area. Enter the same **Panel ID** too if you know it.
2. Sign in to Home Assistant with the account the old panel used.
3. Choose the same dashboard and, on the same page, the same area. If most of your old IDs start with the panel's name, leave the area empty, here and in the window Home Assistant shows at the end. Set the area on the device page when you have finished.

## 6. Put the settings back

Skip this if the new panel is a different model and you once chose or edited a **profile** on the old one. The backup would bring that profile with it.

Left the area empty in step 5? Do step 7 first, then this step, then check the entity IDs again.

1. On the new panel's device page, select **Visit**, then **Install**, and find **Backup & restore**.
2. If your file ends in `.hpb`, type its passphrase first.
3. Select **Choose backup (.hpb or .zip)…** and pick a file. The date is in its name.
4. Check that **Panel** in the preview shows the old panel's ID. If not, try a file whose name starts differently. Use the newest one that fits.
5. Select **Restore this bundle now** and confirm.

Sensor calibration, learned sleep times and settings the new panel does not support are normally left out. If the preview shows an error that is not about the passphrase, choose the settings by hand. If the panel asks you to sign in again, do so.

## 7. Check the entity IDs

If the new panel's entity IDs differ from your notes:

1. On the new panel's device page, check the name. If most of your old IDs start with the area, check the area too.
2. Open the three-dot menu and choose **Recreate entity IDs**. Home Assistant shows the old and new IDs before it changes anything.
3. If more of them match your notes than now, choose **Update**. Home Assistant warns that automations and dashboards stay as they are. That is what you want: they already use the old IDs. Otherwise choose **Cancel**.
4. Change every ID that still differs by hand, in that entity's settings. Leave your automations as they are.

History carries on under each old ID, without the new panel's readings so far.

## What you have to redo

Home Assistant does not carry these over:

- names, icons, labels, aliases and areas you gave to single entities, and labels on the panel itself
- entities you turned on or hid
- relays you set to show as a light, lock or fan, and some helpers based on the panel's entities, such as statistics and trend: Home Assistant deletes these with the old panel
- which entities Assist may use: one you kept from Assist may be available to it again
- automations that use the panel as a device: open each one, choose the new panel and save

Restart Home Assistant when you have finished. It then turns off any automation triggered by the old device and lists it in **Repairs**. An automation that only sends an action to the old device does nothing, **with no warning**, so check the list you made in step 2.

## In the 1.1 prerelease

With the 1.1 panel app, Panel Assistant 1.1 backs up connected panels daily and keeps a deleted panel's backups for 30 days. If **All panels**, **Backups** in the Panel Assistant sidebar shows one for the old panel, skip step 3.

For step 6, use **Restore from another panel** on the new panel's card there. If the old panel's backup is not offered, choose **Download** on the old panel's card and follow step 6 with that file.

The panel's [notify action](/manage/notifications/) also has a new name, so change it in your automations.

## If the old panel works again

It cannot rejoin by itself. Open the old panel's own web page, choose **Configure** and change its **Panel ID** and **Friendly name**. Then add it as a new panel.

## How this was checked

Entity IDs, history and automations were tried with simulated panels on Home Assistant 2026.8 and a development version of Panel Assistant; recreating entity IDs was also tried on 2026.12. Restoring a backup onto a different panel was checked in the released code, not tried.
