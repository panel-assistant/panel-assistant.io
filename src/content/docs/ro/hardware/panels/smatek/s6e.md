---
title: Smatek S6E
description: Date tehnice despre Smatek S6E și variantele S6EPro-NZ și S6PE-NZ.
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 inchi, 480 × 480
support: Netestat
sold_as_note: Gateway Zigbee Tuya și două relee cablate
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, alimentare de la rețea, Ethernet, RS485 și două relee
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 și alimentare prin Ethernet
evidence: [documented]
---

Smatek prezintă S6E ca panou de 4 inchi cu Android 8.1, 2 GB RAM, 8 GB de stocare, gateway Zigbee Tuya și două relee cablate. [Pagina produsului Smatek S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

<a id="related-models"></a>

## Modele înrudite

S6EPro-NZ este un panou cu PX30, Android 11, alimentare de la rețea, Ethernet, RS485 și două relee. [Pagina produsului Smatek S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

Smatek listează S6PE-NZ, cu Android 11, pentru instalații cu alimentare prin Ethernet. [Pagina produsului Smatek S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

<a id="owner-reports"></a>

## Rapoarte ale proprietarilor

Un proprietar bănuia că panoul său folosește o placă S6E și a raportat identificatorii Android `px30_evb` și `s6_android_1.0.2` după ce a scris o imagine de firmware. Alt proprietar de S6E a raportat două linii pentru relee, `gpio114` și `gpio115`. Instalarea Panel Assistant și comanda releelor rămân neverificate. Vezi [pagina gamei T6E](/ro/hardware/panels/tuya/t6e/#panel-assistant-profile) pentru a afla cum pot identificatorii Android comuni `px30_evb` să ducă la selectarea profilului Sonoff în versiunile actuale, ce se știe despre profilul `smatek-t6e-s6e` planificat pentru Panel Assistant 1.1 și cum să eviți panourile `TPP01-Z` asemănătoare, cu Linux pe RK3308 și fără Android. [Raportul despre imaginea de firmware instalată](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [raportul despre relee](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
