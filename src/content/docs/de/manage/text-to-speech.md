---
title: Sprachausgabe
description: Lass Nachrichten von Home Assistant über den Lautsprecher eines Panels vorlesen.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Eine Stimme für die Sprachausgabe verwenden

Das Panel kann jede Stimme für die Sprachausgabe von Home Assistant verwenden, etwa Piper. Du brauchst weder ein Mikrofon noch den Sprachassistenten. Home Assistant und das Panel benötigen weiterhin einen funktionierenden Übertragungsweg für die Audiodaten.

1. Stelle bei Bedarf am Mediaplayer des Panels [die Lautstärke ein](/de/reference/api/#automating-a-panel-from-home-assistant).
2. Füge diese Aktion zu deiner Automatisierung hinzu. Ersetze `tts.piper` durch die Entitäts-ID deiner Stimme und `media_player.living_room_panel` durch die Entitäts-ID des Mediaplayers deines Panels:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Um in mehreren Räumen zu sprechen, gib in `media_player_entity_id` eine Liste der Mediaplayer der Panels an.

<a id="announce-with-the-voice-assistant"></a>

## Ankündigungen mit dem Sprachassistenten wiedergeben

Wenn der [Sprachassistent](/de/manage/voice-assistant/) eingeschaltet ist, kann auch `assist_satellite.announce` Nachrichten vorlesen, auf Wunsch mit einem Signalton davor. Dafür brauchst du ein Panel mit Mikrofon.
