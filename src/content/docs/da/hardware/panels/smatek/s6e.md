---
title: Smatek S6E
description: Hardwareoplysninger om Smatek S6E og varianterne S6EPro-NZ og S6PE-NZ.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 tommer, 480 × 480
support: Ikke testet
sold_as_note: Tuya Zigbee-gateway og to kablede relæer
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, vekselstrøm, Ethernet, RS485 og to relæer
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 og strøm via Ethernet
evidence: [documented]
---

Ingen har bekræftet, at de har installeret Panel Assistant på dette panel eller styret dets relæer med appen.

[Tjek for modeller, der ligner](/da/hardware/panels/tuya/t6e/), før du køber. `TPP01-Z`-paneler (RK3308) kører Linux og kan ikke køre Panel Assistant. Se bort fra sidens kontrol af Android 8.1 for S6EPro-NZ og S6PE-NZ, som kører Android 11.

[Smatek angiver, at S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/) har:

- en 4-tommers skærm, Android 8.1, 2 GB RAM og 8 GB lagerplads
- en Tuya Zigbee-gateway og to kablede relæer
- to **mikrofoner** og en **højttaler** på 1 W. Stemmefunktionerne er ikke testet

<a id="related-models"></a>

## Beslægtede modeller

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, netstrøm, Ethernet, RS485 og to relæer.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, strøm via Ethernet.

<a id="panel-assistant-profile"></a>

## Panel Assistant-profil

Panel Assistant 1.1 tilføjer profilen `smatek-t6e-s6e` til S6E. Den styrer ikke relæerne.

Version 1.0 kan [forveksle et `px30_evb`-panel med et Sonoff-panel](/da/hardware/panels/tuya/t6e/#panel-assistant-profile). Det gør version 1.1 stadig, hvis panelets produktversion begynder med `s6_android_`.

<a id="owner-reports"></a>

## Ejernes rapporter

- En ejer, der formodede, at panelet brugte et S6E-printkort, [rapporterede `px30_evb` og `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) efter at have installeret et firmwareimage.
- En S6E-ejer [rapporterede relælinjer](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) på `gpio114` og `gpio115`.
