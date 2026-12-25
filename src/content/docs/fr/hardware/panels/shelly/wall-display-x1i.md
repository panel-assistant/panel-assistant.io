---
title: Shelly Wall Display X1i
description: Caractéristiques matérielles du Shelly Wall Display X1i, un panneau RK3326-S de 4 pouces sous Android 11, nom de code Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 pouces, 720 × 720
support: Non testé
root: Non établi sur ce modèle
webview_ships_with: 'Non établi'
webview_can_reach: 'Non établi — aucune méthode de mise à jour du fournisseur WebView vérifiée pour ce modèle'
released: '2026-07 (est.)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Rester sur la version 2.8.5 ou antérieure du micrologiciel]
**Ne passez pas encore à la version 2.8.6 ou ultérieure du micrologiciel.**

Les versions 2.8.6 et 2.8.7 remplacent Panel Assistant par l’écran d’accueil de Shelly. Cela se produit chaque fois que le lanceur de Shelly s’exécute ou que l’application d’accueil change. Ces versions suppriment également l’option **Désinstaller toutes les mises à jour**, ce qui empêche de revenir à une version antérieure depuis les paramètres de Shelly.

Voir [Micrologiciel actuel et compatibilité](/fr/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**Aucun exemplaire de ce modèle n’a été testé.**

<a id="initial-debugging-access"></a>

## Accès initial au débogage

La procédure d’activation du débogage USB n’a pas été vérifiée sur le X1i.

1. Demandez à Shelly comment activer le débogage USB pour votre modèle et votre version du micrologiciel. La [procédure de déverrouillage du X2i](/fr/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) n’est confirmée que sur le X2i.
2. Une fois que le débogage USB et la connexion de données USB fonctionnent, utilisez l’[installateur USB](/fr/install/install-over-usb/).

**ADB réseau sur le port TCP 5555 sans ordinateur : non établi.**

<a id="what-to-expect"></a>

## À quoi s’attendre

Depuis la version 1.0.10 de l’application du panneau, le X1i dispose de son propre profil, basé sur celui du [X2i](/fr/hardware/panels/shelly/wall-display-x2i/). Aucun des points suivants n’a été confirmé sur un X1i :

- L’écran peut s’éteindre complètement sans root.
- Les boutons Retour et Accueil fonctionnent. Il n’y a pas de bouton Applications récentes.
- L’application propose jusqu’à deux relais (sorties commutées) si elle peut lire et modifier les fichiers des relais sans root. Sinon, utilisez l’[intégration Shelly de Home Assistant](/fr/hardware/panels/shelly/#built-in-sensors-and-relay).

<a id="hardware"></a>

## Matériel

|                              |                                                                                                                                                                   |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nom de code du micrologiciel | **Cally**                                                                                                                                                         |
| SoC                          | Rockchip **RK3326-S**, Cortex-A35                                                                                                                                 |
| Écran                        | **Carré de 720×720**, 4 pouces                                                                                                                                    |
| Android                      | 11                                                                                                                                                                |
| ABI                          | arm64-v8a                                                                                                                                                         |
| Branche du micrologiciel     | **WallDisplayV2**, avec l’AppStore intégré                                                                                                                        |
| Audio                        | **Microphone** et **haut-parleur** de 1 W documentés. Fonctions vocales non testées                                                                               |
| Capteurs                     | Capteurs de lumière ambiante et de proximité documentés. L’accès des applications à leurs données n’a pas été vérifié. Aucun capteur de température ni d’humidité |
| Relais                       | Base interchangeable : 1 sortie de série, base à 2 sorties en option                                                                                              |
| Root                         | Non établi                                                                                                                                                        |

## Source

[Shelly Wall Display X1i — base de connaissances](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
