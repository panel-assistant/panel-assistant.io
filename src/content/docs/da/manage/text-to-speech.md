---
title: Tekst til tale
description: Få læst meddelelser fra Home Assistant op via panelets højttaler.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Brug en oplæsningsstemme

Alle oplæsningsstemmer i Home Assistant, f.eks. Piper, kan tale gennem panelet. Du behøver hverken en mikrofon eller stemmeassistenten. Der skal stadig være en fungerende lydforbindelse mellem Home Assistant og panelet.

1. [Indstil om nødvendigt lydstyrken](/da/reference/api/#automating-a-panel-from-home-assistant) på panelets medieafspiller.
2. Føj denne handling til din automatisering. Erstat `tts.piper` med stemmens entitets-id og `media_player.living_room_panel` med panelets medieafspiller:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Hvis meddelelsen skal læses op i flere rum, skal du angive en liste over panelernes medieafspillere i `media_player_entity_id`.

<a id="announce-with-the-voice-assistant"></a>

## Afspil en meddelelse med stemmeassistenten

Hvis [stemmeassistenten](/da/manage/voice-assistant/) er slået til, kan `assist_satellite.announce` også læse en meddelelse op, eventuelt efter en signaltone. Det kræver et panel med en mikrofon.
