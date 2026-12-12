---
title: Amazon Echo Show 5 (2. generasjon, kun eierrapport om LineageOS)
description: Én eierrapport om LineageOS 18.1 på Echo Show 5 fra 2021. Panel Assistant har ikke bekreftet dette på en enhet, og Fire OS slik det leveres fra fabrikken, støttes ikke.
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Kun eierrapport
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
        outcome: untested
        notes: Eieren oppga at appen fungerte godt med Generic-profilen. Rapporten beskriver ingen test av dashbordet, berøringsstyringen eller tilkoblingen til Home Assistant.
    limitations:
      - Rapporten gjelder ett LineageOS 18.1-systembilde fra fellesskapet. Panel Assistant har ingen støttet installasjonsmåte for Fire OS slik det leveres fra fabrikken.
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
        notes: Eieren oppga at bakgrunnsbelysningen i Android har et verdiområde fra 10 til 255. Rapporten sier ikke særskilt om dimming fra Home Assistant fungerte.
      - behavior: light
        outcome: untested
        notes: Android rapporterer en inngang for omgivelseslys. Det er ikke fastslått om den reagerer på faktiske lysendringer.
      - behavior: proximity
        outcome: untested
        notes: Rapporten nevner ingen nærhetssensor.
      - behavior: leds
        outcome: untested
        notes: Rapporten nevner ingen lysdioder.
      - behavior: relays
        outcome: untested
        notes: Rapporten nevner ingen releer.
    limitations:
      - Eierens diagnostikkrapport fra 12. juli viste at den foreløpige profilen gjenkjente enheten mens profilen fulgte med appen. Siden v0.9.5 har utkastet vært tilgjengelig for manuell import. Rapporten ble skrevet før det utkastet forelå.
      - Begge rapportene gjelder samme eier, samme enhet fra 2021 av 2. generasjon og samme LineageOS-systembilde.
---

Én eier rapporterte at ha-paneld kjørte på en Echo Show 5 (2. generasjon, 2021, `cronos`) med LineageOS 18.1. Prosjektet har ennå ikke bekreftet dette på en enhet. Fire OS slik det leveres fra fabrikken, støttes ikke, og rapporten gir ingen bekreftelse for Kids-utgaven eller andre Echo Show-modeller.

Vi anbefaler å velge et annet panel til Home Assistant-dashbordet. Har du allerede denne Echo-modellen, kan du lese [fellesskapsprofilen og kjøpsveiledningen](/nb/reference/profiles/community/echo-show-5-gen2/) for å se hva eieren rapporterte, hvilke begrensninger profilutkastet har, og hvilke alternativer som har bedre støtte.
