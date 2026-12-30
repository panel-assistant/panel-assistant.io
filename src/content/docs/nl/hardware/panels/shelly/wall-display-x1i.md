---
title: Shelly Wall Display X1i
description: Hardwaregegevens van de Shelly Wall Display X1i, een 4-inch RK3326-S-paneel met Android 11, codenaam Cally.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 inch, 720 × 720
support: Niet getest
root: Niet vastgesteld voor dit model
webview_ships_with: 'Niet vastgesteld'
webview_can_reach: 'Niet vastgesteld — geen geverifieerde manier om de WebView-provider op dit model bij te werken'
released: '2026-07 (geschat)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
---

:::danger[Blijf op firmware 2.8.5 of eerder]
**Werk de firmware nog niet bij naar versie 2.8.6 of hoger.**

Versies 2.8.6 en 2.8.7 vervangen Panel Assistant door het startscherm van Shelly. Dit gebeurt telkens wanneer de launcher van Shelly wordt gestart of de app voor het startscherm verandert. Deze versies verwijderen ook **Alle updates verwijderen**, waardoor je via de instellingen van Shelly niet meer terug kunt naar een eerdere versie.

Zie [Huidige firmware en compatibiliteit](/nl/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**Geen exemplaar van dit model is getest.**

<a id="initial-debugging-access"></a>

## Eerste toegang voor foutopsporing

Hoe je USB-foutopsporing op de X1i inschakelt, is niet geverifieerd.

1. Vraag Shelly hoe je USB-foutopsporing inschakelt op jouw model en firmwareversie. De [ontgrendelprocedure voor de X2i](/nl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) is alleen bevestigd op de X2i.
2. Gebruik het [USB-installatieprogramma](/nl/install/install-over-usb/) zodra USB-foutopsporing en een USB-dataverbinding werken.

**Netwerk-ADB op TCP-poort 5555 zonder computer: niet vastgesteld.**

<a id="what-to-expect"></a>

## Wat je kunt verwachten

Vanaf versie 1.0.10 van de paneelapp heeft de X1i een eigen profiel, gebaseerd op dat van de [X2i](/nl/hardware/panels/shelly/wall-display-x2i/). Geen van de volgende punten is bevestigd op een X1i:

- Het scherm kan volledig uit zonder root.
- Terug en Home werken. Er is geen knop voor Recente apps.
- Er zijn maximaal twee relais (geschakelde uitgangen) beschikbaar als de app de relaisbestanden zonder root kan lezen en schrijven. Gebruik anders [de Shelly-integratie van Home Assistant](/nl/hardware/panels/shelly/#built-in-sensors-and-relay).

## Hardware

|                  |                                                                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Firmwarecodenaam | **Cally**                                                                                                                                              |
| SoC              | Rockchip **RK3326-S**, Cortex-A35                                                                                                                      |
| Scherm           | **720×720 vierkant**, 4 inch                                                                                                                           |
| Android          | 11                                                                                                                                                     |
| ABI              | arm64-v8a                                                                                                                                              |
| Firmwarekanaal   | **WallDisplayV2**, met de ingebouwde AppStore                                                                                                          |
| Audio            | **Microfoon** en **luidspreker** van 1 W gedocumenteerd. Spraak is niet getest.                                                                        |
| Sensoren         | Omgevingslicht en nabijheid gedocumenteerd. Of apps deze sensoren kunnen uitlezen, is niet geverifieerd. Geen temperatuur- of luchtvochtigheidssensor. |
| Relais           | Verwisselbare basis: standaard 1 uitgang, optionele basis met 2 uitgangen                                                                              |
| Root             | Niet vastgesteld                                                                                                                                       |

<a id="source"></a>

## Bron

[Shelly Wall Display X1i-kennisbank](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
