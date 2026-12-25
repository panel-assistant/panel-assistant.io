---
title: SMT97T
description: Hardwaregegevens van de Electron SMT97T, een 9,7-inch Rockchip rk3566-wandpaneel met twee relais en een RGB-led die de app rechtstreeks aanstuurt. Het paneel is te herkennen aan de buildcode ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 inch
support: Alleen gemeld door een eigenaar
root: Niet vastgesteld
webview_ships_with: 'Niet vastgesteld'
webview_can_reach: 'Niet vastgesteld'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Vraag de leverancier hoe je USB-foutopsporing inschakelt voor jouw exacte firmwareversie. Laat de leverancier bevestigen dat het paneel een USB-datapoort heeft. Een laadpoort ondersteunt mogelijk geen gegevensoverdracht.

Als USB-foutopsporing beschikbaar is, gebruik dan het [USB-installatieprogramma](/nl/install/install-over-usb/) met een computer en een USB-datakabel.

Voor dit paneel heb je versie 1.0.5 of hoger van de paneel-app nodig. Versie 1.0.5 voegt het profiel `zx-smt97` toe.

Deze gegevens over het 9,7-inch paneel van **Electron** (ELC) komen uit [een hardwarerapport van een eigenaar](https://github.com/panel-assistant/ha-integration/issues/37).

<a id="initial-debugging-access"></a>

## Eerste toegang voor foutopsporing

- **ADB via het netwerk op TCP-poort 5555 zonder computer:** niet vastgesteld. Er is nog geen methode bekend.
- **USB-foutopsporing voor het eerst inschakelen:** de procedure is niet vastgesteld. Vraag het de leverancier.
- **Roottoegang:** niet vastgesteld. Voor rootcontroles heb je een werkende ADB-verbinding nodig.

<a id="what-the-owner-reported"></a>

## Wat de eigenaar heeft gemeld

|                          |                                                                                    |
| ------------------------ | ---------------------------------------------------------------------------------- |
| Profielvingerafdruk      | Model en apparaat `rk3566_t`. Firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`. |
| SoC                      | Rockchip rk3566                                                                    |
| Android                  | 13 (API 33), `userdebug`-build, SELinux in permissieve modus                       |
| Dashboard                | Werkt in portretstand, inclusief een kaart met live camerabeeld.                   |
| Helderheid en slaapstand | Werken vanuit Home Assistant. De aan-uitknop wordt daar nog niet gemeld.           |
| RGB-led                  | Werkt, inclusief kleur en effecten.                                                |
| Lichtsensor              | Geeft alleen waarden in grove stappen door.                                        |
| Nabijheid                | Geen meetwaarden. Het paneel wordt niet wakker als je met je hand zwaait.          |
| Luidspreker en microfoon | Werken, inclusief het lokale activeringswoord.                                     |
| Relais                   | **Twee**, GPIO 4 (relais 1) en GPIO 5 (relais 2) op `/dev/gpio_control`.           |

De [SMT156](/nl/hardware/panels/electron/smt156/) meldt dezelfde waarden voor model en apparaat. Op de SMT97T begint de firmwarenaam (`ro.build.display.id`) met `ZX-SMT97`.

<a id="relays"></a>

## Relais

Vanaf versie 1.0.5 schakelt de paneel-app beide relais zonder roottoegang of hulpprogramma. Niemand heeft dit nog bevestigd op een SMT97T waarop Panel Assistant draait. De relais verschijnen alleen in Home Assistant als de relaisinterface van de fabrikant, `/dev/gpio_control`, aanwezig is.

[Laat ons weten](https://github.com/panel-assistant/android/issues/new/choose) of beide relais schakelen en hun status doorgeven.
