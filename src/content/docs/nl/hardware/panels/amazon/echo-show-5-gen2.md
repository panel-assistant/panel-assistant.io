---
title: 'Amazon Echo Show 5 (2e generatie)'
description: 'Door een eigenaar gemelde dashboardcompatibiliteit en resultaten van beperkte tests voor de Echo Show 5 uit 2021 waarop LineageOS 18.1 is geflasht.'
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
        notes: 'De eigenaar meldde dat de app goed werkte met het profiel Generic. De aanraakbediening is niet afzonderlijk vastgesteld.'
    limitations:
      - 'Het apparaat draait een community-image van LineageOS 18.1 in plaats van Amazons Fire OS. De paneelapp kan niet draaien onder het meegeleverde Fire OS. Ontgrendelen en opnieuw flashen vallen buiten de reikwijdte van Panel Assistant.'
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
        notes: 'De eigenaar meldde voor de achtergrondverlichting in Android een bereik van 10 tot 255. Of dimmen vanuit Home Assistant werkte, is niet afzonderlijk gemeld.'
      - behavior: light
        outcome: untested
        notes: 'Android meldt een ingang voor omgevingslicht. Er is niet vastgesteld of deze op werkelijke veranderingen in het licht reageert.'
      - behavior: proximity
        outcome: not-fitted
        notes: 'Er is geen nabijheidssensor gemeld.'
      - behavior: leds
        outcome: not-fitted
        notes: 'Er zijn geen leds gemeld.'
      - behavior: relays
        outcome: not-fitted
        notes: 'Er zijn geen relais gemeld.'
    limitations:
      - 'Dit paneel kwam overeen met het profiel toen dat nog was ingebouwd. Daarna is het profiel verplaatst naar de communitycatalogus, waar het alleen handmatig kan worden geïmporteerd. Het wordt niet automatisch geselecteerd.'
      - 'Dit geldt alleen voor de tweede generatie uit 2021, met codenaam cronos. Het zegt niets over de eerste of derde generatie van de Echo Show 5 of over welke Echo Show 8 dan ook.'
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

De Echo Show 5 Kids (2e generatie) is hetzelfde apparaat uit 2021, verkocht met een hoes voor kinderen en een abonnement. Deze pagina geldt daarom ook voor die uitvoering. Eén eigenaar meldde dat het dashboard in de basis werkte op een Echo Show 5 uit 2021 waarop LineageOS 18.1 was geflasht. Dat geldt niet voor andere Echo Show-modellen of voor Fire OS van Amazon. Op de pagina over het [communityprofiel](/nl/reference/profiles/community/echo-show-5-gen2/), dat alleen handmatig kan worden geïmporteerd, staan alle bevindingen. De eigenaarsrapporten vermelden afzonderlijke resultaten voor de bedieningselementen en sensoren. Dit is geen inspectie op een testbank.
