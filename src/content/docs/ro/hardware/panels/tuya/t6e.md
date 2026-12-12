---
title: Tuya T6E
description: Date despre componente, variante comerciale și limitele profilului Panel Assistant pentru panoul Android T6E de 4 inchi.
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 inchi, 480 × 480
support: Netestat
sold_as:
  - brand: Smatek
    name: T6E
    note: Android 8.1 cu Zigbee Tuya
  - brand: Zemismart
    name: T6E
    note: Panou de 4 inchi pentru UE
  - brand: Avatto
    name: T6E
    note: Versiunea cu PX30 și Android
  - brand: MOES
    name: T6E
    note: Versiunea de 4 inchi cu Android
evidence: [documented]
---

T6E cu Android este un panou încastrat de 4 inchi, cu ecran de 480 × 480. Smatek indică un cip Rockchip PX30, Android 8.1, 1 GB RAM, 8 GB de stocare, Wi-Fi la 2,4 GHz, BLE și un gateway Zigbee Tuya. [Smatek S6E](/ro/hardware/panels/smatek/s6e/) are o construcție înrudită, cu două relee cablate. [Comparația panourilor Tuya](https://pages.tuya.com/iot/Touch-Control-Panel), [pagina produsului Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

<a id="also-sold-as"></a>

## Alte denumiri comerciale

- Zemismart listează un panou T6E de 4 inchi pentru UE, în ediții Tuya și Alexa. [Oferta Zemismart T6E](https://www.zemismart.com/products/t6e).
- Manualul unui model Avatto T6E indică PX30 și Android 8.1. Avatto folosește denumirea T6E și pentru o versiune cu Linux și RK3308B-S, numită Smart Control Panel S. Verifică sistemul de operare și procesorul din oferta exactă. [Manualul T6E cu Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [pagina produsului T6E cu Linux](https://avattoeg.com/product/smart-control-panel-s/).
- Un comerciant listează un panou MOES de 4 inchi cu Android sub denumirea T6E. [Oferta MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profilul Panel Assistant

În versiunile care selectează profilul Sonoff NSPanel Pro doar pe baza identificatorilor Android comuni, un nume de model sau de dispozitiv care conține `px30` ori `rk3326` sau o versiune de produs care începe cu `s6_android_` poate face ca un T6E sau S6E să primească numele și setările Sonoff. Profilul Sonoff presupune existența directorului gateway-ului Zigbee Sonoff și ascunderea barei de navigare native. Recunoaște pachetul lansatorului eWeLink și nu definește linii pentru releele S6E. [Raportul despre imaginea instalată pe o posibilă placă S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [discuția cu un proprietar de T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Rapoartele proprietarilor de S6E descriu un modul radio Zigbee pe `ttyS5`, un test care a necesitat crearea directorului gateway-ului Sonoff și linii pentru relee la `gpio114` și `gpio115`. Dezvoltatorul Tools a observat și că T6E și Sonoff 86P aveau componente de sistem similare, dar tratau diferit mesajele broadcast ale aplicațiilor care nu fac parte din sistem. Instalarea Panel Assistant și comanda modulului radio și a releelor pe aceste variante rămân neverificate. [Raportul despre portul serial Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [raportul despre directorul gateway-ului](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [raportul despre releele S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [comparația firmware-ului T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
