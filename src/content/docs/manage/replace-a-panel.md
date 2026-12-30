---
title: Replace a broken panel
description: Put a new wall panel in a dead one's place and keep your entity IDs, history and most automations.
---

A new panel can use the old one's entity IDs. Your dashboards, most automations and your history then carry on.

:::caution
Do not delete the old panel yet. In Panel Assistant 1.0, deleting it also deletes its backups.
:::

Not sure it is dead? Try [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/) first.

## Let the new panel take over

From Panel Assistant 1.1.0-rc2, a new panel can take over the old one's name, area, entities, history and automations.

1. Turn the old panel off. If it is wired to the mains, switch off the breaker before you swap the panels.
2. Wait until the old panel shows as unavailable in Home Assistant.
3. [Add the new panel](/install/installing-ha-paneld/) over the network. At **Is this panel replacing another one?**, choose the old panel and confirm.
4. In the Panel Assistant sidebar, open **All panels**, **Backups**. On the panel's card, restore a backup from before the swap. [Step 6](#6-restore-the-settings) says when to skip this.

If Home Assistant does not ask that question, or you install over USB, follow the numbered sections below instead.

## 1. Write down its details

On the old panel's device page in Home Assistant, note:

- its name, its area and the entity IDs you use, which are in each entity's own settings
- the automations, scripts and scenes listed there
- the entities you renamed, hid or turned on, relays shown as a light, lock or fan, and helpers

Already deleted it? Edit your automations, scripts and dashboard cards to find its entity IDs. Note any that show an unknown device.

## 2. Save its last backup

In Panel Assistant 1.1, skip this step: backups stay for 30 days after you delete the panel.

In 1.0, copy the folder `panel_assistant/backups` from Home Assistant's configuration folder to your computer. A file-sharing app from **Settings**, **Apps** can do this. Keep the copy private, because it holds sign-in details.

No backup? You can choose the settings again by hand.

## 3. Delete the old panel

Go to **Settings**, **Devices and services**, **Panel Assistant**. Open the old panel's three-dot menu and choose **Delete**.

## 4. Add the new panel

If it is wired to the mains, switch off the breaker before you swap the panels. Then [add the new panel](/install/installing-ha-paneld/). In its setup wizard:

- **Friendly name:** use the name in the old entity IDs. `sensor.hallway_wall_panel_temperature` is the area Hallway and the name Wall Panel.
- **Area:** choose the old one only if the old IDs have it in front of the full name. `sensor.porch_panel_temperature` is the name Porch Panel with no area. Otherwise leave it empty, here and in Home Assistant's closing window, and set it after step 6.

## 5. Check the entity IDs

If they differ from your notes, open the new panel's device page:

1. Set the area if it is missing, unless step 4 told you to leave it empty.
2. Open the three-dot menu and choose **Recreate entity IDs**. It shows the new IDs before it changes anything.
3. If this brings back more of your old IDs, choose **Update**. If not, choose **Cancel**.
4. Change any that still differ in the entity's own settings.

## 6. Restore the settings

Skip this if the new panel is a different model and you chose the old one's hardware profile by hand.

- **1.1:** in the Panel Assistant sidebar, open **All panels**, **Backups**. On the new panel's card, choose **Restore from another panel**. If that choice or the old panel is missing, choose the settings by hand.
- **1.0:** choose the new panel in the Panel Assistant sidebar, then **Install**. Under **Backup & restore**, pick the newest file whose preview shows the old panel, then **Restore this bundle now**.

## 7. Redo the rest

Home Assistant deletes these with the old panel:

- names, icons and labels you gave its entities, and which ones you hid or turned on
- your choice of what Assist may use, so check nothing private is exposed again
- relays shown as a light, lock or fan, and some helpers

Automations and scripts that use the panel as a device also stop working, some **without a warning**. Open each one, choose the new panel and save.
