---
title: Sunworld YC-SM55P
description: Slut en Sunworld YC-SM55P til Panel Assistant, og se, hvad der ifølge en ejer fungerer.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 tommer, 1280 × 720
support: Testet af fællesskabet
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
        notes: Ejeren rapporterede, at dashboardet fungerede på enheden med Generic-profilen. Den indbyggede renderer meldte, at dashboardet var gengivet. Betjening via berøring blev ikke bekræftet særskilt.
      - behavior: proximity
        outcome: not-fitted
        notes: Ejeren bekræftede, at der ikke var hardware til nærhedsregistrering.
      - behavior: leds
        outcome: not-fitted
        notes: Ejeren rapporterede, at enheden ikke havde farvede LED'er.
    limitations:
      - Rapporten gælder Generic. At der senere blev offentliggjort en fællesskabsprofil, bekræfter hverken aktivering eller understøttelse af hardware.
      - Sælges som Sunworld YC-SM55P med et Portworld P76S01-printkort. Det rå modelnavn fra Android er rk3576s_u.
      - Ejeren bekræftede, at der ikke var monteret et kamera. Angivelser i firmwaren alene bekræfter ikke, at hardwaren findes.
---

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

1. Slut panelet til Wi-Fi eller Ethernet, og find IP-adressen i Indstillinger.
2. Vælg **Tilføj et panel på dit netværk** i Panel Assistant, og angiv adressen uden portnummer. Panel Assistant prøver automatisk port 5555.

Du kan også bruge et USB-kabel med dataoverførsel og [USB-installationsprogrammet](/da/install/install-over-usb/). Det er ikke angivet her, hvor på kabinettet USB-porten sidder.

Det undersøgte build kører Android 14: `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. USB-fejlfinding og netværks-ADB på TCP-port 5555 er slået til fra fabrikken.

Hvis fejlfinding er slået fra på dit panel, skal du gå til **Indstillinger → Om tablet → Buildnummer** og trykke syv gange på buildnummeret. Åbn derefter **System → Udviklerindstillinger**, og [slå fejlfinding til](/da/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Hvis panelet låser sig, så se [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Hvad fungerer

En ejer rapporterede, at dashboardet fungerede på Android 14 med Generic-profilen. Betjeningsfunktioner og sensorer er angivet i ejerens rapport ovenfor. Resultaterne kan variere med andre firmwareversioner.

<a id="before-you-buy"></a>

## Før du køber

Spørg sælgeren, hvilken Android-version du får. Nogle annoncer tilbyder Android 11 eller 13. Ingen af de to versioner er verificeret.

Ifølge [en annonce på AliExpress](https://www.aliexpress.com/item/1005012430488902.html), læst i november 2026, har panelet følgende specifikationer:

- IPS-skærm, intet kamera
- to mikrofoner, højttaler på 1 W
- RJ45-netværksstik. Kun annoncens titel nævner RS485
- strøm fra 12 V jævnstrøm eller via Ethernet
