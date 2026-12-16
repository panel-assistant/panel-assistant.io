---
title: Referanse
description: Teknisk referanse for panelappen med Home Assistant-entiteter, enhetsprofiler, sikkerhetsvalg og bygging av appen.
sidebar:
  label: Oversikt
  order: 0
---

Disse sidene dokumenterer hvordan panelappen fungerer. De dekker grensesnittene appen tilbyr, profilformatet som beskriver hver panelmodell, og sikkerhetsvalgene bak begge. Du trenger ikke disse sidene for å installere eller bruke Panel Assistant.

<a id="interfaces"></a>

## Grensesnitt

- [Styring og Home Assistant-referanse](/nb/reference/api/) beskriver entitetene og tjenestene som automatiserer panelet, og sidene og endepunktene på panelets HTTP-port (8888 som standard).
- [Sikkerhet](/nb/reference/security/) beskriver tillitsmodellen, angrepsflaten og valgene som er tatt.

<a id="device-profiles"></a>

## Enhetsprofiler

- [Panelprofiler ved kjøring](/nb/reference/profiles/) forklarer hva en profil er, og hvordan du skriver, tester og aktiverer en.
- [Profilformat og kompatibilitet](/nb/reference/profiles/format/) er den fullstendige feltreferansen for skjema 2.
- [Testing og feilsøking av profiler](/nb/reference/profiles/testing/) beskriver trinnvis maskinvaretesting og gjenoppretting.
- [Deling og bidrag av profiler](/nb/reference/profiles/sharing/) dekker opphav, sikker deling og krav for å ta med en profil i appen.
- [Arkitektur for enhetsprofiler](/nb/reference/profiles/architecture/) forklarer hvordan appen finner riktig profil, matcher den mot enheten og aktiverer den.
- [Fellesskapets panelprofiler](/nb/reference/profiles/community/) dekker paneler som ikke har en medfølgende profil i appen.
  - [Echo Show 5 Gen 2 (LineageOS)](/nb/reference/profiles/community/echo-show-5-gen2/)
  - [Lenovo ThinkSmart View (LineageOS)](/nb/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/nb/reference/profiles/community/sunworld-yc-sm55p/)
  - [JBL Link View (opal)](/nb/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/nb/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 og 10](/nb/reference/profiles/community/lenovo-smart-display/)

<a id="the-code"></a>

## Kildekoden

- [Utviklingsmiljø](/nb/reference/development-environment/) beskriver verktøykjeden, byggeskriptene og det du må vite om signering hvis du bygger en fork.
- [Kodegjennomgang på DeepWiki](https://deepwiki.com/panel-assistant/android) er en veiviser gjennom kildekoden til ha-paneld.
