---
title: Lenovo ThinkSmart View
description: Co według jednego właściciela działa na Lenovo ThinkSmart View z LineageOS 15.1 (Android 8.1) oraz dane techniczne urządzenia.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 cala 1280×800
android: '8.1'
support: Przetestowany przez społeczność
root: Brak w fabrycznym oprogramowaniu Lenovo (wersja Teams lub Zoom). LineageOS 15.1 userdebug zainstalowany przez właściciela zapewnia uprawnienia root i sieciowe ADB
webview_ships_with: 'Przestarzały AOSP System WebView w LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Maksymalnie Chromium 138 na Androidzie 8.1 (com.android.webview, wyłącznie 32-bitowy armeabi-v7a)'
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
requires_custom_os: true
ownerReports:
  - schemaVersion: 1
    id: android-130-generic
    source: https://github.com/panel-assistant/android/issues/130
    observed: '2026-08-29'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Właściciel zgłosił, że wszystko działało poza wyłączaniem ekranu. Nie sprawdzono osobno, czy działa obsługa dotykowa.
      - behavior: brightness
        outcome: works
        notes: Przyciemnianie działało po przyznaniu uprawnienia do modyfikowania ustawień systemowych.
      - behavior: sleep-wake
        outcome: fails
        notes: W profilu Generic przy jasności ustawionej na zero pulpit pozostawał widoczny i podświetlony. To oprogramowanie układowe nie umożliwia sterowania podświetleniem w celu wyłączenia ekranu.
    limitations:
      - Panel działa na społecznościowym obrazie LineageOS 15.1 (Android 8.1) z uprawnieniami root zamiast na oprogramowaniu układowym Lenovo. Panel Assistant nie obejmuje odblokowywania ani ponownego wgrywania oprogramowania układowego.
  - schemaVersion: 1
    id: android-130-community-profile
    source: https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655
    observed: '2026-09-09'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: unknown
      appBuild: unknown
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.lenovo-thinksmart-view-lineageos
      revision: unknown
    results:
      - behavior: sleep-wake
        outcome: works
        notes: Z profilem społecznościowym Home Assistant mógł przyciemnić panel, całkowicie wyłączyć ekran, a następnie go wybudzić. Dotyk nie wybudza panelu. Wybudza go dowolny z dwóch przycisków głośności.
      - behavior: light
        outcome: untested
        notes: Android zgłasza czujnik światła otoczenia. Brak informacji o reakcji na rzeczywistą zmianę oświetlenia.
      - behavior: proximity
        outcome: untested
        notes: Android zgłasza czujnik zbliżeniowy. Brak informacji o jego reakcji.
      - behavior: microphone
        outcome: untested
        notes: Nie potwierdzono działania mikrofonu na tym oprogramowaniu układowym. Profil nie deklaruje mikrofonu, więc aplikacja panelu w wersji 1.0 i nowszych udostępnia asystenta głosowego tylko wtedy, gdy Android zgłasza wbudowany mikrofon. Przed rozpoczęciem nasłuchiwania aplikacja sprawdza, czy mikrofon rejestruje dźwięk.
    limitations:
      - Wyniki dotyczą panelu i kompilacji oprogramowania układowego jednego właściciela. Profil wymaga importu i nie jest wybierany automatycznie.
      - Nie ustawiaj na panelu kodu PIN, wzoru ani hasła. Na zabezpieczonym panelu funkcja wyłączania ekranu przyciemnia go bez przechodzenia w tryb uśpienia.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Aby korzystać z Panel Assistant, musisz zastąpić oprogramowanie Lenovo systemem LineageOS 15.1 (Android 8.1). Fabryczne oprogramowanie nie jest obsługiwane ani w wersji Teams, ani w wersji Zoom. Panel Assistant nie udostępnia instrukcji odblokowania urządzenia ani ponownego wgrywania oprogramowania.

[Według jednego właściciela](https://github.com/panel-assistant/android/issues/130) podstawowe funkcje pulpitu działają w LineageOS 15.1.

1. Nie ustawiaj kodu PIN, wzoru ani hasła. Jeśli ustawisz którąkolwiek z tych blokad, panel będzie się tylko przyciemniał, gdy powinien się wyłączyć.
2. Przyznaj aplikacji panelu [uprawnienie **Modyfikowanie ustawień systemu**](/pl/home-assistant/repairs/#panel-permissions), aby mogła przyciemniać ekran.
3. [Zaimportuj i aktywuj profil społecznościowy](/pl/reference/profiles/community/lenovo-thinksmart-view/#first-activation), aby ekran mógł się całkowicie wyłączyć. Samo ustawienie jasności na zero pozostawia ekran podświetlony.
4. Wyłącz lub włącz **Ekran** w Home Assistant. Dotyk nie wybudza panelu, ale wybudza go dowolny z dwóch przycisków głośności.

<a id="community-profile-version"></a>

## Wersja profilu społecznościowego

Profil społecznościowy ma wersję `0.4.1`. Wymaga aplikacji panelu w wersji 1.1.0-rc1 lub nowszej. Pasuje tylko do kompilacji LineageOS, które zgłaszają `ro.lineage.device=starfire`.

Aby sprawdzić swoją kompilację, uruchom `adb shell getprop ro.lineage.device`.

Wcześniejsza wersja `0.3.0` nie sprawdza, czy urządzenie działa pod kontrolą LineageOS. Jeśli masz ją już zaimportowaną, pozostanie aktywna po aktualizacji aplikacji, dopóki nie zaimportujesz i nie aktywujesz nowszego pliku.

<a id="stock-firmware-limits"></a>

## Ograniczenia fabrycznego oprogramowania

Fabryczne oprogramowanie pozwala korzystać wyłącznie z aplikacji do spotkań (Microsoft Teams w wersji Teams lub Zoom w wersji Zoom). Nie umożliwia instalowania aplikacji na Androida w standardowy sposób.

<a id="hardware-details"></a>

## Dane techniczne

Poniższe informacje pochodzą z powyższych raportów właściciela oraz z analizy obrazu LineageOS `lenovo-thinksmart-view-lineage-15.1-20240531`. Działanie pozostałych elementów nie zostało potwierdzone w tych raportach.

- **Model:** `CD-18781Y`. Wersje Teams i Zoom mają identyczny sprzęt.
- **Procesor:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Obsługuje wyłącznie 32-bitowe aplikacje `armeabi-v7a`.
- **WebView:** Android 8.1 (API 27) akceptuje tylko `com.android.webview`, maksymalnie do wersji Chromium 138.
- **Ekran:** Pojemnościowy ekran dotykowy o przekątnej 8,0 cala i rozdzielczości 1280×800. Profil wyłącza go za pomocą `KEYCODE_SLEEP`.
- **Czujniki:** Światła otoczenia, zbliżenia i ruchu samego panelu. Żaden raport właściciela nie potwierdza odczytów na żywo.
- **Kamera:** Przednia kamera 5 MP z przesuwną osłoną.
- **Dźwięk:** Dwa mikrofony ze sprzętowym przełącznikiem wyciszenia i głośnik 10 W. Żaden raport właściciela nie potwierdza działania kamery ani mikrofonów.
- **Niedostępne:** Wbudowane przekaźniki oraz moduły radiowe Zigbee lub Thread.
