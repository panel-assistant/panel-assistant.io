---
title: Performance
description: Why a wall panel can feel slow with a dashboard that is fine on a phone, how to measure it, and the fixes in order of impact.
---

An inexpensive Android wall panel can feel sluggish, stutter while scrolling, go blank or stop updating even though the same dashboard works well on a phone or a desktop. Start with the work Home Assistant sends to the panel, then measure what is left of the dashboard and hardware limits, before assuming the panel has to be replaced.

:::tip
A common cause is the number of Home Assistant entity states and updates reaching the dashboard. [The drag race](/manage/drag-race/) compares two identical panels with different renderers, WebView engines and entity subscriptions, filmed side by side. A large installation can make a low-powered panel process thousands of entities it never displays. With the [built-in renderer](/manage/built-in-renderer/), the first fix to try is entity filtering.
:::

## Measure before changing anything

**Visit** on the panel’s device page in Home Assistant normally opens the panel in the Panel Assistant sidebar. If you can reach the panel directly, you can also open its web interface at the configured address (for example, `http://<panel-ip>:8888/` with the default port). Once Panel Assistant 1.1 manages the panel, the **Dashboard responsiveness**, **Home Assistant state stream**, **Performance** and **Top processes** cards show no live figures at that address unless the panel’s **REST API** setting is on, so use **Visit** to measure. Open the panel app’s **Dashboard** tab and record the same dashboard view for a similar period before and after each change, so the comparison means something.

- **Dashboard responsiveness**: time to interactive and unexpected renderer reloads, plus measured tap latency, the slowest measured interaction broken down into input, handler and presentation time, and main-thread blocking where WebView measurements are available.
- **Home Assistant state stream**: state updates per second, the uncompressed JSON payload rate, the initial hydration count, and a sampled estimate of main-thread delay. When automatic entity learning has collected per-entity traffic, the card also shows up to three entities with the largest observed state payload totals over roughly the last hour, with their update counts for the same period.
- **Performance** and **Top processes**: CPU, RAM, GPU, clock speed, temperature and the busiest processes, as available on the panel.
- **Camera stream**, on a panel with an offered camera: the subscribers holding the session open, the encoder in use, the requested frame rate beside the delivered one, and the delivered bitrate beside the encoder's cap. A rate well below the one requested is reported as such, with no cause attached: capture pacing in a dim room, the encode path and contention for the video hardware are all candidates, and the card does not guess between them. The request is never quietly reduced; when the session cannot give a stream the rate it asked for, the card shows the request beside the rate the encoder was given. The card deliberately quotes no CPU figure, because a hardware encode runs in the codec hardware and the compositor as well as in the app, and no single process is the camera's cost. Read the panel's whole load from Performance and Top processes.
- **Entities page**, on panels with local entity-filter controls: what the built-in renderer is currently subscribed to, what automatic learning found, and which dashboard rules still need a decision.
- **Diagnostics dump** (`/diag`), on the **Capabilities** card: a report to copy into a bug report when the cause is still unclear.

The built-in renderer collects these browser measurements directly and needs neither root nor WebView debugging. With a separate dashboard app, the panel app can show renderer CPU and Android rendering figures when root or the helper is available, but it cannot measure that app's real interaction latency.

The state-event main-thread figure estimates elapsed time from a relevant Home Assistant message listener to a callback scheduled for a later task. It can include the panel app’s observer, other handlers and microtasks, and time waiting for that callback. The payload rate measures uncompressed JSON in the observed WebSocket messages.

Use the aligned chart to look for correlation. Interaction spikes that coincide with heavy state traffic and state-event occupancy point at the size of the state stream. Slow handler time with a quiet stream points at dashboard JavaScript. Presentation delay and long rendering frames point at layout, animation, camera or media work. Repeated renderer reloads point at memory or renderer instability. Read the measurements together; a single CPU snapshot cannot identify the cause on its own.

The **Likely cause** row applies these rules conservatively and reports its confidence. When the evidence does not support one dominant cause, it says so.

### Comparing filtered and unfiltered from outside the panel

