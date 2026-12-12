---
title: Tekstistä puheeksi
description: Toista Home Assistantin tekstistä puheeksi -äänet ja Assist-kuulutukset paneelin kaiuttimesta.
verifiedAppVersion: 1.0.8
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Kaikkia Home Assistantin tekstistä puheeksi -ääniä, esimerkiksi Piperin tai Home Assistant Cloudin ääniä, voi toistaa paneelin mediasoittimella. Kaiutinta voi käyttää ilman mikrofonia ja puheavustajaa.

<a id="play-an-announcement-with-the-voice-assistant-on"></a>

## Toista kuulutus, kun puheavustaja on käytössä

Jos paneelissa on mikrofoni ja sen [puheavustaja](/fi/manage/voice-assistant/) on käytössä, `assist_satellite.announce` lukee viestin suoraan paneelissa. Viestiä voi edeltää lyhyt merkkiääni.

<a id="use-a-text-to-speech-voice"></a>

## Käytä tekstistä puheeksi -ääntä

Valitse käyttöön otettu puhesynteesimoottori ja paneelin `media_player`-entiteetti. Esimerkki:

```yaml
action: tts.speak
target:
  entity_id: tts.piper
data:
  media_player_entity_id: media_player.living_room_panel
  message: 'Pesukoneen ohjelma on päättynyt'
```

Korvaa molemmat entiteettitunnukset oman Home Assistantisi tunnuksilla. Moottori muodostaa puheen, ja Panel Assistant käynnistää toiston paneelissa sen olemassa olevan natiiviyhteyden kautta. Home Assistantin ja paneelin välillä on oltava toimiva yhteys äänen siirtoa varten.

Säädä tarvittaessa paneelin mediasoittimen äänenvoimakkuus etukäteen. Voit toistaa puheen useassa huoneessa antamalla luettelon paneelien mediasoitinentiteeteistä kentässä `media_player_entity_id`.
