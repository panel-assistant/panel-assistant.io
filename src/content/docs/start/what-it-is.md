---
title: How it works
description: What Panel Assistant puts on a panel and what stays in Home Assistant.
---

Panel Assistant has two parts: an integration in Home Assistant and an app on each panel. The integration installs the app for you. To begin, follow [Getting started](/start/getting-started/).

## In Home Assistant: the integration

You install the integration from the Marketplace. Give it a new panel's address, or plug the panel into your laptop. It checks the panel, installs the app, starts it and then creates the device.

If a panel already runs the app, the integration adopts it instead.

Every panel appears as a device with its own status and diagnostics. Administrators can also open a panel's own web interface from the Panel Assistant sidebar.

## On the panel: the app

- **Shows your existing Home Assistant dashboard.** With entity filtering, it asks for only the entities the dashboard uses. On a cheap panel that is most of the difference between lag and no lag.
- **Runs the hardware.** The screen, LEDs, buttons, relays and sensors your model has appear in Home Assistant as entities. A feature that is missing is left out, or shown as unavailable with the reason.
- **Looks after itself.** The app replaces the vendor launcher and adds on-screen navigation to a panel without buttons. It serves a status page on your network and recovers on its own when something goes wrong.

Each model has a [hardware profile](/reference/profiles/), a plain text file you can edit in your browser.

A compatible ARM Android panel without one starts on the Generic profile. That covers the dashboard, sensors, brightness, audio and navigation that any Android device can provide. The panel gains its other hardware only as its profile is filled in.

Some pages on this site call the app ha-paneld.

## Where the pieces live

The [integration](https://github.com/panel-assistant/ha-integration) and the [app](https://github.com/panel-assistant/android) are free and open source, with no vendor code inside.

## What it is not

Panel Assistant is for dedicated, mains-powered wall panels. Tablets and phones can run it, but it is not designed for them. It does not build new dashboards.

Panel Assistant is not finished, and hardware support varies by model. Check yours in [Is my panel supported?](/install/supported-panels/)
