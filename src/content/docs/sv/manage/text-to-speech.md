---
title: Talsyntes
description: Läs upp meddelanden från Home Assistant i panelens högtalare.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
verifiedAppVersion: 1.0.13
---

<a id="use-a-text-to-speech-voice"></a>

## Använd en talsyntesröst

Alla talsyntesröster i Home Assistant, till exempel Piper, kan tala genom panelen. Du behöver varken mikrofon eller röstassistent. Home Assistant och panelen behöver fortfarande en fungerande anslutning för ljudöverföringen.

1. [Ställ in volymen](/sv/reference/api/#automating-a-panel-from-home-assistant) i panelens mediaspelare vid behov.
2. Lägg till den här åtgärden i din automatisering. Byt ut `tts.piper` mot röstens entitets-ID och `media_player.living_room_panel` mot entitets-ID:t för panelens mediaspelare:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

För att läsa upp meddelandet i flera rum anger du en lista med panelernas mediaspelare i `media_player_entity_id`.

<a id="announce-with-the-voice-assistant"></a>

## Gör ett utrop med röstassistenten

Om [röstassistenten](/sv/manage/voice-assistant/) är på kan även `assist_satellite.announce` läsa upp meddelanden. Du kan välja att spela en kort signal före meddelandet. Det här kräver en panel med mikrofon.
