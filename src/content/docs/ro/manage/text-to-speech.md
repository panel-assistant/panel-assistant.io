---
title: Sinteză vocală
description: Redă mesajele din Home Assistant prin difuzorul panoului.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Folosește o voce de sinteză

Orice voce de sinteză din Home Assistant, de exemplu Piper, poate reda mesaje prin panou. Nu ai nevoie de microfon sau de asistentul vocal. Home Assistant și panoul au în continuare nevoie de o cale funcțională pentru transmiterea sunetului.

1. Dacă este nevoie, [reglează volumul](/ro/reference/api/#automating-a-panel-from-home-assistant) playerului media al panoului.
2. Adaugă această acțiune la automatizarea ta. Înlocuiește `tts.piper` cu ID-ul entității vocii tale și `media_player.living_room_panel` cu ID-ul entității playerului media al panoului:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Pentru a reda mesajul în mai multe încăperi, specifică în `media_player_entity_id` o listă de entități ale playerelor media de pe panouri.

<a id="announce-with-the-voice-assistant"></a>

## Redă un anunț cu asistentul vocal

Dacă [asistentul vocal](/ro/manage/voice-assistant/) este activat, poți reda mesaje și cu `assist_satellite.announce`, opțional cu un semnal sonor înainte. Pentru aceasta ai nevoie de un panou cu microfon.
