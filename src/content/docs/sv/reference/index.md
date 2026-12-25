---
title: Referens
description: Teknisk referens för panelappen med Home Assistant-entiteter, enhetsprofiler, säkerhetsmodell och bygginstruktioner.
sidebar:
  label: Översikt
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Du behöver inte läsa de här sidorna för att installera Panel Assistant.

<a id="control-and-security"></a>

## Styrning och säkerhet

- [Referens för styrning och Home Assistant](/sv/reference/api/): entiteterna och tjänsterna som används för att automatisera en panel. Här beskrivs även panelens egna webbsidor och ändpunkter på dess HTTP-port (8888 som standard).
- [Säkerhetsmodell](/sv/reference/security/): vem panelen litar på, vad den öppnar för åtkomst i ditt nätverk och hur du begränsar åtkomsten.

<a id="device-profiles"></a>

## Enhetsprofiler

- [Panelprofiler från gemenskapen](/sv/reference/profiles/community/): utkast som du importerar manuellt, främst för paneler utan inbyggd profil. Kontrollera först [vilka paneler som stöds](/sv/install/supported-panels/).
  - [Echo Show 5 Gen 2 (LineageOS)](/sv/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View (opal)](/sv/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/sv/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 och 10](/sv/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/sv/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/sv/reference/profiles/community/sunworld-yc-sm55p/)
- [Panelprofiler vid körning](/sv/reference/profiles/): vad en profil är och hur du skriver, testar och aktiverar en egen.
- [Profilformat och kompatibilitet](/sv/reference/profiles/format/): fält och regler i schema 2.
- [Testa och felsök profiler](/sv/reference/profiles/testing/): hårdvarutester och steg för återställning.
- [Dela och bidra med profiler](/sv/reference/profiles/sharing/): hur du delar en profil på ett säkert sätt och föreslår att den tas med i panelappen.
- [Arkitektur för enhetsprofiler](/sv/reference/profiles/architecture/): hur appen väljer en profil.

<a id="the-code"></a>

## Källkoden

- [Utvecklingsmiljö](/sv/reference/development-environment/): verktygskedja, byggskript och signering för förgreningar av projektet.
- [Kodgenomgång på DeepWiki](https://deepwiki.com/panel-assistant/android).
