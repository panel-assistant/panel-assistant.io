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
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2. generation, cronos), 5,5 tommer 960×480, én ejerrapport om LineageOS 18.1'
covers:
  - name: Echo Show 5 (1st generation)
    note: Kodenavn checkers, 5,5-tommers skærm på 960×480, MT8163, kun firmwareanalyse af LineageOS 18.1 (ikke testet på fysisk hardware)
  - name: Echo Show 8 (1st generation)
    note: Kodenavn crown, 8,0-tommers skærm på 1280×800, MT8163, kun firmwareanalyse af LineageOS 18.1 (ikke testet på fysisk hardware)
  - name: Echo Spot (1st generation)
    note: Kodenavn rook, rund 2,5-tommers skærm på 480×480, TI OPT3001-sensor kun til omgivelseslys (ingen nærhedssensor), ingen tjeneste til kameraskodde, MT8163, kun firmwareanalyse af LineageOS 18.1 (ikke testet på fysisk hardware)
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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Skal du købe et panel til Home Assistant? Vælg et andet i [panelguiden](/da/install/supported-panels/).

Hvis din Echo står på [listen nedenfor](#models) og allerede kører LineageOS 18.1, finder du indstillingsfilen i [guiden til fællesskabets profil](/da/reference/profiles/community/echo-show-5-gen2/). Trinnene i guiden gælder kun Echo Show 5 (2. generation).

De tre andre modeller kræver Panel Assistant 1.1. Download [filen til `checkers` og `crown`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) eller [filen til `rook`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml), og [importér den](/da/reference/profiles/community/).

Fire OS, som Echo leveres med, understøttes ikke. Det har hverken en brugbar udviklertilstand eller en normal metode til at installere Android-apps fra tredjeparter. Panel Assistant har ingen vejledning i at låse bootloaderen op eller erstatte Fire OS med LineageOS.

<a id="what-has-been-tested"></a>

## Hvad er blevet testet?

[En ejer rapporterede](https://github.com/panel-assistant/android/issues/28), at panelappen (ha-paneld) kørte på en Echo Show 5 (2. generation, `cronos`) med LineageOS 18.1. Projektet har endnu ikke bekræftet det på en enhed.

De tre andre modeller er ikke testet på fysisk hardware. Kids-udgaver er ikke dækket. Nyere generationer er heller ikke dækket, f.eks. Echo Show 8 (2. generation) eller Echo Show 5 (3. generation).

<a id="models"></a>

## Modeller

I Panel Assistant 1.1 kontrollerer fællesskabsprofilerne `ro.product.system.device` og LineageOS-buildets identitet. Det tidligere `cronos`-udkast til version 1.0 af panelappen kontrollerer ikke, om enheden kører LineageOS.

| Model                       | `ro.product.system.device` | Skærm                    | Analyseret LineageOS-systemimage             |
| --------------------------- | -------------------------- | ------------------------ | -------------------------------------------- |
| Echo Show 5 (1. generation) | `checkers`                 | 5,5 tommer 960×480       | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2. generation) | `cronos`                   | 5,5 tommer 960×480       | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1. generation) | `crown`                    | 8,0 tommer 1280×800      | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1. generation)   | `rook`                     | 2,5 tommer 480×480, rund | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Hardwareoplysninger

Oplysningerne stammer fra en analyse af de fire LineageOS-systemimages. De er ikke bekræftet på en fysisk enhed.

- **Processor:** MediaTek MT8163, Android 11. Kun 32-bit `armeabi-v7a`-apps kan køre.
- **WebView:** `com.android.webview` eller `com.google.android.webview`.
- **Skærmslukning:** Profilerne i 1.1 bruger som standard `brightness-zero`. Det skal bevare muligheden for vækning ved berøring, indtil der foreligger testresultater fra fysisk hardware. Det er ikke bekræftet, at vækning ved berøring virker, eller om `accessibility-lock` tillader vækning ved berøring eller kræver et tryk på en lydstyrkeknap.
- **Berøringsstyring:** `goodix-ts.idc` angiver ikke `touch.wake = 1` på `checkers`, `cronos` og `rook`. Det er ikke bekræftet, hvilken berøringscontroller `crown` bruger.
- **Root:** Profilerne i 1.1 kører uden rootadgang, så appen har heller ikke rootadgang. Aktivér Androids `AccessibilityService` for at simulere tryk på skærmen via fjernstyring, tage skærmbilleder og styre navigationslinjen. `/system/bin/adb_root` er kun til fejlfinding via ADB.
- **Betjeningspanelets størrelse:** `community-cronos-lineageos18.yaml` angiver `dashboard_zoom: 85`. På Echo Show 8 passer almindelige betjeningspaneler ved 100 %. Echo Spot kræver et layout med et oversigts- eller urkort.
- **Kameraskodde:** På `checkers`, `cronos` og `crown` kan Panel Assistant kun aflæse den fysiske kontakt. Echo Spot har ingen tjeneste til kameraskodden.
- **Kamera og mikrofon:** Det er ikke bekræftet, at de virker på nogen af de fire modeller.
- **Sensorer på Echo Show 5 og 8 (målinger på fysisk hardware er ikke bekræftet):** Systemimagene giver adgang til sensorer for omgivelseslys og nærhed (`JSA1214`). Ejerrapporten angiver ingen nærhedssensor på Echo Show 5 (2. generation).
- **Sensorer på Echo Spot (målinger på fysisk hardware er ikke bekræftet):** En `OPT3001`-lyssensor og ingen optisk nærhedssensor.
- **Knapper og lyd:** Lydstyrkeknapper, mikrofonafbryder og standardlyd i Android.
- **Ikke indbygget:** Relæer, Ethernet, PoE, Zigbee og Thread.
