---
title: Smatek S6E
description: 'Dane techniczne panelu Smatek S6E oraz wariantów S6EPro-NZ i S6PE-NZ.'
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as_note: 'Bramka Tuya Zigbee i dwa przekaźniki przewodowe'
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: 'Android 11, zasilanie sieciowe, Ethernet, RS485 i dwa przekaźniki'
  - brand: Smatek
    name: S6PE-NZ
    note: 'Android 11 i zasilanie przez Ethernet'
evidence: [documented]
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Smatek opisuje S6E jako 4-calowy panel z Androidem 8.1, 2 GB pamięci RAM, 8 GB pamięci masowej, bramką Tuya Zigbee i dwoma przekaźnikami przewodowymi. [Strona produktu Smatek S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

## Pokrewne modele

S6EPro-NZ to panel z układem PX30 i Androidem 11, zasilany z sieci elektrycznej i wyposażony w Ethernet, interfejs RS485 oraz dwa przekaźniki. [Strona produktu Smatek S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

Smatek oferuje S6PE-NZ z Androidem 11 do instalacji z zasilaniem przez Ethernet. [Strona produktu Smatek S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

## Zgłoszenia właścicieli

Jeden z właścicieli podejrzewał, że w jego panelu jest płyta S6E. Po wgraniu obrazu oprogramowania układowego odnotował identyfikatory Androida `px30_evb` i `s6_android_1.0.2`. Inny właściciel S6E wskazuje dwie linie sterowania przekaźnikami, `gpio114` i `gpio115`. Instalacji Panel Assistant ani sterowania przekaźnikami jeszcze nie zweryfikowano. [Strona rodziny T6E](/pl/hardware/panels/tuya/t6e/#profil-panel-assistant) wyjaśnia, jak wspólne identyfikatory Androida, takie jak `px30_evb`, mogą wybierać profil Sonoff w bieżących wydaniach. Opisuje także profil `smatek-t6e-s6e` planowany dla Panel Assistant 1.1 i ostrzega przed identycznie wyglądającymi panelami `TPP01-Z` z RK3308, na których działa wyłącznie Linux. [Zgłoszenie po wgraniu obrazu](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [zgłoszenie dotyczące przekaźników](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