If the unfiltered dashboard overloads its own WebView, the in-page figures may stop changing. Contributors who want a recorded side-by-side comparison of the two states, measured from outside the panel, can use the collector script described in [development environment](/reference/development-environment/#measuring-dashboard-performance-from-a-computer).

### Optional remote WebView debugging

The built-in performance cards do not need DevTools. Use the **Remote WebView debugging** card only when you need to inspect the page source in depth.

For a separate dashboard app, turn on that app's own WebView remote debugging setting first and relaunch the dashboard; without it the relay cannot find the app's WebView.

For the built-in renderer, the relay needs **Network ADB**, an advanced setting under **System** on the panel’s **Configure** page. While Network ADB is on, anyone on your network may be able to control the panel. Turn it on, then restart the panel. When you have finished, press **Stop** on the card and turn **Network ADB** off again.

The network relay itself needs root.

### Rule out the stock NSPanel Pro Zigbee watchdog defect

Older stock Sonoff NSPanel Pro firmware containing a recursive `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` assignment can make the vendor's `guard_process.sh` the performance problem itself. A [community investigation](https://github.com/panel-assistant/android/issues/34) confirmed the defect on an NSPanel Pro 120 running stock firmware 3.8.0, and reported it on all 16 of that reporter's panels. The script prepends its directory every five seconds. After roughly ten hours the environment string passes Linux's per-string limit for starting a program, external commands begin failing with `E2BIG`, `sleep` stops delaying the loop, and the watchdog can pin one CPU core. At that point it can also fail to restart a dead `zgateway`, leaving Zigbee unavailable. Firmware from 1.x to 3.x may well be affected wherever the same line exists, but that has not been independently verified.

Look for this pattern when the panel reports periodic system load on an otherwise idle stock NSPanel Pro:

- `guard_process.sh` stays near 100% of one CPU core, and its process size grows far above the healthy figure of about 9 MB;
- `zgateway` is missing or no longer recovers; and
- rebooting helps, but the load returns around ten hours later.

A reboot only resets the accumulating environment for a while. The linked issue contains a workaround using root and ADB supplied by the reporter, which the project has not independently validated. Do not apply it unless the exact recursive assignment appears once in the vendor's script. Any repair must first verify a non-empty backup and preserve ownership, mode and SELinux metadata. Stop before changing anything on an unexpected match; after the change, roll back if the restart or verification fails, return `/vendor` to read-only, and check both `zgateway` and its availability in Home Assistant. A firmware update that rewrites `/vendor` removes the local patch, and the defect returns only if the new firmware still contains the assignment. Community inspection of firmware 4.0.12 and 4.6.0 did not find it.

This defect is distinct from a stable `zgateway` busy-looping against a radio that does not respond. The panel’s Zigbee health sensor separates guard and gateway CPU, join evidence and restart history. It warns about the exact recursive assignment without editing vendor scripts. After the 15-minute grace period, the app can attempt containment if it is configured to run the gateway, recognises its layout and knows its join state. For an unjoined gateway, five consecutive samples above 50% of one core from the guard or gateway trigger the attempt. Samples are normally one minute apart. Sustained high CPU alone raises a warning for a joined router. Repeated gateway restarts can trigger containment even when the gateway is joined. The sensor reports whether containment succeeded.

## Fixes, in order of impact

### 1. Filter the built-in renderer's entity subscription

Home Assistant's frontend normally subscribes to the state of every entity the signed-in user can see. The panel has to receive and process all of those states even when its dashboard uses only a few. The built-in renderer can add the dashboard's learned entity set to that subscription, so Home Assistant filters the stream before it serialises and sends it. The panel keeps its ordinary authenticated connection to Home Assistant; no proxy or extra server is involved.

The entity filter applies only to the built-in renderer. On panels with local entity-filter controls, guided setup asks whether to turn it on before the first dashboard load. On a panel that is already set up, open its pages and look for an **Entities** tab. If there is no such tab, Panel Assistant 1.1 manages the filter in Home Assistant: skip these steps and see the end of this section. If there is one:

1. Open the panel’s **Configure** page and turn on **Entity filtering** on the **Built-in renderer** card. If the panel uses another dashboard app, first show the advanced settings on the **Dashboard** card and select **Built-in renderer (Panel Assistant)** under **Dashboard app**.
2. Open the **Entities** tab and select **Scan dashboard now**. If the button says **Scanning…**, wait for that scan to finish. Leave **Entity filtering** on for the remaining steps, because this tab only works while it is on. If the tab disappears, Panel Assistant 1.1 has taken over the filter: skip the remaining steps and see the end of this section.
3. Visit every dashboard tab and use its controls, pop-ups and conditional content, so dependencies at run time have a chance to be observed.
4. Review the current, suggested, and stale or noisy lists. Pin anything a custom card or template needs indirectly.
5. Resolve any entity-filter checks. Narrow a broad or dynamic dashboard rule where you can, or make an explicit choice and accept the warning the panel shows.
6. Look at the button next to **Scan dashboard now**. If it says **Apply policy set** or **Enable automatic updates**, select it and confirm. If it says **Subscription up to date**, the filter is already in use. Then compare the same views using the performance cards on the Dashboard tab.

Automatic learning can miss an entity that a custom card or dynamic template needs, and that card can then stop updating or show as unavailable. If you have several panels, start with one you do not depend on. If a card goes wrong, search for its entity on the **Entities** tab and pin it. To go back to receiving every entity, turn off **Entity filtering** on the **Configure** page and reload the dashboard.

If old learned evidence or manual choices no longer describe the dashboard, use **Reset learned data** on the Entities page. After you confirm, it clears learned membership, pins, exclusions and ignored safety decisions, keeps the known-good active filter and starts a new scan. The current filter stays in place while the new list is built.

In Panel Assistant 1.1, with the 1.1 panel app, Panel Assistant can manage the filter from Home Assistant, but only for a panel that has **Entity filtering** turned on. Once it takes over, the panel’s own **Entities** tab and **Entity filtering** setting go away. If the panel’s **Configure** page still shows **Entity filtering** turned off, turn it on there first.

To manage the filter from Home Assistant, open **Panel Assistant** in the sidebar, then **All panels → Entity filter**, and choose the dashboard. If a card stops updating, pin its entity there. Panel Assistant sends the change to the panels that use that dashboard, which can take a few minutes.

### 2. Lighten the dashboard itself

- Split a dense dashboard into focused views, and avoid loading cards the panel never needs.
- Prefer built-in cards when a custom card animates constantly, builds a large document tree or does frequent JavaScript work.
- Watch interaction processing, long animation frames and renderer reloads. If one view dominates them, simplify it, or use the panel’s reload button as a temporary recovery while you find the expensive card. In Home Assistant, the matching button is **Reload dashboard** on the panel’s device page.
- Test camera and graph cards on their own. Their decoding, history queries and rendering can dominate even when entity filtering is working properly.

### 3. Reduce unnecessary updates at the source

Entity filtering protects the panel from entities it does not show, but it does not make a required entity cheaper. If the dashboard really does show a power meter, a Bluetooth distance sensor, a fast-changing template or a noisy diagnostic entity, reduce that source's update rate where its integration allows. This can also reduce recorder and database work for the whole Home Assistant installation.

Useful controls include ESPHome throttle and delta filters, Zigbee reporting intervals, integration `scan_interval` settings and less frequent template updates. Check that the change does not make an automation or history view less useful before applying it everywhere.

### 4. Match the remaining dashboard to the hardware

PX30 and RK3566 panels can run a focused dashboard well, but they still have limited single-thread performance and usually only 2 GB of RAM. Entity filtering removes unnecessary state work; it cannot make an oversized camera stream, a complex animation or a very large history graph free. Design for the panel's logical display size, and test the heaviest view rather than judging only the home tab. The [hardware pages](/hardware/) compare the supported panels.

## Checklist

- [ ] The renderer matches the dashboard’s needs, including Companion Android push if required
- [ ] On panels with an **Entities** tab, **Entity filtering** is on, the dashboard has been scanned and reviewed, and the tab shows **Subscription up to date**
- [ ] Every dashboard tab, pop-up and conditional path was used during learning
- [ ] Custom-card and template dependencies are pinned or otherwise accounted for
- [ ] Entity-filter checks were resolved deliberately, not ignored by accident
- [ ] The same views were compared before and after filtering using the performance cards on the Dashboard tab
- [ ] If the page itself stalls unfiltered, both runs were collected and validated with the measurement script
- [ ] Heavy cards, camera streams and graphs were tested on their own
- [ ] Required high-frequency entities were tuned at the source where appropriate
- [ ] On a stock NSPanel Pro Zigbee stack, `guard_process.sh` has been checked
- [ ] Reloading has been tried, along with turning the filter off where local controls are available

## Reference

### Why a large Home Assistant installation can slow a panel

The Home Assistant frontend keeps a WebSocket subscription with the current state of, and every later update to, the entities available to the user. Without a restricted entity set, the renderer receives far more data than a focused wall dashboard uses. Its JavaScript main thread has to parse the messages, update the frontend's state model and work out whether anything visible changed.

Low-cost panels are especially sensitive, because JavaScript, layout and painting depend heavily on one renderer thread. Extra CPU cores help with other work but do not remove that delay, and limited RAM makes garbage collection increasingly disruptive as the WebView's memory grows.

### Common symptoms

| Symptom                                                                                         | Likely cause                                                                         |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Delayed taps, sluggish navigation or stuttering scroll                                          | Renderer main-thread work from a large entity stream, heavy cards, or both           |
| One dashboard view is much worse than the others                                                | Expensive cards, camera decoding, history data or a large document tree on that view |
| The whole view goes blank while the surrounding interface remains                               | WebView memory pressure or renderer failure                                          |
| The dashboard gradually degrades over days                                                      | Memory growth, fragmentation, or a card that accumulates work                        |
| Entities stop updating and then arrive in a burst                                               | A WebSocket interruption, a reconnect, or a renderer that cannot keep up             |
| Similar panels behave differently                                                               | Different dashboard content, entity subscription, WebView version, uptime or heat    |
| A stock NSPanel Pro turns janky about ten hours after boot and `guard_process.sh` uses one core | The recursive assignment in the vendor Zigbee watchdog, leading to `E2BIG`           |

Garbage collection pauses JavaScript from time to time to reclaim unused memory. Close to the memory ceiling those pauses become longer and more frequent, which can starve rendering even when the Android process itself has not crashed.
