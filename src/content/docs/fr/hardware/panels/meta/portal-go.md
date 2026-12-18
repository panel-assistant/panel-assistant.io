---
title: Meta Portal Go
description: Caractéristiques matérielles du Meta Portal Go, le Portal de 10,1 pouces de 2021 alimenté par batterie, et ce à quoi s’attendre en y utilisant Panel Assistant d’après les mesures effectuées sur le Portal 10 pouces (2e gén.).
vendor: Meta
model: Portal Go
soc: Non publié
android: '10'
screen: 10,1 pouces, 1280 × 800
support: Non testé
root: Aucun accès root nécessaire, le réglage ADB de Meta devrait suffire
webview_ships_with: 'Non établi pour ce modèle'
webview_can_reach: 'Non établi. La restriction d’origine à la seule WebView de Meta a été vérifiée sur le Portal 10 pouces (2e gén.), mais pas sur ce modèle'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
---

<div lang="en">

:::note
**Non testé.** Aucun Portal Go n’a encore été testé avec Panel Assistant et le projet n’a pas observé le nom de code qu’Android signale sur cet appareil. Dans Panel Assistant 1.1, le Portal Go a son propre profil. L’application du panneau le choisit si le Portal signale `terry`, le nom de code indiqué pour ce modèle par les recherches de la communauté. Le profil reste à confirmer sur un appareil. Il laisse la caméra et le microphone désactivés en attendant que leur fonctionnement soit vérifié sur ce modèle. Comme le profil déclare la batterie, le panneau fournit à Home Assistant les capteurs **Niveau de batterie**, **État de charge de la batterie**, **Température de la batterie**, **État de santé de la batterie** et le capteur binaire **Alimentation externe branchée**.
:::

The Portal Go is the portable 2021 Portal: the same 10.1 in, 1280×800 screen size as the 10" (2nd gen), with a 44 Wh battery and a charging cradle. As a wall panel it would normally sit on its cradle; the battery mainly matters because a panel that is always on keeps it fully charged. Meta's ADB documentation covers it, with its USB-C port behind a rubber cover.

</div>

|              | Portal Go                                                           | Portal 10 pouces (2e gén.), mesuré  |
| ------------ | ------------------------------------------------------------------- | ----------------------------------- |
| Écran        | 10,1 pouces, 1280×800                                               | 10,1 pouces, 1280×800               |
| SoC          | Non publié                                                          | Qualcomm QCS605                     |
| Caméra       | 12 Mpx, ultra grand-angle                                           | Capteur de 13 Mpx                   |
| Audio        | Quatre microphones, deux haut-parleurs et un haut-parleur de graves | Deux microphones et un haut-parleur |
| Alimentation | Batterie de 44 Wh, socle de recharge                                | Adaptateur secteur                  |
| Android      | 10                                                                  | 10                                  |
| Sortie       | 2021                                                                | 2019                                |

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
