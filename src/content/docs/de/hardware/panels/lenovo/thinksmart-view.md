---
title: Lenovo ThinkSmart View
description: Was laut einem Besitzer auf einem Lenovo ThinkSmart View mit LineageOS 15.1 (Android 8.1) funktioniert und welche Hardware verbaut ist.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 Zoll 1280×800
android: '8.1'
support: Von der Community getestet
root: Kein Root auf Lenovo-Firmware ab Werk (Teams- oder Zoom-Edition); vom Besitzer installiertes LineageOS 15.1 userdebug bietet Root und Netzwerk-ADB
webview_ships_with: 'Veraltetes AOSP System WebView auf LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Chromium 138 als Obergrenze auf Android 8.1 (com.android.webview, nur 32-Bit armeabi-v7a)'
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
        notes: Der Besitzer berichtete, dass alles bis auf das Ausschalten des Bildschirms funktionierte. Die Touch-Bedienung wurde nicht separat bestätigt.
      - behavior: brightness
        outcome: works
        notes: Das Dimmen funktionierte nach Erteilung der Berechtigung zum Ändern von Systemeinstellungen.
      - behavior: sleep-wake
        outcome: fails
        notes: Mit dem Profil Generic blieb das Dashboard auch bei einer Helligkeit von null sichtbar beleuchtet. Diese Firmware bietet keine Steuerung der Hintergrundbeleuchtung, mit der sich das Display ausschalten lässt.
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
        notes: Mit dem Community-Profil konnte Home Assistant das Panel dimmen, den Bildschirm ganz ausschalten und das Panel wieder aufwecken. Eine Berührung weckt es nicht auf. Mit jeder der beiden Lautstärketasten lässt es sich aufwecken.
      - behavior: light
        outcome: untested
        notes: Android meldet einen Umgebungslichtsensor. Eine Reaktion auf tatsächliche Lichtänderungen wurde nicht berichtet.
      - behavior: proximity
        outcome: untested
        notes: Android meldet einen Näherungssensor. Eine Reaktion wurde nicht berichtet.
      - behavior: microphone
        outcome: untested
        notes: Auf dieser Firmware wurde die Funktion nicht bestätigt. Das Profil gibt kein Mikrofon an. Daher bietet die Panel-App ab Version 1.0 den Sprachassistenten nur an, wenn Android ein integriertes Mikrofon meldet. Vor dem Zuhören prüft die App, ob das Mikrofon Ton aufnimmt.
    limitations:
      - Die Ergebnisse betreffen das Panel und den Firmwarebuild eines einzelnen Besitzers. Das Profil ist nur per Import verfügbar und wird nicht automatisch ausgewählt.
      - Richte auf dem Panel keine PIN, kein Muster und kein Passwort ein. Bei einem gesicherten Panel dimmt die Funktion zum Ausschalten des Bildschirms die Anzeige, ohne das Panel in den Ruhezustand zu versetzen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Bevor du Panel Assistant nutzen kannst, musst du die Software von Lenovo durch LineageOS 15.1 (Android 8.1) ersetzen. Die Firmware ab Werk wird weder bei der Teams- noch bei der Zoom-Edition unterstützt. Panel Assistant bietet keine Anleitung zum Entsperren oder erneuten Flashen des Geräts.

[Ein Besitzer berichtet](https://github.com/panel-assistant/android/issues/130), dass die grundlegenden Dashboard-Funktionen unter LineageOS 15.1 funktionieren.

1. Richte keine PIN, kein Muster und kein Passwort ein. Andernfalls wird das Panel nur gedimmt, wenn es sich ausschalten soll.
2. Erteile der Panel-App die [Berechtigung **Systemeinstellungen ändern**](/de/home-assistant/repairs/#panel-permissions), damit sie den Bildschirm dimmen kann.
3. [Importiere und aktiviere das Community-Profil](/de/reference/profiles/community/lenovo-thinksmart-view/#first-activation), damit sich der Bildschirm ganz ausschalten lässt. Wenn du nur die Helligkeit auf null stellst, bleibt er beleuchtet.
4. Schalte **Bildschirm** in Home Assistant aus oder ein. Eine Berührung weckt das Panel nicht auf. Mit jeder der beiden Lautstärketasten kannst du es aufwecken.

<a id="community-profile-version"></a>

## Version des Community-Profils

Das Community-Profil liegt in der Revision `0.4.1` vor. Es benötigt die Panel-App ab Version 1.1.0-rc1. Es passt nur zu LineageOS-Builds, die `ro.lineage.device=starfire` melden.

Um deinen Build zu prüfen, führe `adb shell getprop ro.lineage.device` aus.

Die frühere Revision `0.3.0` prüft nicht auf LineageOS. Wenn du sie importiert hast, bleibt sie nach einem App-Update aktiv, bis du die neuere Datei importierst und aktivierst.

<a id="stock-firmware-limits"></a>

## Grenzen der Firmware ab Werk

Die Firmware ab Werk ist auf die jeweilige Konferenz-App beschränkt (Microsoft Teams bei der Teams-Edition oder Zoom bei der Zoom-Edition). Android-Apps lassen sich nicht auf normalem Weg installieren.

<a id="hardware-details"></a>

## Hardwaredetails

Diese Angaben stammen aus den Besitzerberichten oben und aus der Analyse des LineageOS-Images `lenovo-thinksmart-view-lineage-15.1-20240531`. Was in diesen Berichten nicht als funktionierend angegeben ist, gilt als unbestätigt.

- **Modell:** `CD-18781Y`. Die Teams- und die Zoom-Edition haben dieselbe Hardware.
- **Prozessor:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Er führt nur 32-Bit-Apps für `armeabi-v7a` aus.
- **WebView:** Android 8.1 (API 27) akzeptiert nur `com.android.webview` bis einschließlich Chromium 138.
- **Bildschirm:** Kapazitiver 8,0-Zoll-Touchscreen mit 1280×800 Pixeln. Das Profil schaltet ihn mit `KEYCODE_SLEEP` aus.
- **Sensoren:** Umgebungslicht, Nähe und Bewegung des Panels selbst. Kein Besitzerbericht bestätigt, dass die Sensoren Live-Messwerte liefern.
- **Kamera:** 5-MP-Frontkamera mit verschiebbarer Abdeckung.
- **Audio:** Zwei Mikrofone mit Hardware-Stummschalter und ein 10-W-Lautsprecher. Kein Besitzerbericht bestätigt, dass die Kamera oder die Mikrofone funktionieren.
- **Nicht verfügbar:** Integrierte Relais sowie Zigbee- oder Thread-Funkmodule.
