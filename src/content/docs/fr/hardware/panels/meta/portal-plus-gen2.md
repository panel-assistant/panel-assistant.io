---
title: Meta Portal+ (2e gén.)
description: Caractéristiques matérielles du Meta Portal+ (2e gén.), le Portal de 14 pouces de 2021, et ce à quoi s’attendre en y utilisant Panel Assistant d’après les mesures effectuées sur le Portal 10 pouces (2e gén.).
vendor: Meta
model: Portal+ (2nd gen)
soc: Non publié
android: '10'
screen: 14 pouces, 2160 × 1440
support: Non testé
root: Aucun accès root nécessaire, le réglage ADB de Meta devrait suffire
webview_ships_with: 'Non établi pour ce modèle'
webview_can_reach: 'Non établi. La restriction d’origine à la seule WebView de Meta a été vérifiée sur le Portal 10 pouces (2e gén.), mais pas sur ce modèle'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2e gén.)
  order: 3
---

<div lang="en">

:::note
**Non testé.** Aucun Portal+ de 2e génération n’a encore été testé avec Panel Assistant et le projet n’a pas observé le nom de code qu’Android signale sur cet appareil. L’application du panneau lui attribue le profil de la gamme Meta Portal s’il signale `cipher`, le nom de code indiqué pour ce modèle par les recherches de la communauté, ou `omni`. Sinon, il utilise le profil Generic.
:::

The Portal+ (2nd gen) is the 2021 large-screen Portal: a 14 in landscape screen on a tilting stand, replacing the rotating 15.6 in [Portal+ (1st gen)](https://panel-assistant.io/hardware/panels/meta/portal-gen1/). Meta has not published its processor, but it runs the same Android 10 Portal software as the 10" (2nd gen), and the differences that matter for a panel are the larger, sharper screen and the camera.

</div>

|                 | Portal+ (2e gén.)                                                           | Portal 10 pouces (2e gén.), mesuré |
| --------------- | --------------------------------------------------------------------------- | ---------------------------------- |
| Écran           | 14 pouces, 2160×1440, format paysage, pied inclinable                       | 10,1 pouces, 1280×800              |
| SoC             | Non publié                                                                  | Qualcomm QCS605                    |
| Caméra          | 12 Mpx, champ de vision de 131°                                             | Capteur de 13 Mpx                  |
| Confidentialité | Bouton de désactivation de la caméra et du microphone, cache-caméra intégré | Curseur à trois positions          |
| Réseau          | Wi-Fi bibande, Bluetooth 5.1                                                | Wi-Fi, Bluetooth LE                |
| Android         | 10                                                                          | 10                                 |
| Sortie          | 2021                                                                        | 2019                               |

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
