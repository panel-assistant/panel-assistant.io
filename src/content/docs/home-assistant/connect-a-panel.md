---
title: Connect a panel
description: Putting your dashboard on the panel, and how the panel's own hardware shows up in Home Assistant.
---

## Choose the dashboard

To change the dashboard you chose during setup:

1. In Home Assistant, open the panel's device page and select **Visit**.
2. Open the **Configure** tab.
3. Pick another dashboard under **Home dashboard**.

If the dashboard does not load, see [Startup and recovery](/manage/built-in-renderer/#startup-and-recovery). If it is slow, see [performance](/manage/performance/).

## Use the panel's hardware

The screen, LEDs, buttons, sensors and relays that your model has appear as entities on the panel's device. The [hardware pages](/hardware/) say what each panel exposes.

## Open the status page

**Visit** opens the status page in the Panel Assistant sidebar. It shows what the panel is doing and its diagnostic report.

Each panel also serves this page on your local network, by default at `http://<panel>:8888/`. **Visit** links there instead when Home Assistant cannot reach the panel.

The page is designed for a [trusted home network](/reference/security/). Treat access to it like access to the panel.
