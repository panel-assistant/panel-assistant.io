---
title: Amazon Echo Show 5 (2. generation, kun ejerrapport om LineageOS)
description: Én ejerrapport om LineageOS 18.1 på Echo Show 5 fra 2021. Panel Assistant har ikke bekræftet det på en enhed, og fabriksudgaven af Fire OS understøttes ikke.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 tommer 960×480
android: '11'
support: Kun ejerrapport
root: Ingen på fabriksudgaven af Fire OS; ejerinstalleret LineageOS 18.1 userdebug giver fejlfinding med rootadgang
webview_ships_with: 'AOSP System WebView på LineageOS 18.1 (Android 11)'
webview_can_reach: 'Aktuel Android 11 System WebView (com.android.webview eller com.google.android.webview, kun 32-bit armeabi-v7a)'
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2. generation, cronos), 5,5 tommer 960×480, én ejerrapport om LineageOS 18.1'
covers:
  - name: Echo Show 5 (1. generation)
    note: Kodenavn checkers, 5,5 tommer 960×480, MT8163, kun firmwareanalyse af LineageOS 18.1 (ikke testet på fysisk hardware)
  - name: Echo Show 8 (1. generation)
    note: Kodenavn crown, 8,0 tommer 1280×800, MT8163, kun firmwareanalyse af LineageOS 18.1 (ikke testet på fysisk hardware)
  - name: Echo Spot (1. generation)
    note: Kodenavn rook, 2,5 tommer 480×480 rund skærm, ingen tjeneste til kameraskodde, MT8163, kun firmwareanalyse af LineageOS 18.1 (ikke testet på fysisk hardware)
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
        notes: Ejeren skrev, at appen fungerede godt med profilen Generic. Rapporten beskriver ingen test af betjeningspanelet, berøringsstyringen eller forbindelsen til Home Assistant.
    limitations:
      - Rapporten dækker ét LineageOS 18.1-systemimage fra fællesskabet. Panel Assistant har ingen understøttet installationsmetode til fabriksudgaven af Fire OS.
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
        notes: Ejeren angav, at bagbelysningen i Android havde et interval fra 10 til 255. Dæmpning fra Home Assistant blev ikke rapporteret særskilt.
      - behavior: light
        outcome: untested
        notes: Android registrerer en kilde til måling af omgivelseslys. Det blev ikke fastslået, om den reagerede på faktiske ændringer i lyset.
      - behavior: proximity
        outcome: untested
        notes: Der blev ikke rapporteret nogen nærhedssensor.
      - behavior: leds
        outcome: untested
        notes: Der blev ikke rapporteret nogen LED'er.
      - behavior: relays
        outcome: untested
        notes: Der blev ikke rapporteret nogen relæer.
    limitations:
      - Ejerens diagnoserapport fra 12. juli viste, at panelet matchede den foreløbige profil, mens den fulgte med appen. Siden v0.9.5 har profiludkastet kunnet importeres manuelt. Rapporten stammer fra før dette udkast.
      - Begge rapporter kom fra samme ejer og gjaldt samme enhed af anden generation fra 2021 med samme LineageOS-systemimage.
---

En ejer rapporterede, at ha-paneld kørte på en Echo Show 5 (2. generation, 2021, `cronos`) med LineageOS 18.1. Projektet har endnu ikke bekræftet det på en enhed. Fabriksudgaven af Fire OS understøttes ikke. Statisk analyse af fællesskabets LineageOS 18.1-systemimages dokumenterer også de beslægtede MediaTek MT8163-modeller (`checkers`, `crown` og `rook`, angivet ovenfor), som endnu ikke er testet på fysisk hardware. Kids-udgaver og nyere generationer (såsom Echo Show 8 Gen 2 eller Echo Show 5 Gen 3) er ikke dækket.

Vi anbefaler at vælge et andet panel som betjeningspanel til Home Assistant. Hvis du allerede har en af disse MT8163 Echo-modeller med LineageOS 18.1, beskriver [fællesskabets profil og købsguide](/da/reference/profiles/community/echo-show-5-gen2/) ejerens observationer, profiludkastenes begrænsninger og alternativer med bedre understøttelse.

