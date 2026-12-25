---
title: How it works
description: What Panel Assistant puts on a panel and what stays in Home Assistant.
---

Panel Assistant has two parts: an integration in Home Assistant and an app on each panel. The integration installs the app for you. To begin, follow [Getting started](/start/getting-started/).

## In Home Assistant: the integration

On Home Assistant 2026.11 or newer, install the integration from the Marketplace. On 2026.8.3 through 2026.10, [use HACS](/home-assistant/custom-integration/).

Give it a new panel's network address, or plug the panel into your laptop. It checks the panel, installs the app, starts it and then creates the device.

If a panel already runs the app, the integration adds it without reinstalling.

Every panel appears as a device with its own status and diagnostics. Administrators can also open a panel's own web interface from the Panel Assistant sidebar.

## On the panel: the app

- **Shows your existing Home Assistant dashboard.** With entity filtering, which setup may offer, it asks for only the entities the dashboard uses. On a cheap panel that is most of the difference between lag and no lag.
- **Runs the hardware.** The screen, LEDs, buttons, relays and sensors your model has appear in Home Assistant as entities. A feature that is missing is left out, or shown as unavailable with the reason.
- **Runs the home screen.** The app replaces the vendor's home screen, which [removal](/manage/removal-risks/#what-removal-does) tries to restore. It adds on-screen navigation to a panel without buttons and serves a status page on your network.
- **Recovers on its own** when something goes wrong.

Some models have their own [hardware profile](/reference/profiles/), a plain text file you can edit in your browser.

A [compatible panel](/install/supported-panels/#what-a-panel-needs) without one starts on the Generic profile. That covers the dashboard, brightness, audio, navigation and standard Android sensors, such as light and proximity. LEDs, buttons and relays need a profile for your model, which you can [ask for or write](/install/supported-panels/#every-other-android-panel).

Some pages on this site call the app ha-paneld. It is the same app, so there is nothing extra to install.

## Where the pieces live

The [integration](https://github.com/panel-assistant/ha-integration) and the [app](https://github.com/panel-assistant/android) are free and open source, with no vendor code inside.

## What it is not

Panel Assistant is for dedicated, mains-powered wall panels. Tablets and phones can run it, but it is not designed for them. It runs the dashboards you already have and does not build new ones.

Panel Assistant is not finished, and hardware support varies by model. Check yours in [Is my panel supported?](/install/supported-panels/)
