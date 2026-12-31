---
title: Zamiana tekstu na mowę
description: Odtwarzaj komunikaty z Home Assistant przez głośnik panelu.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Użyj głosu syntezy mowy

Do odczytywania komunikatów przez głośnik panelu możesz użyć dowolnego głosu syntezy mowy dostępnego w Home Assistant, na przykład Piper. Nie potrzebujesz mikrofonu ani asystenta głosowego. Nadal musi być możliwe przesyłanie dźwięku z Home Assistant do panelu.

1. W razie potrzeby [ustaw głośność](/pl/reference/api/#automating-a-panel-from-home-assistant) odtwarzacza multimedialnego panelu.
2. Dodaj tę akcję do automatyzacji. Zastąp `tts.piper` identyfikatorem encji wybranego głosu, a `media_player.living_room_panel` identyfikatorem encji odtwarzacza multimedialnego panelu:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Aby odtwarzać komunikaty w kilku pomieszczeniach, podaj listę odtwarzaczy multimedialnych paneli w `media_player_entity_id`.

<a id="announce-with-the-voice-assistant"></a>

## Odtwórz komunikat za pomocą asystenta głosowego

Jeśli [asystent głosowy](/pl/manage/voice-assistant/) jest włączony, `assist_satellite.announce` również może odczytać komunikat, opcjonalnie poprzedzając go krótkim sygnałem dźwiękowym. Wymaga to panelu z mikrofonem.
