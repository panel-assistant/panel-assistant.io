---
title: Meta Portal+ (2e generatie)
description: Hardwaregegevens van de Meta Portal+ (2e generatie), een 14-inch Portal uit 2021, en wat je op basis van metingen aan de Portal 10 inch (2e generatie) kunt verwachten als je er Panel Assistant op gebruikt.
vendor: Meta
model: Portal+ (2nd gen)
soc: Niet gepubliceerd
android: '10'
screen: 14 inch, 2160 × 1440
support: Niet getest
root: Geen root nodig; naar verwachting volstaat de ADB-schakelaar van Meta
webview_ships_with: 'Voor dit model niet vastgesteld'
webview_can_reach: 'Voor dit model niet vastgesteld. Dat de standaardfirmware alleen Meta als WebView-aanbieder toestaat, is bevestigd op de Portal 10 inch (2e generatie).'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2e generatie)
  order: 3
---

<div lang="en">

:::note
**Niet getest.** Panel Assistant heeft nog op geen enkele Portal+ van de tweede generatie gedraaid. De Android-codenaam die het toestel doorgeeft is nog niet vastgesteld. De paneel-app kiest het profiel voor de Meta Portal-serie als het toestel `cipher` doorgeeft, de codenaam die volgens onderzoek uit de community bij dit model hoort, of als het `omni` doorgeeft. Anders gebruikt de app het generieke profiel.
:::

The Portal+ (2nd gen) is the 2021 large-screen Portal: a 14 in landscape screen on a tilting stand, replacing the rotating 15.6 in [Portal+ (1st gen)](https://panel-assistant.io/hardware/panels/meta/portal-gen1/). Meta has not published its processor, but it runs the same Android 10 Portal software as the 10" (2nd gen), and the differences that matter for a panel are the larger, sharper screen and the camera.

</div>

|             | Portal+ (2e generatie)                                                            | Portal 10" (2e generatie), gemeten |
| ----------- | --------------------------------------------------------------------------------- | ---------------------------------- |
| Scherm      | 14 inch, 2160×1440, liggend, kantelbare standaard                                 | 10.1 inch, 1280×800                |
| SoC         | Niet gepubliceerd                                                                 | Qualcomm QCS605                    |
| Camera      | 12 MP, beeldhoek van 131°                                                         | 13 MP-sensor                       |
| Privacy     | Knop om camera en microfoon uit te schakelen, ingebouwde afdekking voor de camera | Schuifknop met drie standen        |
| Netwerk     | Dualband-wifi, Bluetooth 5.1                                                      | Wi-Fi, Bluetooth LE                |
| Android     | 10                                                                                | 10                                 |
| Uitgebracht | 2021                                                                              | 2019                               |

<div lang="en">

## Setup and use

Everything below was measured on the [Portal 10" (2nd gen)](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform. It has not been checked on this model. Read each section on that page:

- [Before you buy](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#before-you-buy): the Meta account that has to stay signed in, and ADB that does not survive a restart.
- [Enabling ADB](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#enabling-adb) and [installing Panel Assistant](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [What works](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#what-works) and [current limitations](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Updates](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#updates), [privacy](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#privacy) and the [factory reset](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

On first start the panel app picks the profile from what the Portal reports about itself; see [how the panel app recognises a Portal](https://panel-assistant.io/hardware/panels/meta/#how-to-tell-which-model-you-have). The device codename this model reports is the most useful thing an owner can [send in](https://github.com/panel-assistant/android/issues).

## Firmware

Community research reports Portal+ (2nd gen) on `cipher`, firmware `4051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

See the [Portal+ (2nd gen) firmware catalogue](https://panel-assistant.io/hardware/firmware/builds/meta-portal-plus-gen2/) for indexed builds, original Meta download URLs and Internet Archive copies.

## Sources

- [Reviewed hands-on review](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) and [Stuff review](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): screen, camera, privacy controls and radios.
- [Meta for Developers: Portal setup for Android apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android version and the ADB procedure.

</div>
