---
title: Amazon Echo Show 5 (2. sukupolvi, vain LineageOS-raportti)
description: Yhden omistajan raportti vuoden 2021 Echo Show 5:stä, jossa on LineageOS 18.1. Panel Assistant ei ole varmistanut toimivuutta laitteella. Alkuperäistä Fire OS:ää ei tueta.
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Vain omistajan raportti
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
        notes: Omistajan mukaan sovellus toimi hyvin Generic-profiililla. Raportissa ei kuvata kojelaudan, kosketusohjauksen tai Home Assistant -yhteyden testausta.
    limitations:
      - Raportti koskee yhtä yhteisön LineageOS 18.1 -näköistiedostoa. Panel Assistantille ei ole tuettua asennustapaa alkuperäiseen Fire OS:ään.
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
        notes: Omistajan ilmoittama Androidin taustavalon säätöalue oli 10–255. Home Assistantista tehtävää himmennystä ei raportoitu erikseen.
      - behavior: light
        outcome: untested
        notes: Android ilmoittaa ympäristön valoanturin tulon. Ei ole varmistettu, reagoiko se todellisiin valaistuksen muutoksiin.
      - behavior: proximity
        outcome: untested
        notes: Raportissa ei mainita läheisyysanturia.
      - behavior: leds
        outcome: untested
        notes: Raportissa ei mainita LED-valoja.
      - behavior: relays
        outcome: untested
        notes: Raportissa ei mainita releitä.
    limitations:
      - Omistajan 12. heinäkuuta lähettämät diagnostiikkatiedot osoittivat, että alustava profiili tunnisti laitteen, kun profiili vielä toimitettiin sovelluksen mukana. Versiosta v0.9.5 alkaen luonnoksen on voinut tuoda käsin. Tämä raportti on luonnosta vanhempi.
      - Molemmat raportit ovat samalta omistajalta ja koskevat samaa vuoden 2021 toisen sukupolven laitetta ja samaa LineageOS-näköistiedostoa.
---

Yksi omistaja ilmoitti käyttäneensä ha-paneld-sovellusta vuoden 2021 Echo Show 5:ssä (2. sukupolvi, `cronos`), jossa oli LineageOS 18.1. Projekti ei ole vielä varmistanut toimivuutta laitteella. Alkuperäistä Fire OS:ää ei tueta. Raportti ei osoita yhteensopivuutta Kids-version tai minkään muun Echo Show -mallin kanssa.

Suosittelemme valitsemaan Home Assistant -kojelautaa varten toisen paneelin. Jos omistat jo tämän Echo-mallin, katso [yhteisöprofiilin ja osto-oppaan sivulta](/fi/reference/profiles/community/echo-show-5-gen2/) omistajan havainnot, profiililuonnoksen rajoitukset ja paremmin tuetut vaihtoehdot.
