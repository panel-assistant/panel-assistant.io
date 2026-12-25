---
title: Sunworld YC-SM55P
description: Verbind een Sunworld YC-SM55P met Panel Assistant en bekijk wat volgens een eigenaar werkt.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 inch, 1280 × 720
support: Getest door de community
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
        notes: De eigenaar meldde dat het dashboard werkte met het profiel Generic. De ingebouwde renderer meldde dat het dashboard was gerenderd. Of aanraakbediening werkte, is niet afzonderlijk vastgesteld.
      - behavior: proximity
        outcome: not-fitted
        notes: De eigenaar bevestigde dat er geen nabijheidssensor aanwezig was.
      - behavior: leds
        outcome: not-fitted
        notes: De eigenaar meldde dat er geen gekleurde leds waren.
    limitations:
      - De resultaten zijn gemeld met het profiel Generic. De latere publicatie van een communityprofiel toont niet aan dat het profiel is geactiveerd of dat de hardware wordt ondersteund.
      - Verkocht als Sunworld YC-SM55P met een Portworld P76S01-printplaat. Android geeft als modelnaam rk3576s_u op.
      - De eigenaar bevestigde dat er geen camera was geïnstalleerd. Alleen vermeldingen in de firmware tonen de aanwezigheid van fysieke hardware niet aan.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Eerste toegang voor foutopsporing

1. Verbind het paneel met wifi of ethernet en lees het IP-adres af in Instellingen.
2. Kies in Panel Assistant **Een paneel op je netwerk toevoegen** en voer dat adres in zonder poortnummer. Panel Assistant probeert automatisch poort 5555.

Je kunt ook een USB-datakabel en het [USB-installatieprogramma](/nl/install/install-over-usb/) gebruiken. Waar de USB-poort op de behuizing zit, is hier niet vastgelegd.

De onderzochte build draait op Android 14: `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. USB-foutopsporing en ADB via het netwerk op TCP-poort 5555 zijn af fabriek ingeschakeld.

Als foutopsporing op jouw paneel is uitgeschakeld, tik je zeven keer op **Instellingen → Over tablet → Buildnummer**. Open daarna **Systeem → Ontwikkelaarsopties** en [schakel foutopsporing in](/nl/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Loopt het paneel vast, zie dan [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Wat werkt

Een eigenaar meldde dat het dashboard op Android 14 werkte met het profiel Generic. De bedieningselementen en sensoren staan in het verslag van de eigenaar hierboven. Bij andere firmwareversies kunnen de resultaten verschillen.

<a id="before-you-buy"></a>

## Voordat je koopt

Vraag de verkoper welke Android-versie je krijgt. Sommige aanbiedingen vermelden Android 11 of 13. Deze versies zijn niet geverifieerd.

[Een aanbieding op AliExpress](https://www.aliexpress.com/item/1005012430488902.html), geraadpleegd in november 2026, vermeldt:

- IPS-scherm, geen camera
- twee microfoons, luidspreker van 1 W
- RJ45-netwerkaansluiting, alleen de titel vermeldt RS485
- voeding via 12 V DC of ethernet
