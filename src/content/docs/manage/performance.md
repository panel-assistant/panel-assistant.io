---
title: Performance
description: Speed up a slow wall panel by filtering its entities, then find what is still slow.
---

If your panel is slow, turn on **Entity filtering** first. Home Assistant then sends the panel only the entities it has learned that the dashboard uses. To measure first, go to [Find what is still slow](#find-what-is-still-slow).

## 1. Filter the entities

The filter works only with the [built-in renderer](/manage/built-in-renderer/). Keep your other dashboard app if you need Companion Android push notifications.

Automatic learning can miss an entity that a custom card or dynamic template needs. If that card then stops updating or shows as unavailable, [pin its entity](#if-a-card-stops-updating). If you have several panels, start with one you do not depend on.

Select **Visit** on the panel’s device page in Home Assistant and look for an **Entities** tab. If there is no such tab, [Panel Assistant 1.1 manages the filter](#if-panel-assistant-manages-the-filter).

If there is one, follow these steps. If the tab disappears partway, Panel Assistant 1.1 has taken over, so skip the rest.

1. If the panel uses another dashboard app, open **Configure** and show the advanced settings on the **Dashboard** card. Select **Built-in renderer (Panel Assistant)** under **Dashboard app**.
2. On the **Configure** page’s **Built-in renderer** card, turn on **Entity filtering** and leave it on.
3. Open the **Entities** tab and select **Scan dashboard now**. If the button says **Scanning…**, wait for that scan to finish.
4. Visit every dashboard tab and use its controls, pop-ups and conditional content.
5. Review the current, suggested, and stale or noisy lists. Set to **Pinned** any entity that a [custom card or template needs](/manage/built-in-renderer/#templates-and-manual-pins) but the lists missed.
6. Resolve any entity-filter checks shown above the lists. Narrow a broad or dynamic dashboard rule, or make an explicit choice and accept the warning.
7. If the button next to **Scan dashboard now** says **Apply policy set** or **Enable automatic updates**, select it and confirm. If it says **Subscription up to date**, the filter is already in use.

### If a card stops updating

Leave the filter on. Search for the card’s entity on the **Entities** tab and set it to **Pinned**. If there is no such tab, [pin it in Panel Assistant](#if-panel-assistant-manages-the-filter).

To receive every entity again, turn off **Entity filtering** on the **Configure** page, if shown, and reload the dashboard. If Panel Assistant 1.1 manages the filter, pin the missing entity instead.

If the lists no longer match the dashboard, [reset the learned data](/manage/built-in-renderer/#reset-learned-data), which also clears your pins.

### If Panel Assistant manages the filter

This needs Panel Assistant 1.1 and the 1.1 panel app. Panel Assistant takes over only once **Entity filtering** is on. The panel’s own **Entities** tab and **Entity filtering** setting then go away.

1. If the panel’s **Configure** page still shows **Entity filtering** turned off, turn it on.
2. Open **Panel Assistant** in the Home Assistant sidebar, then **All panels → Entity filter**, and choose the dashboard.
3. If a card stops updating, pin its entity there. The change goes to every panel that uses that dashboard, which can take a few minutes.

## 2. Lighten the dashboard

- Split a dense dashboard into focused views, and remove cards the panel never needs.
- Prefer built-in cards to custom cards that animate constantly or run a lot of JavaScript.
- Test camera and graph cards on their own. They can be slow even when the filter works.
- Simplify any view that is much slower than the rest. **Reload dashboard** on the panel’s device page is a temporary recovery.

## 3. Slow down noisy entities

The filter does not slow down entities your dashboard shows. Power meters, Bluetooth distance sensors and fast-changing templates can update very often.

Slow them down where the integration allows it. Use ESPHome throttle and delta filters, Zigbee reporting intervals, `scan_interval` or less frequent template updates. Check that your automations and history views still work before you change more.

## 4. Match the dashboard to the hardware

PX30 and RK3566 panels can run a focused dashboard well, but usually have only 2 GB of RAM. Avoid large camera streams, complex animations and very large history graphs. The [hardware pages](/hardware/) compare the supported panels.

## Find what is still slow

Select **Visit**, then open the panel app’s **Dashboard** tab. Before and after each change, use the same dashboard view for about the same time. Then compare the figures.

Always use **Visit** once Panel Assistant 1.1 manages the panel. At the panel’s own address, the first three entries below show no live figures unless **REST API** is on.

- **Dashboard responsiveness**: load time, unexpected reloads and tap delay, where WebView measurements are available.
- **Home Assistant state stream**: updates per second and entity count. It can also show up to three entities with the most traffic.
- **Performance** and **Top processes**: CPU, RAM, temperature and the busiest processes, where available.
- **Camera stream**, on a panel with an offered camera: viewers, bitrate and frame rate.

With a separate dashboard app, the panel app cannot measure tap delay. It shows renderer CPU and Android rendering figures only with root or the helper.

With the built-in renderer, **Likely cause** in **Dashboard responsiveness** names a cause and its confidence, when one stands out.

| What you see                                                                                    | Likely cause                                                        |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Delayed taps or stuttering scroll while updates per second are high                             | A large entity stream, sometimes with heavy cards too               |
| Delayed taps or stuttering scroll while updates are few                                         | Heavy cards                                                         |
| One view is much worse than the others                                                          | Heavy cards, cameras or history graphs                              |
| The view goes blank, or the renderer reloads repeatedly                                         | WebView memory pressure or renderer failure                         |
| Entities stop updating, then arrive in a burst                                                  | A dropped connection, or a renderer that cannot keep up             |
| A stock NSPanel Pro slows down about ten hours after boot, and `guard_process.sh` uses one core | [The Zigbee watchdog fault](#nspanel-pro-check-the-zigbee-watchdog) |

If the figures stop changing because the dashboard is overloaded, [measure from a computer](/reference/development-environment/#measuring-dashboard-performance-from-a-computer). If the cause is still unclear, copy the **Diagnostics dump** (`/diag`) on the **Capabilities** card into a bug report.

## NSPanel Pro: check the Zigbee watchdog

Older stock Sonoff NSPanel Pro firmware can have a fault in the vendor’s `guard_process.sh` script. Look for these signs on an otherwise idle panel:

- `guard_process.sh` stays near 100% of one CPU core. Its process grows far above the healthy 9 MB or so.
- `zgateway` is missing or no longer recovers, which leaves Zigbee unavailable.
- Rebooting helps, but the load returns around ten hours later.

The faulty script runs `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` every five seconds.

A [community investigation](https://github.com/panel-assistant/android/issues/34) confirmed the fault on an NSPanel Pro 120 with stock firmware 3.8.0.

Other firmware from 1.x to 3.x may be affected, but that is unverified. Community inspection of firmware 4.0.12 and 4.6.0 did not find it.

The panel’s [Zigbee health sensor](/hardware/panels/sonoff/#zigbee-gateway) warns about this exact line.

:::caution
The linked issue has a workaround from the reporter that uses root and ADB to change the vendor’s script. The project has not independently validated it. Do not apply it unless the exact line appears once in that script.
:::

If you do repair the script:

1. Verify a non-empty backup first. Stop before changing anything if the match is not what you expect.
2. Preserve the file’s ownership, mode and SELinux metadata.
3. Roll back if the restart or verification fails.
4. Return `/vendor` to read-only.
5. Check `zgateway` and its availability in Home Assistant.

A firmware update that rewrites `/vendor` removes the repair. The fault returns only if the new firmware still contains the line.

## Remote WebView debugging

Use the **Remote WebView debugging** card only to inspect the page source. The network relay needs root. With either kind of dashboard, press **Stop** on the card when you have finished.

For a separate dashboard app, turn on that app’s own WebView remote debugging setting first, then relaunch the dashboard.

For the built-in renderer, the relay needs **Network ADB**. While it is on, anyone on your network may be able to control the panel.

1. On the panel’s **Configure** page, turn on **Network ADB**, an advanced setting under **System**.
2. Restart the panel.
3. When you have finished, turn **Network ADB** off again.
