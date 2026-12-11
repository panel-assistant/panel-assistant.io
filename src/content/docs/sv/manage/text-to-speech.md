---
title: Talsyntes
description: Spela upp tal från Home Assistants talsyntes och utrop från Assist i panelens högtalare.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
verifiedAppVersion: 1.0.3
---

Alla talsyntesröster i Home Assistant, till exempel Piper eller Home Assistant Cloud, kan tala genom panelens mediaspelare. Högtalaren kan användas utan mikrofon och med röstassistenten avstängd.

<a id="play-an-announcement-with-the-voice-assistant-on"></a>

## Spela upp ett utrop när röstassistenten är på

Om panelen har en mikrofon och [röstassistenten](/sv/manage/voice-assistant/) är på läser `assist_satellite.announce` upp ett meddelande direkt på panelen. Du kan välja att spela en kort signal före meddelandet.

<a id="use-a-text-to-speech-voice"></a>

## Använd en talsyntesröst

Välj en konfigurerad talsyntesmotor och panelens `media_player`-entitet. Här är ett exempel.

```yaml
action: tts.speak
target:
  entity_id: tts.piper
data:
  media_player_entity_id: media_player.living_room_panel
  message: 'Tvättmaskinen är klar'
```

Byt ut båda entitets-ID:n mot de som finns i din Home Assistant. Motorn omvandlar frasen till tal och Panel Assistant skickar uppspelningen till panelen via den befintliga direktanslutningen. Home Assistant och panelen behöver fortfarande en fungerande anslutning för ljudöverföringen.

Ställ in volymen i panelens mediaspelare i förväg vid behov. För att spela upp meddelandet i flera rum anger du en lista med panelernas mediaspelarentiteter i `media_player_entity_id`.
