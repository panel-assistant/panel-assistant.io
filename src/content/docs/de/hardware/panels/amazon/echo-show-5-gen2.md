---
title: Amazon Echo Show 5 (2. Generation, nur ein Besitzerbericht zu LineageOS)
description: Ein Besitzerbericht zu LineageOS 18.1 auf dem Echo Show 5 von 2021. Panel Assistant hat dies nicht an einem Gerät überprüft. Fire OS ab Werk wird nicht unterstützt.
vendor: Amazon
model: Echo Show 5 (2. Generation)
soc: MediaTek MT8163
screen: 5,5 Zoll 960×480
android: '11'
support: Nur Besitzerbericht
root: Kein Root auf Fire OS ab Werk; vom Besitzer installiertes LineageOS 18.1 userdebug bietet Debugging mit Root-Zugriff
webview_ships_with: 'AOSP System WebView auf LineageOS 18.1 (Android 11)'
webview_can_reach: 'Aktuelles Android 11 System WebView (com.android.webview oder com.google.android.webview, nur 32-Bit armeabi-v7a)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2. Generation, cronos), 5,5 Zoll 960×480, ein Besitzerbericht zu LineageOS 18.1'
covers:
  - name: Echo Show 5 (1st generation)
    note: Codename checkers, 5,5-Zoll-Display mit 960×480, MT8163, nur Firmwareanalyse von LineageOS 18.1 (nicht auf realer Hardware getestet)
  - name: Echo Show 8 (1st generation)
    note: Codename crown, 8,0-Zoll-Display mit 1280×800, MT8163, nur Firmwareanalyse von LineageOS 18.1 (nicht auf realer Hardware getestet)
  - name: Echo Spot (1st generation)
    note: Codename rook, rundes 2,5-Zoll-Display mit 480×480, TI OPT3001 nur für Umgebungslicht (kein Näherungssensor), kein Dienst für die Kameraabdeckung, MT8163, nur Firmwareanalyse von LineageOS 18.1 (nicht auf realer Hardware getestet)
ownerReports:
  - schemaVersion: 1
    id: android-28-generic
    source: https://github.com/panel-assistant/android/issues/28
    observed: '2026-07-10'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.0
      appBuild: '158'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: untested
        notes: Der Besitzer schrieb, dass die App mit dem Profil Generic gut lief. Der Bericht beschreibt keine Tests von Dashboard, Touchbedienung oder Verbindung zu Home Assistant.
    limitations:
      - Der Bericht betrifft ein einzelnes LineageOS-18.1-Image aus der Community. Panel Assistant bietet keinen unterstützten Installationsweg für Fire OS ab Werk.
  - schemaVersion: 1
    id: android-28-profile
    source: https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989
    observed: '2026-07-15'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.2-rc1
      appBuild: '200'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: echo-show-5-gen2
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: 'Der Besitzer gab für die Hintergrundbeleuchtung unter Android einen Wertebereich von 10 bis 255 an. Ob sich die Helligkeit über Home Assistant dimmen ließ, wurde nicht gesondert berichtet.'
      - behavior: light
        outcome: untested
        notes: 'Android meldet einen Eingang für das Umgebungslicht. Eine Reaktion auf tatsächliche Änderungen der Lichtverhältnisse wurde nicht bestätigt.'
      - behavior: proximity
        outcome: untested
        notes: 'Es wurde kein Näherungssensor gemeldet.'
      - behavior: leds
        outcome: untested
        notes: 'Es wurden keine LEDs gemeldet.'
      - behavior: relays
        outcome: untested
        notes: 'Es wurden keine Relais gemeldet.'
    limitations:
      - Die Diagnose des Besitzers vom 12. Juli zeigte, dass das Panel zum vorläufigen Profil passte, als dieses noch mitgeliefert wurde. Seit v0.9.5 ist der Profilentwurf für den manuellen Import verfügbar. Der Bericht stammt aus der Zeit vor diesem Entwurf.
      - Beide Berichte stammen vom selben Besitzer und betreffen dasselbe Gerät der zweiten Generation von 2021 und dasselbe LineageOS-Image.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Du möchtest ein Panel für Home Assistant kaufen? Wähle ein anderes aus dem [Panel-Ratgeber](/de/install/supported-panels/).

