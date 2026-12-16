---
title: Reference
description: Teknisk reference til panelappen med Home Assistant-entiteter, enhedsprofiler, sikkerhedsmodel og byggevejledning.
sidebar:
  label: Oversigt
  order: 0
---

Disse sider beskriver, hvordan panelappen fungerer bag kulisserne. De gennemgår appens grænseflader, profilformatet for de enkelte panelmodeller og sikkerhedsvalgene bag begge dele. Du behøver ikke læse dem for at installere eller bruge Panel Assistant.

<a id="interfaces"></a>

## Grænseflader

- [Styring og Home Assistant](/da/reference/api/): entiteterne og tjenesterne til at automatisere et panel samt panelets sider og endepunkter på HTTP-porten (som standard 8888).
- [Sikkerhedsmodel](/da/reference/security/): tillidsmodellen, angrebsfladen og de valg, der er truffet.

<a id="device-profiles"></a>

## Enhedsprofiler

- [Panelprofiler, som indlæses ved kørsel](/da/reference/profiles/): hvad en profil er, og hvordan du skriver, tester og aktiverer den.
- [Profilformat og kompatibilitet](/da/reference/profiles/format/): alle felter i skema 2.
- [Test og fejlfinding af profiler](/da/reference/profiles/testing/): trinvise hardwaretests og fremgangsmåder til gendannelse.
- [Deling af profiler og bidrag](/da/reference/profiles/sharing/): oprindelse, sikker deling og krav til profiler, der skal følge med appen.
- [Arkitektur for enhedsprofiler](/da/reference/profiles/architecture/): hvordan appen finder, matcher og aktiverer profiler.
- [Fællesskabets panelprofiler](/da/reference/profiles/community/): profiler til paneler, som appen ikke leverer en profil til.
  - [Echo Show 5 Gen 2 (LineageOS)](/da/reference/profiles/community/echo-show-5-gen2/)
  - [Lenovo ThinkSmart View (LineageOS)](/da/reference/profiles/community/lenovo-thinksmart-view/)
  - [JBL Link View (opal)](/da/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/da/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 og 10](/da/reference/profiles/community/lenovo-smart-display/)
  - [Sunworld YC-SM55P](/da/reference/profiles/community/sunworld-yc-sm55p/)

<a id="the-code"></a>

## Koden

- [Udviklingsmiljø](/da/reference/development-environment/): værktøjskæden, byggescripts og det, du skal vide om signering, hvis du arbejder i en fork.
- [Gennemgang af koden på DeepWiki](https://deepwiki.com/panel-assistant/android): en guidet gennemgang af kildekoden til ha-paneld.
