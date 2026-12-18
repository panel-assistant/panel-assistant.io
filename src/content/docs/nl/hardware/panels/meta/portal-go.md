---
title: Meta Portal Go
description: Hardwaregegevens van de Meta Portal Go, een 10.1-inch Portal uit 2021 met een accu, en wat je op basis van metingen aan de Portal 10 inch (2e generatie) kunt verwachten als je er Panel Assistant op gebruikt.
vendor: Meta
model: Portal Go
soc: Niet gepubliceerd
android: '10'
screen: 10.1 inch, 1280 × 800
support: Niet getest
root: Geen root nodig; naar verwachting volstaat de ADB-schakelaar van Meta
webview_ships_with: 'Voor dit model niet vastgesteld'
webview_can_reach: 'Voor dit model niet vastgesteld. Dat de standaardfirmware alleen Meta als WebView-aanbieder toestaat, is bevestigd op de Portal 10 inch (2e generatie).'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
---

<div lang="en">

:::note
**Niet getest.** Panel Assistant heeft nog op geen enkele Portal Go gedraaid. Het project heeft de Android-codenaam die het toestel doorgeeft nog niet kunnen vaststellen. In Panel Assistant 1.1 heeft de Portal Go een eigen profiel. De paneel-app kiest dit profiel als het toestel `terry` doorgeeft, de codenaam die volgens onderzoek uit de community bij dit model hoort. Dit profiel is nog niet op een toestel bevestigd. De camera en microfoon blijven uit tot ze op dit model zijn gecontroleerd. Omdat het profiel een accu opgeeft, maakt het paneel in Home Assistant sensoren voor batterijniveau, batterijstatus, batterijtemperatuur en batterijconditie beschikbaar, samen met de binaire sensor **Externe voeding aangesloten**.
:::

The Portal Go is the portable 2021 Portal: the same 10.1 in, 1280×800 screen size as the 10" (2nd gen), with a 44 Wh battery and a charging cradle. As a wall panel it would normally sit on its cradle; the battery mainly matters because a panel that is always on keeps it fully charged. Meta's ADB documentation covers it, with its USB-C port behind a rubber cover.

</div>

|             | Portal Go                                        | Portal 10" (2e generatie), gemeten |
| ----------- | ------------------------------------------------ | ---------------------------------- |
| Scherm      | 10.1 inch, 1280×800                              | 10.1 inch, 1280×800                |
| SoC         | Niet gepubliceerd                                | Qualcomm QCS605                    |
| Camera      | 12 MP ultragroothoek                             | 13 MP-sensor                       |
| Audio       | Vier microfoons, twee luidsprekers en een woofer | Twee microfoons en één luidspreker |
| Voeding     | Accu van 44 Wh, laadstation                      | Netadapter                         |
| Android     | 10                                               | 10                                 |
| Uitgebracht | 2021                                             | 2019                               |

<div lang="en">

## Setup and use

Everything below was measured on the [Portal 10" (2nd gen)](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform. It has not been checked on this model. Read each section on that page:

- [Before you buy](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#before-you-buy): the Meta account that has to stay signed in, and ADB that does not survive a restart.
- [Enabling ADB](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#enabling-adb) and [installing Panel Assistant](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [What works](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#what-works) and [current limitations](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Updates](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#updates), [privacy](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#privacy) and the [factory reset](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

On first start the panel app picks the profile from what the Portal reports about itself; see [how the panel app recognises a Portal](https://panel-assistant.io/hardware/panels/meta/#how-to-tell-which-model-you-have). The device codename this model reports is the most useful thing an owner can [send in](https://github.com/panel-assistant/android/issues).

## Firmware

Community research reports Portal Go on `terry`, firmware `5051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

See the [Portal Go firmware catalogue](https://panel-assistant.io/hardware/firmware/builds/meta-portal-go/) for indexed builds, original Meta download URLs and Internet Archive copies.

## Sources

- [Tech Advisor, Portal Go](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) and [Meta, Portal Go tech specs](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): screen, camera, audio and battery.
- [Meta for Developers: Portal setup for Android apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android version, the ADB procedure and the USB-C port.

</div>
