---
title: Sintesi vocale
description: Fai leggere ad alta voce i messaggi di Home Assistant tramite l'altoparlante di un pannello.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Usa una voce sintetica

Puoi usare qualsiasi voce sintetica di Home Assistant, come Piper, per far parlare il pannello. Non servono né un microfono né l'assistente vocale. L'audio deve comunque poter passare da Home Assistant al pannello.

1. Se necessario, [imposta il volume](/it/reference/api/#automating-a-panel-from-home-assistant) del lettore multimediale del pannello.
2. Aggiungi questa azione alla tua automazione. Sostituisci `tts.piper` con l'ID dell'entità della voce scelta e `media_player.living_room_panel` con quello del lettore multimediale del pannello:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Per far leggere il messaggio in più stanze, specifica in `media_player_entity_id` un elenco di lettori multimediali dei pannelli.

<a id="announce-with-the-voice-assistant"></a>

## Fai un annuncio con l'assistente vocale

Se l'[assistente vocale](/it/manage/voice-assistant/) è attivo, anche `assist_satellite.announce` può pronunciare un messaggio, facoltativamente preceduto da un breve segnale acustico. Per questa funzione serve un pannello con microfono.
