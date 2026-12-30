---
title: Meta Portal+ (2nd gen)
description: Hardware facts and setup links for the Meta Portal+ (2nd gen), the 14 inch 2021 Portal, which is untested with Panel Assistant.
vendor: Meta
model: Portal+ (2nd gen)
soc: Not published
android: '10'
screen: 14 in, 2160 × 1440
support: Untested
root: No root; Meta's ADB switch is expected to be enough
webview_ships_with: 'Not established for this model'
webview_can_reach: 'Not established — the firmware accepts only Meta’s WebView, so only Meta can raise it. This is read from the firmware and not yet checked on a unit'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2nd gen)
  order: 3
---

**Untested with Panel Assistant.**

Follow the steps for the tested [Portal 10" (2nd gen)](/hardware/panels/meta/portal-10-gen2/). They are expected to apply here, because both run the same Meta software on Android 10.

## Setup and use

1. Read [Before you buy](/hardware/panels/meta/portal-10-gen2/#before-you-buy). The Meta account must stay signed in, and by default ADB is lost on restart.
2. [Enable ADB](/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Install Panel Assistant](/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Optional, with the Meta Portal family profile: turn on **Keep USB ADB on**, on **Configure** under advanced **System** settings. After a restart it can turn USB debugging back on, but not network debugging.
5. [Send in the device codename](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) your Portal reports. We have not seen one from this model ourselves.

The app [picks its profile](/hardware/panels/meta/#how-to-tell-which-model-you-have) by itself. If your Portal+ reports `cipher` or `omni`, it uses the Meta Portal family profile. Otherwise it uses the Generic profile.

Community research reports `cipher` for this model. Before 1.1.0-rc2, Panel Assistant does not turn off Meta's app check on `cipher`, so app updates may be refused.

As a last resort, the 10" model's [factory reset](/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) is expected to work here too. It erases everything, and setting up again needs Meta's sign-in.

## Hardware

|         | Portal+ (2nd gen)                                       |
| ------- | ------------------------------------------------------- |
| Screen  | 14 in, 2160×1440, landscape, tilting stand              |
| SoC     | Not published                                           |
| Camera  | 12 MP, 131° field of view                               |
| Audio   | Four microphones, two speakers and a subwoofer          |
| Privacy | Camera and microphone off button, built-in camera cover |
| Network | Dual-band Wi-Fi, Bluetooth 5.1                          |

To compare, see the [10" model's specifications](/hardware/panels/meta/portal-10-gen2/#specifications). The rotating 15.6 in model is the [Portal+ (1st gen)](/hardware/panels/meta/portal-gen1/).

## Firmware

The [firmware catalogue](/hardware/firmware/builds/meta-portal-plus-gen2/) lists builds and downloads.

Community research lists firmware `4051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. Panel Assistant does not need it, and we have not tested it; see [its limits and source](/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

## Sources

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) and [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): screen, camera, privacy controls and radios.
- [Meta for Developers: Portal setup for Android apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android version and ADB procedure.
