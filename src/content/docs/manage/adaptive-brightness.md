---
title: Adaptive brightness
description: Let the panel learn the light in its room and set its own screen brightness, with no Home Assistant automation.
---

Adaptive brightness learns the normal light around the panel and adjusts the screen to suit. It is off by default.

## Turn it on

1. Open **Configure** and find the **Display** card.
2. If **Ambient light source** is not there, choose **Advanced** at the top of the page.
3. Leave **Ambient light source** blank to use the panel's own light sensor. If it has no suitable sensor, or another in the room is better placed, select a Home Assistant illuminance entity.
4. Turn on **Auto-brightness**.

Without a working light source, adaptive brightness is unavailable. Changing the screen brightness does not need root, but reading the light sensor depends on the panel.

![The Configure tab of the panel's web interface, with the Display card showing the ambient light source, Auto-brightness, Minimum level, Sensitivity and the daily ambient learning chart](/screenshots/ui-configure-dark.png)

The panel learns the usual light for each time of day from up to seven days of readings. With a Home Assistant entity, it can start from up to seven days of that entity's recorded history.

## Tune it

These advanced settings appear once **Auto-brightness** is on:

- **Minimum level** is the lowest level automatic control will propose, from 4% to 99%.
- **Maximum level** caps automatic brightness, from 5% to 100%, above the selected minimum.
- **Sensitivity** sets how strongly the screen follows a lasting or sharp change from the usual light. The default is 50%, and lower values are steadier. After the initial warm-up, 0% follows the learned pattern alone.

Neither level limits manual brightness.

The seven-day chart shows the observed range, the learned baseline and the proposed level.

## Change brightness by hand

After a manual change, automatic control drops to 20% influence and returns to full over four hours. Select **Resume full auto** to go back straight away.

## Start learning again

Select **Reset learned history** after moving the panel, or when the last week no longer represents the room. After you confirm, it deletes the seven days of light history for the current source and context. Your light source and **Auto-brightness** setting stay the same.

Changing the light source starts a separate history.

## Use it from Home Assistant

Where the panel exposes it, `switch.<panel>_auto_brightness` turns adaptive brightness on and off. Changing `light.<panel>_screen` counts as a manual change.
