---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus er låst og støttes ikke med original fastvare. Maskinvarefakta for eiere som allerede kjører sin egen Android-versjon på panelet.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Under utredning
root: Ingen root-tilgang med original fastvare; låst oppstartslaster og produksjonsversjon av typen user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, fastvare 4.5.80_0016.0017)'
webview_can_reach: 'Krever oppgradering til en moderne 32-biters armeabi-v7a WebView på Android klargjort av eieren'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant støtter ikke dette panelet med original fastvare fra Aqara. [Velg et panel som støttes](/nb/install/supported-panels/) hvis du fortsatt vurderer hva du skal kjøpe.

Disse opplysningene er for eiere som allerede kjører sin egen Android-versjon på panelet. De kommer fra fastvare `4.5.80_0016.0017`. Vi har ikke testet et fysisk panel. Det følger ikke med noen profil, så panelappen ville brukt Generic uten mulighet til å styre releene eller Zigbee-radioen.

<a id="stock-firmware"></a>

## Original fastvare

Panelet har en låst oppstartslaster og en låst produksjonsversjon av Android 10. Innstillingsappen `LumiSettings` har ingen utvikleralternativer eller ADB-bryter for brukeren, og det finnes ingen måte å installere via ADB uten root-tilgang. Vi gir ingen instruksjoner for opplåsing, flashing eller tilgang med utvidede rettigheter.

<a id="models"></a>

## Modeller

| Detalj                             | Verdi                                                 |
| ---------------------------------- | ----------------------------------------------------- |
| Modell-ID, global (EU, US, AU, KR) | `lumi.switch.agl003`                                  |
| Modell-ID, Kina                    | `lumi.switch.acn034`                                  |
| Produktkode, Wi-Fi                 | `JYMKP01LM`                                           |
| Produktkode, USB-Ethernet (`eth0`) | `JYMKP02LM`                                           |
| Kort                               | `Allwinner/peony_evb2/peony-perf1`, plattform `peony` |

<a id="apps-webview-and-https"></a>

## Apper, WebView og HTTPS

- **Apper:** Bare 32-bitersversjoner for `armeabi-v7a` kan kjøres, ikke versjoner for `arm64-v8a`.
- **WebView:** Den medfølgende Chromium-versjonen `74.0.3729.186` er for gammel for dagens Home Assistant-dashbord. Erstatt den med den moderne versjonen for `armeabi-v7a` i [raden for dette panelet](/nb/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements). Vi har ikke bekreftet at den fungerer på dette panelet. Den innebygde visningsmotoren i Panel Assistant trenger den også.
- **HTTPS:** Det originale sertifikatlageret inneholder `ISRG Root X1`, men mangler `ISRG Root X2`. Hvis du bruker Let's Encrypt, må sertifikatkjeden være forankret i `ISRG Root X1`, direkte eller via et kryssignert sertifikat. [Rett en sertifikatfeil](/nb/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## Bytte ut Aqara-appene

Ved hver oppstart kjører `com.lumi.systemmanager` kommandoen `setprop sys.gateway.config 3` for å starte nærhetssensoren. Deaktiver bare appen hvis noe annet kjører kommandoen ved oppstart. Ellers starter sensoren aldri.

Behold `com.lumi.settings`. Standardappen for Android-innstillinger mangler.

Statisk fastvareanalyse viser at disse appene kan være aktuelle å deaktivere. Vi har ikke testet deaktivering av noen av dem på et fysisk panel. `com.lumi.ota` er oppdateringsappen.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Andre:** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Releer og effektmåling

Stans først produsentens `ha_*`-tjenester (`sys.svc.gateway=100`), som konkurrerer om serieporten. Den avtakbare veggbasen styrer releene via `/dev/ttyS3` med `115200 8N1`, uten direkte GPIO- eller sysfs-noder.

Kommando: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| Ressurs-ID                   | Funksjon                                                                     |
| ---------------------------- | ---------------------------------------------------------------------------- |
| `4.1.85`, `4.2.85`, `4.3.85` | Releene 1 til 3                                                              |
| `0.12.85`                    | Lasteffekt (W)                                                               |
| `0.13.85`                    | Samlet energi                                                                |
| `8.0.2014`                   | Vernstatus: `0` normal, `1` overoppheting (`85 °C`), `2` overlast (`2200 W`) |
| `8.0.2022`                   | Veggbasens fastvareversjon                                                   |

<a id="zigbee-and-thread-radio"></a>

## Zigbee- og Thread-radio

Stans produsentens `zigbee_*`-tjenester (`sys.zigbee.ota=21`) før du bruker radioen direkte. Radioen er en Silicon Labs EFR32MG Multi-PAN-radiokoprosessor (RCP).

| Tilkobling      | Verdi                                                            |
| --------------- | ---------------------------------------------------------------- |
| SPI             | `/dev/spidev2.0`, `4 MHz` under drift, `2 MHz` ved oppdateringer |
| Avbrudd         | `PH19` / `gpio243`                                               |
| Vekking         | `PB8` / `gpio40`                                                 |
| Tilbakestilling | `PB7` / `gpio39`                                                 |

<a id="sensors-sound-and-screen"></a>

## Sensorer, lyd og skjerm

- **Nærhet:** `VI5300`, Android `TYPE_PROXIMITY`, **inverterte binærverdier** (`1.0` = nær, `0.0` = fjern). Etter omstart forblir sensoren inaktiv til `/system/bin/vi5300 -s` kjøres (`setprop sys.gateway.config 3`).
- **Avstand i millimeter:** `/dev/vi5300`. `ioctl` `0x8010700c` leser avstandsstrukturen på 16 byte. `0x4004700f` angir utløserterskelen.
- **Omgivelseslys:** `MK6212`, `TYPE_LIGHT`.
- **Lyd:** Høyttaler og 4-kanals digital mikrofonrekke (`AudioRecord`, mikrofonkontroller `0` til `3` på ALSA-kort `1`).
- **Skjerm:** `720x1440` stående eller `1440x720` liggende, pikseltetthet `240`.
- **Baklys:** `Settings.System.screen_brightness`, `0` til `255`. Bare `system` har tilgang til `/sys/class/leds/lcd-backlight/brightness`.
- **Prosessortemperatur:** `/sys/class/thermal/thermal_zone0/temp`, i tusendels grader Celsius.
- **Ikke montert:** Kamera, akselerometer, gyroskop, magnetometer, temperatur- eller fuktighetssensorer.
