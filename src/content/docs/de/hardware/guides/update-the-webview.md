---
title: System-WebView aktualisieren
description: Aktualisiere ein veraltetes Android System WebView, damit dein Wandpanel ein Home Assistant-Dashboard anzeigen kann.
sidebar:
  label: WebView aktualisieren
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Wenn dein Dashboard leer oder fehlerhaft ist, Karten fehlen oder die Meldung „Browser nicht unterstützt“ erscheint, aktualisiere **Android System WebView** auf dem Panel. Es stellt das Dashboard dar.

<a id="update-from-home-assistant"></a>

## Über Home Assistant aktualisieren

1. Öffne **Einstellungen → System → Updates** und wähle das Update für dein Panel. Steht hinter der Versionsnummer **+ WebView**, wird nur das WebView aktualisiert.
2. Installiere das Update. Auf einem NSPanel Pro 86P oder 120P kann es die WebView enthalten. Bei einem TPA10 mit `2.6.8-beta.33` musst du die WebView zuerst mit Root-Zugriff austauschen.
3. Wenn das Update nicht abgeschlossen wird, öffne **Einstellungen → System → Reparaturen**. Wähle in der [Reparatur](/de/home-assistant/repairs/) für das Panel-Update **Erneut versuchen**.

Wenn dein Panel **Google Play** hat, aktualisiere _Android System WebView_ über den Play Store.

Um deine Version zu sehen, wähle auf der Geräteseite des Panels in Home Assistant **Besuchen**. Öffne **Dashboard** und suche nach _System-WebView_.

Wähle möglichst eine WebView-Version über der [Mindestversion für das moderne Frontend](/de/hardware/guides/home-assistant-frontend-floor/) von Home Assistant. Unterhalb dieser Grenze ist das Dashboard älter und langsamer oder wird möglicherweise gar nicht angezeigt.

<a id="if-the-webview-cannot-be-updated"></a>

## Wenn sich die WebView nicht aktualisieren lässt

Ab 1.1.0-rc2 kann Panel Assistant auf einigen Panels eine App mit eigener Browser-Engine (GeckoView) installieren. Auf einem Fire HD 10 geschieht das automatisch, ebenso wenn die WebView eines NSPanel Pro oder TPA10 zu alt ist und das Update ablehnt. Das Panel benötigt etwa 1.5 GB freien Speicherplatz. Um GeckoView auszuwählen, stelle unter **Alle Panels** auf der Karte des Panels **Browser-Engine für das nächste Update** auf **GeckoView**, sofern diese Option verfügbar ist.

Mit GeckoView funktionieren Panel-Benachrichtigungen nicht, Anrufe über die Karte „Durchsage“ klingeln nicht und bei Videoanrufen wird nur Ton gesendet.

<a id="stock-versions-and-known-working-replacements"></a>

## Originalversionen und nachweislich funktionierender Ersatz

Wenn Home Assistant kein WebView anbietet, nutze den in der Tabelle angegebenen Weg. Einträge mit dem Hinweis „unbestätigt“ haben wir noch nicht auf einem Panel überprüft.

