---
title: Getting started
description: From a bare Android wall panel to your Home Assistant dashboard in minutes, with Home Assistant guiding you through every step.
---

You need Home Assistant 2026.8.3 or newer, and an ARM wall panel running Android 8.0 or newer with debugging access. Check your model in the [panel guide](/install/supported-panels/) first.

## 1. Install the integration

- **2026.11 or newer:** open **Settings**, **Marketplace** and install Panel Assistant. Follow any restart prompt.
- **2026.8.3 through 2026.10:** [install it through HACS](/home-assistant/custom-integration/), then restart Home Assistant.

## 2. Switch on debugging

1. On most panels, open **Settings**, then **About**, and tap **Build number** seven times.
2. In **Settings**, open **Developer options**.
3. For USB, turn on **USB debugging**. For a network install, turn on **network ADB on TCP port 5555** instead.
4. On a new Sonoff NSPanel Pro, open the built-in eWeLink app on the panel at least once before you install.

Not every panel has a network ADB switch, so check your model's [hardware page](/hardware/) for another way. If network access is unavailable, use USB once USB debugging and a USB data port are confirmed for your model. See [Prepare the panel](/install/prepare-a-panel/).

## 3. Add the panel

In Home Assistant, go to **Settings**, **Devices and services**, **Add integration**, and choose **Panel Assistant**.

### Over USB

You can set up a new panel before it goes on the wall. If the panel is wired into the mains, switch off the breaker before you take it off the wall. Keep it off while the panel is connected to a computer.

Use a computer with Chrome, Edge or another Chromium-based browser, and a USB data cable. On a Sonoff NSPanel Pro 120P, USB can erase the panel's apps and settings, so [try the network first](/hardware/panels/sonoff/#gaining-adb-and-root-access).

Before or after the install, join the panel to Wi-Fi in its Settings app. See [Install over USB](/install/install-over-usb/) for help.

Choose **Install using USB on this computer**, then **Open the USB installer**. Keep the recommended version and press **Continue**.

<div class="pa-steps" role="region" aria-label="Installing over USB, step by step" tabindex="0">
<figure>
<figcaption><span>1</span> Choose Install using USB</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="The Set up a panel step in Home Assistant, offering Add a panel on your network or Install using USB on this computer">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="The Set up a panel step in Home Assistant, offering Add a panel on your network or Install using USB on this computer">
</figure>
<figure>
<figcaption><span>2</span> Plug the panel in, press Find my panel and choose it in your browser's list</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="The USB installer asking you to plug the panel in and press Find my panel">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="The USB installer asking you to plug the panel in and press Find my panel">
</figure>
<figure>
<figcaption><span>3</span> Allow debugging on the panel if asked</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="The USB installer waiting while you tap Allow on the panel's screen">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="The USB installer waiting while you tap Allow on the panel's screen">
</figure>
<figure>
<figcaption><span>4</span> Press Install</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="The USB installer ready to install, with a single Install button">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="The USB installer ready to install, with a single Install button">
</figure>
<figure>
<figcaption><span>5</span> Done</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="The USB installer confirming the install and opening the panel's setup">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="The USB installer confirming the install and opening the panel's setup">
</figure>
</div>

### On your network

Use this if the panel is already on the wall. Join it to your network in its Settings app. Find its address there, if shown, or in your router's list of connected devices.

<div class="pa-steps" role="region" aria-label="Adding a panel on your network, step by step" tabindex="0">
<figure>
<figcaption><span>1</span> Choose Add a panel on your network</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="The Set up a panel step in Home Assistant, offering Add a panel on your network or Install using USB on this computer">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="The Set up a panel step in Home Assistant, offering Add a panel on your network or Install using USB on this computer">
</figure>
<figure>
<figcaption><span>2</span> Enter the panel's address</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="The Add a panel step, with the panel's IP address entered">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="The Add a panel step, with the panel's IP address entered">
</figure>
<figure>
<figcaption><span>3</span> Pick a version, if asked</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="The Choose a version step, with the newest version at the top of the list">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="The Choose a version step, with the newest version at the top of the list">
</figure>
<figure>
<figcaption><span>4</span> Allow debugging, if asked</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant waiting for you to tick Always allow from this computer and tap Allow on the panel; it carries on automatically">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant waiting for you to tick Always allow from this computer and tap Allow on the panel; it carries on automatically">
</figure>
</div>

If the panel asks to allow debugging, tick **Always allow from this computer** and tap **Allow**. Then confirm the install.

## 4. Finish the setup wizard

After a network install, finish on the panel or open the setup link Home Assistant offers. Use a browser on the panel's network for the link. If Home Assistant asks you to check again, finish setup, then select **Submit** there.

After a USB install, follow the installer window.

The panel connects as the Home Assistant account you sign in with. If your browser is signed in as you, the panel may connect as you. To give the panel its own account, sign in as that account instead.

<div class="pa-steps pa-steps--panel" role="region" aria-label="The panel setup wizard, step by step" tabindex="0">
<figure>
<figcaption><span>1</span> Name the panel</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="662" alt="The Name this panel step, with Panel ID and Friendly name fields and example entity IDs">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="662" alt="The Name this panel step, with Panel ID and Friendly name fields and example entity IDs">
</figure>
<figure>
<figcaption><span>2</span> Sign in to Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="The wizard offering to sign in from this browser or on the panel, using the Home Assistant account the panel should connect as">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="The wizard offering to sign in from this browser or on the panel, using the Home Assistant account the panel should connect as">
</figure>
<figure>
<figcaption><span>3</span> Pick the dashboard and area</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="The wizard with a dashboard and a Home Assistant area selected for the panel">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="The wizard with a dashboard and a Home Assistant area selected for the panel">
</figure>
<figure>
<figcaption><span>4</span> Turn on the entity filter, if asked</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="The wizard recommending the entity filter for this panel, with the Home Assistant entity count">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="The wizard recommending the entity filter for this panel, with the Home Assistant entity count">
</figure>
<figure>
<figcaption><span>5</span> All set</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="The wizard confirming the panel is set up and showing the dashboard">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="The wizard confirming the panel is set up and showing the dashboard">
</figure>
</div>

If the wizard warns about the panel's browser engine, follow the [WebView guide](/hardware/guides/update-the-webview/). You can finish the wizard, but Home Assistant waits until the panel can show your dashboard.
