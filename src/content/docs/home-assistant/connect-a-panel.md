---
title: Connect a panel
description: Putting your dashboard on the panel, and how the panel's own hardware shows up in Home Assistant.
---

## Choose the dashboard

To change the dashboard you chose during setup:

1. In Home Assistant, open **Settings → Devices & services → Panel Assistant** and choose the panel's device.
2. Select **Visit**.
3. Open the **Configure** tab.
4. Pick another dashboard under **Home dashboard**.

If the dashboard does not load, see [Startup and recovery](/manage/built-in-renderer/#startup-and-recovery). If it is slow, see [performance](/manage/performance/). To change the Home Assistant account the panel uses, see [Panel account](/manage/panel-security/).

## Use the panel's hardware

The screen, LEDs, buttons, sensors and relays that your model has appear as entities on the panel's device. You can use them in automations. The [hardware pages](/hardware/) say what each panel has.

## Open the status page

**Visit** opens the status page in the Panel Assistant sidebar. It shows what the panel is doing, its diagnostic report and the **Configure** tab.

Each panel also serves this page on your local network, by default at `http://<panel>:8888/`. Replace `<panel>` with the panel's address from your router's device list. When Home Assistant cannot reach the panel, **Visit** links to this local page instead.

The page is designed for a [trusted home network](/reference/security/). Treat access to it like access to the panel.
