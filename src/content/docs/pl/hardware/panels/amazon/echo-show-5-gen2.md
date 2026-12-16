---
title: Amazon Echo Show 5 (2. generacja, tylko raport z LineageOS)
description: Jeden raport właściciela o LineageOS 18.1 na Echo Show 5 z 2021 roku. Panel Assistant nie zweryfikował działania na urządzeniu, a fabryczny Fire OS nie jest obsługiwany.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 cala 960×480
root: Brak na fabrycznym Fire OS; LineageOS 18.1 userdebug zainstalowany przez właściciela zapewnia debugowanie z rootem
webview_ships_with: 'AOSP System WebView w LineageOS 18.1 (Android 11)'
webview_can_reach: 'Aktualny System WebView dla Android 11 (com.android.webview lub com.google.android.webview, wyłącznie 32-bitowy armeabi-v7a)'
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2. generacja, cronos), 5,5 cala 960×480, jeden raport właściciela z LineageOS 18.1'
covers:
  - name: Echo Show 5 (1. generacja)
    note: Nazwa kodowa checkers, ekran 5,5 cala 960×480, MT8163, tylko analiza firmware LineageOS 18.1 (bez testów na działającym sprzęcie)
  - name: Echo Show 8 (1. generacja)
    note: Nazwa kodowa crown, ekran 8,0 cali 1280×800, MT8163, tylko analiza firmware LineageOS 18.1 (bez testów na działającym sprzęcie)
  - name: Echo Spot (1. generacja)
    note: Nazwa kodowa rook, okrągły ekran 2,5 cala 480×480, czujnik TI OPT3001 tylko do pomiaru oświetlenia otoczenia (brak czujnika zbliżeniowego), brak usługi osłony kamery, MT8163, tylko analiza firmware LineageOS 18.1 (bez testów na działającym sprzęcie)
android: '11'
support: Tylko raport właściciela
evidence: []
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
        notes: 'Właściciel podał, że zakres regulacji podświetlenia w Androidzie wynosi od 10 do 255. Nie zgłosił osobnego wyniku regulacji jasności z Home Assistant.'
      - behavior: light
        outcome: untested
        notes: 'Android zgłasza wejście danych o oświetleniu otoczenia. Nie ustalono, czy reaguje ono na rzeczywiste zmiany oświetlenia.'
      - behavior: proximity
        outcome: untested
        notes: 'Nie zgłoszono czujnika zbliżeniowego.'
      - behavior: leds
        outcome: untested
        notes: 'Nie zgłoszono żadnych diod LED.'
      - behavior: relays
        outcome: untested
        notes: 'Nie zgłoszono żadnych przekaźników.'
    limitations:
      - Diagnostyka właściciela z 12 lipca wykazała dopasowanie wstępnego profilu, gdy był on dołączony do aplikacji. Od v0.9.5 szkic jest dostępny do ręcznego importu. Ten raport powstał przed tym szkicem.
      - Oba raporty pochodzą od tego samego właściciela, z tego samego urządzenia 2. generacji z 2021 roku i obrazu LineageOS.
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

Jeden właściciel zgłosił uruchomienie ha-paneld na Echo Show 5 (2. generacja, 2021, `cronos`) z LineageOS 18.1. Projekt nie potwierdził jeszcze działania na urządzeniu. Fabryczny Fire OS nie jest obsługiwany. Analiza statyczna społecznościowych obrazów LineageOS 18.1 dokumentuje także pokrewne modele MediaTek MT8163 (`checkers`, `crown` i `rook`, wymienione powyżej), których nie przetestowano na działającym sprzęcie; edycje Kids i nowsze generacje (takie jak Echo Show 8 Gen 2 lub Echo Show 5 Gen 3) nie są objęte tym opisem.

Zalecamy wybranie innego panelu na pulpit Home Assistant. Jeśli masz już jeden z tych modeli Echo MT8163 z LineageOS 18.1, zobacz [profil społecznościowy i poradnik zakupu](/pl/reference/profiles/community/echo-show-5-gen2/), aby poznać raport właściciela, ograniczenia szkiców profili i lepiej obsługiwane opcje.

<a id="stock-firmware-limits"></a>

## Ograniczenia fabrycznego oprogramowania

Fabryczny Amazon Fire OS na urządzeniach Echo Show i Echo Spot nie udostępnia użytecznego trybu programisty ani zwykłej metody instalowania aplikacji Android innych firm, dlatego nie jest obsługiwany. Panel Assistant nie udostępnia instrukcji odblokowywania programu rozruchowego, flashowania ani instalowania niestandardowego systemu operacyjnego. W Panel Assistant 1.1 profile społecznościowe dostępne wyłącznie do importu wymagają obrazów LineageOS 18.1 zainstalowanych przez właściciela (`ro.product.system.device` o wartości `checkers`, `cronos`, `crown` lub `rook`, wraz z identyfikatorem kompilacji LineageOS), więc fabryczny Fire OS nigdy do nich nie pasuje (wcześniejszy szkic `cronos` dla 1.0 w `main` powstał przed dodaniem tych warunków LineageOS).

<a id="models-and-board-identity"></a>

## Modele i identyfikacja płyty

