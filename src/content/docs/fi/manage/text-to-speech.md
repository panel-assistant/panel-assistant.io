---
title: Tekstistä puheeksi
description: Toista Home Assistantin viestit puheena paneelin kaiuttimesta.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Käytä tekstistä puheeksi -ääntä

Kaikkia Home Assistantin tekstistä puheeksi -ääniä, esimerkiksi Piperin ääniä, voi toistaa paneelin kautta. Et tarvitse mikrofonia tai puheavustajaa. Home Assistantin ja paneelin välillä on silti oltava toimiva yhteys äänen siirtoa varten.

1. [Säädä tarvittaessa äänenvoimakkuutta](/fi/reference/api/#automating-a-panel-from-home-assistant) paneelin mediasoittimessa.
2. Lisää tämä toiminto automaatioosi. Korvaa `tts.piper` käyttämäsi äänen entiteettitunnuksella ja `media_player.living_room_panel` paneelisi mediasoittimen entiteettitunnuksella:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Voit toistaa puheen useassa huoneessa antamalla kenttään `media_player_entity_id` luettelon paneelien mediasoittimista.

<a id="announce-with-the-voice-assistant"></a>

## Toista kuulutus puheavustajalla

Jos [puheavustaja](/fi/manage/voice-assistant/) on käytössä, voit toistaa viestin puheena myös toiminnolla `assist_satellite.announce`. Halutessasi voit toistaa ensin merkkiäänen. Tämä edellyttää, että paneelissa on mikrofoni.
