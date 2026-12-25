---
title: Znane problemy
description: Znane ograniczenia Panel Assistant i aplikacji panelu oraz sposoby postępowania w każdym przypadku.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Inne problemy zgłaszaj w [systemie zgłoszeń](https://github.com/panel-assistant/ha-integration/issues), podając model panelu i zaobserwowane zachowanie.

<a id="voice-can-start-switched-on"></a>

## Głos może być domyślnie włączony

Jeśli nie chcesz, aby panel nasłuchiwał hasła wybudzania, otwórz [stronę **Konfiguruj**](/pl/manage/voice-assistant/#turn-it-on) panelu i wyłącz opcję **Asystent głosowy** w sekcji **Głos**. Jeśli Panel Assistant już wie, że panel ma mikrofon, asystent głosowy jest domyślnie włączony, chyba że został wcześniej wyłączony.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## Po wybudzeniu panel może poprosić o kod PIN

Usuń kod PIN blokady ekranu, jeśli po wybudzeniu panel ma od razu wyświetlać pulpit nawigacyjny. Niektóre panele mogą się blokować po wyłączeniu ekranu.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## Panel bez roota może pomijać ustawienia podczas przywracania

Sprawdź wynik przywracania pod kątem pominiętych ustawień i błędów. Kopia zapasowa utworzona na panelu z rootem może zawierać ustawienia, których [panel bez roota](/pl/hardware/guides/root-access/#routes-by-panel) nie może zastosować. Podczas przywracania wyświetlana jest lista pominiętych ustawień, a obsługiwane ustawienia są stosowane.