- **Echo Show 5 (1. generacja):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 cala, 960×480, poziomo (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2. generacja):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 cala, 960×480, poziomo (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1. generacja):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 cali, 1280×800, poziomo (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1. generacja):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, okrągły ekran 2,5 cala, 480×480 (`amazon-rook-lineage-18.1-rook-v0.3`). Nazwa kodowa `rook` oznacza Echo Spot 1. generacji i nie obejmuje Echo Show 8 (2. generacja).

<a id="owner-provisioned-tier-hardware-reference"></a>

## Informacje o sprzęcie dla urządzeń przygotowanych przez właściciela

Poniższe szczegóły sprzętowe pochodzą z analizy statycznej czterech społecznościowych obrazów LineageOS 18.1 i nie zostały zweryfikowane na działającym urządzeniu testowym.

- **SoC i ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, SELinux w trybie permissive), **wyłącznie 32-bitowa przestrzeń użytkownika `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` jest puste). Pliki binarne 64-bitowe (`arm64-v8a`) nie mogą działać. Konfiguracja platformy Android 11 dopuszcza zarówno `com.android.webview`, jak i `com.google.android.webview` (`armeabi-v7a`).
- **Podświetlenie i wyłączanie ekranu:** Jasność korzysta ze standardowego ustawienia `Settings.System.screen_brightness` (`0`–`255`) przez `mediatek,lcd-backlight`, który używa klasy LED MediaTek zamiast linuksowego węzła `bl_power`. W obrazach z potwierdzonym kontrolerem dotyku Goodix (`checkers`, `cronos` i `rook`) plik `goodix-ts.idc` nie ustawia też `touch.wake = 1`. Analiza statyczna nie potwierdziła kontrolera dotyku w `crown`. W Panel Assistant 1.1 profile społecznościowe domyślnie stosują więc `brightness-zero` bez roota, aby zachować wybudzanie dotykiem do czasu, gdy test na sprzęcie wykaże, czy `accessibility-lock` (`GLOBAL_ACTION_LOCK_SCREEN`) na Androidzie 11 pozwala wybudzić ekran dotykiem, czy wymaga fizycznego przycisku głośności.
- **Działanie bez roota:** Standardowy LineageOS 18.1 udostępnia `/system/bin/adb_root` tylko do debugowania przez ADB. Aplikacje nie mają dostępu do `su`. W Panel Assistant 1.1 profile społecznościowe działają bez roota (`platform.su_form: none`, `platform.app_can_su: false`). Po włączeniu androidowej usługi `AccessibilityService` na panelu obsługuje ona zdalne dotknięcia, zrzuty ekranu i sterowanie paskiem nawigacji bez `su` na poziomie aplikacji.
- **Domyślne ustawienia wyświetlania pulpitu:** Profil `community-cronos-lineageos18.yaml` ustawia `setting_defaults.dashboard_zoom: 85` dla szerokiego i niskiego ekranu 5,5 cala (960×480). Standardowe pulpity mieszczą się na Echo Show 8 (`1280×800`) przy 100%. Okrągły Echo Spot (`480×480`) wymaga własnego układu z kartą podsumowania lub zegara.
- **Osłona prywatności kamery (tylko do odczytu):** Na `checkers`, `cronos` i `crown` usługa `EchoParts` zarządza przełącznikiem sprzętowym `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant traktuje fizyczny przełącznik osłony wyłącznie jako źródło odczytu i nigdy nie przejmuje go na wyłączność ani do niego nie zapisuje. Echo Spot (`rook`) nie ma usługi osłony kamery `EchoParts`.
- **Czujniki:** Echo Show 5/8 (`checkers`, `cronos`, `crown`) udostępnia pomiar oświetlenia otoczenia i zbliżenia przez Android `SensorManager` (Solteam `JSA1214`, I2C `0x44`). Płyta Echo Spot (`rook`) ma czujnik TI `OPT3001` tylko do pomiaru oświetlenia otoczenia (I2C `0x44`) i nie ma optycznego czujnika zbliżeniowego. Oddzielny profil tego modelu nie szuka więc czujnika zbliżeniowego. Odczyty na działających urządzeniach pozostają niescharakteryzowane.
- **Przyciski, dźwięk i temperatura:** Klawisze głośności i fizyczny przycisk wyciszenia mikrofonu przez `gpio-keys` / `mute-gpio`; standardowe Android `AudioRecord` / `AudioTrack` (`amazon_wrapper`, ze wzmacniaczem głośnika TI TAS5805M na `cronos`); standardowe strefy termiczne MediaTek w `/sys/class/thermal/thermal_zone*/temp` (tysięczne stopnia C); standardowe debugowanie LineageOS 18.1 z rootem (`/system/bin/adb_root`), gdy właściciel włączy je w opcjach programisty.
- **Niedostępne:** Instalacja na fabrycznym Fire OS, wbudowane `su` dla aplikacji w standardowym LineageOS 18.1, optyczny czujnik zbliżeniowy w Echo Spot (`rook`), wykonywanie plików 64-bitowych (`arm64-v8a`), wbudowane przekaźniki, Ethernet/PoE i sprzęt radiowy Zigbee/Thread.
