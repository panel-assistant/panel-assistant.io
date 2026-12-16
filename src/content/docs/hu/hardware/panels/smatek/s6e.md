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
---

A Smatek szerint az S6E egy 4 hüvelykes, Android 8.1-es panel 2 GB RAM-mal, 8 GB tárhellyel, Tuya Zigbee-átjáróval és két vezetékes relével. [A Smatek S6E termékoldala](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

<a id="related-models"></a>

## Kapcsolódó modellek

Az S6EPro-NZ egy PX30-as, Android 11-es panel hálózati tápellátással, Ethernettel, RS485-tel és két relével. [A Smatek S6EPro-NZ termékoldala](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

A Smatek az Android 11-es S6PE-NZ-t Etherneten keresztüli tápellátást használó telepítésekhez kínálja. [A Smatek S6PE-NZ termékoldala](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

<a id="owner-reports"></a>

## Tulajdonosi beszámolók

Egy tulajdonos azt feltételezte, hogy a panelje S6E-alaplapot használ. Egy firmware-lemezkép telepítése után a `px30_evb` és `s6_android_1.0.2` Android-azonosítókról számolt be. Egy másik S6E-tulajdonos a `gpio114` és a `gpio115` vonalon jelzett két relét. A Panel Assistant telepítését és a relék vezérlését nem igazolták. A [T6E család oldalán](/hu/hardware/panels/tuya/t6e/#panel-assistant-profile) olvasható, hogyan választhatják ki a közös `px30_evb` Android-azonosítók a Sonoff-profilt a jelenlegi kiadásokban, mit lehet tudni a Panel Assistant 1.1-hez tervezett `smatek-t6e-s6e` profilról, és hogyan kerülhetők el az Android nélküli, hasonló külsejű, RK3308-as Linuxot futtató `TPP01-Z` panelek. [Beszámoló a telepített lemezképről](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [beszámoló a relékről](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
