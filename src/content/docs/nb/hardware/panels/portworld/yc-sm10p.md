---
title: Portworld YC-SM10P
description: Én eiers erfaringer med Home Assistant-dashbordet og resultater fra avgrensede tester av Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566. 2026-utgaven med Android 14 har RK3576
android: '11'
screen: 10,1 tommer, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Noen selgere oppgir modellen under navnet Sunworld'
support: Community-tested
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-138-generic
    source: https://github.com/panel-assistant/android/issues/138
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.6
      appBuild: '527'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Eieren rapporterte at dashbordet fungerte godt med den innebygde visningen og profilen Generic. Betjening via berøring ble ikke bekreftet særskilt.
    limitations:
      - Dashbordrapporten er fra før testene med profilen fra fellesskapet. Se oppfølgingsrapporten for korrigerte opplysninger om sensorene.
  - schemaVersion: 1
    id: android-138-corrected-hardware
    source: https://github.com/panel-assistant/android/issues/138#issuecomment-5570358840
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.7-rc3
      appBuild: '707'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.yc-sm10p
      revision: unknown
    results:
      - behavior: brightness
        outcome: works
        notes: Styring av lysstyrken fungerte etter at tillatelsen WRITE_SETTINGS ble gitt.
      - behavior: sleep-wake
        outcome: works
        notes: Under hvile og vekking observerte eieren verdiene 4 / 0 for strømtilstanden til baklyset og 0 / 120 for lysstyrken.
      - behavior: light
        outcome: fails
        notes: 'Rettelse: Sensoren som først ble meldt å virke, reagerte ikke. En loggmelding om at sensorene hadde startet, bekreftet ingen måleverdi.'
      - behavior: proximity
        outcome: fails
        notes: 'Rettelse: Den oppgitte sensoren reagerte ikke. Den opprinnelige meldingen om at den fungerte, ble trukket tilbake.'
      - behavior: buttons
        outcome: not-fitted
        notes: Det er ikke rapportert om fysiske knapper.
      - behavior: leds
        outcome: not-fitted
        notes: Det er ikke rapportert om LED-er.
      - behavior: relays
        outcome: not-fitted
        notes: Det er ikke rapportert om releer.
    limitations:
      - Den aktive profilen fra fellesskapet var versjon 0.1.1. Den nøyaktige revisjonshashen er ukjent.
      - Direkte bruk av su fungerte. Det var fortsatt uavklart om roothjelperen kunne beholdes.
      - Dashbordkompatibilitet var tidligere rapportert på Generic og ble ikke bekreftet særskilt med denne profilen i oppfølgingsrapporten.
---

En eier rapporterer at de grunnleggende funksjonene i Home Assistant-dashbordet virker med profilen Generic. Resultatene for hver betjeningsfunksjon og sensor er oppgitt hver for seg. Resultatene bygger på eierens erfaringer, uten benktesting, og sier ikke hvordan panelet fungerer med andre fastvareversjoner.

<a id="published-specifications"></a>

## Publiserte spesifikasjoner

Annonser på AliExpress oppgir en skjerm på 10,1 tommer med 1280 × 800 piksler. To utgaver selges med samme modellnavn. Én annonse beskriver en Rockchip RK3566 med Android 11. Eierrapportene ovenfor gjelder denne utgaven. En annen annonse beskriver en 2026-utgave med RK3576, Android 14, 4 GB RAM, IPS-skjerm og RJ45, RS485 og USB Type-C. En tredje annonse selger panelet som Sunworld YC-SM10P.

Opplysningene er fra selgernes annonser i november 2026 og bygger ikke på målinger. Merkefeltet i en annonse viser ikke hvem selgeren er. [Annonse for RK3566](https://www.aliexpress.com/item/1005011952795896.html), [annonse for RK3576](https://www.aliexpress.com/item/1005012371267912.html), [annonse med Sunworld-navnet](https://www.aliexpress.com/item/1005012467458518.html).
