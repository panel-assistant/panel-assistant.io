---
title: Smatek S6E
description: Dane techniczne panelu Smatek S6E oraz wariantów S6EPro-NZ i S6PE-NZ.
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 cale, 480 × 480
support: Nie przetestowano
sold_as_note: Bramka Tuya Zigbee i dwa przekaźniki przewodowe
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, zasilanie sieciowe AC, Ethernet, RS485 i dwa przekaźniki
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 i zasilanie przez Ethernet
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Nikt nie potwierdził instalacji Panel Assistant na tym panelu ani sterowania jego przekaźnikami za pomocą tej aplikacji.

Przed zakupem [sprawdź, jak rozpoznać podobne panele](/pl/hardware/panels/tuya/t6e/). Panele `TPP01-Z` (RK3308) działają pod kontrolą systemu Linux i nie można na nich uruchomić Panel Assistant. W przypadku modeli S6EPro-NZ i S6PE-NZ pomiń opisany na tej stronie krok sprawdzania, czy panel ma Androida 8.1. Oba modele mają Androida 11.

[Smatek podaje następujące dane modelu S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/):

- 4-calowy ekran, Android 8.1, 2 GB pamięci RAM i 8 GB pamięci masowej
- bramka Tuya Zigbee i dwa przekaźniki przewodowe
- dwa **mikrofony** i **głośnik** o mocy 1 W; funkcji głosowych nie przetestowano

<a id="related-models"></a>

## Pokrewne modele

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, zasilanie z sieci elektrycznej, Ethernet, RS485 i dwa przekaźniki.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, zasilanie przez Ethernet.

<a id="panel-assistant-profile"></a>

## Profil Panel Assistant

Panel Assistant 1.1 wprowadza profil `smatek-t6e-s6e` dla modelu S6E. Profil nie steruje przekaźnikami.

Wersja 1.0 może [błędnie rozpoznać panel `px30_evb` jako Sonoff](/pl/hardware/panels/tuya/t6e/#panel-assistant-profile). Wersja 1.1 nadal popełnia ten błąd, jeśli wersja produktu zaczyna się od `s6_android_`.

<a id="owner-reports"></a>

## Zgłoszenia właścicieli

- Jeden z właścicieli, który podejrzewał, że w jego panelu jest płyta S6E, po wgraniu obrazu oprogramowania układowego [zgłosił identyfikatory `px30_evb` i `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736).
- Właściciel S6E [wskazał linie sterowania przekaźnikami](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) `gpio114` i `gpio115`.
