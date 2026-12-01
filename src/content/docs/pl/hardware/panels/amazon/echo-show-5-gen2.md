---
title: 'Amazon Echo Show 5 (2. generacja)'
description: 'Zgłoszona przez właściciela zgodność pulpitu i wyniki testów o ograniczonym zakresie dla Echo Show 5 z 2021 roku po wgraniu LineageOS 18.1.'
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
        notes: 'Właściciel zgłosił, że aplikacja działała dobrze z profilem Generic. Działania obsługi dotykowej nie potwierdzono osobno.'
    limitations:
      - 'Urządzenie działa na społecznościowym obrazie LineageOS 18.1 zamiast systemu Fire OS firmy Amazon. Fabryczny Fire OS nie może uruchomić aplikacji panelu. Panel Assistant nie obejmuje odblokowywania urządzenia ani wgrywania innego systemu.'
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
        notes: 'Właściciel podał, że zakres regulacji podświetlenia w Androidzie wynosi od 10 do 255. Nie zgłosił osobnego wyniku regulacji jasności z Home Assistant.'
      - behavior: light
        outcome: untested
        notes: 'Android zgłasza wejście danych o oświetleniu otoczenia. Nie ustalono, czy reaguje ono na rzeczywiste zmiany oświetlenia.'
      - behavior: proximity
        outcome: not-fitted
        notes: 'Nie zgłoszono czujnika zbliżeniowego.'
      - behavior: leds
        outcome: not-fitted
        notes: 'Nie zgłoszono żadnych diod LED.'
      - behavior: relays
        outcome: not-fitted
        notes: 'Nie zgłoszono żadnych przekaźników.'
    limitations:
      - 'Panel został dopasowany do profilu, gdy profil był jeszcze wbudowany w aplikację, przed przeniesieniem go do katalogu profili społecznościowych dostępnych wyłącznie przez ręczny import. Profil nie jest wybierany automatycznie.'
      - 'Informacje dotyczą wyłącznie drugiej generacji z 2021 roku (nazwa kodowa cronos). Nie mówią nic o Echo Show 5 pierwszej ani trzeciej generacji ani o żadnym Echo Show 8.'
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

Echo Show 5 Kids (2. generacja) to to samo urządzenie z 2021 roku sprzedawane z etui dla dzieci i subskrypcją. Ta strona obejmuje również tę wersję. Jeden właściciel zgłosił podstawową zgodność pulpitu na Echo Show 5 z 2021 roku po wgraniu LineageOS 18.1. Wynik nie dotyczy innych modeli Echo Show ani systemu Fire OS firmy Amazon. Pełny zestaw danych i obserwacji znajduje się na stronie [profilu społecznościowego](/pl/reference/profiles/community/echo-show-5-gen2/), który wymaga ręcznego importu. Raporty właścicieli zawierają osobne wyniki dla poszczególnych funkcji sterowania i czujników. Nie jest to inspekcja sprzętu na stanowisku testowym.
