---
title: Text to speech
description: Speak Home Assistant messages through a panel's speaker.
verifiedAppVersion: 1.0.13
---

## Use a text-to-speech voice

Any Home Assistant text-to-speech voice, such as Piper, can speak through the panel. You do not need a microphone or the voice assistant. Home Assistant and the panel still need a working route for the audio.

1. If needed, [set the volume](/reference/api/#automating-a-panel-from-home-assistant) on the panel's media player.
2. Add this action to your automation. Replace `tts.piper` with your voice's entity ID, and `media_player.living_room_panel` with your panel's media player:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

To speak in several rooms, give `media_player_entity_id` a list of panel media players.

## Announce with the voice assistant

If the [voice assistant](/manage/voice-assistant/) is on, `assist_satellite.announce` can also speak, with an optional chime first. This needs a panel with a microphone.
