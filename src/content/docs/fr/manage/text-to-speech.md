---
title: Synthèse vocale
description: Diffusez les messages de Home Assistant par le haut-parleur d’un panneau.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Utiliser une voix de synthèse vocale

Toute voix de synthèse vocale de Home Assistant, comme Piper, peut parler via le haut-parleur du panneau. Vous n’avez besoin ni d’un microphone ni de l’assistant vocal. La transmission audio entre Home Assistant et le panneau doit toutefois fonctionner.

1. Si nécessaire, [réglez le volume](/fr/reference/api/#automating-a-panel-from-home-assistant) du lecteur multimédia du panneau.
2. Ajoutez cette action à votre automatisation. Remplacez `tts.piper` par l’identifiant d’entité de votre voix et `media_player.living_room_panel` par celui du lecteur multimédia de votre panneau :

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Pour diffuser le message dans plusieurs pièces, indiquez dans `media_player_entity_id` la liste des lecteurs multimédias des panneaux.

<a id="announce-with-the-voice-assistant"></a>

## Diffuser une annonce avec l’assistant vocal

Si l’[assistant vocal](/fr/manage/voice-assistant/) est activé, `assist_satellite.announce` peut aussi énoncer un message, éventuellement précédé d’un carillon. Le panneau doit disposer d’un microphone.
