---
title: The built-in renderer
description: Set up the panel app's own dashboard display, filter its entities, and recover when it fails.
---

The panel app draws your Home Assistant dashboard itself, so you need no separate dashboard app. Guided setup chooses this built-in renderer for you.

## Setting it up

On a new or reset panel:

1. Select **Set up** on the panel, or open its setup page from a laptop or phone. With the default port, that is `http://<panel>:8888/setup`.
2. Sign in to Home Assistant, on the panel's screen or in the laptop or phone browser.
3. Choose the account default, a dashboard or a specific dashboard tab.
4. If setup asks about entity filtering, choose whether to use the [entity filter](#entity-filter).

On a panel that is already set up:

1. Select **Visit** on the panel's device page in Home Assistant, then open **Configure**.
2. Under **Home Assistant connection**, enter the Home Assistant URL and choose **Browser sign-in**. This works without root.
3. Show the advanced settings in the **Dashboard** card.
4. Under **Dashboard app**, select **Built-in renderer (Panel Assistant)**.

If the dashboard is the wrong size, change **Zoom (%)**, an advanced setting that starts at 100%, or see [display sizing](/manage/display-sizing/).

To return to the main dashboard when nobody touches the panel, set **Idle return to home (min)** in the **Built-in renderer** card. `0` turns it off. **Home dashboard**, in the **Dashboard** card, chooses where it returns.

## Show a page you built yourself

A panel can show your own web page inside a normal Home Assistant dashboard. Home Assistant's own **Webpage** card does this, with nothing extra to install.

1. Put the page in the `www` folder of your Home Assistant configuration, for example as `www/hallway.html`. If you had to create the folder, restart Home Assistant.
2. In Home Assistant, add a view to a dashboard and set its **Layout** to **Panel (single card)**.
3. Add a **Webpage** card to it with the address `/local/hallway.html`.
4. On the panel's Configure page, choose that dashboard under **Home dashboard**.

The page fills the dashboard below Home Assistant's top bar, and [panel notifications](/manage/notifications/) still appear over it.

Anyone who can reach your Home Assistant can open files in `www` without signing in, so keep passwords and access tokens out of the page. If the page reads Home Assistant entities through the dashboard and the [entity filter](#entity-filter) is on, pin those entities.

## Entity filter

The filter makes Home Assistant send the panel only the entities its dashboard uses. This is usually the [biggest improvement on a slow panel](/manage/performance/). It works only with the built-in renderer.

The filter can miss entities that custom cards or templates need, which leaves cards missing or stale. To receive every entity again, turn off **Entity filtering** on the Configure page, if shown, and reload the dashboard. If Panel Assistant 1.1 manages the filter, pin the missing entity instead.

### Automatic workflow

1. Select **Visit** on the panel's device page, then open **Configure**. On the **Built-in renderer** card, turn on **Entity filtering**; if it is missing, follow the Panel Assistant 1.1 steps below.
2. Open the **Entities** tab and select **Scan dashboard now**. If there is no such tab, follow the same 1.1 steps.
3. Visit every dashboard tab and use its controls, pop-ups and conditional content.
4. Review the current, suggested, and stale or noisy lists. Resolve any entity-filter checks shown above the tables.
5. Search for each entity that custom cards or templates use indirectly, and set it to **Pinned**.
6. If the button next to **Scan dashboard now** says **Enable automatic updates** or **Apply policy set**, select it and confirm. **Subscription up to date** means the filter is already in use.
7. Test every dashboard tab, and pin the entity of anything missing. Review the lists again whenever you change the dashboard.

![The Entities tab of the panel's web interface, showing the entity subscription filter, the currently subscribed entities and the suggested entities](/screenshots/ui-entities-dark.png)

With Panel Assistant 1.1 and the 1.1 panel app, Panel Assistant can take over once **Entity filtering** is on. The **Entities** tab and the **Entity filtering** setting then go away.

Open **Panel Assistant** in the sidebar, then **All panels → Entity filter**, and choose the dashboard. If a card goes missing or stops updating, [pin its entity there](/manage/performance/#if-panel-assistant-manages-the-filter).

### Templates and manual pins

Pin every entity that a template returns as a card. The panel cannot find these itself, and continuing past an entity-filter check does not add them. Entities a template only reads need no pin.

### When the panel holds the dashboard

The panel can show a hold screen while the filter is not ready. After about 90 seconds, it can open the dashboard unfiltered and keep checking in the background.

The panel may ask for a decision. You can ignore eligible rules and continue, turn filtering off, or review the rules. To review them, select **Open entity settings**, or open `http://<panel>:8888/entities` from another device.

You can re-enable ignored rules on the Entities page. After a panel-app update, the panel may ignore some rules itself.

### Reset learned data

If the suggestions are misleading, use **Reset learned data** on the Entities page. It clears your manual pins and exclusions, ignored safety decisions and everything learned about the dashboard. The active filter stays in place.

## Startup and recovery

Pull down from the very top edge of the screen to reload the dashboard. On the 1.0 panel app, pull twice quickly for a full reload.

| What you see                                                                    | What to do                                                                                                                                           |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Reconnecting to Home Assistant…**, or a notice that it is stopping or offline | Wait. The panel keeps retrying.                                                                                                                      |
| Sign-in instructions                                                            | Home Assistant rejected the login. Follow the instructions.                                                                                          |
| **Home Assistant upgrade required**                                             | Upgrade Home Assistant to 2026.4.2 or newer, then select **Retry**.                                                                                  |
| **This panel’s web viewer is too old**                                          | [Update the WebView](/hardware/guides/update-the-webview/). If the message stays, restart the panel; **Retry** alone does not pick up a new WebView. |
| The admin launcher instead of the dashboard                                     | The dashboard page kept crashing. See [troubleshooting](/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).        |

## Dashboard appearance and the Android lock

These controls are in the advanced settings on the Configure page:

| Configure option                                             | What it does                                                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Hide Home Assistant navigation (native)** (off by default) | Asks Home Assistant to hide its navigation. Built-in renderer only. Does not lock Android.                                                                                                                                                                                                              |
| **Hide Android system bars** (on by default)                 | Hides Android's status and navigation bars. Swipe from an edge to show them. Built-in renderer only. Does not stop someone leaving the app.                                                                                                                                                             |
| **Lock Android to dashboard** (off by default)               | Hides Android's system bars and returns to the dashboard within about three seconds when another app or Recents opens. Needs [root and network debugging](/hardware/guides/root-access/), and has no effect without root. Deters casual use; it is not a security boundary against a determined person. |

Turn on **Hide Home Assistant navigation (native)** only once nobody needs that navigation on the panel.

Before you turn on **Lock Android to dashboard**, test the ways out:

- the Configure page;
- the **Android dashboard lock** switch on the panel's device in Home Assistant, which is created disabled, so enable it first;
- `adb`;
- seven rapid taps in the top-left corner, which turn the lock off;
- the 60-second unlocked window after a reboot, before the lock applies again.

With the 1.1 panel app and integration, **All panels → Settings → Built-in renderer** sets shared values. They cover dashboard theme, idle return, Android system bars and Home Assistant navigation. A panel can keep its own value.

## Gestures

In Panel Assistant 1.1, with the 1.1 panel app, use the **Gestures** card under **All panels → Settings**. It sets what each gesture does on every panel. To change one panel, use **Set for this panel** in the **Gestures** card on its Configure page.

Only the top pull does anything at first. You can set:

- a pull down from the top edge, or a swipe in from the left or right edge;
- a two-finger swipe in any direction, or a two-finger double tap;
- a hold in any corner;
- a wave.

A gesture can change the dashboard view, open or reload a dashboard, control the screen or brightness, or start Assist. It can also switch the panel's area lights, run a Home Assistant script or automation, or send a Gesture event.

A swipe up from the bottom edge, seven taps in the top-left corner and touch to wake cannot be changed.

## Theming

Set **Dashboard theme** on the Configure page, under **Built-in renderer**:

- **Follow Home Assistant** (the default) lets Home Assistant choose light or dark.
- **Ambient** follows the light in the room and needs Auto-brightness turned on. A change needs a full minute of sustained light or darkness.
- **Dark** and **Light** fix the appearance.

With **Follow Home Assistant**, the starting point depends on the Android version:

- **Android 13 and newer:** follows the system setting live.
- **Android 10 to 12:** follows the system setting when the dashboard loads.
- **Android 9 and older:** follows the **Dark mode** toggle on the Configure page, under **Display**.

Home Assistant can still override the panel's choice, for example with a theme that has only one mode.

## Limits

- It needs **Home Assistant 2026.4.2 or newer**.
- It needs an [up-to-date Android System WebView](/hardware/guides/update-the-webview/) with WebMessage listener and document-start script support.
- It shows one Home Assistant server per dashboard.
- It does not receive the Companion app’s Android push notifications. With the 1.1 panel app and integration, it supports [panel notification cards](/manage/notifications/).
- It has no file chooser or casting-style playback. Full-screen dashboard video works.
- HTTPS with a private certificate authority works once you install the authority on the panel.

[Assist voice control](/manage/voice-assistant/) works with any dashboard app on a panel with a microphone.

## Using a separate dashboard app instead

Use one if you need several Home Assistant servers or Companion push notifications.

1. Open the Configure page and show the advanced settings on the **Dashboard** card.
2. Under **Dashboard app**, select the other installed app, which applies at once. Do not choose **Auto**, which uses the built-in renderer whenever it is ready.
