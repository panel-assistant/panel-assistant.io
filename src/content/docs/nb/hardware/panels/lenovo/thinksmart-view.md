---
title: Lenovo ThinkSmart View
description: Hva som fungerer på en Lenovo ThinkSmart View med LineageOS 15.1 (Android 8.1) ifølge én eier, og detaljer om maskinvaren.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 tommer, 1280×800
android: '8.1'
support: Testet av fellesskapet
root: Ingen root-tilgang på original Lenovo-fastvare (Teams- eller Zoom-utgave). LineageOS 15.1 userdebug installert av eieren gir root-tilgang og ADB over nettverket
webview_ships_with: 'Utdatert AOSP System WebView på LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Chromium 138 som øvre grense på Android 8.1 (com.android.webview, kun 32-biters armeabi-v7a)'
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
        notes: Eieren rapporterte at alt fungerte bortsett fra å slå av skjermen. Betjening via berøring ble ikke bekreftet særskilt.
      - behavior: brightness
        outcome: works
        notes: Dimming fungerte etter at eieren ga tillatelse til å endre systeminnstillingene.
      - behavior: sleep-wake
        outcome: fails
        notes: Med profilen Generic lyste dashbordet fortsatt da lysstyrken var satt til null. Denne fastvaren kan ikke slå av skjermen ved å styre baklyset.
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
        notes: Med profilen fra fellesskapet kunne Home Assistant dimme panelet, slå skjermen helt av og vekke panelet igjen. Berøring vekker ikke panelet, men begge volumknappene kan vekke det.
      - behavior: light
        outcome: untested
        notes: Android rapporterer en sensor for omgivelseslys. Det er ikke rapportert om den reagerer på faktiske endringer i lyset.
      - behavior: proximity
        outcome: untested
        notes: Android rapporterer en nærhetssensor. Det er ikke rapportert om den reagerer.
      - behavior: microphone
        outcome: untested
        notes: Mikrofonen er ikke verifisert på denne fastvaren. Profilen angir ingen mikrofon, så panelappen fra og med versjon 1.0 tilbyr taleassistenten bare hvis Android rapporterer en innebygd mikrofon. Appen sjekker at mikrofonen fanger opp lyd før den begynner å lytte.
    limitations:
      - Rapporten dekker én eiers panel og fastvarebygg. Profilen må importeres og velges ikke automatisk.
      - Ikke angi PIN-kode, mønster eller passord for skjermlås på panelet. Hvis panelet er sikret, dimmes skjermen i stedet for at panelet går i hvilemodus når du slår av skjermen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Før du kan bruke Panel Assistant, må du erstatte Lenovos programvare med LineageOS 15.1 (Android 8.1). Original fastvare støttes verken på Teams- eller Zoom-utgaven. Panel Assistant har ingen veiledning for opplåsing eller installasjon av ny fastvare.

[Én eier rapporterer](https://github.com/panel-assistant/android/issues/130) at de grunnleggende funksjonene i dashbordet virker på LineageOS 15.1.

1. Ikke angi PIN-kode, mønster eller passord. Hvis du gjør det, dimmes panelet bare når skjermen skal slås av.
2. Gi panelappen [tillatelsen **Endre systeminnstillinger**](/nb/home-assistant/repairs/#panel-permissions) slik at den kan dimme skjermen.
3. [Importer og aktiver profilen fra fellesskapet](/nb/reference/profiles/community/lenovo-thinksmart-view/#first-activation) slik at skjermen kan slås helt av. Hvis du bare setter lysstyrken til null, lyser skjermen fortsatt.
4. Slå **Skjerm** av eller på fra Home Assistant. Berøring vekker ikke panelet, men du kan vekke det med en av de to volumknappene.

<a id="community-profile-version"></a>

## Versjon av profilen fra fellesskapet

Profilen fra fellesskapet har revisjon `0.4.1`. Den krever panelappen i versjon 1.1.0-rc1 eller nyere. Den passer bare til LineageOS-bygg som rapporterer `ro.lineage.device=starfire`.

Kjør `adb shell getprop ro.lineage.device` for å sjekke bygget ditt.

Den tidligere revisjonen `0.3.0` sjekker ikke om enheten kjører LineageOS. Hvis du har importert den, forblir den aktiv etter en appoppdatering til du importerer og aktiverer den nyere filen.

<a id="stock-firmware-limits"></a>

## Begrensninger i original fastvare

Den originale fastvaren er låst til møteappen (Microsoft Teams på Teams-utgaven eller Zoom på Zoom-utgaven). Det finnes ingen vanlig måte å installere Android-apper på.

<a id="hardware-details"></a>

## Maskinvaredetaljer

Opplysningene kommer fra eierrapportene ovenfor og en gjennomgang av LineageOS-systembildet `lenovo-thinksmart-view-lineage-15.1-20240531`. Alt som ikke er merket som fungerende i rapportene, er ubekreftet.

- **Modell:** `CD-18781Y`. Teams- og Zoom-utgavene har samme maskinvare.
- **Prosessor:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Den kan bare kjøre 32-biters `armeabi-v7a`-apper.
- **WebView:** Android 8.1 (API 27) godtar bare `com.android.webview`, opptil Chromium 138.
- **Skjerm:** 8,0-tommers kapasitiv berøringsskjerm med oppløsning på 1280×800. Profilen slår den av med `KEYCODE_SLEEP`.
- **Sensorer:** Omgivelseslys, nærhet og bevegelse av selve panelet. Ingen eierrapporter bekrefter måleverdier i sanntid.
- **Kamera:** 5 MP frontkamera med skyvedeksel.
- **Lyd:** To mikrofoner med en fysisk dempebryter og en høyttaler på 10 W. Ingen eierrapporter bekrefter at kameraet eller mikrofonene fungerer.
- **Ikke tilgjengelig:** Innebygde releer, Zigbee-radioer eller Thread-radioer.
