---
title: Meta Portal Mini
description: Set up Panel Assistant on the 8 inch Meta Portal Mini, which is untested, and see its hardware facts.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 in, 1280 × 800
support: Untested
root: No root; Meta's ADB switch is expected to be enough
webview_ships_with: 'Not established for this model'
webview_can_reach: 'Not established — the firmware accepts only Meta’s WebView, so only Meta can raise it. This is read from the firmware and not yet checked on a unit'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
---

**Untested.** No Portal Mini has been run with Panel Assistant yet.

Follow the steps for the [Portal 10" (2nd gen)](/hardware/panels/meta/portal-10-gen2/). They are expected to work here.

## Set it up

1. Read [Before you buy](/hardware/panels/meta/portal-10-gen2/#before-you-buy). Your Facebook account must stay signed in, or you may not be able to turn ADB back on.
2. [Turn on ADB](/hardware/panels/meta/portal-10-gen2/#enabling-adb) (USB debugging). By default it does not survive a restart.
3. [Install Panel Assistant](/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). **Zoom (%)** starts at 100 on a Portal Mini, not 85. Change it only if the dashboard looks wrong.
4. Optional: turn on the panel app's **Keep USB ADB on** setting. After a restart it can restore USB debugging, not network debugging.

Normal [updates](/hardware/panels/meta/portal-10-gen2/#updates) need neither USB nor network debugging.

Then see [what works](/hardware/panels/meta/portal-10-gen2/#what-works), [current limitations](/hardware/panels/meta/portal-10-gen2/#current-limitations) and [privacy](/hardware/panels/meta/portal-10-gen2/#privacy).

Use a [factory reset](/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) only as a last resort. It erases everything, including the panel app and its settings. Setting up again needs Meta's sign-in.

One owner reports that the Portal Mini identifies as `omni`, so it gets the [Meta Portal family profile](/hardware/panels/meta/#how-to-tell-which-model-you-have). If you own one, please [report its device codename](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

## Hardware

|              | Portal Mini                                             |
| ------------ | ------------------------------------------------------- |
| Screen       | 8 in, 1280×800                                          |
| SoC          | Qualcomm QCS605                                         |
| RAM          | 3 GB LPDDR4X                                            |
| Storage      | 8 GB                                                    |
| Android      | 10                                                      |
| Audio        | Speaker; microphones not confirmed                      |
| Connectivity | Wi-Fi 5, Bluetooth 5.0, USB-C behind the speaker grille |
| Released     | 2019                                                    |

## Firmware

Find builds in the [Portal Mini firmware catalogue](/hardware/firmware/builds/meta-portal-mini-8/).

Community research reports firmware `3051355900018050` as a tested target for [CVE-2026-43499](/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant does not need this exploit and has not tested it.

## Sources

- [TechInsights, Facebook Portal Mini DT90GB teardown](https://www.techinsights.com/products/ddt-2007-804): the QCS605 processor.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): screen, memory, storage, Android version, connectivity and release.
