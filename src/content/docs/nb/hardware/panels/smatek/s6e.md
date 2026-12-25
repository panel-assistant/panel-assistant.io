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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ingen har bekreftet at de har installert Panel Assistant på dette panelet eller brukt appen til å slå releene av og på.

[Sjekk om det finnes paneler som ser like ut](/nb/hardware/panels/tuya/t6e/) før du kjøper. `TPP01-Z`-paneler (RK3308) kjører Linux og kan ikke kjøre Panel Assistant. For S6EPro-NZ og S6PE-NZ kan du se bort fra Android 8.1-sjekken på den siden. Begge kjører Android 11.

[Smatek oppgir at S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/) har:

- en 4-tommers skjerm, Android 8.1, 2 GB RAM og 8 GB lagringsplass
- en Tuya Zigbee-gateway og to kablede releer
- to **mikrofoner** og en **høyttaler** på 1 W. Talefunksjonen er ikke testet

<a id="related-models"></a>

## Beslektede modeller

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, nettstrøm, Ethernet, RS485 og to releer.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, strøm over Ethernet.

<a id="panel-assistant-profile"></a>

## Panel Assistant-profil

Panel Assistant 1.1 legger til profilen `smatek-t6e-s6e` for S6E. Profilen styrer ikke releene.

Versjon 1.0 kan [feiltolke et `px30_evb`-panel som et Sonoff-panel](/nb/hardware/panels/tuya/t6e/#panel-assistant-profile). Versjon 1.1 gjør fortsatt dette hvis panelets produktversjon begynner med `s6_android_`.

<a id="owner-reports"></a>

## Eierrapporter

- En eier mente at panelet kunne ha et S6E-kort, og [rapporterte `px30_evb` og `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) etter å ha skrevet et fastvarebilde til panelet.
- En S6E-eier [rapporterte om relélinjer](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) på `gpio114` og `gpio115`.
