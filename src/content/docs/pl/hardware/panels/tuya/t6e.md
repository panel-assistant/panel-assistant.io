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
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

T6E z Androidem to 4-calowy panel podtynkowy o rozdzielczości 480 × 480. Smatek podaje układ Rockchip PX30, Androida 8.1, 1 GB pamięci RAM, 8 GB pamięci masowej, Wi-Fi 2,4 GHz, BLE i bramkę Tuya Zigbee. [Smatek S6E](/pl/hardware/panels/smatek/s6e/) to pokrewna konstrukcja z dwoma przekaźnikami przewodowymi. [Porównanie paneli Tuya](https://pages.tuya.com/iot/Touch-Control-Panel), [strona produktu Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

:::caution[Uważaj na identycznie wyglądające panele RK3308 z Linuksem (TPP01-Z)]
Pod tymi samymi ofertami sprzedawcy oferują identycznie wyglądające 4-calowe panele Tuya z Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10), zwykle oznaczone `TPP01-Z` lub Smatek `P6EL` Linux. Na tych urządzeniach z Linuksem nie działają aplikacje Android ani Panel Assistant. Zgodne są tylko warianty Rockchip PX30 z Androidem 8.1 (`T6E`, `S6E` oraz Sznaner `86M`, `FX` i `F7`, z 1–2 GB RAM i 8 GB eMMC).
:::

## Inne oznaczenia handlowe

- Zemismart oferuje 4-calowy panel T6E na rynek UE w edycjach Tuya i Alexa. [Karta T6E w serwisie Zemismart](https://www.zemismart.com/products/t6e).
- Instrukcja jednego z modeli Avatto T6E podaje układ PX30 i Androida 8.1. Avatto używa też oznaczenia T6E dla wersji z Linuksem i układem RK3308B-S o nazwie Smart Control Panel S. Sprawdź system operacyjny i procesor w konkretnej ofercie. [Instrukcja T6E z Androidem (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [strona produktu T6E z Linuksem](https://avattoeg.com/product/smart-control-panel-s/).
- Sprzedawca oferuje 4-calowy panel MOES z Androidem pod oznaczeniem T6E. [Oferta MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

## Profil Panel Assistant

W bieżących wersjach, które dobierają profil Sonoff NSPanel Pro wyłącznie na podstawie identyfikatorów Androida wspólnych dla kilku modeli, nazwa modelu lub urządzenia zawierająca `px30` albo `rk3326` lub wersja produktu zaczynająca się od `s6_android_` może przypisać panelowi T6E lub S6E nazwę i ustawienia Sonoff. Profil Sonoff zakłada istnienie katalogu bramki Zigbee Sonoff i ukrycie systemowego paska nawigacji. Rozpoznaje pakiet programu uruchamiającego eWeLink i nie zawiera mapowania przekaźników S6E. W Panel Assistant 1.1 te panele mają osobne profile eksperymentalne `smatek-t6e-s6e` (Smatek T6E/S6E) i `sznaner-px30` (Sznaner 86M 4 cale, FX 6,8 cala i F7 7 cali). Profile rozróżniają podczas działania modele o wspólnym identyfikatorze `px30_evb`. Nie zweryfikowano ich na działającym sprzęcie. [Zgłoszenie po wgraniu obrazu na płytę, która może być płytą S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [dyskusja z właścicielem T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Analiza firmware obu rodzin wskazuje na Androida 8.1 (API 27, `arm64-v8a` + `armeabi-v7a`), wyłącznie `com.android.webview` (do Chromium 138) oraz `ISRG Root X1` bez `ISRG Root X2`. Współczesne pulpity Home Assistant na panelach z API 27 wymagają zaktualizowanego `com.android.webview` (do Chromium 138) lub wbudowanego renderera. W przypadku HTTPS wymagają także łańcucha certyfikatów prowadzącego do X1. Firmware S6E i relacje właścicieli opisują radio Zigbee na `/dev/ttyS5` (wymaga zatrzymania `/oem/ember-host/bin/*` i `ty_launcher`), opcjonalny czujnik parametrów otoczenia CHT8305 na `twi.1` oraz opcjonalne linie przekaźników `gpio114` i `gpio115`. Obrazy dla modeli Sznaner `86M`/`FX`/`F7` udostępniają `/proc/vendor/relay_{first..forth}` i Zigbee na `/dev/ttyS3`. Instalacji Panel Assistant, sterowania przekaźnikami ani obsługi radia w tych wariantach nie zweryfikowano na działającym sprzęcie. [Zgłoszenie dotyczące portu szeregowego Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [zgłoszenie dotyczące katalogu bramki](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [zgłoszenie dotyczące przekaźników S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [porównanie oprogramowania układowego T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