## Begrænsninger i fabriksfirmwaren

Fabriksudgaven af Amazon Fire OS på Echo Show og Echo Spot giver hverken en brugbar udviklertilstand eller en normal installationsmetode til Android-apps fra tredjeparter og understøttes derfor ikke. Panel Assistant giver ingen instruktioner til oplåsning af bootloader, flashing eller installation af et andet operativsystem. I 1.1.0+ kræver fællesskabsprofilerne, der kun kan importeres, ejerinstalleret LineageOS 18.1 (`ro.product.system.device` i `checkers`, `cronos`, `crown` eller `rook` sammen med en LineageOS-buildidentitet), så fabriksudgaven af Fire OS matcher dem aldrig (det tidligere 1.0-udkast til `cronos` på `main` er fra før disse LineageOS-kontroller).

## Modeller og printkortidentitet

- **Echo Show 5 (1. generation):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 tommer 960×480 i liggende format (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2. generation):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 tommer 960×480 i liggende format (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1. generation):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 tommer 1280×800 i liggende format (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1. generation):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, 2,5 tommer 480×480 rund skærm (`amazon-rook-lineage-18.1-rook-v0.3`). Kodenavnet `rook` er 1. generations Echo Spot og dækker ikke Echo Show 8 (2. generation).

## Hardwarereference for ejerklargjorte enheder

Hardwareoplysningerne nedenfor stammer fra statisk analyse af de fire LineageOS 18.1-systemimages fra fællesskabet og er ikke bekræftet på en fysisk testenhed.

- **SoC og ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, SELinux i permissive-tilstand), **kun 32-bit `armeabi-v7a`-brugermiljø** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` er tom). 64-bit-binærfiler (`arm64-v8a`) kan ikke køre. Android 11-frameworkkonfigurationen tillader både `com.android.webview` og `com.google.android.webview` (`armeabi-v7a`).
- **Bagbelysning og skærmslukning:** Lysstyrken bruger standardindstillingen `Settings.System.screen_brightness` (`0`–`255`) via `mediatek,lcd-backlight`. Da `mediatek,lcd-backlight` bruger MediaTek LED-klassen frem for en Linux-bagbelysningsnode med `bl_power`, bruger fællesskabsprofilerne fra 1.1.0+ `KEYCODE_SLEEP` via skærmslukningsmetoden `keyevent` med navngivet tast i stedet for `bl_power` (det tidligere 1.0-udkast til `cronos` på `main` bruger stadig `brightness-zero`). Angiv ingen PIN-kode, intet mønster og ingen adgangskode til skærmlås; ellers afviser keyevent-metoden dvale og dæmper til et synligt minimum.
- **Fysisk kameraskodde (kun læsning):** På `checkers`, `cronos` og `crown` styrer `EchoParts` hardwarekontakt `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant læser kun den fysiske skoddekontakt og overtager den aldrig eksklusivt eller skriver til den. Echo Spot (`rook`) har ingen `EchoParts`-tjeneste til kameraskodde.
- **Sensorer:** Sensorer til omgivelseslys og nærhed udstilles via Android `SensorManager` (`mediatek,als_ps`, I2C `0x44`); faktiske målinger er endnu ikke karakteriseret.
- **Knapper, lyd og temperatur:** Lydstyrkeknapper og fysisk mikrofonafbryder via `gpio-keys` / `mute-gpio`; standard-Android `AudioRecord` / `AudioTrack` (`amazon_wrapper`, med TI TAS5805M-højttalerforstærker på `cronos`); almindelige MediaTek-temperaturzoner på `/sys/class/thermal/thermal_zone*/temp` (tusindedele grader C); standardfejlfinding med rootadgang i LineageOS 18.1 (`/system/bin/adb_root`), når ejeren aktiverer det i udviklerindstillingerne.
- **Ikke tilgængeligt:** Installation på fabriksudgaven af Fire OS, kørsel af 64-bit (`arm64-v8a`) og indbyggede relæer, Ethernet/PoE eller Zigbee/Thread-radiohardware.
