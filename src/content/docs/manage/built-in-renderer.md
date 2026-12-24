---
title: The built-in renderer
description: How the panel app draws your Home Assistant dashboard itself, recovers when it fails, and filters the entities it receives.
---

The panel app draws your Home Assistant dashboard in its own WebView instead of handing it to a separate dashboard app. That lets it return to the dashboard quickly after the app restarts: it can reopen the last dashboard Home Assistant verified for the same server, account and home dashboard setting while it checks the current dashboard list in the background. If Home Assistant reports that the dashboard was removed or the account default changed, the panel moves to the current choice.

Once the dashboard is running, the panel app can detect a stalled connection, release accumulated WebView memory and contain renderer crashes. The built-in connection is also what makes dashboard entity filtering possible. The panel stays a single-app appliance, with one app to install and update.

The built-in renderer is by far the preferred way to show your dashboard, and the one guided setup chooses. A separate dashboard app is still supported as an option, for example when a panel needs more than one Home Assistant server or the Companion app’s Android push notifications (see [Limits](#limits)). Assist voice control does not depend on either dashboard app: on a panel with a microphone, the panel's own [voice assistant](/manage/voice-assistant/) provides it regardless of which one is running.

## Startup and recovery

The renderer uses Home Assistant's documented `?external_auth=1` interface, so the panel app can tell when the dashboard has connected rather than treating the page as a black box. It:

- Reopens the last verified dashboard after an app restart while it refreshes Home Assistant's dashboard list in the background. A short compatibility check still runs first. The remembered dashboard is tied to the Home Assistant server, account and configured dashboard, and the panel uses an explicitly selected dashboard or tab when it is available.
- Pauses the dashboard while the screen is off and resumes it on wake. If the page is still loading when the screen turns off, it runs briefly before pausing.
- Reloads a dashboard that opened but never connected. Retries slow down after repeated failures, and the panel shows a clear **Reconnecting to Home Assistant…** screen instead of a browser error page.
- Retries recoverable checks with increasing delays. A login that is permanently rejected stops the retries and shows instructions for Browser sign-in. An unsupported Home Assistant version or an incompatible WebView names the update that is needed and waits for it.
- Releases accumulated memory with invisible reloads while the screen is off.
- Contains and rate-limits renderer crashes. A page that keeps crashing falls back to the admin launcher instead of restarting all night.
- When Home Assistant announces that it is stopping, or goes offline, shows a native notice on the panel and clears it only once Home Assistant is demonstrably back.

With the default gesture, pull down from the very top edge of the screen to reload the dashboard. On the 1.0 panel app, one pull is a light refresh, and pulling twice in quick succession does a full reload. The renderer also supports an optional idle return to the home dashboard, autoplay of camera streams, and HTTPS with a private certificate authority installed by the user. **Hide Android system bars** gives an edge-to-edge dashboard; swipe from a screen edge to show the bars again. On panels using the app's software navigation bar, **Dashboard** brings the renderer to the front without reloading it, and **Reload** is a separate recovery action.

In Panel Assistant 1.1, with the 1.1 panel app, the **Gestures** card under **All panels → Settings** chooses what each gesture does on every panel: a pull down from the top edge, a swipe in from the left or right edge, a two-finger swipe in any direction, a two-finger double tap, a hold in any corner, and a wave. Actions include going back, stepping to the next or previous dashboard view, opening a dashboard, reloading, waking or turning off the screen, changing the brightness and starting Assist. Others run in Home Assistant: turning the panel's area lights on or off, running a script or automation, or sending a Gesture event. Panel Assistant runs these with the panel's name and area, so one choice works in every room, and a gesture set to one of them also appears on the panel's Gesture event entity, so an automation can act on it.

Out of the box only the top pull does anything. A panel can choose its own action for any gesture under **Set for this panel** in the **Gestures** card on its Configure page; the others follow All panels. A swipe up from the bottom edge, seven taps in the top-left corner and touch to wake stay the same on every panel.

**Zoom (%)** adjusts the size the renderer draws the dashboard at, with 100% as the default. The renderer adds an **App settings** entry to the Home Assistant sidebar that opens the panel's configuration page. On first run it hides the docked sidebar and keeps the connection alive while idle; you can open the sidebar or change these defaults later. The separate **Hide Home Assistant navigation (native)** option asks the frontend to remove its navigation while native kiosk mode is active. If the dashboard is simply the wrong size, see [display sizing](/manage/display-sizing/).

## Requirements and compatibility

The built-in renderer needs both:

- **Home Assistant 2026.4.2 or newer**; and
- an Android System WebView with WebMessage listener and document-start script support for Home Assistant’s native host interface.

Most people only need an up-to-date Android System WebView. The panel app checks those WebView capabilities and probes the Home Assistant version before loading the dashboard. If Home Assistant is temporarily unreachable, the app can reuse a compatible version it previously verified at the same Home Assistant address.

If the panel shows **Home Assistant upgrade required**, upgrade Home Assistant and select **Retry**. Nothing on the panel can substitute for that.

If it shows **This panel’s web viewer is too old**, follow [updating the WebView](/hardware/guides/update-the-webview/). A panel-app update started from Home Assistant can also install a verified compatible WebView when the panel permits it. Other panels need the method described in the guide. After the WebView update, the panel app normally restarts by itself and checks again. If the message stays, restart the panel; **Retry** alone does not pick up a new WebView.

The built-in renderer keeps the same isolated bridge when a compatibility check fails. Another dashboard app may help when Home Assistant itself cannot be upgraded. Apps that use the same system WebView still depend on that WebView’s capabilities.

## Setting it up

On a new or reset panel, select **Set up** on the panel itself, or open its setup page from a laptop or phone (for example, `http://<panel>:8888/setup` with the default port). The guided setup chooses the renderer, signs in to Home Assistant, selects the account default, a dashboard or a specific dashboard tab. On panels with local entity filtering controls, setup also asks about filtering before the first dashboard loads. If you open the setup page in a browser on a laptop or phone, you can sign in to Home Assistant there, so no credentials are typed on the panel. You can also sign in on the panel's own screen.

On a panel that is already set up, use **Visit** on the panel's device page in Home Assistant, then open **Configure**. Under **Home Assistant connection**, enter the Home Assistant URL and choose **Browser sign-in**, then show the advanced settings in the **Dashboard** card and select **Built-in renderer (Panel Assistant)** under **Dashboard app**.

## Dashboard appearance and the Android lock

Advanced settings on the Configure page include three independent controls, each affecting a different layer:

| Configure option                                             | What it changes                                                                                                                                                                                                                                                   | What it does **not** change                                                                                                                                                       |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Hide Home Assistant navigation (native)** (off by default) | Once Home Assistant connects, asks its frontend to hide its navigation. Built-in renderer only.                                                                                                                                                                   | Does not lock Android, hide Android's system bars, or inject or change dashboard CSS. If Home Assistant rejects or does not support the request, the dashboard is left unchanged. |
| **Hide Android system bars** (on by default)                 | Hides Android's status and navigation bars for an edge-to-edge dashboard. Swipe from an edge to show them. Built-in renderer only.                                                                                                                                | Does not stop someone leaving the app, and does not hide Home Assistant's own menus and navigation.                                                                               |
| **Lock Android to dashboard** (off by default)               | When root and network debugging are available, hides Android's system bars and returns to the selected dashboard within about three seconds when another app or Recents opens. This deters casual use; it is not a security boundary against a determined person. | Does not change how the dashboard looks. Has no effect without root. After a reboot there is a 60-second unlocked window for recovery, then the saved lock applies again.         |

For a cleaner dashboard, turn on **Hide Home Assistant navigation (native)** once nobody needs Home Assistant's navigation on the panel; **Hide Android system bars** is already on. Turn on **Lock Android to dashboard** only when you need to discourage casual escape from the app, and only after testing the ways out: the Configure page, the **Android dashboard lock** switch on the panel's device in Home Assistant (created disabled, so enable it first), `adb`, seven rapid taps in the top-left corner, or the unlocked window after a reboot.

With the 1.1 panel app and integration, **All panels → Settings → Built-in renderer** in Panel Assistant sets shared values for dashboard theme, idle return, Android system bars and Home Assistant navigation. A panel can keep its own value for any of these settings and can reset it to the shared value. In Panel Assistant 1.1, **Hide Android system bars** is also a configuration entity on the panel's device in Home Assistant, created disabled.

## Entity filter

:::caution
Automatic learning cannot prove every dependency of a custom card or dynamic template, and an incomplete entity set can leave cards missing or stale. Review the learned set after changing a dashboard, and keep the way to turn the filter off to hand.
:::

The filter applies only to the built-in renderer. It changes the frontend's subscription to Home Assistant, so Home Assistant filters the states before it serialises them and sends them to the panel. Other dashboard apps are unaffected. [Performance](/manage/performance/) explains why this is usually the biggest improvement on a slow panel.

### Automatic workflow

These steps are for panels whose own pages have an **Entities** tab. In Panel Assistant 1.1, with the 1.1 panel app, Panel Assistant can take over the filter once **Entity filtering** is on, and the tab and that setting then go away. If that happens, open **Panel Assistant** in the sidebar, then **All panels → Entity filter**, and choose the dashboard.

1. Use **Visit** on the panel's device page in Home Assistant, then open **Configure** and turn on **Entity filtering** on the **Built-in renderer** card. If the panel uses another dashboard app, first show the advanced settings on the **Dashboard** card and select **Built-in renderer (Panel Assistant)** under **Dashboard app**.
2. Open the **Entities** tab and select **Scan dashboard now**.
3. Visit every dashboard tab and use its controls, pop-ups and conditional content, so the panel can observe what they depend on while running.
4. Review the current, suggested, and stale or noisy lists. Entities you exclude stay in the suggested list while the dashboard still uses them. Pin entities that custom cards or templates use indirectly, and resolve any entity-filter checks shown above the tables.
5. Look at the button next to **Scan dashboard now**. If it says **Subscription up to date**, the filter is already in use. If it says **Enable automatic updates**, select it and confirm. If it says **Apply policy set**, select it. The panel shows the old and new entity counts before asking you to confirm, then reloads the dashboard with the filtered subscription.

![The Entities tab of the panel's web interface, showing the entity subscription filter, the currently subscribed entities and the suggested entities](/screenshots/ui-entities-dark.png)

The Entities page explains why each entity was found, records your manual pins and exclusions, and keeps broad or dynamic rules it recognises visible until you fix them or choose explicitly how to proceed. Behaviour it does not recognise can still exist, so test every dashboard tab after turning the filter on. If anything is missing, search for its entity on the Entities page and pin it. To go back to receiving every entity, turn off **Entity filtering** on the Configure page and reload the dashboard.

### When the panel holds the dashboard

When automatic filtering is on and the filter is not ready, the built-in renderer can show a native hold screen before opening the dashboard. If the hold is still active after about 90 seconds, the renderer can open the dashboard unfiltered while checking for the filter in the background. Home Assistant sign-in and compatibility requirements still apply. On panels with local entity filtering, a first scan that has not finished or that failed is retried with increasing delays. If Home Assistant rejects the panel’s credentials, the panel shows sign-in instructions.

If a scan finds a rule it cannot bound, such as a dashboard generated by a strategy or an unbounded selector, the panel can ask you to ignore eligible rules and continue, turn filtering off, or review the rules on the Entities page. You can make that decision on the panel or from any device on the network. Use **Visit** on the panel’s device page in Home Assistant, then open **Entities**, or go straight to `http://<panel>:8888/entities` (with the default port). On the panel itself, **Open entity settings** on the hold screen opens the same page.

While the entity scan is waiting on a decision, the panel avoids repeatedly scanning the catalogue. It first checks whether the dashboard has changed after five minutes, then increases the interval up to one hour. It can rescan when the dashboard’s configuration or the account default changes, when you make the decision, or when the panel’s Home Assistant settings change.

A panel-app update can require a fresh scan of a dashboard already using a filter. If that scan finds rules that can be ignored, the panel can record them as ignored and resume filtered rendering if it can retain every entity in the previously accepted set and no blocking rule remains. The ignored rules stay visible on the Entities page and can be re-enabled there. This recovery applies only to a scan required by the update. Rules that cannot be ignored, such as a dashboard too large to analyse, can still trigger the hold described above.

### Templates and manual pins

The panel app does not run Home Assistant’s server-rendered dashboard templates, so it cannot know which entities a template returns, and it does not guess. It treats the two kinds of entity a template touches differently.

Entities a template only **reads**, such as a state tested in a condition, need nothing. Home Assistant renders the template itself and sends the panel the result over a separate subscription the filter does not touch. Those entities are meant to be absent from the lists on the Entities page, and adding them would only make the subscription larger for no benefit.

Entities a template **returns** are different. They become cards on the dashboard, which read their state through the filtered subscription, so they do have to be in it. The panel cannot discover them without running the template, and choosing to continue past an entity-discovery check does not add them either; that choice only lets automatic updates carry on without them.

To add one, type any part of its name or ID into the search box at the top of the Entities page. The search covers the Home Assistant catalogue synced to the panel, not only the entities already found, and shows how many matches each table holds. Set every entity you need to **Pinned**. A manual pin stays until you remove it, including across dashboard changes and rescans.

### Reset learned data

Use **Reset learned data** on the Entities page when old dashboard evidence or earlier manual decisions make the candidate misleading. After you confirm, it clears learned dashboard membership and evidence, manual pins and exclusions, and ignored safety decisions. It keeps the known-good active filter and the Home Assistant catalogue used for candidate names, and starts a new scan when learning is on. Reset therefore rebuilds the candidate rather than immediately widening the subscription back to every Home Assistant state.

## Theming

**Dashboard theme** (Configure, then Built-in renderer) decides who chooses between light and dark:

- **Follow Home Assistant** (the default) leaves the choice to Home Assistant. The panel supplies only a starting point: on Android 13 and newer that tracks the system setting live, on Android 10 to 12 it follows the system setting when the dashboard loads, and on Android 9 and older the **Dark mode** toggle (Configure, then Display) sets it. A theme picked inside Home Assistant wins over that starting point.
- **Ambient** chooses light or dark from the room model used by Auto-brightness. Auto-brightness must be enabled; before usable readings arrive it follows Home Assistant. A change needs a full minute of sustained light or darkness.
- **Dark** and **Light** make the panel choose. This is useful when you want a fixed appearance on a wall panel.

Forcing a theme changes the light or dark mode while keeping the selected theme name and custom colour settings. Switching back to **Follow Home Assistant** restores the previous mode, or Auto if no mode was set. The panel’s forced mode is never saved to the Home Assistant account.

A named Home Assistant theme that only defines one mode can still choose the appearance. If Home Assistant overrides the panel’s requested mode, the **Runtime diagnostics** card in the panel’s web interface reports the override, and the `/diag` report’s `[renderer]` line carries `theme_overridden=true`.

The panel's web interface is separate from all of this and always follows the browser you are viewing it in.

## Using a separate dashboard app instead

If a panel needs one of the capabilities listed under [Limits](#limits), open the Configure page, show the advanced settings on the **Dashboard** card, and select the other installed dashboard app under **Dashboard app**. The change is sent to the panel as soon as you choose it; there is no Save button. Do not choose **Auto** for this, because Auto uses the built-in renderer whenever it is ready.

## Limits

- **One Home Assistant server per dashboard.** The built-in renderer does not receive the Companion app’s Android push notifications. With the 1.1 panel app and integration, it supports [panel notification cards](/manage/notifications/), with a local chime on supported panels. For multiple servers or Companion push notifications, use a separate dashboard app that supports them. Assist voice control comes from the panel’s own [voice assistant](/manage/voice-assistant/) on a panel with a microphone, whichever dashboard app is active.
- **No file chooser or casting-style playback.** The built-in renderer supports full-screen dashboard video.
- A **compatible system WebView** is still needed to render the Home Assistant frontend. An obsolete WebView raises a health warning in the web interface; update it using the [method for your panel](/hardware/guides/update-the-webview/).
- Browser sign-in works without root.
