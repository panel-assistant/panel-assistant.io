---
title: Tredjepartsverktøy
description: Eksterne verktøy som brukes på maskinvaresidene for panelene, og hvor du finner dem.
sidebar:
  label: Tredjepartsverktøy
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Start med [maskinvaresiden for panelet ditt](/nb/hardware/) for å se de kjente trinnene i oppsettet. På enkelte paneler og fastvareversjoner trenger du et tilgangsverktøy for å slå på feilsøking før du kan installere Panel Assistant.

<a id="access-and-shell"></a>

## Tilgang og kommandoskall

| Verktøy                        | Brukes til                                                                                                                                                                                                                                                                                                                                                                                                       | Hvor                                                                                     |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **adb** (Android Debug Bridge) | Kjøre kommandoer, installere apper (APK-filer) og [kopiere partisjonsavbildninger](/nb/hardware/guides/firmware-backup-and-restore/) via USB eller nettverket (port 5555). adb følger ikke med SSH-tilleggene i Home Assistant. For å bruke adb derfra legger du til `android-tools` i innstillingene for tillegget, under `apks` i Terminal & SSH eller `packages` i Advanced SSH & Web Terminal.               | [Androids utviklerdokumentasjon](https://developer.android.com/tools/adb)                |
| **SuperSU `su` 2.76**          | [Gi panelappen root-tilgang på Sonoff NSPanel Pro](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access).                                                                                                                                                                                                                                                                                                     | Ingen lenke. En statisk binærfil som kopieres med `adb push`                             |
| **ultra-small-launcher**       | Åpne utvikleralternativene på NSPanel Pro med fastvare der eWeLink-appen ikke tilbyr utviklermodus. Kan også få i gang et panel som har låst seg på leverandørens skjerm med QR-kode. **Oppstarten i gjenopprettingsmodus som kreves for å installere verktøyet, sletter appene og innstillingene på panelet.** Les [Få tilgang til adb og root](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access) først. | [Last ned fra blakadder](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) |
| **Tuyas diagnoseapp**          | [Få tilgang til Tuya TPA10 for første gang](/nb/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Mens appen er åpen, fungerer adb via USB uten passordet.                                                                                                                                                                                                                                               | På panelet, under Utvikleralternativer                                                   |

<a id="webview-builds"></a>

## WebView-versjoner

WebView viser dashbordet ditt. Se [Oppdatere systemets WebView](/nb/hardware/guides/update-the-webview/) for å finne ut hvilken versjon som passer til hvert panel. Der finner du også lenker til filene.

| Verktøy                                       | Brukes til                                                                                                                                                                                                                                      | Hvor                                                                                                                                                                                     |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LineageOS System WebView**                  | Anbefalt erstatning (`com.android.webview`) er versjon 138 for Android 8.1 (NSPanel Pro) og 150 for Android 10 og nyere (TPA10). Med denne starter kamerastrømmer fra Home Assistant automatisk. Ingen erstatning er verifisert på Smatek S9E.  | [Speilkopi av Panel WebView på GitHub](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                           |
| **Cromite SystemWebView**                     | Et reservealternativ (Cromite 147 på TPA10). Det blokkerer automatisk avspilling, så du må trykke på kamerastrømmer for å starte dem. Bruk SystemWebView-versjonen, ikke nettleserappen Cromite.                                                | [Speilkopi av Panel WebView på GitHub](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                           |
| **APKMirror**                                 | En annen kilde til APK-filen for LineageOS WebView 138.                                                                                                                                                                                         | [APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download) |
| **Magisk OpenWebView**                        | En metode som brukere har rapportert om for Smatek S9E.                                                                                                                                                                                         | Ingen lenke                                                                                                                                                                              |
| **ZIP-fil for oppdatering av Shelly WebView** | Installere `com.google.android.webview` 119 på den opprinnelige Wall Display-modellen (`SAWD-0A1XX10EU1`). Installer oppdateringen **før** fastvare `2.8.x`, eller installer `2.8.x` på nytt etterpå for å beholde sertifikatet `ISRG Root X2`. | [repo.shelly.cloud](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip)                                                                         |

<a id="rockchip-flashing-and-recovery"></a>

## Flashing og gjenoppretting på Rockchip

| Verktøy                          | Brukes til                                                                                                                                                                                                                                      | Hvor                                                                                                        |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **rkdeveloptool**                | Gjenopprette en partisjon via USB, kun på TPA10 og WF1589T. [Sette opp rkdeveloptool](/nb/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) dekker macOS, Linux og Windows.                                                | [rockchip-linux/rkdeveloptool](https://github.com/rockchip-linux/rkdeveloptool)                             |
| **RKDevTool** og **AndroidTool** | Eldre Rockchip-verktøy som bare fungerer på Windows og krever en egen driver. Brukere som har rapportert om ny flashing av NSPanel Pro med råavbildninger via USB, har brukt AndroidTool i Maskrom-modus sammen med **RKDumper** (ingen lenke). | [Radxas oversikt over flashverktøy for Rockchip](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools) |

<a id="firmware-analysis"></a>

## Analyse av fastvare

Du trenger ikke disse verktøyene for å sette opp et panel.

| Verktøy            | Brukes til                                                                                                | Hvor                                                                                                                     |
| ------------------ | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **curl** og **od** | [Kontrollere en adresse til fastvare for NSPanel Pro](/nb/hardware/firmware/nspanel-pro/#cdn-url-scheme). | [curl](https://curl.se/)                                                                                                 |
| **brotli**         | Dekomprimere systemavbildninger i `.new.dat.br`-format, som i fastvaren for Smatek S9E.                   | [google/brotli](https://github.com/google/brotli)                                                                        |
| **lpunpack**       | Pakke ut `super`-avbildningen i Android.                                                                  | [Partisjonsverktøy fra AOSP](https://android.googlesource.com/platform/system/extras/+/refs/heads/main/partition_tools/) |
