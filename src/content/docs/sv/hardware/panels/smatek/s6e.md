---
title: Smatek S6E
description: Hårdvarufakta om Smatek S6E och varianterna S6EPro-NZ och S6PE-NZ.
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 tum, 480 × 480
support: Otestad
sold_as_note: Tuya Zigbee-gateway och två trådbundna reläer
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, nätström, Ethernet, RS485 och två reläer
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 och strömförsörjning via Ethernet
evidence: [documented]
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Smatek anger att S6E är en 4-tumspanel med Android 8.1, 2 GB RAM, 8 GB lagringsutrymme, en Tuya Zigbee-gateway och två trådbundna reläer. [Produktsida för Smatek S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

<a id="related-models"></a>

## Närbesläktade modeller

S6EPro-NZ är en PX30-panel med Android 11, nätström, Ethernet, RS485 och två reläer. [Produktsida för Smatek S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

Smatek anger att S6PE-NZ med Android 11 är avsedd för installationer med strömförsörjning via Ethernet. [Produktsida för Smatek S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

<a id="owner-reports"></a>

## Ägarrapporter

En ägare misstänkte att panelen använde ett S6E-kort och rapporterade Android-identifierarna `px30_evb` och `s6_android_1.0.2` efter att ha installerat en avbildning av fast programvara. En annan S6E-ägare rapporterar två reläledningar vid `gpio114` och `gpio115`. Varken relästyrning eller installation med Panel Assistant har verifierats. Se [sidan om T6E-serien](/sv/hardware/panels/tuya/t6e/#panel-assistant-profile) för att läsa om hur delade Android-identifierare som `px30_evb` kan välja Sonoff-profilen i aktuella utgåvor, om den planerade profilen `smatek-t6e-s6e` i Panel Assistant 1.1 och om till utseendet identiska RK3308-paneler som kör Linux (`TPP01-Z`). [Rapport om installerad avbildning](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [relärapport](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
