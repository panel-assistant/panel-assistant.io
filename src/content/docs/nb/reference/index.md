---
title: Referanse
description: Teknisk referanse for panelappen med Home Assistant-entiteter, enhetsprofiler, sikkerhet og hvordan du bygger appen.
sidebar:
  label: Oversikt
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Du trenger ikke disse sidene for å installere Panel Assistant.

<a id="control-and-security"></a>

## Styring og sikkerhet

- [Referanse for styring og Home Assistant](/nb/reference/api/): entitetene og tjenestene som automatiserer panelet. Siden dekker også panelets egne nettsider og endepunkter på HTTP-porten (8888 som standard).
- [Sikkerhet](/nb/reference/security/): hvem panelet stoler på, hva det åpner for på nettverket ditt, og hvordan du begrenser tilgangen.

<a id="device-profiles"></a>

## Enhetsprofiler

- [Fellesskapets panelprofiler](/nb/reference/profiles/community/): utkast du importerer manuelt, hovedsakelig for paneler uten innebygd profil. Sjekk først listen over [støttede paneler](/nb/install/supported-panels/).
  - [Echo Show 5 Gen 2 (LineageOS)](/nb/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View (opal)](/nb/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/nb/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 og 10](/nb/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/nb/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/nb/reference/profiles/community/sunworld-yc-sm55p/)
- [Panelprofiler ved kjøring](/nb/reference/profiles/): hva en profil er, og hvordan du skriver, tester og aktiverer din egen.
- [Profilformat og kompatibilitet](/nb/reference/profiles/format/): felt og regler for schema-2.
- [Testing og feilsøking av profiler](/nb/reference/profiles/testing/): maskinvaretester og trinn for gjenoppretting.
- [Dele og bidra med profiler](/nb/reference/profiles/sharing/): hvordan du deler en profil trygt og foreslår å ta den med i panelappen.
- [Arkitektur for enhetsprofiler](/nb/reference/profiles/architecture/): hvordan appen velger en profil.

<a id="the-code"></a>

## Kildekoden

- [Utviklingsmiljø](/nb/reference/development-environment/): verktøykjede, byggeskript og signering for avgreninger av prosjektet.
- [Kodegjennomgang på DeepWiki](https://deepwiki.com/panel-assistant/android).
