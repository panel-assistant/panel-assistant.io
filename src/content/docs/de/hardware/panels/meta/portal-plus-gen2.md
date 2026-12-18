---
title: Meta Portal+ (2. Generation)
description: Hardwaredaten zum Meta Portal+ (2. Generation), dem 14-Zoll-Portal von 2021, und was beim Einsatz von Panel Assistant auf diesem Gerät anhand der Messungen am Portal 10" (2. Generation) zu erwarten ist.
vendor: Meta
model: Portal+ (2nd gen)
soc: Nicht veröffentlicht
android: '10'
screen: 14 Zoll, 2160 × 1440
support: Nicht getestet
root: Kein Root nötig, Metas ADB-Schalter sollte ausreichen
webview_ships_with: 'Für dieses Modell nicht festgestellt'
webview_can_reach: 'Nicht festgestellt – die Beschränkung auf Metas WebView im Werkszustand wurde beim Portal 10" (2. Generation) bestätigt, bei diesem Modell hingegen nicht'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2. Generation)
  order: 3
---

<div lang="en">

:::note
**Nicht getestet.** Panel Assistant wurde noch auf keinem Portal+ der zweiten Generation erprobt. Der vom Gerät gemeldete Android-Codename wurde noch nicht geprüft. Die Panel-App wählt das Familienprofil für Meta Portal, wenn das Gerät `cipher`, den von der Community für dieses Modell gemeldeten Codenamen, oder `omni` meldet. Andernfalls verwendet es das Generic-Profil.
:::

The Portal+ (2nd gen) is the 2021 large-screen Portal: a 14 in landscape screen on a tilting stand, replacing the rotating 15.6 in [Portal+ (1st gen)](https://panel-assistant.io/hardware/panels/meta/portal-gen1/). Meta has not published its processor, but it runs the same Android 10 Portal software as the 10" (2nd gen), and the differences that matter for a panel are the larger, sharper screen and the camera.

</div>

|              | Portal+ (2. Generation)                                                   | Portal 10" (2. Generation), vermessen |
| ------------ | ------------------------------------------------------------------------- | ------------------------------------- |
| Bildschirm   | 14 Zoll, 2160×1440, Querformat, neigbarer Standfuß                        | 10,1 Zoll, 1280×800                   |
| SoC          | Nicht veröffentlicht                                                      | Qualcomm QCS605                       |
| Kamera       | 12 MP, 131° Sichtfeld                                                     | 13-MP-Sensor                          |
| Privatsphäre | Taste zum Abschalten von Kamera und Mikrofon, integrierte Kameraabdeckung | Schiebeschalter mit drei Positionen   |
| Netzwerk     | Dualband-Wi-Fi, Bluetooth 5.1                                             | Wi-Fi, Bluetooth LE                   |
| Android      | 10                                                                        | 10                                    |
| Erschienen   | 2021                                                                      | 2019                                  |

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
