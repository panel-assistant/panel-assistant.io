---
title: Meta Portal Go
description: What to expect when running Panel Assistant on the Meta Portal Go, the battery-powered 10.1 inch Portal from 2021. Untested so far.
vendor: Meta
model: Portal Go
soc: Not published
android: '10'
screen: 10.1 in, 1280 × 800
support: Untested
root: No root; Meta's ADB switch is expected to be enough
webview_ships_with: 'Not established for this model'
webview_can_reach: 'Not established — the firmware accepts only Meta’s WebView, so only Meta can raise it. This is read from the firmware and not yet checked on a unit'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
---

**Untested:** no Portal Go has run Panel Assistant yet. The links below lead to instructions for the [Portal 10" (2nd gen)](/hardware/panels/meta/portal-10-gen2/), the model we tested. Most should apply here, as both run the same Meta software on Android 10.

Two things may differ on the Portal Go:

- **Before 1.1.0-rc2, app updates may be refused.** Earlier versions do not turn off Meta's app check, screensaver or swipe-up bar on codename `terry`. Community research reports that codename for this model.
- **The factory reset may not work.** It starts by unplugging the power, and this model has a battery. A reset erases everything, and setting up again needs Meta's sign-in.

## Setup

1. Read [Before you buy](/hardware/panels/meta/portal-10-gen2/#before-you-buy). The Meta account must stay signed in, or you may be unable to turn ADB back on.
2. [Turn on ADB](/hardware/panels/meta/portal-10-gen2/#enabling-adb), which lets your computer install the app over a USB-C data cable. The USB-C port is behind a rubber cover.
3. [Install Panel Assistant](/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Optional: turn on **Keep USB ADB on**, under advanced **System** settings on the panel's **Configure** page. After a restart it can turn USB debugging back on, but not network debugging.

See also [what works](/hardware/panels/meta/portal-10-gen2/#what-works), [current limitations](/hardware/panels/meta/portal-10-gen2/#current-limitations), [updates](/hardware/panels/meta/portal-10-gen2/#updates), [privacy](/hardware/panels/meta/portal-10-gen2/#privacy) and the [factory reset](/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

## Camera, voice and battery

None of this has been checked on a Portal Go.

- **Camera and voice assistant:** both start switched off. You can turn them on in **Configure** if Android reports a camera and a microphone.
- **Battery:** Home Assistant should get battery level, status, temperature and health sensors, and an **External power connected** binary sensor. This needs Panel Assistant 1.1 and a panel that reports `terry`.

If you own one, please [send in](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) the [codename it reports](/hardware/panels/meta/#how-to-tell-which-model-you-have).

## Hardware

|          | Portal Go                                   |
| -------- | ------------------------------------------- |
| Screen   | 10.1 in, 1280×800                           |
| SoC      | Not published                               |
| Camera   | 12 MP ultra-wide                            |
| Audio    | Four microphones, two speakers and a woofer |
| Power    | 44 Wh battery, charging cradle              |
| Android  | 10                                          |
| Released | 2021                                        |

## Firmware

[Portal Go builds and downloads](/hardware/firmware/builds/meta-portal-go/).

Community research reports `terry`, firmware `5051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. Panel Assistant does not need or use this, and has not tested it. See [the security note](/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

## Sources

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) and [Meta tech specs](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): screen, camera, audio and battery.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android version, ADB and USB-C port.
