---
title: Texto a voz
description: Reproduce mensajes de Home Assistant en voz alta a través del altavoz de un panel.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Usar una voz sintética

El panel puede reproducir cualquier voz sintética de Home Assistant, como Piper. No necesitas un micrófono ni el asistente de voz. El audio debe poder llegar de Home Assistant al panel.

1. Si es necesario, [ajusta el volumen](/es/reference/api/#automating-a-panel-from-home-assistant) del reproductor multimedia del panel.
2. Añade esta acción a tu automatización. Sustituye `tts.piper` por el ID de entidad de tu voz y `media_player.living_room_panel` por el reproductor multimedia de tu panel:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Para hablar en varias habitaciones, proporciona una lista de reproductores multimedia de los paneles en `media_player_entity_id`.

<a id="announce-with-the-voice-assistant"></a>

## Hacer anuncios con el asistente de voz

Si el [asistente de voz](/es/manage/voice-assistant/) está activado, `assist_satellite.announce` también puede reproducir mensajes en voz alta, con un tono de aviso previo opcional. Para ello necesitas un panel con micrófono.