Wenn dein Echo [unten aufgeführt ist](#models) und bereits mit LineageOS 18.1 läuft, findest du die Einstellungsdatei in der [Anleitung zum Community-Profil](/de/reference/profiles/community/echo-show-5-gen2/). Die Schritte in der Anleitung gelten nur für den Echo Show 5 (2. Generation).

Die anderen drei Modelle benötigen Panel Assistant 1.1. Lade die [Datei für `checkers` und `crown`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) oder die [Datei für `rook`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml) herunter und [importiere sie](/de/reference/profiles/community/).

Fire OS, das auf einem Echo vorinstalliert ist, wird nicht unterstützt. Es bietet weder einen nutzbaren Entwicklermodus noch einen normalen Installationsweg für Android-Apps von Drittanbietern. Panel Assistant bietet keine Anleitung zum Entsperren des Bootloaders oder zum Ersetzen von Fire OS durch LineageOS.

<a id="what-has-been-tested"></a>

## Was wurde getestet?

[Ein Besitzer berichtete](https://github.com/panel-assistant/android/issues/28), dass die Panel-App (ha-paneld) auf einem Echo Show 5 (2. Generation, `cronos`) mit LineageOS 18.1 lief. Das Projekt hat dies noch nicht an einem Gerät bestätigt.

Die anderen drei Modelle wurden nicht auf realer Hardware getestet. Kids-Editionen sind nicht abgedeckt. Auch neuere Generationen wie der Echo Show 8 (2. Generation) oder der Echo Show 5 (3. Generation) sind nicht abgedeckt.

<a id="models"></a>

## Modelle

In Panel Assistant 1.1 prüfen die Community-Profile `ro.product.system.device` und die LineageOS-Buildidentität. Der ältere `cronos`-Entwurf für die Panel-App 1.0 prüft nicht auf LineageOS.

| Modell                      | `ro.product.system.device` | Display                | Analysiertes LineageOS-Image                 |
| --------------------------- | -------------------------- | ---------------------- | -------------------------------------------- |
| Echo Show 5 (1. Generation) | `checkers`                 | 5,5 Zoll 960×480       | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2. Generation) | `cronos`                   | 5,5 Zoll 960×480       | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1. Generation) | `crown`                    | 8,0 Zoll 1280×800      | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1. Generation)   | `rook`                     | 2,5 Zoll 480×480, rund | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Hardwaredetails

Diese Angaben stammen aus der Analyse der vier LineageOS-Images. Sie wurden nicht an einem realen Gerät überprüft.

- **Prozessor:** MediaTek MT8163, Android 11. Es laufen nur 32-Bit-Apps für `armeabi-v7a`.
- **WebView:** `com.android.webview` oder `com.google.android.webview`.
- **Display ausschalten:** Die Profile in Version 1.1 verwenden standardmäßig `brightness-zero`. So soll das Aufwecken per Berührung möglich bleiben, bis Testergebnisse am Gerät vorliegen. Ob das Aufwecken per Berührung funktioniert, ist unbestätigt. Auch ist unklar, ob nach `accessibility-lock` eine Berührung zum Aufwecken genügt oder eine Lautstärketaste nötig ist.
- **Touchbedienung:** Auf `checkers`, `cronos` und `rook` deklariert `goodix-ts.idc` kein `touch.wake = 1`. Der Touchcontroller von `crown` ist nicht bestätigt.
- **Root:** Die Profile in Version 1.1 laufen ohne Root. Die App hat daher keinen Root-Zugriff. Aktiviere den Android-Dienst `AccessibilityService` für Tippen aus der Ferne, Screenshots und die Steuerung der Navigationsleiste. `/system/bin/adb_root` dient nur zum ADB-Debugging.
- **Dashboard-Größe:** `community-cronos-lineageos18.yaml` setzt `dashboard_zoom: 85`. Auf den Echo Show 8 passen Standard-Dashboards bei 100 %. Der Echo Spot benötigt ein Layout mit einer Glance- oder Uhrkarte.
- **Kameraabdeckung:** Auf `checkers`, `cronos` und `crown` liest Panel Assistant den physischen Schalter nur aus. Der Echo Spot hat keinen Dienst für die Kameraabdeckung.
- **Kamera und Mikrofon:** Bei allen vier Modellen unbestätigt.
- **Sensoren von Echo Show 5 und 8 (reale Messwerte ungeprüft):** Die Images stellen Sensoren für Umgebungslicht und Näherung bereit (`JSA1214`). Der Besitzerbericht zum Echo Show 5 (2. Generation) führt keinen Näherungssensor auf.
- **Sensoren des Echo Spot (reale Messwerte ungeprüft):** Ein `OPT3001`-Lichtsensor und kein optischer Näherungssensor.
- **Tasten und Audio:** Lautstärketasten, Mikrofon-Stummschalttaste und standardmäßige Android-Audiofunktionen.
- **Nicht verbaut:** Relais, Ethernet, PoE, Zigbee und Thread.
