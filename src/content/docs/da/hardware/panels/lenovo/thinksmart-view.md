---
title: Lenovo ThinkSmart View
description: En ejers erfaringer med betjeningspanelet i Home Assistant og resultater fra afgrænsede test af Lenovo ThinkSmart View med LineageOS 15.1 (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 tommer 1280×800
root: Ingen på Lenovos fabriksfirmware (Teams- eller Zoom-udgaven); ejerinstalleret LineageOS 15.1 userdebug giver rootadgang og netværks-ADB
webview_ships_with: 'Forældet AOSP System WebView på LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Chromium 138 er loftet på Android 8.1 (com.android.webview, kun 32-bit armeabi-v7a)'
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
requires_custom_os: true
evidence: []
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
        notes: Med Generic lyste betjeningspanelet stadig synligt ved lysstyrke nul. Denne firmware har ingen styring af bagbelysningen til at slukke skærmen.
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
        notes: Mikrofonen er ikke verificeret på denne firmware og er slået fra i profilen.
    limitations:
      - Rapporten dækker én ejers panel og firmwarebuild. Profilen kan kun tilføjes ved import og vælges ikke automatisk.
      - Angiv ingen PIN-kode, intet mønster og ingen adgangskode til skærmlås på panelet. Hvis panelet er sikret med PIN-kode, mønster eller adgangskode, sænker funktionen til at slukke skærmen lysstyrken i stedet for at sætte panelet i dvale.
---

ThinkSmart View blev solgt i udgaver til Microsoft Teams og Zoom. De har samme hardware, men forskellig mødesoftware, så denne side dækker begge. Én ejer rapporterer, at de grundlæggende funktioner i Home Assistants betjeningspanel virker på en ThinkSmart View, hvor den oprindelige firmware er erstattet med LineageOS 15.1 (Android 8.1). For at slukke skærmen og vække panelet igen skal du importere [fællesskabets profil](/da/reference/profiles/community/lenovo-thinksmart-view/). På profilens side kan du se, hvordan du aktiverer den, og læse hele dokumentationen for resultaterne. Ejerrapporterne angiver resultater for hver enkelt betjeningsfunktion og sensor. Det er ikke en undersøgelse på testbænk, og rapporterne siger ikke noget om Lenovos egen firmware.

## Begrænsninger i fabriksfirmwaren

Lenovo ThinkSmart Views fabriksfirmware er låst til sin særlige mødeklient (Microsoft Teams på Teams-udgaven eller Zoom på Zoom-udgaven) og giver ingen normal installationsmetode til Android. Fabriksfirmwaren understøttes ikke på nogen af udgaverne. Panel Assistant giver ingen instruktioner til oplåsning af bootloader, flashing eller installation af et andet operativsystem. Profilrevision `0.4.0` (til panelappen 1.1.0+) tilføjer kontrollen `ro.lineage.device=starfire`, så Lenovos fabriksfirmware aldrig matcher (det linkede `0.3.0`-udkast på `main` matcher model og enhed uden denne LineageOS-kontrol).

## Modeller og printkortidentitet

- **Salgsnavne og model-id:** Lenovo ThinkSmart View (`CD-18781Y`, solgt i Microsoft Teams- og Zoom-udgaver).
- **LineageOS-printkortidentitet:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Analyseret fællesskabsfirmware:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Hardwarereference for ejerklargjorte enheder

Hardwareoplysningerne nedenfor stammer fra statisk analyse af fællesskabets LineageOS 15.1-systemimage sammenholdt med den ene ejerrapport ovenfor. Punkter, der ikke er markeret som fungerende i ejerrapporterne, er ikke bekræftet på fysisk hardware.

- **SoC og ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, SELinux i permissive-tilstand), **kun 32-bit `armeabi-v7a`-brugermiljø** (`ro.product.cpu.abilist=armeabi-v7a`; `abilist64` er tom). 64-bit-binærfiler (`arm64-v8a`) kan ikke køre.
- **WebView-loft:** Android 8.1-frameworkkonfigurationen tillader kun `com.android.webview` (`com.google.android.webview` afvises af systemets tilladelsesliste), med Chromium 138 som loft på API 27.
- **Skærm, bagbelysning og skærmslukning:** 8,0 tommer 1280×800 (`ro.sf.lcd_density=260`) kapacitiv Goodix-berøringsskærm (`gt9xx-i2c@14`). Lysstyrken bruger standardindstillingen `Settings.System.screen_brightness` (`0`–`255`) med **Skift systemindstillinger**. Da Androids lysstyrke nul stadig lyser synligt, bruger ægte skærmslukning `KEYCODE_SLEEP` via fællesskabsprofilens `keyevent`-metode. Berøring vækker ikke panelet lokalt, men det gør en fysisk lydstyrkeknap. Angiv ingen PIN-kode, intet mønster og ingen adgangskode til skærmlås.
- **Sensorer:** Sensorer til omgivelseslys, nærhed og IMU udstilles via Android `SensorManager` (`sensors.qcom` og `/sys/devices/iio:device*`), men faktiske målinger er ikke karakteriseret i ejerrapporterne.
- **Knapper, kamera og lyd:** Fysiske knapper bruger standardtastlayouts (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); 5 MP-frontkamera med fysisk skydeskodde via Android `Camera2`; to mikrofoner med fysisk afbryder og 10 W-højttaler via Androids almindelige lyd-API'er (kamera- og mikrofonoptagelse er endnu ikke bekræftet på fællesskabsbuildet).
- **Temperatur og fejlfinding:** Almindelige Linux-temperaturzoner på `/sys/class/thermal/thermal_zone*/temp` (tusindedele grader C); LineageOS 15.1 har netværks-ADB (`service.adb.tcp.port=5555`), når ejeren aktiverer det i udviklerindstillingerne.
- **Ikke tilgængeligt:** Installation på fabriksoperativsystemet, kørsel af 64-bit (`arm64-v8a`), indbyggede relæer samt Zigbee- eller Thread-radiohardware.
