---
title: Szövegfelolvasás
description: A Home Assistant üzeneteinek felolvasása a panel hangszóróján.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Szövegfelolvasó hang használata

A panelen a Home Assistant bármely szövegfelolvasó hangja megszólalhat, például a Piper. Ehhez sem mikrofonra, sem hangasszisztensre nincs szükség. A hang továbbításához továbbra is működő útvonal szükséges a Home Assistant és a panel között.

1. Ha szükséges, [állítsd be a hangerőt](/hu/reference/api/#automating-a-panel-from-home-assistant) a panel médialejátszóján.
2. Add hozzá ezt a műveletet az automatizálásodhoz. A `tts.piper` helyére írd a szövegfelolvasó hang entitásazonosítóját, a `media_player.living_room_panel` helyére pedig a panel médialejátszójának entitásazonosítóját:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Ha több helyiségben szeretnéd felolvastatni az üzenetet, add meg a panelek médialejátszóinak listáját a `media_player_entity_id` mezőben.

<a id="announce-with-the-voice-assistant"></a>

## Közlemény lejátszása a hangasszisztenssel

Ha a [hangasszisztens](/hu/manage/voice-assistant/) be van kapcsolva, az `assist_satellite.announce` is felolvashatja az üzenetet, igény szerint rövid jelzőhang után. Ehhez mikrofonnal rendelkező panel szükséges.
