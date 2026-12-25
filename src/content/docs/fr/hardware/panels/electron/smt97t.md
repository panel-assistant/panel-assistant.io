---
title: SMT97T
description: Caractéristiques matérielles de l’Electron SMT97T, un panneau mural de 9,7 pouces avec un SoC Rockchip rk3566, deux relais et une LED RGB commandée directement par l’application. Il est identifiable par la chaîne de compilation ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 pouces
support: Rapport d’un propriétaire uniquement
root: Non établi
webview_ships_with: 'Non établi'
webview_can_reach: 'Non établi'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Demandez au fournisseur comment activer le débogage USB pour votre version exacte du micrologiciel. Faites-lui confirmer que le panneau dispose d’un port USB permettant le transfert de données. Un port de charge ne permet pas toujours de transférer des données.

Si le débogage USB est disponible, utilisez l’[installateur USB](/fr/install/install-over-usb/) avec un ordinateur et un câble USB de données.

Ce panneau nécessite la version 1.0.5 ou ultérieure de l’application du panneau, qui ajoute le profil `zx-smt97`.

Ces informations sur le panneau de 9,7 pouces d’**Electron** (ELC) proviennent du [rapport d’un propriétaire sur le matériel](https://github.com/panel-assistant/ha-integration/issues/37).

<a id="initial-debugging-access"></a>

## Accès initial au débogage

- **ADB réseau sur le port TCP 5555 sans ordinateur :** non établi. Aucune méthode n’est connue à ce jour.
- **Procédure initiale de débogage USB :** non établie. Renseignez-vous auprès du fournisseur.
- **Accès root :** non établi. Les vérifications de l’accès root nécessitent une connexion ADB déjà fonctionnelle.

<a id="what-the-owner-reported"></a>

## Observations du propriétaire

|                            |                                                                                                        |
| -------------------------- | ------------------------------------------------------------------------------------------------------ |
| Empreinte du profil        | Modèle et appareil `rk3566_t`, micrologiciel `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                |
| SoC                        | Rockchip rk3566                                                                                        |
| Android                    | 13 (API 33), compilation `userdebug`, SELinux en mode permissif                                        |
| Tableau de bord            | Fonctionne en mode portrait, y compris avec une carte qui affiche le flux vidéo de la caméra en direct |
| Luminosité et veille       | Peuvent être commandées depuis Home Assistant. Le bouton d’alimentation n’y est pas encore signalé     |
| LED RGB                    | Fonctionne, couleurs et effets compris                                                                 |
| Capteur de luminosité      | Ne fournit que des mesures par grands paliers                                                          |
| Proximité                  | Aucune mesure et le passage de la main ne réveille pas le panneau                                      |
| Haut-parleur et microphone | Fonctionnent, y compris la détection du mot d’activation sur l’appareil                                |
| Relais                     | **Deux**, GPIO 4 (relais 1) et GPIO 5 (relais 2) sur `/dev/gpio_control`                               |

Le [SMT156](/fr/hardware/panels/electron/smt156/) indique les mêmes identifiants de modèle et d’appareil. Sur le SMT97T, le nom du micrologiciel (`ro.build.display.id`) commence par `ZX-SMT97`.

<a id="relays"></a>

## Relais

Depuis la version 1.0.5, l’application du panneau commande les deux relais sans accès root ni utilitaire auxiliaire. Personne ne l’a encore confirmé sur un SMT97T équipé de Panel Assistant. Les relais apparaissent dans Home Assistant uniquement si l’interface de relais du fabricant, `/dev/gpio_control`, est présente.

Merci de [nous indiquer](https://github.com/panel-assistant/android/issues/new/choose) si les deux relais commutent et signalent leur état.
