---
title: Referens
description: Teknisk referens för panelappen med Home Assistant-entiteter, enhetsprofiler, säkerhetsmodell och bygginstruktioner.
sidebar:
  label: Översikt
  order: 0
---

De här sidorna beskriver hur panelappen fungerar under ytan, vilka gränssnitt den erbjuder, hur profilformatet beskriver respektive panelmodell och vilka säkerhetsbeslut som ligger bakom gränssnitten och formatet. Du behöver inte läsa dem för att installera eller använda Panel Assistant.

<a id="interfaces"></a>

## Gränssnitt

- [Styrning och Home Assistant](/sv/reference/api/): entiteterna och tjänsterna som används för att automatisera en panel samt panelens sidor och ändpunkter på dess HTTP-port (8888 som standard).
- [Säkerhetsmodell](/sv/reference/security/): tillitsmodellen, angreppsytan och de beslut som fattats.

<a id="device-profiles"></a>

## Enhetsprofiler

- [Panelprofiler vid körning](/sv/reference/profiles/): vad en profil är och hur du skriver, testar och aktiverar den.
- [Profilformat och kompatibilitet](/sv/reference/profiles/format/): en fullständig referens för fälten i schema 2.
- [Testa och felsök profiler](/sv/reference/profiles/testing/): stegvisa tester på hårdvaran och åtgärder för återställning.
- [Dela och bidra med profiler](/sv/reference/profiles/sharing/): ursprung, säker delning och krav för att ta med profiler i appen.
- [Arkitektur för enhetsprofiler](/sv/reference/profiles/architecture/): hur appen hittar, matchar och aktiverar profiler.
- [Panelprofiler från gemenskapen](/sv/reference/profiles/community/): profiler som inte följer med appen.
  - [Echo Show 5 Gen 2 (LineageOS)](/sv/reference/profiles/community/echo-show-5-gen2/)
  - [Lenovo ThinkSmart View (LineageOS)](/sv/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/sv/reference/profiles/community/sunworld-yc-sm55p/)
  - [JBL Link View (opal)](/sv/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/sv/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 och 10](/sv/reference/profiles/community/lenovo-smart-display/)

<a id="the-code"></a>

## Källkoden

- [Utvecklingsmiljö](/sv/reference/development-environment/): verktygen, byggskripten och vad du behöver veta om signering om du bygger från en fork av projektet.
- [Kodgenomgång på DeepWiki](https://deepwiki.com/panel-assistant/android): en guidad genomgång av källkoden till ha-paneld.
