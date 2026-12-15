---
title: Lenovo ThinkSmart View
description: Én eiers erfaringer med Home Assistant-dashbordet og resultater fra avgrensede tester av Lenovo ThinkSmart View med LineageOS 15.1 (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 tommer, 1280×800
root: Ingen på original Lenovo-fastvare (Teams- eller Zoom-utgave); eierinstallert LineageOS 15.1 userdebug gir root og nettverks-ADB
webview_ships_with: 'Utdatert AOSP System WebView på LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Chromium 138 som øvre grense på Android 8.1 (com.android.webview, kun 32-biters armeabi-v7a)'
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
        notes: Eieren rapporterte at alt fungerte bortsett fra å slå av skjermen. Betjening via berøring ble ikke bekreftet særskilt.
      - behavior: brightness
        outcome: works
        notes: Dimming fungerte etter at eieren ga tillatelse til å endre systeminnstillingene.
      - behavior: sleep-wake
        outcome: fails
        notes: Med Generic var dashbordet fortsatt synlig opplyst ved lysstyrke null. Denne fastvaren har ingen styring av baklyset for å slå av skjermen.
    limitations:
      - Enheten kjører et LineageOS 15.1 (Android 8.1)-systembilde fra fellesskapet med root-tilgang, ikke Lenovos egen fastvare. Panel Assistant dekker ikke opplåsing eller installasjon av ny fastvare.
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
        notes: Med profilen fra fellesskapet kunne Home Assistant dimme panelet, slå skjermen helt av og vekke panelet igjen. Berøring vekker ikke panelet. Hver av de to volumknappene kan vekke panelet.
      - behavior: light
        outcome: untested
        notes: Android rapporterer en sensor for omgivelseslys. Det er ikke rapportert om den reagerer på faktiske endringer i lyset.
      - behavior: proximity
        outcome: untested
        notes: Android rapporterer en nærhetssensor. Det er ikke rapportert om den reagerer.
      - behavior: microphone
        outcome: untested
        notes: Mikrofonen er ikke verifisert på denne fastvaren og er slått av i profilen.
    limitations:
      - Rapporten dekker én eiers panel og fastvarebygg. Profilen må importeres og velges ikke automatisk.
      - Ikke angi PIN-kode, mønster eller passord for skjermlås på panelet. På et panel som er sikret med PIN-kode, mønster eller passord, dimmer skjermkommandoen bare skjermen. Panelet går ikke i hvilemodus.
---

ThinkSmart View ble solgt i utgaver for Microsoft Teams og Zoom. De har samme maskinvare, men ulik møteprogramvare, så denne siden dekker begge. Én eier rapporterer at de grunnleggende funksjonene i Home Assistant-dashbordet virker på en ThinkSmart View der den opprinnelige fastvaren er erstattet med LineageOS 15.1 (Android 8.1). For å slå av skjermen og vekke panelet igjen må du importere [profilen fra fellesskapet](/nb/reference/profiles/community/lenovo-thinksmart-view/). På profilsiden finner du fremgangsmåten for å aktivere den og hele grunnlaget for opplysningene. Eierrapportene viser egne resultater for hver betjeningsfunksjon og sensor. Opplysningene bygger på eierens erfaringer fra panelet, uten benktesting, og sier ingenting om Lenovos egen fastvare.

## Begrensninger i original fastvare

Original Lenovo ThinkSmart View-fastvare er låst til den dedikerte møteklienten (Microsoft Teams på Teams-utgaven eller Zoom på Zoom-utgaven) og tilbyr ingen vanlig installasjonsmåte for Android-programvare. Original fastvare støttes ikke på noen av utgavene. Panel Assistant gir ingen instruksjoner for opplåsing av oppstartslasteren, flashing eller installasjon av et tilpasset operativsystem. Profilrevisjon `0.4.0` (for panelapp 1.1.0+) legger til kravet `ro.lineage.device=starfire`, slik at original Lenovo-fastvare aldri samsvarer (det lenkede `0.3.0`-utkastet på `main` samsvarer med modell og enhet uten denne LineageOS-kontrollen).

## Modeller og kortidentitet

- **Markedsnavn og modell-ID:** Lenovo ThinkSmart View (`CD-18781Y`, solgt i Microsoft Teams- og Zoom-utgaver).
- **LineageOS-kortidentitet:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Analysert fellesskapsfastvare:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Maskinvarereferanse for enheter klargjort av eieren

Maskinvareopplysningene nedenfor kommer fra statisk analyse av LineageOS 15.1-systembildet fra fellesskapet, sammen med den ene eierrapporten ovenfor. Punkter som ikke er merket som fungerende i eierrapportene, er ikke bekreftet på fysisk maskinvare.

- **SoC og ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, permissiv SELinux), **kun 32-biters `armeabi-v7a`-brukermiljø** (`ro.product.cpu.abilist=armeabi-v7a`; `abilist64` er tom). 64-biters (`arm64-v8a`) binærfiler kan ikke kjøres.
- **Øvre grense for WebView:** Android 8.1-rammeverket tillater bare `com.android.webview` (`com.google.android.webview` avvises av systemets tillatelsesliste), med Chromium 138 som øvre grense på API 27.
- **Skjerm, baklys og skjerm av:** 8,0-tommers 1280×800 (`ro.sf.lcd_density=260`) Goodix (`gt9xx-i2c@14`) kapasitiv berøringsskjerm. Lysstyrken bruker standard `Settings.System.screen_brightness` (`0`–`255`) med tillatelsen **Modify system settings** (endre systeminnstillinger). Fordi Android-lysstyrke null fortsatt gir synlig lys, bruker ekte skjermavslåing `KEYCODE_SLEEP` via fellesskapsprofilens `keyevent`-metode. Berøring vekker ikke enheten lokalt, men en fysisk volumknapp gjør det. Ikke angi PIN-kode, mønster eller passord for skjermlåsen.
- **Sensorer:** Sensorer for omgivelseslys, nærhet og IMU er tilgjengelige via Android `SensorManager` (`sensors.qcom` og `/sys/devices/iio:device*`), men faktiske måleverdier er ikke karakterisert i eierrapportene.
- **Knapper, kamera og lyd:** Fysiske knapper bruker standard tastetilordninger (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); 5 MP frontkamera med et fysisk skyvedeksel via Android `Camera2`; dobbel mikrofonrekke med fysisk dempebryter og 10 W høyttaler via standard Android-lyd-API-er (kamera- og mikrofonopptak er fortsatt ikke bekreftet på fellesskapsbygget).
- **Temperatur og feilsøking:** Standard Linux-temperatursoner på `/sys/class/thermal/thermal_zone*/temp` (tusendels grader C); LineageOS 15.1 har nettverks-ADB (`service.adb.tcp.port=5555`) når eieren har aktivert det i utvikleralternativene.
- **Ikke tilgjengelig:** Installasjon på originalsystemet, kjøring av 64-biters (`arm64-v8a`) kode, innebygde releer samt Zigbee- eller Thread-radio.
