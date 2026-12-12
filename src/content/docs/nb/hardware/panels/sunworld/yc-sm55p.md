---
title: Sunworld YC-SM55P
description: Eierrapport om dashbordkompatibilitet og avgrensede testresultater for Sunworld YC-SM55P.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 tommer, 1280 × 720
support: Testet av fellesskapet
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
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
        notes: Eieren rapporterte at panelet fungerte som en Generic-enhet. Den innebygde visningsmotoren rapporterte at dashbordet ble gjengitt. Bruk av berøringsskjermen ble ikke bekreftet separat.
      - behavior: proximity
        outcome: not-fitted
        notes: Eieren bekreftet at panelet ikke hadde nærhetssensor.
      - behavior: leds
        outcome: not-fitted
        notes: Eieren rapporterte at panelet ikke hadde fargede lysdioder.
    limitations:
      - Rapporten gjelder Generic. En fellesskapsprofil som ble publisert senere, bekrefter verken aktivering eller maskinvarestøtte.
      - Selges som Sunworld YC-SM55P med et Portworld P76S01-kort. Den rå modellidentifikatoren i Android er rk3576s_u.
      - Eieren bekreftet at det ikke var montert kamera. Opplysninger fra fastvaren alene bekrefter ikke hvilken maskinvare som er montert.
---

En eier rapporterer grunnleggende dashbordkompatibilitet med Generic. Resultatene for de enkelte kontrollene og sensorene står nedenfor. Dette er en eierrapport. Panelet er ikke undersøkt på en testbenk, og rapporten sier ikke noe om støtte på tvers av fastvareversjoner.

<a id="published-specifications"></a>

## Publiserte spesifikasjoner

En produktoppføring på AliExpress med Sunworld som merke beskriver en 5,5-tommers IPS-skjerm med 1280 × 720, to mikrofoner, en høyttaler på 1 W, uten kamera. Den oppgir RJ45 og strømforsyning med 12 V likestrøm eller over Ethernet. Tittelen nevner også RS485. Selgere oppgir Android 11 eller 13, mens eierrapporten ovenfor gjelder en enhet med Android 14. Opplysningene kommer fra en selger og ble lest i november 2026. De bygger ikke på målinger. [Produktoppføring](https://www.aliexpress.com/item/1005012430488902.html).
