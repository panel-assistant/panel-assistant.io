---
title: Portworld YC-SM10P
description: Ejerrapporter om kompatibilitet og specifikationer for Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566. 2026-udgaven med Android 14 har RK3576
android: '11'
screen: 10,1 tommer, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Nogle sælgere fører modellen under navnet Sunworld'
support: Testet af fællesskabet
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
        notes: Ejeren rapporterede, at betjeningspanelet fungerede godt med den indbyggede visningsmotor og profilen Generic. Berøringsbetjening blev ikke verificeret særskilt.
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
        notes: 'Rettelse: Den sensor, der oprindeligt blev angivet som fungerende, reagerede ikke. En loglinje om sensorernes opstart bekræftede ikke, at der var foretaget en måling.'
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
      - Direkte brug af su virkede. Det var stadig uafklaret, om hjælperen kunne forblive aktiv.
      - Kompatibilitet med betjeningspanelet var tidligere rapporteret med profilen Generic og blev ikke verificeret særskilt med denne profil i denne rapport.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

En ejer rapporterer, at betjeningspanelets grundlæggende funktioner virker med profilen Generic på udgaven med RK3566 og Android 11. Rapporterne ovenfor viser særskilte resultater for de enkelte betjeningsfunktioner og sensorer. Vi har ikke selv udført testene, og de dækker ikke alle firmwareversioner.

<a id="published-specifications"></a>

## Offentliggjorte specifikationer

To udgaver har samme modelnavn, så tjek chippen (RK3566 eller RK3576) og Android-versionen, før du køber. Sælgerne angiver en skærm på 10,1 tommer med 1280 × 800 pixels.

- **[Annonce for RK3566](https://www.aliexpress.com/item/1005011952795896.html):** Android 11, den udgave, som ejerrapporterne gælder.
- **[Annonce for RK3576](https://www.aliexpress.com/item/1005012371267912.html):** en 2026-udgave med Android 14, 4 GB RAM, IPS-skærm, RJ45, RS485 og USB Type-C.

Sælges også som [Sunworld YC-SM10P](https://www.aliexpress.com/item/1005012467458518.html). Det er oplysninger fra sælgernes annoncer, læst i november 2026, ikke måleresultater.
