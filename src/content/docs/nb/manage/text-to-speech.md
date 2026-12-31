---
title: Tekst til tale
description: Få meldinger fra Home Assistant lest opp gjennom høyttaleren på panelet.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Bruk en tekst-til-tale-stemme

Alle tekst-til-tale-stemmer fra Home Assistant, for eksempel Piper, kan snakke gjennom panelet. Du trenger verken mikrofon eller stemmeassistent. Home Assistant og panelet trenger fortsatt en fungerende forbindelse for lyden.

1. [Still inn volumet](/nb/reference/api/#automating-a-panel-from-home-assistant) på panelets mediespiller ved behov.
2. Legg til denne handlingen i automasjonen din. Erstatt `tts.piper` med stemmens entitets-ID og `media_player.living_room_panel` med panelets mediespiller:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Hvis meldingen skal leses opp i flere rom, oppgir du en liste over panelenes mediespillere i `media_player_entity_id`.

<a id="announce-with-the-voice-assistant"></a>

## Spill av en kunngjøring med stemmeassistenten

Hvis [stemmeassistenten](/nb/manage/voice-assistant/) er slått på, kan også `assist_satellite.announce` lese opp en melding. Du kan velge å spille av en kort varsellyd først. Dette krever et panel med mikrofon.
