---
title: SMT97T
description: Caractéristiques matérielles de l’Electron SMT97T, un panneau mural de 9,7 pouces avec un SoC Rockchip rk3566, deux relais et une LED RGB commandée directement par l’application. Il est identifiable par la chaîne de compilation ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 pouces
support: Signalement d’un propriétaire uniquement
root: Non établi
webview_ships_with: 'Non établi'
webview_can_reach: 'Non établi'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 53c8966159b3e9eee8eec90c6d78d71c64701e29
---

:::note
Cette page et le profil `zx-smt97` de l’application du panneau s’appuient sur le [signalement matériel d’un propriétaire](https://github.com/panel-assistant/ha-integration/issues/37). Le profil est fourni à partir de la version 1.0.5 de l’application du panneau. La prise en charge des relais repose sur la description de l’interface de relais du fabricant fournie par le propriétaire. Elle reste à confirmer sur un appareil équipé de Panel Assistant.
:::

Le SMT97T est un panneau mural de 9,7 pouces d’**Electron** (ELC) sous Android 13. Comme le [SMT156](/fr/hardware/panels/electron/smt156/), il indique exactement `rk3566_t` à la fois comme modèle et comme appareil. L’application du panneau les distingue grâce à la chaîne de compilation du micrologiciel, `ro.build.display.id`, qui commence par `ZX-SMT97` sur le SMT97T.

## Accès initial au débogage

**ADB réseau sur le port TCP 5555 sans ordinateur : non établi.** Le signalement du propriétaire n’indique pas comment activer le débogage pour la première fois sur un panneau neuf.

**La procédure initiale de débogage USB n’est pas établie non plus.** Demandez au fournisseur les instructions de débogage pour votre version exacte du micrologiciel et faites-lui confirmer la présence d’un port USB permettant le transfert de données. Si le panneau permet le débogage USB, utilisez l’[installateur USB](/fr/install/install-over-usb/).

Les vérifications de l’accès root nécessitent une connexion ADB déjà fonctionnelle. L’accès root et l’accès initial au débogage sont deux questions distinctes.

## Observations du propriétaire

|                            |                                                                                                                                                                                                       |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Empreinte du profil        | Modèle et appareil `rk3566_t`, micrologiciel `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                                                                                                               |
| SoC                        | Rockchip rk3566                                                                                                                                                                                       |
| Android                    | 13 (API 33), compilation `userdebug`, SELinux en mode permissif                                                                                                                                       |
| Tableau de bord            | Fonctionne en mode portrait, y compris avec une carte qui affiche le flux vidéo de la caméra en direct                                                                                                |
| Luminosité et veille       | Peuvent être commandées depuis Home Assistant. Les appuis sur le bouton d’alimentation physique ne sont pas encore signalés à Home Assistant                                                          |
| LED RGB                    | Fonctionne, couleurs et effets compris                                                                                                                                                                |
| Capteur de luminosité      | Ne fournit que des mesures par grands paliers                                                                                                                                                         |
| Proximité                  | Aucune mesure et le passage de la main ne réveille pas le panneau                                                                                                                                     |
| Haut-parleur et microphone | Fonctionnent, y compris la détection du mot d’activation sur l’appareil                                                                                                                               |
| Relais                     | **Deux**, GPIO 4 et 5 sur le nœud de périphérique `/dev/gpio_control` du fabricant, accessible à une application ordinaire. L’application du panneau commande les relais à partir de la version 1.0.5 |

## Relais

Sur le [NSPanel Pro Gen2](/fr/hardware/panels/sonoff/nspanel-pro-gen2-86/), les relais sont exposés sous forme de classe sysfs. Sur le SMT97T, l’application du fabricant les commute au moyen d’un appel ioctl sur `/dev/gpio_control`, avec le numéro de GPIO en argument. Le relais 1 correspond à GPIO 4 et le relais 2 à GPIO 5. Le nœud est accessible à tous en lecture et en écriture. L’application du panneau le commande donc avec son propre code natif, sans accès root ni utilitaire auxiliaire. Les relais apparaissent dans Home Assistant uniquement si ce nœud est présent. Le profil SMT97 ne peut être sélectionné que sur le matériel correspondant.

Si vous avez un SMT97T, vous pouvez nous aider en envoyant un [signalement de bogue ou un rapport d’assistance](https://github.com/panel-assistant/android/issues/new/choose), notamment pour confirmer que les deux relais commutent et signalent leur état.
