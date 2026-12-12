---
title: Lenovo ThinkSmart View
description: Én eiers erfaringer med Home Assistant-dashbordet og resultater fra avgrensede tester av Lenovo ThinkSmart View med LineageOS 8.1.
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
        notes: Eieren rapporterte at alt fungerte bortsett fra å slå av skjermen. Betjening via berøring ble ikke bekreftet særskilt.
      - behavior: brightness
        outcome: works
        notes: Dimming fungerte etter at eieren ga tillatelse til å endre systeminnstillingene.
      - behavior: sleep-wake
        outcome: fails
        notes: Med Generic var dashbordet fortsatt synlig opplyst ved lysstyrke null. Denne fastvaren har ingen styring av baklyset for å slå av skjermen.
    limitations:
      - Enheten kjører et LineageOS 8.1-systembilde fra fellesskapet med root-tilgang, ikke Lenovos egen fastvare. Panel Assistant dekker ikke opplåsing eller installasjon av ny fastvare.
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
        notes: Med profilen fra fellesskapet kunne Home Assistant dimme panelet, slå skjermen helt av og vekke panelet igjen. Berøring vekker ikke panelet. Hver av de to volumknappene kan vekke panelet.
      - behavior: light
        outcome: untested
        notes: Android rapporterer en sensor for omgivelseslys. Det er ikke rapportert om den reagerer på faktiske endringer i lyset.
      - behavior: proximity
        outcome: untested
        notes: Android rapporterer en nærhetssensor. Det er ikke rapportert om den reagerer.
      - behavior: microphone
        outcome: untested
        notes: Mikrofonen er ikke verifisert på denne fastvaren og er slått av i profilen.
    limitations:
      - Rapporten dekker én eiers panel og fastvarebygg. Profilen må importeres og velges ikke automatisk.
      - Ikke angi PIN-kode, mønster eller passord for skjermlås på panelet. På et panel som er sikret med PIN-kode, mønster eller passord, dimmer skjermkommandoen bare skjermen. Panelet går ikke i hvilemodus.
---

ThinkSmart View ble solgt i utgaver for Microsoft Teams og Zoom. De har samme maskinvare, men ulik møteprogramvare, så denne siden dekker begge. Én eier rapporterer at de grunnleggende funksjonene i Home Assistant-dashbordet virker på en ThinkSmart View der den opprinnelige fastvaren er erstattet med LineageOS 8.1. For å slå av skjermen og vekke panelet igjen må du importere [profilen fra fellesskapet](/nb/reference/profiles/community/lenovo-thinksmart-view/). På profilsiden finner du fremgangsmåten for å aktivere den og hele grunnlaget for opplysningene. Eierrapportene viser egne resultater for hver betjeningsfunksjon og sensor. Opplysningene bygger på eierens erfaringer fra panelet, uten benktesting, og sier ingenting om Lenovos egen fastvare.
