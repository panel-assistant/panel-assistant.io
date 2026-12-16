---
title: Smatek S6E
description: 'Hardwaredaten des Smatek S6E und der Varianten S6EPro-NZ und S6PE-NZ.'
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as_note: 'Tuya-Zigbee-Gateway und zwei fest verdrahtete Relais'
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: 'Android 11, Wechselstromversorgung, Ethernet, RS485 und zwei Relais'
  - brand: Smatek
    name: S6PE-NZ
    note: 'Android 11 und Stromversorgung über Ethernet'
evidence: [documented]
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Smatek führt das S6E als 4-Zoll-Panel mit Android 8.1, 2 GB RAM, 8 GB Speicher, einem Tuya-Zigbee-Gateway und zwei fest verdrahteten Relais. [Produktseite zum Smatek S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

## Verwandte Modelle

Das S6EPro-NZ ist ein PX30-Panel mit Android 11, Netzstromversorgung, Ethernet, RS485 und zwei Relais. [Produktseite zum Smatek S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

Smatek führt das S6PE-NZ mit Android 11 für Installationen mit Stromversorgung über Ethernet. [Produktseite zum Smatek S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

## Berichte von Besitzern

Ein Besitzer vermutete in seinem Panel eine S6E-Platine und meldete nach dem Flashen eines Firmware-Images die Android-Kennungen `px30_evb` und `s6_android_1.0.2`. Unabhängig davon meldet ein S6E-Besitzer zwei Relaisleitungen an `gpio114` und `gpio115`. Ob sich Panel Assistant installieren lässt und die Relais damit gesteuert werden können, ist nicht verifiziert. Die [Übersichtsseite zur T6E-Familie](/de/hardware/panels/tuya/t6e/#panel-assistant-profil) erklärt, warum die gemeinsame Android-Kennung `px30_evb` in aktuellen Versionen zur Auswahl des Sonoff-Profils führen kann, welches Profil in Panel Assistant 1.1 verfügbar ist (`smatek-t6e-s6e`) und woran du die äußerlich gleichen `TPP01-Z` mit RK3308 und Linux ohne Android erkennst. [Bericht zum geflashten Firmware-Image](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [Bericht zu den Relais](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
