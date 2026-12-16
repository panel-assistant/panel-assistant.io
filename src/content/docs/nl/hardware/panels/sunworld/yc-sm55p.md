---
title: Sunworld YC-SM55P
description: Door een eigenaar gemelde dashboardcompatibiliteit en afgebakende testresultaten voor de Sunworld YC-SM55P.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5.5 in, 1280 × 720
support: Community-tested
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
        notes: De eigenaar meldde dat het dashboard werkte als Generic-apparaat. De ingebouwde renderer meldde dat het dashboard was gerenderd. Bediening via aanraking is niet afzonderlijk vastgesteld.
      - behavior: proximity
        outcome: not-fitted
        notes: De eigenaar bevestigde dat er geen nabijheidshardware aanwezig was.
      - behavior: leds
        outcome: not-fitted
        notes: De eigenaar meldde dat er geen gekleurde leds waren.
    limitations:
      - De resultaten zijn gemeld met het profiel Generic. De latere publicatie van een communityprofiel toont niet aan dat het profiel is geactiveerd of dat de hardware wordt ondersteund.
      - Verkocht als Sunworld YC-SM55P met een Portworld P76S01-printplaat. De ruwe Android-modelaanduiding is rk3576s_u.
      - De eigenaar bevestigde dat er geen camera was geïnstalleerd. Alleen vermeldingen in de firmware tonen de aanwezigheid van fysieke hardware niet aan.
sourceCommit: d4bc441d28602654b5d4238abf58e5892392d3e6
---

Een eigenaar meldde dat het dashboard in de basis werkt met het profiel Generic. Hieronder staan afzonderlijke resultaten voor de bediening en sensoren. Het gaat om tests van een eigenaar zonder onafhankelijke hardware-inspectie, met resultaten voor de gemelde firmwareversie.

## Eerste toegang voor foutopsporing

De onderzochte build (`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`) levert standaard-Android 14 (`Launcher3QuickStep` en de standaardinstellingen, zonder kioskvergrendeling van de fabrikant), met **zowel USB-foutopsporing als netwerk-ADB op TCP-poort 5555 af fabriek ingeschakeld**. Verbind het paneel met wifi of ethernet, lees het IP-adres af in Instellingen en voer `<ip>:5555` in bij Panel Assistant. Je kunt ook een USB-datakabel aansluiten en het [USB-installatieprogramma](/nl/install/install-over-usb/) gebruiken. De standaardroute in Android 14 is ook beschikbaar. Open **Instellingen → Over tablet → Buildnummer**, tik zeven keer op het buildnummer en open dan **Systeem → Ontwikkelaarsopties**.

Verkopers bieden ook varianten met Android 11 of 13 aan waarvan de firmware niet is onderzocht. Controleer daarom vóór je bestelt welke Android-versie je koopt. Loopt het paneel vast, zie dan [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/).

## Gepubliceerde specificaties

Een aanbod op AliExpress met Sunworld als opgegeven merk vermeldt een 5,5-inch IPS-scherm met een resolutie van 1280 × 720, twee microfoons, een luidspreker van 1 W, geen camera en een RJ45-aansluiting. Volgens de aanbieding is voeding via 12 V DC of Ethernet mogelijk. De titel vermeldt ook RS485. Verkopers bieden het paneel aan met Android 11 of 13. Het eigenaarsrapport hierboven gaat over een exemplaar met Android 14. De gegevens uit deze [aanbieding](https://www.aliexpress.com/item/1005012430488902.html) zijn in november 2026 geraadpleegd en niet nagemeten.
