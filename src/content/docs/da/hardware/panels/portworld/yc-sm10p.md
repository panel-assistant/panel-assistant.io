---
title: Portworld YC-SM10P
description: En ejers erfaringer med betjeningspanelet i Home Assistant og resultater fra afgrænsede test af Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566. 2026-udgaven med Android 14 har RK3576
android: '11'
screen: 10,1 tommer, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Nogle sælgere fører modellen under navnet Sunworld'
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
        notes: Ejeren rapporterede, at Home Assistants betjeningspanel fungerede godt med den indbyggede visningsmotor og profilen Generic. Betjening med tryk på skærmen blev ikke verificeret særskilt.
    limitations:
      - Rapporten om betjeningspanelet er fra før testene med fællesskabets profil. Se den efterfølgende rapport for de korrigerede oplysninger om sensorerne.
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
        notes: Styring af lysstyrken virkede, efter at tilladelsen WRITE_SETTINGS var givet.
      - behavior: sleep-wake
        outcome: works
        notes: Ved dvale og vækning observerede ejeren værdierne 4 / 0 for bagbelysningens strømtilstand og 0 / 120 for lysstyrken.
      - behavior: light
        outcome: fails
        notes: 'Rettelse: Sensoren, som først blev meldt fungerende, reagerede ikke. En loglinje om sensorernes opstart dokumenterede ingen måling.'
      - behavior: proximity
        outcome: fails
        notes: 'Rettelse: Den angivne sensor reagerede ikke. Den oprindelige melding om, at den virkede, blev trukket tilbage.'
      - behavior: buttons
        outcome: not-fitted
        notes: Der er ikke rapporteret om fysiske knapper.
      - behavior: leds
        outcome: not-fitted
        notes: Der er ikke rapporteret om LED'er.
      - behavior: relays
        outcome: not-fitted
        notes: Der er ikke rapporteret om relæer.
    limitations:
      - Den aktive profil fra fællesskabet var version 0.1.1. Den præcise revisionshash er ukendt.
      - Direkte brug af su virkede. Det var stadig uafklaret, om root-hjælperen kunne bevares.
      - Kompatibilitet med betjeningspanelet var tidligere rapporteret på Generic og blev ikke verificeret særskilt med denne profil i den efterfølgende ejerrapport.
---

En ejer rapporterer, at de grundlæggende funktioner i Home Assistants betjeningspanel virker med profilen Generic. Resultaterne for de enkelte betjeningsfunktioner og sensorer er angivet særskilt. Det er ikke en undersøgelse på testbænk, og resultaterne gælder ikke nødvendigvis alle firmwareversioner.

<a id="published-specifications"></a>

## Offentliggjorte specifikationer

Annoncer på AliExpress angiver en skærm på 10,1 tommer med 1280 × 800 pixels. To udgaver sælges under samme modelnavn. Én annonce beskriver en Rockchip RK3566 med Android 11. Ejerrapporterne ovenfor gælder denne udgave. En anden annonce beskriver en 2026-udgave med RK3576, Android 14, 4 GB RAM, IPS-skærm og RJ45, RS485 og USB Type-C. En tredje annonce sælger panelet som Sunworld YC-SM10P.

Oplysningerne stammer fra sælgernes annoncer i november 2026 og bygger ikke på målinger. Mærkefeltet i en annonce viser ikke, hvem sælgeren er. [Annonce for RK3566](https://www.aliexpress.com/item/1005011952795896.html), [annonce for RK3576](https://www.aliexpress.com/item/1005012371267912.html), [annonce med Sunworld-navnet](https://www.aliexpress.com/item/1005012467458518.html).
