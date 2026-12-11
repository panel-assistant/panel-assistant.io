---
title: 'Tekst til tale'
description: 'Afspil tekst til tale og Assist-meddelelser fra Home Assistant via panelets højttaler.'
verifiedAppVersion: 1.0.3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Alle stemmer til tekst til tale i Home Assistant, f.eks. Piper eller Home Assistant Cloud, kan tale gennem panelets medieafspiller. Du kan bruge højttaleren uden mikrofon og uden at slå stemmeassistenten til.

<a id="play-an-announcement-with-the-voice-assistant-on"></a>

## Afspil en meddelelse med stemmeassistenten slået til

Hvis panelet har en mikrofon, og dets [stemmeassistent](/da/manage/voice-assistant/) er slået til, læser `assist_satellite.announce` en meddelelse op direkte på panelet, eventuelt efter en kort lyd.

<a id="use-a-text-to-speech-voice"></a>

## Brug en stemme til tekst til tale

Vælg en konfigureret motor til tekst til tale og panelets `media_player`-entitet, som i dette eksempel.

```yaml
action: tts.speak
target:
  entity_id: tts.piper
data:
  media_player_entity_id: media_player.living_room_panel
  message: 'Vaskemaskinen er færdig'
```

Erstat begge entitets-id'er med dem, du bruger i Home Assistant. Motoren omdanner teksten til lyd, og Panel Assistant sender afspilningen til panelet via den eksisterende direkte forbindelse. Der skal stadig være en fungerende forbindelse til lyd mellem Home Assistant og panelet.

Indstil om nødvendigt først lydstyrken på panelets medieafspiller. Hvis meddelelsen skal afspilles i flere rum, skal du angive en liste over panelernes medieafspillere i `media_player_entity_id`.
