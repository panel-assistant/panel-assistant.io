---
title: Portworld YC-SM10P
description: Door een eigenaar gemelde dashboardcompatibiliteit en afgebakende testresultaten voor de Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 on the 2026 Android 14 version
android: '11'
screen: 10.1 in, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Door sommige verkopers aangeboden onder de naam Sunworld'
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
        notes: De eigenaar meldde dat het dashboard goed werkte met de ingebouwde renderer en het profiel Generic. Bediening via aanraking is niet afzonderlijk vastgesteld.
    limitations:
      - Deze melding over het dashboard dateert van vóór de latere tests met het communityprofiel. Zie het vervolgrapport voor de gecorrigeerde sensorresultaten.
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
        notes: De helderheidsregeling werkte nadat WRITE_SETTINGS was verleend.
      - behavior: sleep-wake
        outcome: works
        notes: De eigenaar zag waarden van 4 / 0 voor de voeding van de achtergrondverlichting en 0 / 120 voor de helderheid tijdens slapen en wekken.
      - behavior: light
        outcome: fails
        notes: 'Correctie. De eerder gemelde sensor reageerde niet. Een logmelding dat de sensoren waren gestart, toont geen meetwaarde aan.'
      - behavior: proximity
        outcome: fails
        notes: 'Correctie. De opgegeven sensor reageerde niet. De eerdere melding dat deze werkte, is ingetrokken.'
      - behavior: buttons
        outcome: not-fitted
        notes: Er zijn geen fysieke knoppen gemeld.
      - behavior: leds
        outcome: not-fitted
        notes: Er zijn geen leds gemeld.
      - behavior: relays
        outcome: not-fitted
        notes: Er zijn geen relais gemeld.
    limitations:
      - Het actieve communityprofiel had versie 0.1.1. De exacte revisiehash is onbekend.
      - Rechtstreeks gebruik van su werkte. Of de helper blijvend beschikbaar kon blijven, is niet vastgesteld.
      - De dashboardcompatibiliteit werd eerder gemeld met het profiel Generic en is in dit rapport niet opnieuw afzonderlijk vastgesteld met dit communityprofiel.
sourceCommit: 4818f3643b069620cac3e87e1d37a390a0e87b25
---

Een eigenaar meldde dat het dashboard in de basis werkt met het profiel Generic. Hieronder staan afzonderlijke resultaten voor de bediening en sensoren. Het gaat om tests van een eigenaar zonder onafhankelijke hardware-inspectie, met resultaten voor de gemelde firmwareversie.

## Gepubliceerde specificaties

Volgens aanbiedingen op AliExpress heeft het paneel een 10,1-inch scherm met een resolutie van 1280 × 800. Twee uitvoeringen worden onder dezelfde modelnaam verkocht. Eén aanbieding noemt een Rockchip RK3566 met Android 11. De eigenaarsrapporten hierboven gaan over die uitvoering. Een andere aanbieding beschrijft een uitvoering uit 2026 met een RK3576, Android 14, 4 GB RAM, een IPS-scherm en RJ45, RS485 en USB Type-C. In een derde aanbieding wordt het paneel verkocht als Sunworld YC-SM10P.

Deze gegevens komen uit verkopersaanbiedingen die in november 2026 zijn geraadpleegd. De opgegeven merknaam zegt niets over wie de verkoper is. De gegevens zijn niet nagemeten. Zie de [RK3566-aanbieding](https://www.aliexpress.com/item/1005011952795896.html), de [RK3576-aanbieding](https://www.aliexpress.com/item/1005012371267912.html) en de [aanbieding onder de naam Sunworld](https://www.aliexpress.com/item/1005012467458518.html).
