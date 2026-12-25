---
title: Meta Portal Go
description: Hardware facts for the Meta Portal Go, the battery-powered 10.1 inch 2021 Portal, and what to expect running Panel Assistant on it based on the measured Portal 10 inch (2nd gen).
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

:::note
**Untested.** No Portal Go has been run with Panel Assistant yet, and the Android codename it reports has not been seen by the project. In Panel Assistant 1.1 the Portal Go has its own profile, which the panel app picks when the Portal reports `terry`, the codename community research reports for this model. The profile has not yet been confirmed on a unit.

The camera and the voice assistant start switched off, and you can turn them on in Configure if Android reports a camera and a microphone, but neither has been checked on this model. Because the profile declares the battery, the panel gives Home Assistant battery level, status, temperature and health sensors and an External power connected binary sensor.
:::

The Portal Go is the portable 2021 Portal: the same 10.1 in, 1280×800 screen size as the 10" (2nd gen), with a 44 Wh battery and a charging cradle. As a wall panel it would normally sit on its cradle; the battery mainly matters because a panel that is always on keeps it fully charged. Meta's ADB documentation covers it, with its USB-C port behind a rubber cover.

|          | Portal Go                                   | Portal 10" (2nd gen), measured |
| -------- | ------------------------------------------- | ------------------------------ |
| Screen   | 10.1 in, 1280×800                           | 10.1 in, 1280×800              |
| SoC      | Not published                               | Qualcomm QCS605                |
| Camera   | 12 MP ultra-wide                            | 13 MP sensor                   |
| Audio    | Four microphones, two speakers and a woofer | Two microphones, one speaker   |
| Power    | 44 Wh battery, charging cradle              | Mains adapter                  |
| Android  | 10                                          | 10                             |
| Released | 2021                                        | 2019                           |

## Setup and use

Everything below was measured on the [Portal 10" (2nd gen)](/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform. It has not been checked on this model. Read each section on that page:

- [Before you buy](/hardware/panels/meta/portal-10-gen2/#before-you-buy): the Meta account that has to stay signed in, and ADB that does not survive a restart by default. Once the panel app is installed, its optional **Keep USB ADB on** setting can turn USB debugging back on after a restart. Network debugging is still lost.
- [Enabling ADB](/hardware/panels/meta/portal-10-gen2/#enabling-adb) and [installing Panel Assistant](/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [What works](/hardware/panels/meta/portal-10-gen2/#what-works) and [current limitations](/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Updates](/hardware/panels/meta/portal-10-gen2/#updates), [privacy](/hardware/panels/meta/portal-10-gen2/#privacy) and the [factory reset](/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

On first start the panel app picks the profile from what the Portal reports about itself; see [how the panel app recognises a Portal](/hardware/panels/meta/#how-to-tell-which-model-you-have). The device codename this model reports is the most useful thing an owner can [send in](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

## Firmware

Community research reports Portal Go on `terry`, firmware `5051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

See the [Portal Go firmware catalogue](/hardware/firmware/builds/meta-portal-go/) for indexed builds, original Meta download URLs and Internet Archive copies.

## Sources

- [Tech Advisor, Portal Go](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) and [Meta, Portal Go tech specs](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): screen, camera, audio and battery.
- [Meta for Developers: Portal setup for Android apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android version, the ADB procedure and the USB-C port.
