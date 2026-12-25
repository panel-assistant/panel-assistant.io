---
title: Smatek S6E
description: A Smatek S6E, valamint az S6EPro-NZ és S6PE-NZ változatok hardveradatai.
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 hüvelyk, 480 × 480
support: Teszteletlen
sold_as_note: Tuya Zigbee-átjáró és két vezetékes relé
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, váltóáramú tápellátás, Ethernet, RS485 és két relé
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 és Etherneten keresztüli tápellátás
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Még senki sem erősítette meg, hogy sikerült telepítenie a Panel Assistantot erre a panelre vagy kapcsolnia vele a reléket.

Vásárlás előtt [ellenőrizd a hasonló külsejű modelleket](/hu/hardware/panels/tuya/t6e/). A `TPP01-Z` panelek (RK3308) Linuxot futtatnak, és nem tudják futtatni a Panel Assistantot. Az S6EPro-NZ és az S6PE-NZ esetében hagyd figyelmen kívül az ott leírt Android 8.1-ellenőrzést, mert ezeken Android 11 fut.

[A Smatek az S6E-hez](https://smatek.com/product/4-inch-smart-control-panel-s6e/) a következőket adja meg:

- 4 hüvelykes képernyő, Android 8.1, 2 GB RAM és 8 GB tárhely
- Tuya Zigbee-átjáró és két vezetékes relé
- két **mikrofon** és egy 1 W-os **hangszóró**. A hangvezérlést még nem tesztelték.

<a id="related-models"></a>

## Kapcsolódó modellek

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, hálózati tápellátás, Ethernet, RS485 és két relé.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, Etherneten keresztüli tápellátás.

<a id="panel-assistant-profile"></a>

## Panel Assistant-profil

A Panel Assistant 1.1-ben megjelent az S6E-hez készült `smatek-t6e-s6e` profil. A reléket nem vezérli.

Az 1.0-s verzió [tévesen Sonoffként azonosíthat egy `px30_evb` panelt](/hu/hardware/panels/tuya/t6e/#panel-assistant-profile). Az 1.1-es verzióban ez továbbra is előfordul, ha a panel termékverziója `s6_android_` kezdetű.

<a id="owner-reports"></a>

## Tulajdonosi beszámolók

- Egy tulajdonos, aki S6E-alaplapot sejtett a paneljében, egy firmware-lemezkép telepítése után [a `px30_evb` és az `s6_android_1.0.2` azonosítókról számolt be](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736).
- Egy S6E-tulajdonos [beszámolója szerint a relék](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) a `gpio114` és a `gpio115` vonalhoz csatlakoznak.
