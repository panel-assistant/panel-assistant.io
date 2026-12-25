---
title: Sunworld YC-SM55P
description: Koble en Sunworld YC-SM55P til Panel Assistant, og se hva som fungerte ifølge en eier.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 tommer, 1280 × 720
support: Testet av fellesskapet
evidence: []
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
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
      - Selges som Sunworld YC-SM55P med et Portworld P76S01-kort. Android oppgir rk3576s_u som modellnavn.
      - Eieren bekreftet at det ikke var montert kamera. Opplysninger fra fastvaren alene bekrefter ikke hvilken maskinvare som er montert.
---

<a id="initial-debugging-access"></a>

## Få tilgang til feilsøking

1. Koble panelet til Wi-Fi eller Ethernet, og finn IP-adressen i Innstillinger.
2. Velg **Legg til et panel på nettverket ditt** i Panel Assistant, og skriv inn adressen uten portnummer. Panel Assistant prøver automatisk port 5555.

Du kan også bruke en USB-kabel som støtter dataoverføring, og [USB-installasjonsprogrammet](/nb/install/install-over-usb/). Det er ikke dokumentert her hvor på kabinettet USB-porten sitter.

Den undersøkte fastvareversjonen kjører Android 14: `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. Både USB-feilsøking og nettverks-ADB på TCP-port 5555 er slått på fra fabrikken.

Hvis feilsøking er slått av på panelet ditt, trykker du sju ganger på **Innstillinger → Om nettbrettet → Delversjonsnummer**. Åpne deretter **System → Utvikleralternativer** og [slå på feilsøking](/nb/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Hvis panelet låser seg, se [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Hva fungerer?

En eier rapporterte at dashbordet fungerte på Android 14 med Generic-profilen. Kontrollene og sensorene står oppført i eierrapporten ovenfor. Andre fastvareversjoner kan gi andre resultater.

<a id="before-you-buy"></a>

## Før du kjøper

Spør selgeren hvilken Android-versjon du får. Noen annonser oppgir Android 11 eller 13. Ingen av disse versjonene er verifisert.

[En produktoppføring på AliExpress](https://www.aliexpress.com/item/1005012430488902.html), lest i november 2026, oppgir følgende:

- IPS-skjerm, uten kamera
- to mikrofoner, høyttaler på 1 W
- RJ45-nettverkskontakt. Bare tittelen nevner RS485
- strømforsyning med 12 V likestrøm eller over Ethernet
