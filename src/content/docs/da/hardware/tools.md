---
title: Tredjepartsværktøjer
description: De eksterne værktøjer, der bruges på panelernes hardwaresider, og hvor du finder dem.
sidebar:
  label: Tredjepartsværktøjer
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Start med [dit panels hardwareside](/da/hardware/) for at se de kendte trin til opsætning. På nogle paneler og firmwareversioner skal du bruge et adgangsværktøj til at aktivere fejlfinding, før du kan installere Panel Assistant.

<a id="access-and-shell"></a>

## Adgang og shell

| Værktøj                        | Bruges til                                                                                                                                                                                                                                                                                                                                                                                                                                        | Hvor                                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **adb** (Android Debug Bridge) | At køre kommandoer, installere apps (APK-filer) og [kopiere partitionsaftryk](/da/hardware/guides/firmware-backup-and-restore/) via USB eller netværket (port 5555). SSH-tilføjelserne til Home Assistant indeholder ikke adb. For at bruge adb derfra skal du tilføje `android-tools` i tilføjelsens konfiguration under `apks` i Terminal & SSH eller `packages` i Advanced SSH & Web Terminal.                                                 | [Androids udviklerdokumentation](https://developer.android.com/tools/adb)                |
| **SuperSU `su` 2.76**          | [At give panelappen root-adgang på Sonoff NSPanel Pro](/da/hardware/panels/sonoff/#gaining-adb-and-root-access).                                                                                                                                                                                                                                                                                                                                  | Intet link. En statisk binærfil, der kopieres med `adb push`                             |
| **ultra-small-launcher**       | At få adgang til udviklerindstillingerne på NSPanel Pro med firmware, hvor eWeLink-appen ikke tilbyder udviklertilstand. Kan også få et panel i gang igen, hvis det sidder fast på producentens skærm med QR-koden. **Når du starter panelet i gendannelsestilstand for at installere værktøjet, slettes panelets apps og indstillinger.** Læs først [Sådan får du adb- og root-adgang](/da/hardware/panels/sonoff/#gaining-adb-and-root-access). | [Download fra blakadder](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) |
| **Tuyas diagnosticeringsapp**  | [At få adgang til Tuya TPA10 første gang](/da/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Mens appen er åben, fungerer adb via USB uden adgangskoden.                                                                                                                                                                                                                                                                               | På panelet under Udviklerindstillinger                                                   |

<a id="webview-builds"></a>

## WebView-versioner

WebView viser dit dashboard. I [Opdatering af systemets WebView](/da/hardware/guides/update-the-webview/) kan du se, hvilken version der passer til hvert panel, og finde links til filerne.

| Værktøj                                      | Bruges til                                                                                                                                                                                                                                         | Hvor                                                                                                                                                                                     |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LineageOS System WebView**                 | Den anbefalede erstatning (`com.android.webview`) er version 138 til Android 8.1 (NSPanel Pro) og 150 til Android 10 og nyere (TPA10). Med den afspilles kamerastreams fra Home Assistant automatisk. Ingen erstatning er bekræftet på Smatek S9E. | [Panel WebView-udgivelse på spejlserveren](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                       |
| **Cromite SystemWebView**                    | En reserveløsning (Cromite 147 på TPA10). Det blokerer automatisk afspilning, så du skal trykke for at starte en kamerastream. Brug SystemWebView-versionen, ikke Cromite-browserappen.                                                            | [Panel WebView-udgivelse på spejlserveren](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                       |
| **APKMirror**                                | En anden kilde til APK-filen til LineageOS WebView 138.                                                                                                                                                                                            | [APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download) |
| **Magisk OpenWebView**                       | En metode til Smatek S9E, som brugere har beskrevet.                                                                                                                                                                                               | Intet link                                                                                                                                                                               |
| **ZIP-fil til opdatering af Shelly WebView** | At installere `com.google.android.webview` 119 på den oprindelige Wall Display (`SAWD-0A1XX10EU1`). Installer opdateringen **før** firmware `2.8.x`, eller geninstaller `2.8.x` bagefter for at bevare certifikatet `ISRG Root X2`.                | [repo.shelly.cloud](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip)                                                                         |

<a id="rockchip-flashing-and-recovery"></a>

## Flashning og gendannelse på Rockchip

| Værktøj                          | Bruges til                                                                                                                                                                                                                                      | Hvor                                                                                                          |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **rkdeveloptool**                | At gendanne en partition via USB på TPA10 og WF1589T. Gælder kun disse to modeller. [Opsætning af rkdeveloptool](/da/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) dækker macOS, Linux og Windows.                     | [rockchip-linux/rkdeveloptool](https://github.com/rockchip-linux/rkdeveloptool)                               |
| **RKDevTool** og **AndroidTool** | Ældre Rockchip-værktøjer, der kun virker på Windows og kræver en særlig driver. Brugere, der har rapporteret om genflashning af NSPanel Pro med rå data via USB, har brugt AndroidTool i Maskrom-tilstand sammen med **RKDumper** (intet link). | [Radxas oversigt over flashværktøjer til Rockchip](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools) |

<a id="firmware-analysis"></a>

## Firmwareanalyse

Du behøver ikke disse værktøjer for at sætte et panel op.

| Værktøj            | Bruges til                                                                                              | Hvor                                                                                                                   |
| ------------------ | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **curl** og **od** | [At kontrollere en firmwareadresse til NSPanel Pro](/da/hardware/firmware/nspanel-pro/#cdn-url-scheme). | [curl](https://curl.se/)                                                                                               |
| **brotli**         | At dekomprimere systemaftryk i formatet `.new.dat.br`, f.eks. i firmwaren til Smatek S9E.               | [google/brotli](https://github.com/google/brotli)                                                                      |
| **lpunpack**       | At pakke Androids `super`-aftryk ud.                                                                    | [AOSP-partitionsværktøjer](https://android.googlesource.com/platform/system/extras/+/refs/heads/main/partition_tools/) |
