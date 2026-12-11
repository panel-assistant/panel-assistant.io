---
title: SMT97T
description: Hardwaregegevens van de Electron SMT97T, een 9,7-inch Rockchip rk3566-wandpaneel met twee relais en een RGB-led die de app rechtstreeks aanstuurt. Het paneel is te herkennen aan de buildreeks ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9.7 in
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
sourceCommit: 53c8966159b3e9eee8eec90c6d78d71c64701e29
---

:::note
Deze pagina en het profiel `zx-smt97` van de paneel-app zijn gebaseerd op [een hardwarerapport van een eigenaar](https://github.com/panel-assistant/ha-integration/issues/37). Het profiel is beschikbaar vanaf versie 1.0.5 van de paneel-app. De relaisondersteuning is gebaseerd op de beschrijving die de eigenaar gaf van de relaisinterface van de fabrikant en is nog niet bevestigd op een paneel waarop Panel Assistant draait.
:::

De SMT97T is een 9,7-inch Android 13-wandpaneel van **Electron** (ELC). Het meldt voor zowel het model als het apparaat precies dezelfde waarde `rk3566_t` als de [SMT156](/nl/hardware/panels/electron/smt156/). De paneel-app onderscheidt de twee daarom aan de hand van de tekenreeks `ro.build.display.id` van de firmwarebuild, die voor de SMT97T begint met `ZX-SMT97`.

## Eerste toegang voor foutopsporing

**Het is niet vastgesteld of netwerk-ADB zonder computer beschikbaar is op TCP-poort 5555.** Uit het rapport van de eigenaar blijkt niet hoe je foutopsporing voor het eerst inschakelt op een nieuw paneel.

**Ook de procedure om USB-foutopsporing voor het eerst in te schakelen is niet vastgesteld.** Vraag de leverancier om foutopsporingsinstructies voor jouw exacte firmwareversie en laat bevestigen dat er een USB-datapoort is. Als het paneel USB-foutopsporing ondersteunt, gebruik dan het [USB-installatieprogramma](/nl/install/install-over-usb/).

Voor rootcontroles heb je een werkende ADB-verbinding nodig. Roottoegang en eerste toegang voor foutopsporing zijn afzonderlijke vragen.

## Wat de eigenaar heeft gemeld

|                          |                                                                                                                                                                                      |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Profielvingerafdruk      | Model en apparaat `rk3566_t`. Firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`.                                                                                                   |
| SoC                      | Rockchip rk3566                                                                                                                                                                      |
| Android                  | 13 (API 33), `userdebug`-build, SELinux in permissieve modus                                                                                                                         |
| Dashboard                | Werkt in portretstand, inclusief een kaart met live camerabeeld.                                                                                                                     |
| Helderheid en slaapstand | Werken vanuit Home Assistant. Gebruik van de fysieke aan-uitknop wordt nog niet aan Home Assistant gemeld.                                                                           |
| RGB-led                  | Werkt, inclusief kleur en effecten.                                                                                                                                                  |
| Lichtsensor              | Geeft alleen waarden in grove stappen door.                                                                                                                                          |
| Nabijheid                | Geen meetwaarden. Het paneel wordt niet wakker als je met je hand zwaait.                                                                                                            |
| Luidspreker en microfoon | Werken, inclusief het lokale activeringswoord.                                                                                                                                       |
| Relais                   | **Twee**, op GPIO 4 en 5 van het apparaatbestand `/dev/gpio_control` van de fabrikant. Een gewone app heeft hier toegang toe. De paneel-app stuurt de relais aan vanaf versie 1.0.5. |

## Relais

De [NSPanel Pro Gen2](/nl/hardware/panels/sonoff/nspanel-pro-gen2-86/) gebruikt een sysfs-klasse voor de relais. Op de SMT97T schakelt de relaisapp van de fabrikant de relais via een ioctl op `/dev/gpio_control`, met het GPIO-nummer als argument. Relais 1 gebruikt GPIO 4 en relais 2 gebruikt GPIO 5. Alle gebruikers mogen dit apparaatbestand lezen en schrijven. De paneel-app stuurt de relais daardoor met eigen native code aan, zonder roottoegang of hulpprogramma. De relais verschijnen alleen in Home Assistant als dit apparaatbestand aanwezig is. Het SMT97-profiel kan alleen op de daarvoor bedoelde hardware worden geselecteerd.

Heb je een SMT97T, dan helpt een [bugmelding of ondersteuningsrapport](https://github.com/panel-assistant/android/issues/new/choose), vooral als je kunt bevestigen dat beide relais schakelen en hun status doorgeven.
