---
title: JBL Link View (opal)
description: Importer og sjekk fellesskapsprofilen for JBL Link View (opal) som eieren selv har klargjort, og som kjører Android Things 8.1.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Bruk denne fellesskapsprofilen på en JBL Link View (`opal`) som du allerede har klargjort selv. At skjermen står i katalogen, betyr ikke at panelappen fungerer på den slik den leveres. Panel Assistant leverer ingen verktøy for å låse opp enheten eller flashe fastvaren.

Profilen bygger på statisk analyse av fastvaren `OIMK.211005.001`, og prosjektet har ikke testet den på fysisk maskinvare.

<a id="try-the-profile"></a>

## Prøv profilen

Gjør dette mens noen kan se og berøre skjermen.

1. Følg [fremgangsmåten i fellesskapskatalogen](/nb/reference/profiles/community/#trying-a-community-profile-safely) for å importere, validere og aktivere `community-jbl-link-view.yaml`. Last ned filen fra [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Profilen krever Panel Assistant 1.1.
2. Panelappen starter på nytt. Sjekk at profilsiden viser `Unofficial JBL Link View (opal)` som aktiv, og at profilen ikke har gått tilbake til Generic.
3. Sjekk dimming, skjermavslåing og vekking ved trykk fra både panelgrensesnittet og Home Assistant.
4. Sjekk at lysmålingene endrer seg med lyset. Deaktiver aldri `com.google.android.things.sparrow.oem`. Pakken styrer lyssensoren og de fysiske knappene.
5. Prøv å angre endringen før du lar panelet stå uten tilsyn. Velg **Automatisk** under **Dine paneler** på profilsiden, sjekk at profilen endres, og velg så denne profilen igjen.

<a id="update-webview"></a>

## Oppdater WebView

Oppgrader den utdaterte WebView-versjonen som følger med enheten. Den innebygde visningsmotoren bruker også denne versjonen. Bruk en `armeabi-v7a`-utgave av `com.android.webview` for API 27. Fastvaren godtar ingen andre pakker. Chromium 138 er den nyeste versjonen profilen tillater.

Systemsertifikatene omfatter `ISRG Root X1` (`6187b673.0`), men ikke `ISRG Root X2` (`8794b4e3.0`).

<a id="known-problems"></a>

## Kjente problemer

- **Lavt mikrofonvolum:** Med fabrikkinnstillingene er lyden for svak for vekkeord eller talestyring med Assist. På en `userdebug`-installasjon legger du til `DEC1 Volume=108` og `DEC2 Volume=108` i `speaker-dmic-endfire-TERT_MI2S_TX` i `/system/etc/mixer_paths.xml`.
- **Klokken går feil:** `/system/usr/share/zoneinfo/tzdata` er fra 2021. Oppdater filen hvis sommertidsreglene der du bor, har endret seg siden da. Ellers kan klokken gå en time feil.

<a id="hardware-and-profile-facts"></a>

## Fakta om maskinvaren og profilen

|                          |                                                                                                                                                                                   |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilens identifikasjon | modell `iot_msm8x53_som`, enhet `msm8x53_som` og `ro.oem.product.brand` `jbl`                                                                                                     |
| Samsvarer ikke med       | Lenovo Smart Display 8 og 10 (`amber` / `blueberry`) eller et `iot_msm8x53_som`-kort uten merke                                                                                   |
| SoC                      | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), åtte Cortex-A53-kjerner                                                                                                          |
| Android                  | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                  |
| ABI i brukerrommet       | Kun 32-biters `armeabi-v7a` (`ro.product.cpu.abilist64` er tom)                                                                                                                   |
| Skjerm                   | 800×1280 MIPI-DSI liggende, 8,0 tommer, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                |
| Root                     | Ingen root-tilgang nødvendig (`su_form: none`, `app_can_su: false`)                                                                                                               |
| Sensorer                 | Androids omgivelseslyssensor (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                               |
| Kamera / lyd             | 5 MP frontkamera med fysisk personverndeksel, to mikrofoner og to stereohøyttalere på 10 W (støtte for kamera- og mikrofonopptak oppgis først etter testing på fysisk maskinvare) |
| Releer / radioer         | Ingen releer, Zigbee eller Thread                                                                                                                                                 |
| Skjerm av                | `brightness-zero`: Baklyset settes til `0`, og et overlegg gjør det mulig å vekke skjermen ved trykk, siden fastvaren avviser Androids hvilemodus                                 |
