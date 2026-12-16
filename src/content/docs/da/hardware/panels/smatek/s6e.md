---
title: Smatek S6E
description: Hardwareoplysninger om Smatek S6E og varianterne S6EPro-NZ og S6PE-NZ.
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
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

Smatek angiver, at S6E er et 4-tommers panel med Android 8.1, 2 GB RAM, 8 GB lagerplads, en Tuya Zigbee-gateway og to kablede relæer. [Produktside for Smatek S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

<a id="related-models"></a>

## Beslægtede modeller

S6EPro-NZ er et PX30-panel med Android 11, netstrøm, Ethernet, RS485 og to relæer. [Produktside for Smatek S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

Smatek angiver, at S6PE-NZ med Android 11 er beregnet til installationer med strøm via Ethernet. [Produktside for Smatek S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

<a id="owner-reports"></a>

## Ejernes rapporter

En ejer formodede, at panelet brugte et S6E-printkort, og rapporterede Android-identifikatorerne `px30_evb` og `s6_android_1.0.2` efter at have installeret et firmwareimage. En anden S6E-ejer rapporterer to relælinjer på `gpio114` og `gpio115`. Relæstyring og installation med Panel Assistant er ikke bekræftet. Se [siden om T6E-familien](/da/hardware/panels/tuya/t6e/#panel-assistant-profile) for at læse, hvordan fælles Android-identifikatorer som `px30_evb` kan få Sonoff-profilen valgt i de aktuelle udgivelser. Siden beskriver også den planlagte `smatek-t6e-s6e`-profil til Panel Assistant 1.1 og advarer om RK3308-baserede `TPP01-Z`-paneler, der ligner Android-modellerne, men kører Linux. [Rapport efter installation af firmwareimage](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [relærapport](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
