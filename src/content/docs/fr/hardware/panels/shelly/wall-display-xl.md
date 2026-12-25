---
title: Shelly Wall Display XL
description: Caractéristiques matérielles du Shelly Wall Display XL, un panneau RK3566 de 10,1 pouces sous Android 11, nom de code Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 pouces
support: Non testé
root: Non établi sur ce modèle
webview_ships_with: 'Google WebView 131.0.6778.105 sur le micrologiciel du propriétaire'
webview_can_reach: 'Non établi — le signataire de la version installée et la méthode de mise à jour restent à vérifier'
released: '2025-09 (est.)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Conservez la version 2.8.5 du micrologiciel ou une version antérieure]
**Pour l’instant, ne passez pas à la version 2.8.6 ou ultérieure du micrologiciel.** Les versions 2.8.6 et 2.8.7 remplacent l’écran d’accueil que vous avez choisi par celui de Shelly. Cela se produit chaque fois que l’application Shelly s’exécute ou que l’application d’accueil change.

Vous ne pouvez pas annuler la mise à jour depuis le menu Paramètres de Shelly, car l’option **Désinstaller toutes les mises à jour** a disparu. Consultez l’[avertissement sur le micrologiciel](/fr/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Installer Panel Assistant

<a id="initial-debugging-access"></a>

### Accès initial au débogage

L’installation nécessite le débogage USB, mais aucune méthode d’activation n’est confirmée sur le XL. La possibilité d’utiliser ADB sur le réseau via le port TCP 5555 sans ordinateur n’est pas établie non plus.

1. Demandez à Shelly comment activer le débogage USB pour votre modèle et votre micrologiciel. La [procédure du X2i](/fr/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode), un panneau Shelly plus petit, n’est confirmée que sur ce modèle.
2. Une fois que le débogage USB fonctionne via une connexion USB permettant le transfert de données, utilisez l’[installateur USB](/fr/install/install-over-usb/).

<a id="what-to-expect"></a>

## À quoi s’attendre

Sur le XL, personne n’a encore confirmé les actions des boutons, le réveil à l’approche ni la commutation du relais.

- **Boutons et réveil à l’approche :** l’application du panneau les prend en charge depuis la version 1.0.1. Ces fonctions nécessitent le [service d’accessibilité](/fr/install/installing-ha-paneld/#on-the-panel), que l’application active au démarrage.
- **Relais (interrupteur intégré) :** nécessite la version 1.1 de l’application du panneau. L’application ne le propose que si elle peut lire et modifier le fichier du relais sans root. Le relais est inactif quand le panneau est alimenté par USB.
- **Écran :** les [observations sur le X2i](/fr/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) indiquent que l’écran peut s’éteindre complètement sans root et que les boutons Retour et Accueil sont disponibles, sans bouton Applications récentes. Ces points restent à vérifier sur un XL.
- **Redémarrage :** la possibilité de redémarrer depuis Panel Assistant sans root ni utilitaire doté de privilèges élevés n’est pas établie.
- **Navigateur Home Assistant intégré de Shelly :** il présentait des [problèmes d’affichage](https://github.com/home-assistant/frontend/issues/28755) avec la version 2025.12 de l’interface de Home Assistant et une préversion de la version 2026.1. Une application utilisant le WebView système affichait correctement les pages.

<a id="specifications"></a>

## Caractéristiques techniques

[Base de connaissances Shelly](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|                          |                                                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC                      | Rockchip **RK3566**, Cortex-A55                                                                                                                  |
| Écran                    | 10,1 pouces, 1280×800                                                                                                                            |
| Android                  | 11                                                                                                                                               |
| ABI                      | arm64-v8a                                                                                                                                        |
| WebView                  | Google WebView 131.0.6778.105 sur le micrologiciel signalé                                                                                       |
| Branche du micrologiciel | **WallDisplayV2**, avec l’AppStore intégré                                                                                                       |
| Audio                    | **Quatre microphones** et deux **haut-parleurs** de 2 W selon la documentation. Aucun test vocal consigné                                        |
| Capteurs                 | Luminosité et proximité pour le réveil                                                                                                           |
| Relais                   | 1 sortie                                                                                                                                         |
| Root                     | Non établi                                                                                                                                       |
| Commercialisation        | [Lancement en Europe vers le 10 septembre 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Matériel signalé par les propriétaires

D’après les [diagnostics et captures d’événements d’entrée d’un propriétaire](https://github.com/panel-assistant/android/issues/165). Le panneau s’identifie sous le nom **Shelly Blake**.

| Périphérique d’entrée | Événements signalés | Ce qui est établi                                                                   |
| --------------------- | ------------------- | ----------------------------------------------------------------------------------- |
| `adc-keys`            | `KEY_F1`–`KEY_F4`   | Quatre boutons en façade, de haut en bas                                            |
| `rk805 pwrkey`        | `KEY_F10`           | Bouton d’alimentation de l’écran                                                    |
| `gpio_keys`           | `KEY_F5`, `KEY_F6`  | Événements de mouvement. On suppose que F5 indique la proximité et F6 l’éloignement |

- **Capteur de luminosité :** fournit des mesures sans autorisation.
- **Capteur de proximité :** répertorié, aucune autorisation nécessaire. Les mesures étalonnées et le comportement au réveil restent à vérifier.
- **Fichier des données brutes de proximité :** `/sys/class/st_psensor/psensor_value` était absent.
- **Fichier du relais :** `/sys/class/strelay/relay1`, à logique inversée (`0` active le relais).
