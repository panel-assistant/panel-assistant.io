---
title: Sunworld YC-SM55P
description: Ejerens rapport om dashboardkompatibilitet og afgrænsede testresultater for Sunworld YC-SM55P.
sourceCommit: f48cae37b1569e09b02fb20336a54a662dfcbac6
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

En ejer rapporterer grundlæggende dashboardkompatibilitet med Generic-profilen. Resultaterne for de enkelte betjeningsfunktioner og sensorer er anført særskilt nedenfor. Rapporten bygger på ejerens observationer. Der er ikke foretaget en selvstændig undersøgelse af hardwaren, og resultaterne gælder ikke nødvendigvis andre firmwareversioner.

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

I det undersøgte Android 14-build (`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`) leveres panelet med standard-Android 14 (`Launcher3QuickStep` og standardindstillingerne, uden producentens kiosklås). **Både USB-fejlfinding og netværks-ADB på TCP-port 5555 er slået til fra fabrikken.** Slut panelet til Wi-Fi eller Ethernet, find IP-adressen i Indstillinger, og angiv `<ip>:5555` i Panel Assistant, eller tilslut et USB-kabel med dataoverførsel og brug [USB-installationsprogrammet](/da/install/install-over-usb/). Standardtrinnene i Android 14 er også tilgængelige. Gå til **Indstillinger → Om tablet → Buildnummer** (tryk syv gange) og derefter **System → Udviklerindstillinger**.

Sælgerne annoncerer også varianter med Android 11 eller 13, som ikke er verificeret ud fra firmwaren. Få derfor bekræftet Android-versionen, før du bestiller. Hvis panelet låser sig, så se [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/).

<a id="published-specifications"></a>

## Offentliggjorte specifikationer

En annonce på AliExpress med mærket Sunworld beskriver en IPS-skærm på 5,5 tommer med 1280 × 720, to mikrofoner, en højttaler på 1 W, intet kamera og et RJ45-stik. Ifølge annoncen forsynes panelet med 12 V jævnstrøm eller strøm via Ethernet. Annoncens titel nævner også RS485. Sælgere anfører Android 11 eller 13, mens ejeren ovenfor rapporterede om en enhed med Android 14. Oplysningerne fra sælgeren blev læst i november 2026 og bygger ikke på målinger. [Annonce](https://www.aliexpress.com/item/1005012430488902.html).
