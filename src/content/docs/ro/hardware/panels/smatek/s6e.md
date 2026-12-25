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
    note: Android 11, alimentare în curent alternativ, Ethernet, RS485 și două relee
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 și alimentare prin Ethernet
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Nimeni nu a confirmat că a instalat Panel Assistant pe acest panou sau că a comutat releele cu ajutorul aplicației.

Înainte de cumpărare, [verifică dacă există modele asemănătoare](/ro/hardware/panels/tuya/t6e/). Panourile `TPP01-Z` (RK3308) rulează Linux și nu pot rula Panel Assistant. Ignoră verificarea versiunii Android 8.1 de pe acea pagină pentru S6EPro-NZ și S6PE-NZ, care rulează Android 11.

[Smatek prezintă S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/) cu:

- un ecran de 4 inchi, Android 8.1, 2 GB RAM și 8 GB de stocare
- un gateway Zigbee Tuya și două relee cablate
- două **microfoane** și un **difuzor** de 1 W; funcțiile vocale nu au fost testate

<a id="related-models"></a>

## Modele înrudite

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, alimentare de la rețea, Ethernet, RS485 și două relee.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, alimentare prin Ethernet.

<a id="panel-assistant-profile"></a>

## Profilul Panel Assistant

Panel Assistant 1.1 adaugă profilul `smatek-t6e-s6e` pentru S6E. Acesta nu controlează releele.

Versiunea 1.0 poate [confunda un panou `px30_evb` cu un Sonoff](/ro/hardware/panels/tuya/t6e/#panel-assistant-profile). Versiunea 1.1 face în continuare această confuzie dacă versiunea produsului începe cu `s6_android_`.

<a id="owner-reports"></a>

## Rapoarte ale proprietarilor

- Un proprietar care bănuia că panoul său folosește o placă S6E [a raportat identificatorii `px30_evb` și `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) după ce a scris o imagine de firmware.
- Un proprietar de S6E [a raportat că liniile pentru relee](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) sunt `gpio114` și `gpio115`.
