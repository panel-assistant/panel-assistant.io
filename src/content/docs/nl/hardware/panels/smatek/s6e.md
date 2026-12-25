---
title: Smatek S6E
description: Hardwaregegevens van de Smatek S6E en de varianten S6EPro-NZ en S6PE-NZ.
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 inch, 480 × 480
support: Niet getest
sold_as_note: Tuya Zigbee-gateway en twee bedrade relais
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, wisselstroomvoeding, ethernet, RS485 en twee relais
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 en voeding via ethernet
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Niemand heeft bevestigd dat het gelukt is om Panel Assistant op dit paneel te installeren of de relais ermee te schakelen.

[Let vóór aankoop op modellen die op de S6E lijken](/nl/hardware/panels/tuya/t6e/). `TPP01-Z`-panelen (RK3308) draaien op Linux en kunnen Panel Assistant niet uitvoeren. Sla de controle op Android 8.1 op die pagina over voor de S6EPro-NZ en S6PE-NZ. Die draaien op Android 11.

[Smatek vermeldt voor de S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/):

- een scherm van 4 inch, Android 8.1, 2 GB RAM en 8 GB opslag
- een Tuya Zigbee-gateway en twee bedrade relais
- twee **microfoons** en een **luidspreker** van 1 W. Spraak is niet getest

<a id="related-models"></a>

## Verwante modellen

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, netvoeding, ethernet, RS485 en twee relais.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, voeding via ethernet.

<a id="panel-assistant-profile"></a>

## Panel Assistant-profiel

Panel Assistant 1.1 voegt het profiel `smatek-t6e-s6e` toe voor de S6E. Dit profiel stuurt de relais niet aan.

Versie 1.0 kan [een `px30_evb`-paneel verwarren met een Sonoff](/nl/hardware/panels/tuya/t6e/#panel-assistant-profile). Versie 1.1 doet dat nog steeds als de productversie van het paneel begint met `s6_android_`.

<a id="owner-reports"></a>

## Meldingen van eigenaren

- Een eigenaar die vermoedde dat zijn paneel een S6E-printplaat had, [meldde `px30_evb` en `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) na het flashen van een firmware-image.
- Een S6E-eigenaar [meldde relaislijnen](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) op `gpio114` en `gpio115`.