| Panel                                             | ABI                     | Original-WebView                                                                                                              | So aktualisierst du das WebView                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                            | arm64-v8a               | Chromium **107.0.5304.105** mit Firmware 1.5.0 und 3.5.1, **131.0.6778.200** mit 4.0.12                                       | **Manuell installieren**: [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), verifiziert                                        |
| NSPanel Pro 120P (RK3326-S)                       | arm64-v8a               | Chromium **129.0.6668.70** mit Firmware 4.0.12, für andere Firmwareversionen nicht nachgewiesen                               | **Manuell installieren**: [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), verifiziert                                                                                                                                                                                                                                   |
| Smatek T6E / S6E und Sznaner 86M (PX30)           | arm64-v8a + armeabi-v7a | `com.android.webview` unter Android 8.1                                                                                       | **Manuell installieren**: [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (unbestätigt)                                                                                                                                                                                                                                  |
| Lenovo ThinkSmart View (LineageOS 15.1)           | **nur armeabi-v7a**     | `com.android.webview` unter Android 8.1                                                                                       | **Manuell installieren**: [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (unbestätigt)                                                                                                                                                                                                                                  |
| Aqara Panel Hub S1 Plus (R818)                    | **nur armeabi-v7a**     | Chromium **74.0.3729.186** (zu alt)                                                                                           | **Manuell installieren**: [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) nur dann, wenn du auf dem Panel bereits ein eigenes Android nutzt (unbestätigt)                                                                                                                                                            |
| Amazon Echo Show 5/8 Gen 1 und 2 (LineageOS 18.1) | **nur armeabi-v7a**     | `com.android.webview` unter Android 11                                                                                        | **Manuell installieren**: [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Beachte die Beschränkung auf 1 GB RAM (unbestätigt)                                                                                                                                                                                       |
| Tuya TPA10 (rk3566)                               | armeabi-v7a             | **Chrome 83** (zu alt) auf 2.6.8-beta.33, **141.0.7390.111** auf 3.6.023 (laut einem Besitzer)                                | Auf 2.6.8-beta.33 ist ein [einmaliger Austausch mit Root-Zugriff](/de/hardware/panels/tuya/tpa10/#webview-update-this-first) gegen [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) nötig. Einfaches Sideloading wird abgelehnt. Ein Update mit derselben Signatur brachte die WebView anschließend auf 156.0.8078.47 |
| Electron WF1589T (rk3576)                         | arm64-v8a               | Google Play WebView                                                                                                           | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                     |
| ZHICAI SMT1019 / WF2489T (rk3576)                 | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** unter Android 14                                                              | **Google Play**. Installiere `com.android.webview` nicht manuell. Das Panel wählt es möglicherweise nicht aus                                                                                                                                                                                                                                                                                                       |
| ZX-SMT156 (RK3566_T)                              | arm64-v8a               | Google WebView **149.0.7827.164** (von einem Besitzer gemeldet)                                                               | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                     |
| Sunworld YC-SM55P (P76S01)                        | **nur arm64-v8a**       | `com.google.android.webview` unter Android 14                                                                                 | **Google Play**. Installiere `com.android.webview` nie manuell. Android ignoriert es                                                                                                                                                                                                                                                                                                                                |
| Shelly Wall Display, Original (MT6580)            | armeabi-v7a             | **Unbekannt** (Android 7)                                                                                                     | [Offizielle ZIP-Datei von Shelly](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip) mit `com.google.android.webview` **119.0.6045.194** (unbestätigt). Spiele sie **vor** `2.8.x` ein oder installiere `2.8.x` anschließend erneut, damit das Zertifikat `ISRG Root X2` erhalten bleibt. Siehe [Shelly WebView](/de/hardware/panels/shelly/#webview)                     |
| Shelly Wall Display X2 (SC7731E)                  | armeabi-v7a             | **Unbekannt** (Android 8.1)                                                                                                   | Nicht nachgewiesen                                                                                                                                                                                                                                                                                                                                                                                                  |
| Shelly Wall Display X2i (RK3326-S)                | arm64-v8a               | Chromium **131.0.6778.200** mit Werksfirmware 2.5.4                                                                           | Vor 2.8.5 bleibt es bei **131**, nur der Hersteller kann es aktualisieren. Ab Firmware 2.8.5 kannst du das WebView in den Einstellungen selbst auswählen. Die verfügbaren WebView-Anbieter sind ungeprüft                                                                                                                                                                                                           |
| Shelly Wall Display X1i                           | arm64-v8a               | **Unbekannt** (Android 11)                                                                                                    | Nicht nachgewiesen                                                                                                                                                                                                                                                                                                                                                                                                  |
| Shelly Wall Display XL                            | arm64-v8a               | Google WebView **131.0.6778.105** (von einem Besitzer gemeldet)                                                               | Nicht nachgewiesen                                                                                                                                                                                                                                                                                                                                                                                                  |
| Smatek S9E (rk3566)                               | **arm64-v8a**           | Chromium **83.0.4103.120** mit Firmware 2024-07, **131.0.6778.200** mit Firmware 2025-12                                      | Nicht nachgewiesen                                                                                                                                                                                                                                                                                                                                                                                                  |
| Meta Portal Gen 1, Gen 2, Go, Plus Gen 2          | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`, Chromium **131.0.6778.39** beim 10-Zoll-Modell der 2. Generation mit Firmware 3051355900018050 | **Nur Updates von Meta**. Metas Updater installierte auf einem getesteten 10-Zoll-Gerät der 2. Generation WebView 16.0.1 (Chromium **138.0.7204.180**). Andere Modelle sind ungeprüft                                                                                                                                                                                                                               |
| Amazon Fire HD 10 (11. Gen., `KFTRWI`)            | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** unter Fire OS 7.3.3.1 (`PS7331.4494N`)                                        | **Nur über Amazon OTA oder den Appstore**. Installiere weder `com.android.webview` noch `com.google.android.webview` manuell                                                                                                                                                                                                                                                                                        |

Chromium 138 ist die letzte Hauptversion für Android 8 und 9 und erhält keine Sicherheitskorrekturen mehr. Die Android-Version allein sagt nicht aus, ob ein Panel ein neueres WebView akzeptiert. Steht in deiner Zeile **Nicht nachgewiesen**, kennen wir keinen funktionierenden Ersatz. Installiere daher keinen manuell.

Wenn dein Panel nicht aufgeführt ist, haben wir keinen bestätigten Ersatz.

<a id="provider-regimes"></a>

## Regeln für WebView-Anbieter

Android ignoriert ein WebView, das deine Firmware nicht akzeptiert, oder lehnt es ab. Installiere nur das Paket, das in der Zeile für dein Panel steht.

<a id="vendor-locked-panels"></a>

### Panels mit Herstellerbindung

Meta Portal und Fire HD 10 akzeptieren nur das WebView des jeweiligen Herstellers. Nur ein Herstellerupdate kann es ersetzen.

### Shelly Wall Display V2

Nutze bei V2-Panels (X1i, X2i, XL, U1 und D1) mit Firmware 2.8.5 oder neuer die WebView-Einstellungen der Firmware.

<a id="manual-fallback"></a>

## Manueller Ausweichweg

Befolge diese Schritte nur, wenn in der Tabelle **Manuell installieren** steht. Du brauchst einen Computer mit dem Android-Werkzeug `adb`. [Aktiviere das Debugging](/de/install/prepare-a-panel/) auf dem Panel, dann [installiere `adb` und stelle die Verbindung her](/de/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Manuell installieren und verifizieren

1. Lade den Build herunter, der in der Zeile für dein Panel verlinkt ist.

   Wenn du ein anderes **Android System WebView** wählst, muss es den Paketnamen **`com.android.webview`** haben. Seine ABI muss mit der Angabe in der Tabelle übereinstimmen und es muss mit demselben Schlüssel wie das installierte WebView signiert sein. Die 150-Builds benötigen Android 10 oder neuer.

   Cromite 147 blockiert die automatische Wiedergabe. Deshalb starten Kamerastreams in Home Assistant nicht von selbst.

2. Installiere den Build mit dem Namen der heruntergeladenen Datei:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: Das Panel akzeptiert diesen Build nicht. Brich hier ab. Der WebView-Wechsel mit Root-Rechten beim TPA10 ist kein allgemeines Verfahren für andere Panels.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: Die Datei hat die falsche ABI.

3. Prüfe in der Zeile `Current WebView package` das aktive WebView und seine Version:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Wenn das alte WebView noch aktiv ist, öffne **Entwickleroptionen → WebView-Implementierung**. Wenn dort mehrere WebViews aufgeführt sind, wähle das neue aus oder führe diesen Befehl aus:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
