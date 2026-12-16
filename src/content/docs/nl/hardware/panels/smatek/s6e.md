---
title: Smatek S6E
description: 'Hardwaregegevens van de Smatek S6E en de varianten S6EPro-NZ en S6PE-NZ.'
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as_note: 'Tuya Zigbee-gateway en twee bedrade relais'
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: 'Android 11, wisselstroomvoeding, ethernet, RS485 en twee relais'
  - brand: Smatek
    name: S6PE-NZ
    note: 'Android 11 en voeding via ethernet'
evidence: [documented]
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Smatek vermeldt de S6E als een 4-inch paneel met Android 8.1, 2 GB RAM, 8 GB opslag, een Tuya Zigbee-gateway en twee bedrade relais. [Productpagina van de Smatek S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

## Verwante modellen

De S6EPro-NZ is een PX30-paneel met Android 11, netvoeding, ethernet, RS485 en twee relais. [Productpagina van de Smatek S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

Smatek vermeldt de S6PE-NZ met Android 11 voor installaties die voeding via ethernet krijgen. [Productpagina van de Smatek S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

## Meldingen van eigenaren

Een eigenaar vermoedde dat zijn paneel een S6E-printplaat had en meldde na het flashen van een firmware-image de Android-identificaties `px30_evb` en `s6_android_1.0.2`. Los daarvan meldt een S6E-eigenaar twee relaislijnen op `gpio114` en `gpio115`. Of Panel Assistant kan worden geïnstalleerd en de relais ermee kunnen worden aangestuurd, is niet geverifieerd. Zie de [T6E-familiepagina](/nl/hardware/panels/tuya/t6e/#panel-assistant-profiel) voor uitleg over hoe gedeelde Android-identificaties als `px30_evb` in huidige releases het Sonoff-profiel kunnen selecteren, het voor Panel Assistant 1.1 geplande profiel `smatek-t6e-s6e` en de waarschuwing voor uiterlijk identieke `TPP01-Z`-panelen met RK3308 en Linux zonder Android. [Melding over het geflashte firmware-image](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [melding over de relais](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
