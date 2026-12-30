---
title: Shelly Wall Display X2
description: Hardwaregegevens van de Shelly Wall Display X2, een 6,9-inch SC7731E-paneel met Android 8.1, codenaam Pegasus.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 inch, 1440 × 720
support: Niet getest
root: Niet vastgesteld voor dit model
webview_ships_with: 'Niet vastgesteld'
webview_can_reach: 'Niet vastgesteld — geen geverifieerde manier om de WebView-provider op dit model bij te werken'
released: '2025-01 (geschat)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
---

**Geen exemplaar van dit model is getest.** Vraag Shelly hoe je USB-foutopsporing inschakelt voor jouw model en firmware. Zodra die is ingeschakeld, gebruik je het [USB-installatieprogramma](/nl/install/install-over-usb/) met een USB-datakabel.

<a id="initial-debugging-access"></a>

## Eerste toegang voor foutopsporing

De [ontgrendelingsprocedure voor de X2i](/nl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) is alleen bevestigd op de X2i. Het is niet vastgesteld of je op de X2 zonder computer kunt installeren via ADB over het netwerk op TCP-poort 5555.

<a id="panel-profile"></a>

## Paneelprofiel

Vanaf versie 1.0.10 van de paneelapp heeft de X2 een eigen profiel, gebaseerd op de firmware van Shelly en nog niet bevestigd op een echt paneel. De app kiest dit profiel op basis van de onderstaande codenaam of het modelnummer. Een paneel dat alleen de bordnaam `e500_7731e` doorgeeft, krijgt het gedeelde oudere Shelly-profiel.

<a id="specifications"></a>

## Specificaties

|                |                                                                                                                             |
| -------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Modelnummer    | SAWD-2A1XX10EU1                                                                                                             |
| Codenaam       | Pegasus                                                                                                                     |
| Apparaat-ID    | e500_7731e_32u_o                                                                                                            |
| SoC            | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                    |
| Scherm         | **1440×720**, 6,9 inch                                                                                                      |
| Android        | 8.1                                                                                                                         |
| ABI            | armeabi-v7a                                                                                                                 |
| Audio          | **Microfoon** en **luidspreker** van 0,8 W gedocumenteerd. Spraak niet getest                                               |
| Sensoren       | Temperatuur, luchtvochtigheid, omgevingslicht en nabijheid gedocumenteerd. Of apps ze kunnen uitlezen, is niet geverifieerd |
| Relais         | 1 uitgang. Zie [relaisbediening](/nl/hardware/panels/shelly/#built-in-sensors-and-relay)                                    |
| Root           | Niet vastgesteld                                                                                                            |
| Firmwarekanaal | **WallDisplay** (ouder kanaal)                                                                                              |
| Uitgebracht    | Januari 2025 (schatting)                                                                                                    |

Zie de [Wall Display-familiepagina](/nl/hardware/panels/shelly/) voor firmware-updates en toegang.

<a id="source"></a>

## Bron

- [Shelly X2-kennisbank](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Shelly's perspagina voor CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
