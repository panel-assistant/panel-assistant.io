---
title: Reference
description: Teknisk reference til panelappen med Home Assistant-entiteter, enhedsprofiler, sikkerhedsmodel og byggevejledning.
sidebar:
  label: Oversigt
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Du behøver ikke læse disse sider for at installere Panel Assistant.

<a id="control-and-security"></a>

## Styring og sikkerhed

- [Reference til styring og Home Assistant](/da/reference/api/): entiteterne og tjenesterne til at automatisere et panel. Her beskrives også panelets egne websider og endepunkter på HTTP-porten (som standard 8888).
- [Sikkerhedsmodel](/da/reference/security/): hvem panelet har tillid til, hvad det åbner for på dit netværk, og hvordan du begrænser adgangen.

<a id="device-profiles"></a>

## Enhedsprofiler

- [Fællesskabets panelprofiler](/da/reference/profiles/community/): udkast, som du importerer manuelt, primært til paneler uden en indbygget profil. Tjek først listen over [understøttede paneler](/da/install/supported-panels/).
  - [Echo Show 5 Gen 2 (LineageOS)](/da/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View (opal)](/da/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/da/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 og 10](/da/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/da/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/da/reference/profiles/community/sunworld-yc-sm55p/)
- [Panelprofiler, som indlæses ved kørsel](/da/reference/profiles/): hvad en profil er, og hvordan du skriver, tester og aktiverer din egen.
- [Profilformat og kompatibilitet](/da/reference/profiles/format/): felter og regler i skema 2.
- [Test og fejlfinding af profiler](/da/reference/profiles/testing/): hardwaretests og trin til gendannelse.
- [Deling af profiler og bidrag](/da/reference/profiles/sharing/): hvordan du deler en profil sikkert og foreslår, at den kommer med i panelappen.
- [Arkitektur for enhedsprofiler](/da/reference/profiles/architecture/): hvordan appen vælger en profil.

<a id="the-code"></a>

## Koden

- [Udviklingsmiljø](/da/reference/development-environment/): værktøjskæden, byggescripts og signering af forks.
- [Gennemgang af koden på DeepWiki](https://deepwiki.com/panel-assistant/android).
