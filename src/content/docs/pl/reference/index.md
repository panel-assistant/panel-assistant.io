---
title: Dokumentacja techniczna
description: Dokumentacja techniczna aplikacji panelu obejmująca encje Home Assistant, profile urządzeń, założenia bezpieczeństwa i sposób kompilacji aplikacji.
sidebar:
  label: Przegląd
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Nie potrzebujesz tych stron do instalacji Panel Assistant.

<a id="control-and-security"></a>

## Sterowanie i bezpieczeństwo

- [Dokumentacja sterowania i integracji z Home Assistant](/pl/reference/api/): encje i usługi automatyzujące panel. Opisano też własne strony internetowe i punkty końcowe panelu dostępne na jego porcie HTTP (domyślnie 8888).
- [Założenia bezpieczeństwa](/pl/reference/security/): komu panel ufa, co udostępnia w Twojej sieci i jak ograniczyć dostęp.

<a id="device-profiles"></a>

## Profile urządzeń

- [Społecznościowe profile paneli](/pl/reference/profiles/community/): wersje robocze do ręcznego importu, głównie dla paneli bez wbudowanego profilu. Najpierw sprawdź [obsługiwane panele](/pl/install/supported-panels/).
  - [Echo Show 5 Gen 2 (LineageOS)](/pl/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View (opal)](/pl/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/pl/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 i 10](/pl/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/pl/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/pl/reference/profiles/community/sunworld-yc-sm55p/)
- [Profile paneli ładowane w czasie działania](/pl/reference/profiles/): czym jest profil oraz jak napisać, przetestować i aktywować własny.
- [Format profilu i zgodność](/pl/reference/profiles/format/): pola i reguły schematu 2.
- [Testowanie profili i rozwiązywanie problemów](/pl/reference/profiles/testing/): testy sprzętu i procedury przywracania działania.
- [Udostępnianie profili i współpraca](/pl/reference/profiles/sharing/): jak bezpiecznie udostępnić profil i zaproponować dodanie go do aplikacji panelu.
- [Architektura profili urządzeń](/pl/reference/profiles/architecture/): jak aplikacja wybiera profil.

<a id="the-code"></a>

## Kod

- [Środowisko programistyczne](/pl/reference/development-environment/): zestaw narzędzi, skrypty kompilacji i informacje o podpisywaniu potrzebne autorom forków.
- [Przewodnik po kodzie w DeepWiki](https://deepwiki.com/panel-assistant/android).
