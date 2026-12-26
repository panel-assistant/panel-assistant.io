---
title: Adaptive brightness
description: Let the panel learn the light in its room and set its own screen brightness, with no Home Assistant automation.
---

Adaptive brightness learns the normal light around the panel and adjusts the screen to suit. It is off by default.

## Turn it on

1. Select **Visit** on the panel's device page in Home Assistant, then open **Configure**.
2. Find the **Display** card. If **Ambient light source** is not there, choose **Advanced** at the top of the page.
3. Leave **Ambient light source** blank to use the panel's own light sensor. If that is missing or unsuitable, or another is better placed, select a different sensor's illuminance entity from Home Assistant.
4. Turn on **Auto-brightness**.

Without a working light source, adaptive brightness is unavailable. Changing the screen brightness does not need root, but reading the panel's own light sensor can depend on the model.

![The Configure tab of the panel's web interface, with the Display card showing the ambient light source, Auto-brightness, Minimum level, Maximum level, Sensitivity and the daily ambient learning chart](/screenshots/ui-configure-dark.png)

The panel learns the usual light for each time of day from up to seven days of readings. With a Home Assistant entity, it can start from up to seven days of that entity's recorded history.

## Tune it

These advanced settings appear once **Auto-brightness** is on. If they are missing, choose **Advanced** at the top of the page.

- **Minimum level** is the lowest level automatic control will choose, from 4% to 99%. Raise it if the screen gets too dark.
- **Maximum level** caps automatic brightness, from 5% to 100%, above the selected minimum. Lower it if the screen gets too bright.
- **Sensitivity**, 50% by default, sets how strongly the screen follows a lasting or sharp change from the usual light. Lower it if the screen jumps when a lamp goes on. At 0% it follows the learned pattern alone.

Neither level limits manual brightness. During the initial warm-up, the screen follows the measured light whatever the **Sensitivity**.

The seven-day chart shows the observed range, the learned baseline and the proposed level.

## Change brightness by hand

After a manual change, automatic control has only a small effect at first and returns to full over four hours. Select **Resume full auto** in **Configure** to go back straight away.

## Start learning again

Select **Reset learned history**, beside **Resume full auto**, after moving the panel. Do the same when the last week no longer represents the room.

After you confirm, it deletes the seven days of light history for the current light source, location and time zone. Your light source and **Auto-brightness** setting stay the same.

Changing the light source starts a separate history. So does a significant change to the location or time zone in Home Assistant.

## Use it from Home Assistant

If your panel has it, `switch.<panel>_auto_brightness` turns adaptive brightness on and off. Changing `light.<panel>_screen` counts as a manual change.
