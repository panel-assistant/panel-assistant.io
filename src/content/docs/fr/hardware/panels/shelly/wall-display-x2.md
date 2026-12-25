---
title: Shelly Wall Display X2
description: Caractéristiques matérielles du Shelly Wall Display X2, un panneau de 6,9 pouces équipé d’un SC7731E sous Android 8.1, nom de code Pegasus.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 pouces, 1440 × 720
support: Non testé
root: Non établi sur ce modèle
webview_ships_with: 'Non établi'
webview_can_reach: 'Non établi — aucune méthode de mise à jour du fournisseur WebView n’a été vérifiée pour ce modèle'
released: '2025-01 (est.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Aucun exemplaire de ce modèle n’a été testé.** Demandez à Shelly comment activer le débogage USB pour votre modèle et votre micrologiciel. Une fois le débogage activé, utilisez l’[installateur USB](/fr/install/install-over-usb/) avec un câble USB de données.

<a id="initial-debugging-access"></a>

## Accès initial au débogage

La [procédure de déverrouillage du X2i](/fr/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) n’est confirmée que sur le X2i. La possibilité d’installer l’application sans ordinateur via ADB en réseau sur le port TCP 5555 n’est pas établie sur le X2.

<a id="panel-profile"></a>

## Profil du panneau

Depuis la version 1.0.10 de l’application pour panneau, le X2 dispose de son propre profil, basé sur le micrologiciel de Shelly et non confirmé sur un panneau réel. L’application le sélectionne à partir du nom de code ou du numéro de modèle indiqué ci-dessous. Si le panneau ne signale que le nom de sa carte, `e500_7731e`, l’application lui attribue l’ancien profil commun aux panneaux Shelly.

<a id="specifications"></a>

## Caractéristiques techniques

|                           |                                                                                                                                         |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Numéro de modèle          | SAWD-2A1XX10EU1                                                                                                                         |
| Nom de code               | Pegasus                                                                                                                                 |
| Identifiant de l’appareil | e500_7731e_32u_o                                                                                                                        |
| SoC                       | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                                |
| Écran                     | **1440×720**, 6,9 pouces                                                                                                                |
| Android                   | 8.1                                                                                                                                     |
| ABI                       | armeabi-v7a                                                                                                                             |
| Audio                     | **Microphone** et **haut-parleur** de 0,8 W documentés. Fonctions vocales non testées                                                   |
| Capteurs                  | Capteurs de température, d’humidité, de lumière ambiante et de proximité documentés. Accès des applications à leurs données non vérifié |
| Relais                    | 1 sortie. Voir la [commande du relais](/fr/hardware/panels/shelly/#built-in-sensors-and-relay)                                          |
| Root                      | Non établi                                                                                                                              |
| Branche du micrologiciel  | **WallDisplay** (ancienne branche)                                                                                                      |
| Commercialisation         | Janvier 2025 (est.)                                                                                                                     |

Mises à jour du micrologiciel et accès : [famille Wall Display](/fr/hardware/panels/shelly/).

## Source

- [Base de connaissances Shelly sur le X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Page de presse de Shelly pour le CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
