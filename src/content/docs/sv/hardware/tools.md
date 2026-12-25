---
title: Verktyg från tredje part
description: De externa verktyg som används på panelernas hårdvarusidor och var du hittar dem.
sidebar:
  label: Verktyg från tredje part
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Börja på [hårdvarusidan för din panel](/sv/hardware/) för att se vilka installationssteg som är kända. För vissa paneler och versioner av den fasta programvaran behövs ett åtkomstverktyg för att aktivera felsökning innan du kan installera Panel Assistant.

<a id="access-and-shell"></a>

## Åtkomst och kommandoskal

| Verktyg                        | Används för                                                                                                                                                                                                                                                                                                                                                                                                          | Var                                                                                        |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **adb** (Android Debug Bridge) | Köra kommandon, installera appar (APK-filer) och [kopiera partitionsavbilder](/sv/hardware/guides/firmware-backup-and-restore/) via USB eller nätverket (port 5555). adb ingår inte i SSH-tilläggen för Home Assistant. För att använda adb där lägger du till `android-tools` i tilläggets konfiguration under `apks` i Terminal & SSH eller `packages` i Advanced SSH & Web Terminal.                              | [Androids utvecklardokumentation](https://developer.android.com/tools/adb)                 |
| **SuperSU `su` 2.76**          | [Ge panelappen rootåtkomst på Sonoff NSPanel Pro](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access).                                                                                                                                                                                                                                                                                                          | Ingen länk. En statiskt länkad binärfil som kopieras med `adb push`                        |
| **ultra-small-launcher**       | Öppna utvecklaralternativen på NSPanel Pro med fast programvara där eWeLink-appen saknar utvecklarläge. Verktyget kan också återställa en panel som har fastnat på tillverkarens skärm med QR-kod. **När du startar i återställningsläge för att installera verktyget raderas panelens appar och inställningar.** Läs först [Få åtkomst till adb och root](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access). | [Ladda ned från blakadder](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) |
| **Tuyas diagnostikapp**        | [Få åtkomst till Tuya TPA10 för första gången](/sv/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). När appen är öppen fungerar adb via USB utan lösenord.                                                                                                                                                                                                                                                  | På panelen under Utvecklaralternativ                                                       |

<a id="webview-builds"></a>

## WebView-versioner

WebView visar din kontrollpanel. I [Uppdatera systemets WebView](/sv/hardware/guides/update-the-webview/) ser du vilken version som passar varje panel och hittar länkar till filerna.

| Verktyg                                       | Används för                                                                                                                                                                                                                                              | Var                                                                                                                                                                                      |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LineageOS System WebView**                  | Rekommenderad ersättare (`com.android.webview`). Använd version 138 för Android 8.1 (NSPanel Pro) och 150 för Android 10 och senare (TPA10). Kameraströmmar i Home Assistant startar automatiskt med den. Ingen ersättare har verifierats på Smatek S9E. | [Speglad utgåva av Panel WebView](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                                |
| **Cromite SystemWebView**                     | Ett reservalternativ (Cromite 147 på TPA10). Det blockerar automatisk uppspelning, så du måste trycka för att starta kameraströmmar. Använd SystemWebView-versionen, inte webbläsarappen Cromite.                                                        | [Speglad utgåva av Panel WebView](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                                |
| **APKMirror**                                 | En annan källa till APK-filen för LineageOS WebView 138.                                                                                                                                                                                                 | [APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download) |
| **Magisk OpenWebView**                        | En metod som användare har rapporterat för Smatek S9E.                                                                                                                                                                                                   | Ingen länk                                                                                                                                                                               |
| **ZIP-fil för uppdatering av Shelly WebView** | Installera `com.google.android.webview` 119 på den ursprungliga Wall Display (`SAWD-0A1XX10EU1`). Installera uppdateringen **före** den fasta programvaran `2.8.x` eller installera om `2.8.x` efteråt för att behålla certifikatet `ISRG Root X2`.      | [repo.shelly.cloud](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip)                                                                         |

<a id="rockchip-flashing-and-recovery"></a>

## Flashning och återställning av Rockchip

| Verktyg                           | Används för                                                                                                                                                                                                                                       | Var                                                                                                         |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **rkdeveloptool**                 | Återställa en partition via USB på enbart TPA10 och WF1589T. [Konfigurera rkdeveloptool](/sv/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) tar upp macOS, Linux och Windows.                                             | [rockchip-linux/rkdeveloptool](https://github.com/rockchip-linux/rkdeveloptool)                             |
| **RKDevTool** och **AndroidTool** | Äldre Rockchip-verktyg som bara fungerar i Windows och kräver en särskild drivrutin. Användare som rapporterat att de flashat om NSPanel Pro med råavbilder via USB använde AndroidTool i Maskrom-läge tillsammans med **RKDumper** (ingen länk). | [Radxas översikt över flashverktyg för Rockchip](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools) |

<a id="firmware-analysis"></a>

## Analys av fast programvara

Du behöver inte de här verktygen för att konfigurera en panel.

| Verktyg             | Används för                                                                                                       | Var                                                                                                                    |
| ------------------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **curl** och **od** | [Kontrollera en adress till fast programvara för NSPanel Pro](/sv/hardware/firmware/nspanel-pro/#cdn-url-scheme). | [curl](https://curl.se/)                                                                                               |
| **brotli**          | Dekomprimera systemavbilder i formatet `.new.dat.br`, till exempel i den fasta programvaran för Smatek S9E.       | [google/brotli](https://github.com/google/brotli)                                                                      |
| **lpunpack**        | Packa upp Androids `super`-avbild.                                                                                | [AOSP:s partitionsverktyg](https://android.googlesource.com/platform/system/extras/+/refs/heads/main/partition_tools/) |
