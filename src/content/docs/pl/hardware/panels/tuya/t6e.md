---
title: Tuya T6E
description: 'Dane techniczne, warianty handlowe i ograniczenia profilu Panel Assistant dla 4-calowego panelu T6E z Androidem.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as:
  - brand: Smatek
    name: T6E
    note: 'Android 8.1 z Tuya Zigbee'
  - brand: Zemismart
    name: T6E
    note: '4-calowy panel na rynek UE'
  - brand: Avatto
    name: T6E
    note: 'Wariant z układem PX30 i Androidem'
  - brand: MOES
    name: T6E
    note: '4-calowy wariant z Androidem'
evidence: [documented]
sourceCommit: 1eade83613e2dddb8cd4b94f16689f0b8a18b9be
---

T6E z Androidem to 4-calowy panel podtynkowy o rozdzielczości 480 × 480. Smatek podaje układ Rockchip PX30, Androida 8.1, 1 GB pamięci RAM, 8 GB pamięci masowej, Wi-Fi 2,4 GHz, BLE i bramkę Tuya Zigbee. [Smatek S6E](/pl/hardware/panels/smatek/s6e/) to pokrewna konstrukcja z dwoma przekaźnikami przewodowymi. [Porównanie paneli Tuya](https://pages.tuya.com/iot/Touch-Control-Panel), [strona produktu Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

## Inne oznaczenia handlowe

- Zemismart oferuje 4-calowy panel T6E na rynek UE w edycjach Tuya i Alexa. [Karta T6E w serwisie Zemismart](https://www.zemismart.com/products/t6e).
- Instrukcja jednego z modeli Avatto T6E podaje układ PX30 i Androida 8.1. Avatto używa też oznaczenia T6E dla wersji z Linuksem i układem RK3308B-S o nazwie Smart Control Panel S. Sprawdź system operacyjny i procesor w konkretnej ofercie. [Instrukcja T6E z Androidem (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [strona produktu T6E z Linuksem](https://avattoeg.com/product/smart-control-panel-s/).
- Sprzedawca oferuje 4-calowy panel MOES z Androidem pod oznaczeniem T6E. [Oferta MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

## Profil Panel Assistant

W wersjach, które dobierają profil Sonoff NSPanel Pro wyłącznie na podstawie identyfikatorów Androida wspólnych dla kilku modeli, nazwa modelu lub urządzenia zawierająca `px30` albo `rk3326` lub wersja produktu zaczynająca się od `s6_android_` może przypisać panelowi T6E lub S6E nazwę i ustawienia Sonoff. Profil Sonoff zakłada istnienie katalogu bramki Zigbee Sonoff i ukrycie systemowego paska nawigacji. Rozpoznaje pakiet programu uruchamiającego eWeLink i nie zawiera mapowania przekaźników S6E. [Zgłoszenie po wgraniu obrazu na płytę, która może być płytą S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [dyskusja z właścicielem T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Właściciele S6E opisują moduł radiowy Zigbee dostępny przez `ttyS5`, próbę wymagającą utworzenia katalogu bramki Sonoff i linie sterowania przekaźnikami `gpio114` i `gpio115`. Opiekun Tools zauważył też, że T6E i Sonoff 86P miały podobne elementy systemu, lecz inaczej obsługiwały komunikaty rozgłoszeniowe wysyłane przez aplikacje niesystemowe. Instalacji Panel Assistant ani sterowania modułem radiowym i przekaźnikami w tych wariantach jeszcze nie zweryfikowano. [Zgłoszenie dotyczące portu szeregowego Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [zgłoszenie dotyczące katalogu bramki](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [zgłoszenie dotyczące przekaźników S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [porównanie oprogramowania układowego T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
