---
title: Amazon Echo Show 5 (2. generacja, tylko raport właściciela dotyczący LineageOS)
description: Jeden raport właściciela o LineageOS 18.1 na Echo Show 5 z 2021 roku. Panel Assistant nie zweryfikował działania na urządzeniu, a fabryczny Fire OS nie jest obsługiwany.
vendor: Amazon
model: Echo Show 5 (2. generacja)
soc: MediaTek MT8163
screen: 5,5 cala 960×480
android: '11'
support: Tylko raport właściciela
root: Brak na fabrycznym Fire OS; LineageOS 18.1 userdebug zainstalowany przez właściciela zapewnia debugowanie z rootem
webview_ships_with: 'AOSP System WebView w LineageOS 18.1 (Android 11)'
webview_can_reach: 'Aktualny System WebView dla Androida 11 (com.android.webview lub com.google.android.webview, wyłącznie 32-bitowy armeabi-v7a)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2. generacja, cronos), 5,5 cala 960×480, jeden raport właściciela dotyczący LineageOS 18.1'
covers:
  - name: Echo Show 5 (1st generation)
    note: Nazwa kodowa checkers, ekran 5,5 cala 960×480, MT8163, tylko analiza oprogramowania układowego LineageOS 18.1 (bez testów na działającym sprzęcie)
  - name: Echo Show 8 (1st generation)
    note: Nazwa kodowa crown, ekran 8,0 cala 1280×800, MT8163, tylko analiza oprogramowania układowego LineageOS 18.1 (bez testów na działającym sprzęcie)
  - name: Echo Spot (1st generation)
    note: Nazwa kodowa rook, okrągły ekran 2,5 cala 480×480, czujnik TI OPT3001 tylko do pomiaru oświetlenia otoczenia (brak czujnika zbliżeniowego), brak usługi osłony kamery, MT8163, tylko analiza oprogramowania układowego LineageOS 18.1 (bez testów na działającym sprzęcie)
ownerReports:
  - schemaVersion: 1
    id: android-28-generic
    source: https://github.com/panel-assistant/android/issues/28
    observed: '2026-07-10'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.0
      appBuild: '158'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: untested
        notes: Właściciel zgłosił, że aplikacja działała dobrze z profilem Generic. Raport nie opisuje testu pulpitu, dotyku ani połączenia z Home Assistant.
    limitations:
      - Raport obejmuje jeden społecznościowy obraz LineageOS 18.1. Panel Assistant nie ma obsługiwanej metody instalacji na fabrycznym Fire OS.
  - schemaVersion: 1
    id: android-28-profile
    source: https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989
    observed: '2026-07-15'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.2-rc1
      appBuild: '200'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: echo-show-5-gen2
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: Właściciel podał, że zakres regulacji podświetlenia w Androidzie wynosi od 10 do 255. Nie zgłosił osobnego wyniku przyciemniania z poziomu Home Assistant.
      - behavior: light
        outcome: untested
        notes: Android zgłasza wejście danych o oświetleniu otoczenia. Nie ustalono, czy reaguje ono na rzeczywiste zmiany oświetlenia.
      - behavior: proximity
        outcome: untested
        notes: Nie zgłoszono czujnika zbliżeniowego.
      - behavior: leds
        outcome: untested
        notes: Nie zgłoszono żadnych diod LED.
      - behavior: relays
        outcome: untested
        notes: Nie zgłoszono żadnych przekaźników.
    limitations:
      - Diagnostyka właściciela z 12 lipca wykazała dopasowanie wstępnego profilu, gdy był on dołączony do aplikacji. Od v0.9.5 szkic jest dostępny do ręcznego importu. Ten raport powstał przed tym szkicem.
      - Oba raporty pochodzą od tego samego właściciela i dotyczą tego samego urządzenia 2. generacji z 2021 roku oraz tego samego obrazu LineageOS.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Kupujesz panel do Home Assistant? Wybierz inny model z [przewodnika po panelach](/pl/install/supported-panels/).

