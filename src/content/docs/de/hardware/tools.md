---
title: Werkzeuge von Drittanbietern
description: Welche externen Werkzeuge auf den Hardwareseiten der Panels zum Einsatz kommen und wo du sie bekommst.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Werkzeuge von Drittanbietern
  order: 2
---

Beginne mit den bekannten Einrichtungsschritten auf der [Hardwareseite deines Panels](/de/hardware/). Bei manchen Panels und Firmwareversionen brauchst du ein Werkzeug, um das Debugging zu aktivieren, bevor du Panel Assistant installieren kannst.

<a id="access-and-shell"></a>

## Zugriff und Shell

| Werkzeug                       | Verwendung                                                                                                                                                                                                                                                                                                                                                                                                                                            | Bezugsquelle                                                                             |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **adb** (Android Debug Bridge) | Zum Ausführen von Befehlen, Installieren von Apps (APKs) und [Kopieren von Partitionsabbildern](/de/hardware/guides/firmware-backup-and-restore/) über USB oder das Netzwerk (Port 5555). Die SSH-Add-ons von Home Assistant enthalten adb nicht. Um adb dort zu nutzen, füge `android-tools` in der Add-on-Konfiguration hinzu, bei Terminal & SSH unter `apks`, bei Advanced SSH & Web Terminal unter `packages`.                                   | [Android-Entwicklerdokumentation](https://developer.android.com/tools/adb)               |
| **SuperSU `su` 2.76**          | [Der Panel-App auf dem Sonoff NSPanel Pro Root-Zugriff geben](/de/hardware/panels/sonoff/#gaining-adb-and-root-access).                                                                                                                                                                                                                                                                                                                               | Kein Link. Die statische Binärdatei wird mit `adb push` kopiert.                         |
| **ultra-small-launcher**       | Ermöglicht den Zugriff auf die Entwickleroptionen bei NSPanel Pro-Firmwareversionen, bei denen die eWeLink-App keinen Entwicklermodus anbietet. Hilft auch, wenn ein Panel auf dem QR-Code-Bildschirm des Herstellers hängen bleibt. **Der für die Installation nötige Start im Recovery-Modus löscht die Apps und Einstellungen des Panels.** Lies zuerst [adb- und Root-Zugriff erhalten](/de/hardware/panels/sonoff/#gaining-adb-and-root-access). | [Download bei blakadder](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) |
| **Tuya-Diagnose-App**          | [Erster Zugriff auf das Tuya TPA10](/de/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Solange die App geöffnet ist, funktioniert adb über USB ohne Passwort.                                                                                                                                                                                                                                                                              | Auf dem Panel in den Entwickleroptionen                                                  |

## WebView-Builds

Das WebView zeigt dein Dashboard an. Unter [System-WebView aktualisieren](/de/hardware/guides/update-the-webview/) findest du den passenden Build für jedes Panel und Links zu den Dateien.

| Werkzeug                      | Verwendung                                                                                                                                                                                                                                                      | Bezugsquelle                                                                                                                                                                             |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LineageOS System WebView**  | Als Ersatz (`com.android.webview`) empfehlen wir Version 138 für Android 8.1 (NSPanel Pro) und Version 150 für Android 10 und neuer (TPA10). Damit starten Kamerastreams von Home Assistant automatisch. Für das Smatek S9E wurde noch kein Ersatz verifiziert. | [Gespiegelter Panel-WebView-Release](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                             |
| **Cromite SystemWebView**     | Eine Ausweichlösung (Cromite 147 auf dem TPA10). Sie blockiert die automatische Wiedergabe, sodass du Kamerastreams zum Starten antippen musst. Verwende den SystemWebView-Build, nicht die Browser-App von Cromite.                                            | [Gespiegelter Panel-WebView-Release](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                             |
| **APKMirror**                 | Eine weitere Quelle für die APK von LineageOS WebView 138.                                                                                                                                                                                                      | [APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download) |
| **Magisk OpenWebView**        | Eine von der Community gemeldete Möglichkeit, das WebView auf dem Smatek S9E zu aktualisieren.                                                                                                                                                                  | Kein Link                                                                                                                                                                                |
| **Shelly-WebView-Update-ZIP** | Zum Installieren von `com.google.android.webview` 119 auf dem ursprünglichen Wall Display (`SAWD-0A1XX10EU1`). Installiere das Update **vor** der Firmware `2.8.x` oder installiere `2.8.x` danach erneut, damit das Zertifikat `ISRG Root X2` erhalten bleibt. | [repo.shelly.cloud](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip)                                                                         |

<a id="rockchip-flashing-and-recovery"></a>

## Flashen und Wiederherstellen von Rockchip-Geräten

| Werkzeug                          | Verwendung                                                                                                                                                                                                                                                                     | Bezugsquelle                                                                                                |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| **rkdeveloptool**                 | Zum Wiederherstellen einer Partition über USB, nur auf dem TPA10 und WF1589T. Unter [rkdeveloptool einrichten](/de/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) findest du Anleitungen für macOS, Linux und Windows.                                 | [rockchip-linux/rkdeveloptool](https://github.com/rockchip-linux/rkdeveloptool)                             |
| **RKDevTool** und **AndroidTool** | Ältere Rockchip-Werkzeuge, die nur unter Windows laufen und einen speziellen Treiber benötigen. Laut Community-Berichten kommt beim erneuten Flashen des NSPanel Pro mit Rohabbildern über USB AndroidTool im Maskrom-Modus zusammen mit **RKDumper** (kein Link) zum Einsatz. | [Radxas Übersicht über Rockchip-Flash-Werkzeuge](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools) |

<a id="firmware-analysis"></a>

## Firmware-Analyse

Zum Einrichten eines Panels brauchst du diese Werkzeuge nicht.

| Werkzeug            | Verwendung                                                                                             | Bezugsquelle                                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| **curl** und **od** | [Eine Firmware-Adresse für das NSPanel Pro prüfen](/de/hardware/firmware/nspanel-pro/#cdn-url-scheme). | [curl](https://curl.se/)                                                                                               |
| **brotli**          | Zum Dekomprimieren von `.new.dat.br`-Systemabbildern, etwa in der Firmware des Smatek S9E.             | [google/brotli](https://github.com/google/brotli)                                                                      |
| **lpunpack**        | Zum Entpacken des Android-Abbilds `super`.                                                             | [AOSP-Partitionswerkzeuge](https://android.googlesource.com/platform/system/extras/+/refs/heads/main/partition_tools/) |
