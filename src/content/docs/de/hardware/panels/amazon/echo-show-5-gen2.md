---
title: 'Amazon Echo Show 5 (2. Generation)'
description: 'Bericht eines Besitzers zur Dashboard-Kompatibilität und zu einzelnen Testergebnissen für den Echo Show 5 von 2021 mit neu aufgespieltem LineageOS 18.1.'
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Community-tested
sold_as:
  - brand: Amazon
    name: 'Echo Show 5 Kids (2nd generation)'
evidence: []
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
        outcome: works
        notes: 'Der Besitzer berichtete, dass die App mit dem Profil Generic gut funktionierte. Die Touchbedienung wurde nicht gesondert bestätigt.'
    limitations:
      - 'Auf dem Gerät läuft ein Community-Image mit LineageOS 18.1 anstelle von Amazons Fire OS. Unter dem vorinstallierten Fire OS läuft die Panel-App nicht. Das Entsperren und erneute Flashen fallen nicht in den Aufgabenbereich von Panel Assistant.'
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
      level: community
      id: community.cronos-lineageos18
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: 'Der Besitzer gab für die Hintergrundbeleuchtung unter Android einen Wertebereich von 10 bis 255 an. Ob sich die Helligkeit über Home Assistant dimmen ließ, wurde nicht gesondert berichtet.'
      - behavior: light
        outcome: untested
        notes: 'Android meldet einen Eingang für das Umgebungslicht. Eine Reaktion auf tatsächliche Änderungen der Lichtverhältnisse wurde nicht bestätigt.'
      - behavior: proximity
        outcome: not-fitted
        notes: 'Es wurde kein Näherungssensor gemeldet.'
      - behavior: leds
        outcome: not-fitted
        notes: 'Es wurden keine LEDs gemeldet.'
      - behavior: relays
        outcome: not-fitted
        notes: 'Es wurden keine Relais gemeldet.'
    limitations:
      - 'Beim Abgleich wurde dieses Panel dem damals integrierten Profil zugeordnet. Inzwischen ist das Profil nur noch per manuellem Import aus dem Community-Katalog verfügbar. Es wird nicht automatisch ausgewählt.'
      - 'Die Angaben gelten nur für die zweite Generation von 2021 mit dem Codenamen cronos. Sie sagen nichts über die erste oder dritte Generation des Echo Show 5 oder über irgendein Modell des Echo Show 8 aus.'
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

Der Echo Show 5 Kids (2. Generation) ist dasselbe Gerät von 2021 und wird mit einer Kinderhülle und einem Abonnement verkauft. Daher gilt diese Seite auch für ihn. Ein Besitzer meldete grundlegende Dashboard-Kompatibilität für einen Echo Show 5 von 2021 mit neu aufgespieltem LineageOS 18.1. Die Angaben gelten weder für andere Echo-Show-Modelle noch für Amazons Fire OS. Auf der Seite zum [Community-Profil](/de/reference/profiles/community/echo-show-5-gen2/), das nur manuell importiert werden kann, sind alle Nachweise dokumentiert. Die Besitzerberichte führen einzelne Bedienelemente und Sensoren mit eigenen Ergebnissen auf. Eine Untersuchung am Prüfstand liegt hier nicht vor.
