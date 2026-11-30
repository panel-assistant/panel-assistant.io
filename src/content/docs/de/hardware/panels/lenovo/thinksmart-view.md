---
title: Lenovo ThinkSmart View
description: Von einem Besitzer gemeldete Dashboard-Kompatibilität und begrenzte Testergebnisse für das Lenovo ThinkSmart View mit LineageOS 8.1.
vendor: Lenovo
model: ThinkSmart View
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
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
      - Auf dem Panel läuft ein Image mit LineageOS 8.1 aus der Community mit Root-Zugriff, keine Firmware von Lenovo. Das Entsperren und erneute Flashen werden von Panel Assistant nicht abgedeckt.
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

Das ThinkSmart View wurde als Microsoft Teams- und als Zoom-Edition verkauft. Beide nutzen dieselbe Hardware mit unterschiedlicher Konferenzsoftware, daher gilt diese Seite für beide. Ein Besitzer meldete grundlegende Dashboard-Kompatibilität auf einem ThinkSmart View, das er mit LineageOS 8.1 neu geflasht hatte. Zum Ausschalten des Bildschirms und zum Aufwecken wird das nur per Import verfügbare [Community-Profil](/de/reference/profiles/community/lenovo-thinksmart-view/) benötigt. Auf seiner Seite stehen die Schritte zur Aktivierung und die vollständigen Nachweise. Die Besitzerberichte führen die Ergebnisse für einzelne Bedienelemente und Sensoren getrennt auf. Die Angaben beruhen weder auf einer Prüfung am Prüfstand noch treffen sie eine Aussage über die Firmware von Lenovo.
