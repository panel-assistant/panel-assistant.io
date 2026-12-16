---
title: Smatek S6E
description: Maskinvareopplysninger om Smatek S6E og variantene S6EPro-NZ og S6PE-NZ.
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 tommer, 480 × 480
support: Ikke testet
sold_as_note: Tuya Zigbee-gateway og to kablede releer
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, vekselstrøm, Ethernet, RS485 og to releer
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 og strøm over Ethernet
evidence: [documented]
---

Smatek oppgir at S6E er et 4-tommers panel med Android 8.1, 2 GB RAM, 8 GB lagringsplass, en Tuya Zigbee-gateway og to kablede releer. [Smateks produktside for S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

<a id="related-models"></a>

## Beslektede modeller

S6EPro-NZ er et PX30-panel med Android 11, nettstrøm, Ethernet, RS485 og to releer. [Smateks produktside for S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

Smatek oppgir at S6PE-NZ med Android 11 er beregnet for installasjoner med strøm over Ethernet. [Smateks produktside for S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

<a id="owner-reports"></a>

## Eierrapporter

En eier mente at panelet kunne ha et S6E-kort, og rapporterte Android-identifikatorene `px30_evb` og `s6_android_1.0.2` etter å ha skrevet et fastvarebilde til panelet. En annen S6E-eier rapporterer om to relélinjer på `gpio114` og `gpio115`. Reléstyring og installasjon med Panel Assistant er fortsatt ikke bekreftet. Se [T6E-familiesiden](/nb/hardware/panels/tuya/t6e/#panel-assistant-profile) for hvordan delte Android-identifikatorer som `px30_evb` kan velge Sonoff-profilen i dagens utgaver, den planlagte `smatek-t6e-s6e`-profilen i Panel Assistant 1.1 og advarselen om identiske RK3308-paneler med Linux (`TPP01-Z`). [Rapport om fastvarebildet](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [rapport om releene](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
