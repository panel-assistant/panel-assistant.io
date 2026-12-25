---
title: Lenovo ThinkSmart View
description: En ejers erfaringer med, hvad der virker på en Lenovo ThinkSmart View med LineageOS 15.1 (Android 8.1), og oplysninger om hardwaren.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 tommer 1280×800
android: '8.1'
support: Testet af fællesskabet
root: Ingen på Lenovos fabriksfirmware (Teams- eller Zoom-udgaven); ejerinstalleret LineageOS 15.1 userdebug giver rootadgang og netværks-ADB
webview_ships_with: 'Forældet AOSP System WebView på LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Chromium 138 er loftet på Android 8.1 (com.android.webview, kun 32-bit armeabi-v7a)'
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
        notes: Ejeren rapporterede, at alt virkede bortset fra at slukke skærmen. Betjening med tryk på skærmen blev ikke verificeret særskilt.
      - behavior: brightness
        outcome: works
        notes: Dæmpning virkede, efter at ejeren gav tilladelse til at ændre systemindstillinger.
      - behavior: sleep-wake
        outcome: fails
        notes: Med Generic lyste betjeningspanelet stadig, selv når lysstyrken var sat til nul. Denne firmware kan ikke slukke skærmen ved at slå bagbelysningen fra.
    limitations:
      - Enheden kører et LineageOS 15.1 (Android 8.1)-systemimage fra fællesskabet med rootadgang, ikke Lenovos egen firmware. Panel Assistant dækker ikke oplåsning eller installation af ny firmware.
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
        notes: Med fællesskabets profil kunne Home Assistant dæmpe panelet, slukke skærmen helt og vække panelet igen. Et tryk på skærmen vækker ikke panelet. Hver af de to lydstyrkeknapper kan vække panelet.
      - behavior: light
        outcome: untested
        notes: Android rapporterer en sensor til omgivelseslys. Der er ingen rapport om, hvorvidt den reagerer på faktiske ændringer i lyset.
      - behavior: proximity
        outcome: untested
        notes: Android rapporterer en nærhedssensor. Der er ingen rapport om, hvorvidt den reagerer.
      - behavior: microphone
        outcome: untested
        notes: Mikrofonen er ikke verificeret på denne firmware. Profilen angiver ingen mikrofon, så panelappen fra version 1.0 tilbyder kun stemmeassistenten, hvis Android rapporterer en indbygget mikrofon. Appen kontrollerer, at mikrofonen opfanger lyd, før den begynder at lytte.
    limitations:
      - Rapporten dækker én ejers panel og firmwarebuild. Profilen kan kun tilføjes ved import og vælges ikke automatisk.
      - Brug ikke PIN-kode, mønster eller adgangskode til at låse panelet. Hvis panelet er låst på denne måde, dæmpes skærmen, når du slukker den, i stedet for at panelet går i dvale.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Før du kan bruge Panel Assistant, skal du erstatte Lenovos software med LineageOS 15.1 (Android 8.1). Fabriksfirmwaren understøttes hverken på Teams- eller Zoom-udgaven. Panel Assistant har ingen vejledning i at låse enheden op eller installere ny firmware.

[Én ejer rapporterer](https://github.com/panel-assistant/android/issues/130), at betjeningspanelets grundlæggende funktioner virker på LineageOS 15.1.

1. Brug ikke PIN-kode, mønster eller adgangskode. Ellers dæmpes skærmen kun, når den skulle slukke.
2. Giv panelappen [tilladelsen **Skift systemindstillinger**](/da/home-assistant/repairs/#panel-permissions), så den kan dæmpe skærmen.
3. [Importér og aktivér fællesskabets profil](/da/reference/profiles/community/lenovo-thinksmart-view/#first-activation), så skærmen kan slukke helt. Hvis du blot sætter lysstyrken til nul, lyser skærmen stadig.
4. Sluk eller tænd **Skærm** fra Home Assistant. Du kan ikke vække panelet ved at trykke på skærmen, men du kan bruge en af lydstyrkeknapperne.

<a id="community-profile-version"></a>

## Version af fællesskabets profil

Fællesskabets profil har revisionsnummer `0.4.1`. Den kræver panelappen i version 1.1.0-rc1 eller nyere. Den matcher kun LineageOS-builds, der rapporterer `ro.lineage.device=starfire`.

Kør `adb shell getprop ro.lineage.device` for at kontrollere din enhed.

Den tidligere revision `0.3.0` kontrollerer ikke, om enheden kører LineageOS. Hvis du har importeret den, forbliver den aktiv efter en appopdatering, indtil du importerer og aktiverer den nyere fil.

<a id="stock-firmware-limits"></a>

## Begrænsninger i fabriksfirmwaren

Fabriksfirmwaren er låst til mødeappen (Microsoft Teams på Teams-udgaven eller Zoom på Zoom-udgaven). Der er ingen normal måde at installere Android-apps på.

<a id="hardware-details"></a>

## Hardwareoplysninger

Oplysningerne stammer fra ejerrapporterne ovenfor og en gennemgang af LineageOS-systemimaget `lenovo-thinksmart-view-lineage-15.1-20240531`. Alt, der ikke er markeret som fungerende i rapporterne, er ubekræftet.

- **Model:** `CD-18781Y`. Teams- og Zoom-udgaverne har samme hardware.
- **Processor:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Den kan kun køre 32-bit `armeabi-v7a`-apps.
- **WebView:** Android 8.1 (API 27) accepterer kun `com.android.webview` op til Chromium 138.
- **Skærm:** 8,0-tommers kapacitiv berøringsskærm med en opløsning på 1280×800. Profilen slukker den med `KEYCODE_SLEEP`.
- **Sensorer:** Omgivelseslys, nærhed og bevægelse af selve panelet. Ingen ejerrapport bekræfter målinger i realtid.
- **Kamera:** Frontkamera på 5 MP med skydeklap.
- **Lyd:** To mikrofoner med fysisk afbryder og en 10 W-højttaler. Ingen ejerrapport bekræfter, at kameraet eller mikrofonerne virker.
- **Ikke tilgængeligt:** Indbyggede relæer samt Zigbee- eller Thread-radioer.