Jeśli Twój model Echo jest [na poniższej liście](#models) i działa już na LineageOS 18.1, plik ustawień znajdziesz w [przewodniku po profilu społecznościowym](/pl/reference/profiles/community/echo-show-5-gen2/). Instrukcje w przewodniku dotyczą tylko Echo Show 5 (2. generacja).

Pozostałe trzy modele wymagają Panel Assistant 1.1. Pobierz [plik dla `checkers` i `crown`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) lub [plik dla `rook`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml), a następnie [zaimportuj go](/pl/reference/profiles/community/).

Fabryczny system Fire OS na urządzeniach Echo nie jest obsługiwany. Nie można w nim korzystać z trybu programisty ani w standardowy sposób instalować aplikacji na Androida od innych firm. Panel Assistant nie udostępnia instrukcji odblokowywania programu rozruchowego ani zastępowania Fire OS systemem LineageOS.

<a id="what-has-been-tested"></a>

## Co przetestowano

[Jeden właściciel zgłosił](https://github.com/panel-assistant/android/issues/28) uruchomienie aplikacji panelu (ha-paneld) na Echo Show 5 (2. generacja, `cronos`) z LineageOS 18.1. Zespół projektu nie potwierdził jeszcze działania na urządzeniu.

Pozostałych trzech modeli nie przetestowano na działającym sprzęcie. Opis nie obejmuje edycji Kids ani nowszych generacji, takich jak Echo Show 8 (2. generacja) czy Echo Show 5 (3. generacja).

<a id="models"></a>

## Modele

W Panel Assistant 1.1 profile społecznościowe sprawdzają `ro.product.system.device` i identyfikator kompilacji LineageOS. Wcześniejszy szkic profilu `cronos` dla aplikacji panelu w wersji 1.0 nie sprawdza, czy urządzenie korzysta z LineageOS.

| Model                      | `ro.product.system.device` | Ekran                     | Przeanalizowany obraz LineageOS              |
| -------------------------- | -------------------------- | ------------------------- | -------------------------------------------- |
| Echo Show 5 (1. generacja) | `checkers`                 | 5,5 cala 960×480          | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2. generacja) | `cronos`                   | 5,5 cala 960×480          | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1. generacja) | `crown`                    | 8,0 cala 1280×800         | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1. generacja)   | `rook`                     | okrągły, 2,5 cala 480×480 | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Informacje o sprzęcie

Poniższe informacje pochodzą z analizy czterech obrazów LineageOS. Nie zweryfikowano ich na działającym urządzeniu.

- **Procesor:** MediaTek MT8163, Android 11. Działają tylko 32-bitowe aplikacje `armeabi-v7a`.
- **WebView:** `com.android.webview` lub `com.google.android.webview`.
- **Wyłączanie ekranu:** Profile w wersji 1.1 domyślnie używają `brightness-zero`, aby zachować możliwość wybudzania dotykiem do czasu przeprowadzenia testów na sprzęcie. Nie potwierdzono, czy wybudzanie dotykiem działa ani czy w trybie `accessibility-lock` wystarczy dotknąć ekranu, czy trzeba nacisnąć przycisk głośności.
- **Dotyk:** Na `checkers`, `cronos` i `rook` plik `goodix-ts.idc` nie deklaruje `touch.wake = 1`. Nie potwierdzono, jaki kontroler dotyku ma `crown`.
- **Root:** Profile w wersji 1.1 działają bez roota, więc aplikacja nie ma uprawnień roota. Włącz usługę Androida `AccessibilityService`, aby zdalnie symulować dotknięcia, robić zrzuty ekranu i sterować paskiem nawigacji. `/system/bin/adb_root` służy wyłącznie do debugowania przez ADB.
- **Rozmiar pulpitu:** Plik `community-cronos-lineageos18.yaml` ustawia `dashboard_zoom: 85`. Na Echo Show 8 standardowe pulpity mieszczą się przy powiększeniu 100%. Echo Spot wymaga układu z kartą podsumowania lub zegara.
- **Osłona kamery:** Na `checkers`, `cronos` i `crown` Panel Assistant tylko odczytuje stan fizycznego przełącznika. Echo Spot nie ma usługi osłony kamery.
- **Kamera i mikrofon:** Nie potwierdzono działania na żadnym z czterech modeli.
- **Czujniki Echo Show 5 i 8 (odczyty na urządzeniach niezweryfikowane):** Obrazy systemu udostępniają pomiary oświetlenia otoczenia i zbliżenia (`JSA1214`). Raport właściciela Echo Show 5 (2. generacja) nie wymienia czujnika zbliżeniowego.
- **Czujniki Echo Spot (odczyty na urządzeniu niezweryfikowane):** Czujnik światła `OPT3001` i brak optycznego czujnika zbliżeniowego.
- **Przyciski i dźwięk:** Klawisze głośności, przycisk wyciszenia mikrofonu i standardowa obsługa dźwięku w Androidzie.
- **Brak w urządzeniu:** Przekaźniki, Ethernet, PoE, Zigbee i Thread.
