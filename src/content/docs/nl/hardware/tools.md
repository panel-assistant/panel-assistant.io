---
title: Hulpmiddelen van derden
description: De externe hulpmiddelen die op de hardwarepagina’s van de panelen worden gebruikt en waar je ze kunt vinden.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Hulpmiddelen van derden
  order: 2
---

Begin op [de hardwarepagina van je paneel](/nl/hardware/) voor de bekende installatiestappen. Bij sommige panelen en firmwareversies heb je een hulpmiddel nodig om toegang te krijgen en foutopsporing in te schakelen voordat je Panel Assistant kunt installeren.

<a id="access-and-shell"></a>

## Toegang en shell

| Hulpmiddel                     | Gebruik                                                                                                                                                                                                                                                                                                                                                                                                                                      | Waar te vinden                                                                             |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **adb** (Android Debug Bridge) | Opdrachten uitvoeren, apps (APK’s) installeren en [partitie-images kopiëren](/nl/hardware/guides/firmware-backup-and-restore/) via USB of het netwerk (poort 5555). De SSH-add-ons van Home Assistant bevatten geen adb. Om adb daarin te gebruiken, voeg je `android-tools` toe aan de configuratie van de add-on onder `apks` in Terminal & SSH of `packages` in Advanced SSH & Web Terminal.                                              | [Documentatie voor Android-ontwikkelaars](https://developer.android.com/tools/adb)         |
| **SuperSU `su` 2.76**          | [De paneelapp roottoegang geven op de Sonoff NSPanel Pro](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access).                                                                                                                                                                                                                                                                                                                          | Geen link. Statisch binair bestand dat met `adb push` wordt gekopieerd.                    |
| **ultra-small-launcher**       | De ontwikkelaarsopties openen op NSPanel Pro-firmware waarin de eWeLink-app geen ontwikkelaarsmodus biedt. Je kunt er ook een paneel mee herstellen dat op het QR-scherm van de fabrikant blijft steken. **Bij het opstarten in herstelmodus om dit hulpmiddel te installeren, worden de apps en instellingen van het paneel gewist.** Lees eerst [adb- en roottoegang verkrijgen](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access). | [Downloaden bij blakadder](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) |
| **Diagnose-app van Tuya**      | [Voor het eerst toegang krijgen tot de Tuya TPA10](/nl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Zolang de app openstaat, werkt adb via USB zonder wachtwoord.                                                                                                                                                                                                                                                               | Op het paneel, onder Ontwikkelaarsopties                                                   |

## WebView-builds

De WebView geeft je dashboard weer. In [De systeem-WebView bijwerken](/nl/hardware/guides/update-the-webview/) staat welke build geschikt is voor welk paneel, met links naar de bestanden.

| Hulpmiddel                    | Gebruik                                                                                                                                                                                                                                                                   | Waar te vinden                                                                                                                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LineageOS System WebView**  | De aanbevolen vervangende WebView (`com.android.webview`), versie 138 voor Android 8.1 (NSPanel Pro) en 150 voor Android 10 en hoger (TPA10). Hiermee starten camerastreams in Home Assistant automatisch. Op de Smatek S9E is nog geen vervangende WebView geverifieerd. | [Panel WebView-mirrorrelease](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                                    |
| **Cromite SystemWebView**     | Een uitwijkoptie (Cromite 147 op de TPA10). Deze blokkeert automatisch afspelen, waardoor een camerastream pas na een tik start. Gebruik de SystemWebView-build, niet de Cromite-browserapp.                                                                              | [Panel WebView-mirrorrelease](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                                    |
| **APKMirror**                 | Een alternatieve bron voor de LineageOS WebView 138-APK.                                                                                                                                                                                                                  | [APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download) |
| **Magisk OpenWebView**        | Een door de community gemelde methode om de WebView op de Smatek S9E bij te werken.                                                                                                                                                                                       | Geen link                                                                                                                                                                                |
| **Shelly WebView-update-ZIP** | `com.google.android.webview` 119 installeren op de oorspronkelijke Wall Display (`SAWD-0A1XX10EU1`). Installeer de update **vóór** firmware `2.8.x` of installeer `2.8.x` daarna opnieuw om het certificaat `ISRG Root X2` te behouden.                                   | [repo.shelly.cloud](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip)                                                                         |

<a id="rockchip-flashing-and-recovery"></a>

## Rockchip flashen en herstellen

| Hulpmiddel                       | Gebruik                                                                                                                                                                                                                                | Waar te vinden                                                                                              |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **rkdeveloptool**                | Een partitie via USB herstellen, alleen op de TPA10 en WF1589T. [rkdeveloptool instellen](/nl/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) behandelt macOS, Linux en Windows.                                | [rockchip-linux/rkdeveloptool](https://github.com/rockchip-linux/rkdeveloptool)                             |
| **RKDevTool** en **AndroidTool** | Oudere Rockchip-hulpmiddelen die alleen op Windows werken en een speciale driver vereisen. Gebruikers melden dat ze de NSPanel Pro via USB op blokniveau opnieuw flashen met AndroidTool in Maskrom-modus en **RKDumper** (geen link). | [Radxa-overzicht van Rockchip-flashhulpmiddelen](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools) |

<a id="firmware-analysis"></a>

## Firmwareanalyse

Je hebt deze hulpmiddelen niet nodig om een paneel in te stellen.

| Hulpmiddel         | Gebruik                                                                                                 | Waar te vinden                                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **curl** en **od** | [Een firmwareadres voor de NSPanel Pro controleren](/nl/hardware/firmware/nspanel-pro/#cdn-url-scheme). | [curl](https://curl.se/)                                                                                                |
| **brotli**         | `.new.dat.br`-systeemimages decomprimeren, zoals die in de firmware voor de Smatek S9E.                 | [google/brotli](https://github.com/google/brotli)                                                                       |
| **lpunpack**       | De Android-image `super` uitpakken.                                                                     | [AOSP-partitiehulpmiddelen](https://android.googlesource.com/platform/system/extras/+/refs/heads/main/partition_tools/) |
