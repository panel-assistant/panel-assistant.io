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
    note: Android 11, växelström, Ethernet, RS485 och två reläer
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 och strömförsörjning via Ethernet
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ingen har bekräftat att det går att installera Panel Assistant på den här panelen eller att styra reläerna med appen.

[Kontrollera om det finns snarlika modeller](/sv/hardware/panels/tuya/t6e/) innan du köper panelen. `TPP01-Z`-paneler (RK3308) kör Linux och kan inte köra Panel Assistant. Hoppa över kontrollen av Android 8.1 på den sidan för S6EPro-NZ och S6PE-NZ, som kör Android 11.

[Enligt Smatek har S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/):

- en 4-tumsskärm, Android 8.1, 2 GB RAM och 8 GB lagringsutrymme
- en Tuya Zigbee-gateway och två trådbundna reläer
- två **mikrofoner** och en **högtalare** på 1 W. Röstfunktionen är otestad

<a id="related-models"></a>

## Närbesläktade modeller

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, nätström, Ethernet, RS485 och två reläer.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, strömförsörjning via Ethernet.

<a id="panel-assistant-profile"></a>

## Profil i Panel Assistant

I Panel Assistant 1.1 tillkommer profilen `smatek-t6e-s6e` för S6E. Den styr inte reläerna.

Version 1.0 kan [missta en `px30_evb`-panel för en Sonoff](/sv/hardware/panels/tuya/t6e/#panel-assistant-profile). Version 1.1 gör fortfarande det om panelens produktversion börjar med `s6_android_`.

<a id="owner-reports"></a>

## Ägarrapporter

- En ägare som misstänkte att panelen hade ett S6E-kort [rapporterade `px30_evb` och `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) efter att ha flashat en firmwareavbildning.
- En S6E-ägare [rapporterade reläledningar](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) vid `gpio114` och `gpio115`.
