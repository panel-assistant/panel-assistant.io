---
title: Lenovo ThinkSmart View
description: Von einem Besitzer gemeldete Dashboard-Kompatibilität und begrenzte Testergebnisse für das Lenovo ThinkSmart View mit LineageOS 15.1 (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 Zoll 1280×800
root: Kein Root auf Lenovo-Firmware ab Werk (Teams- oder Zoom-Edition); vom Besitzer installiertes LineageOS 15.1 userdebug bietet Root und Netzwerk-ADB
webview_ships_with: 'Veraltetes AOSP System WebView auf LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Chromium 138 als Obergrenze auf Android 8.1 (com.android.webview, nur 32-Bit armeabi-v7a)'
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
requires_custom_os: true
evidence: []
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
        notes: Der Besitzer berichtete, dass alles bis auf das Ausschalten des Bildschirms funktionierte. Die Touch-Bedienung wurde nicht separat bestätigt.
      - behavior: brightness
        outcome: works
        notes: Das Dimmen funktionierte nach Erteilung der Berechtigung zum Ändern von Systemeinstellungen.
      - behavior: sleep-wake
        outcome: fails
        notes: Mit Generic blieb das Dashboard bei Helligkeit null sichtbar beleuchtet. Diese Firmware bietet keine Steuerung der Hintergrundbeleuchtung, mit der sich das Display ausschalten lässt.
    limitations:
      - Auf dem Panel läuft ein Image mit LineageOS 15.1 (Android 8.1) aus der Community mit Root-Zugriff, keine Firmware von Lenovo. Das Entsperren und erneute Flashen werden von Panel Assistant nicht abgedeckt.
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
        notes: Mit dem Community-Profil konnte Home Assistant das Panel dimmen, den Bildschirm ganz ausschalten und das Panel wieder aufwecken. Eine Berührung weckt es nicht auf. Beide Lautstärketasten können es jeweils aufwecken.
      - behavior: light
        outcome: untested
        notes: Android meldet einen Umgebungslichtsensor. Eine Reaktion auf tatsächliche Lichtänderungen wurde nicht berichtet.
      - behavior: proximity
        outcome: untested
        notes: Android meldet einen Näherungssensor. Eine Reaktion wurde nicht berichtet.
      - behavior: microphone
        outcome: untested
        notes: Auf dieser Firmware wurde die Funktion nicht bestätigt. Das Profil lässt das Mikrofon deaktiviert.
    limitations:
      - Die Ergebnisse betreffen das Panel und den Firmwarebuild eines einzelnen Besitzers. Das Profil ist nur per Import verfügbar und wird nicht automatisch ausgewählt.
      - Richte auf dem Panel keine PIN, kein Muster und kein Passwort ein. Bei einem gesicherten Panel dimmt die Funktion zum Ausschalten des Bildschirms die Anzeige, ohne das Panel in den Ruhezustand zu versetzen.
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

Das ThinkSmart View wurde als Microsoft Teams- und als Zoom-Edition verkauft. Beide nutzen dieselbe Hardware mit unterschiedlicher Konferenzsoftware, daher gilt diese Seite für beide. Ein Besitzer meldete grundlegende Dashboard-Kompatibilität auf einem ThinkSmart View, das er mit LineageOS 15.1 (Android 8.1) neu geflasht hatte. Zum Ausschalten des Bildschirms und zum Aufwecken wird das nur per Import verfügbare [Community-Profil](/de/reference/profiles/community/lenovo-thinksmart-view/) benötigt. Auf seiner Seite stehen die Schritte zur Aktivierung und die vollständigen Nachweise. Die Besitzerberichte führen die Ergebnisse für einzelne Bedienelemente und Sensoren getrennt auf. Die Angaben beruhen weder auf einer Prüfung am Prüfstand noch treffen sie eine Aussage über die Firmware von Lenovo.

## Grenzen der Firmware ab Werk

Die Lenovo-ThinkSmart-View-Firmware ab Werk ist auf den jeweiligen Konferenzclient festgelegt (Microsoft Teams bei der Teams-Edition oder Zoom bei der Zoom-Edition) und bietet keinen normalen Android-Installationsweg. Die Firmware ab Werk wird bei beiden Editionen nicht unterstützt. Panel Assistant stellt keine Anleitungen zum Entsperren des Bootloaders, Flashen oder Installieren eines anderen Betriebssystems bereit. Profilrevision `0.4.0` (für die Panel-App ab 1.1.0) ergänzt die Prüfung `ro.lineage.device=starfire`, sodass Lenovo-Firmware ab Werk niemals passt (der verlinkte `0.3.0`-Entwurf auf `main` prüft Modell und Gerät ohne diese LineageOS-Bedingung).

## Modelle und Board-Identität

- **Verkaufsnamen und Modell-ID:** Lenovo ThinkSmart View (`CD-18781Y`, als Microsoft-Teams- und Zoom-Edition verkauft).
- **LineageOS-Board-Identität:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Analysierte Community-Firmware:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Hardwarereferenz für vom Besitzer vorbereitete Geräte

Die folgenden Hardwareangaben stammen aus der statischen Analyse des LineageOS-15.1-Images aus der Community zusammen mit dem einzelnen Besitzerbericht oben. Punkte, die in den Besitzerberichten nicht als funktionierend markiert sind, wurden nicht auf realer Hardware überprüft.

- **SoC und ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, SELinux im Modus permissive), **ausschließlich 32-Bit-Userspace mit `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a`; `abilist64` ist leer). 64-Bit-Binärdateien (`arm64-v8a`) können nicht ausgeführt werden.
- **WebView-Laufzeitobergrenze:** Die Framework-Konfiguration von Android 8.1 erlaubt nur `com.android.webview` (`com.google.android.webview` wird von der System-Allowlist abgelehnt), mit Chromium 138 als Obergrenze auf API 27.
- **Display, Hintergrundbeleuchtung und Ausschalten:** Kapazitiver Goodix-Touchscreen (`gt9xx-i2c@14`), 8,0 Zoll mit 1280×800 (`ro.sf.lcd_density=260`). Die Helligkeit nutzt den Standardwert `Settings.System.screen_brightness` (`0`–`255`) mit **Systemeinstellungen ändern**. Da Android-Helligkeit null noch sichtbar leuchtet, nutzt echtes Ausschalten `KEYCODE_SLEEP` über den `keyevent`-Weg des Community-Profils. Berührung weckt es lokal nicht auf, eine physische Lautstärketaste dagegen schon. Lege keine PIN, kein Muster und kein Passwort für die Bildschirmsperre fest.
- **Sensoren:** Umgebungslicht-, Näherungs- und IMU-Sensoren sind über Android `SensorManager` verfügbar (`sensors.qcom` und `/sys/devices/iio:device*`), reale Messwerte sind jedoch in den Besitzerberichten nicht charakterisiert.
- **Tasten, Kamera und Audio:** Physische Tasten nutzen Standard-Tastenlayouts (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); 5-MP-Frontkamera mit physischem Sichtschutzschieber über Android `Camera2`; Doppelmikrofon mit Hardware-Stummschalter und 10-W-Lautsprecher über die Standard-Audio-APIs von Android (Kamera- und Mikrofonaufnahme bleiben auf dem Community-Build ungeprüft).
- **Temperatur und Debugging:** Standardmäßige Linux-Temperaturzonen unter `/sys/class/thermal/thermal_zone*/temp` (Milligrad Celsius); LineageOS 15.1 bietet Netzwerk-ADB (`service.adb.tcp.port=5555`), wenn der Besitzer es in den Entwickleroptionen aktiviert.
- **Nicht verfügbar:** Installation auf dem Betriebssystem ab Werk, Ausführung von 64-Bit-Code (`arm64-v8a`), integrierte Relais sowie Zigbee- oder Thread-Funkhardware.
