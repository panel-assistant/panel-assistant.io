---
title: Amazon Echo Show 5 (2. generation, kun ejerrapport om LineageOS)
description: Én ejerrapport om LineageOS 18.1 på Echo Show 5 fra 2021. Panel Assistant har ikke bekræftet det på en enhed, og fabriksudgaven af Fire OS understøttes ikke.
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Kun ejerrapport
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
        notes: Ejeren skrev, at appen fungerede godt med profilen Generic. Rapporten beskriver ingen test af betjeningspanelet, berøringsstyringen eller forbindelsen til Home Assistant.
    limitations:
      - Rapporten dækker ét LineageOS 18.1-systemimage fra fællesskabet. Panel Assistant har ingen understøttet installationsmetode til fabriksudgaven af Fire OS.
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
        notes: Ejeren angav, at bagbelysningen i Android havde et interval fra 10 til 255. Dæmpning fra Home Assistant blev ikke rapporteret særskilt.
      - behavior: light
        outcome: untested
        notes: Android registrerer en kilde til måling af omgivelseslys. Det blev ikke fastslået, om den reagerede på faktiske ændringer i lyset.
      - behavior: proximity
        outcome: untested
        notes: Der blev ikke rapporteret nogen nærhedssensor.
      - behavior: leds
        outcome: untested
        notes: Der blev ikke rapporteret nogen LED'er.
      - behavior: relays
        outcome: untested
        notes: Der blev ikke rapporteret nogen relæer.
    limitations:
      - Ejerens diagnoserapport fra 12. juli viste, at panelet matchede den foreløbige profil, mens den fulgte med appen. Siden v0.9.5 har profiludkastet kunnet importeres manuelt. Rapporten stammer fra før dette udkast.
      - Begge rapporter kom fra samme ejer og gjaldt samme enhed af anden generation fra 2021 med samme LineageOS-systemimage.
---

En ejer rapporterede, at ha-paneld kørte på en Echo Show 5 (2. generation, 2021, `cronos`) med LineageOS 18.1. Projektet har endnu ikke bekræftet det på en enhed. Fabriksudgaven af Fire OS understøttes ikke, og rapporten bekræfter ingen understøttelse af Kids-udgaven eller andre Echo Show-modeller.

Vi anbefaler at vælge et andet panel som betjeningspanel til Home Assistant. Hvis du allerede har denne Echo, beskriver [fællesskabets profil og købsguide](/da/reference/profiles/community/echo-show-5-gen2/) ejerens observationer, profiludkastets begrænsninger og alternativer med bedre understøttelse.
