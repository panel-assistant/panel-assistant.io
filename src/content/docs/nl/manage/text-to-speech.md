---
title: Tekst-naar-spraak
description: Laat berichten van Home Assistant uitspreken via de luidspreker van een paneel.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Een tekst-naar-spraakstem gebruiken

Elke tekst-naar-spraakstem van Home Assistant, zoals Piper, kan via het paneel spreken. Je hebt geen microfoon of spraakassistent nodig. Er moet wel een werkende audioverbinding zijn tussen Home Assistant en het paneel.

1. Stel zo nodig [het volume](/nl/reference/api/#automating-a-panel-from-home-assistant) van de mediaspeler van het paneel in.
2. Voeg deze actie toe aan je automatisering. Vervang `tts.piper` door de entiteits-ID van je stem en `media_player.living_room_panel` door de mediaspeler van je paneel:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Om in meerdere ruimtes te spreken, geef je in `media_player_entity_id` een lijst met mediaspelers van panelen op.

<a id="announce-with-the-voice-assistant"></a>

## Een aankondiging doen met de spraakassistent

Als de [spraakassistent](/nl/manage/voice-assistant/) is ingeschakeld, kan `assist_satellite.announce` ook een bericht uitspreken, eventueel voorafgegaan door een belsignaal. Hiervoor heb je een paneel met een microfoon nodig.
