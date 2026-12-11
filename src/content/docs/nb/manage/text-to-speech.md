---
title: Tekst til tale
description: Bruk tekst-til-tale-stemmer fra Home Assistant og spill av kunngjøringer fra Assist i høyttaleren på panelet.
verifiedAppVersion: 1.0.3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Alle tekst-til-tale-stemmer fra Home Assistant, for eksempel Piper eller Home Assistant Cloud, kan snakke gjennom mediespilleren på panelet. Du trenger verken en mikrofon eller en aktiv stemmeassistent for å bruke høyttaleren.

<a id="play-an-announcement-with-the-voice-assistant-on"></a>

## Spill av en kunngjøring med stemmeassistenten på

Hvis panelet har mikrofon og [stemmeassistenten](/nb/manage/voice-assistant/) er slått på, leser `assist_satellite.announce` opp en melding direkte på panelet. Du kan velge å spille av en kort varsellyd først.

<a id="use-a-text-to-speech-voice"></a>

## Bruk en tekst-til-tale-stemme

Velg en konfigurert tekst-til-tale-motor og panelets `media_player`-entitet. For eksempel:

```yaml
action: tts.speak
target:
  entity_id: tts.piper
data:
  media_player_entity_id: media_player.living_room_panel
  message: 'Vaskemaskinen er ferdig'
```

Erstatt begge entitets-ID-ene med de du bruker i Home Assistant. Motoren lager lyd av teksten, og Panel Assistant sender avspillingen til panelet over den eksisterende innebygde tilkoblingen. Home Assistant og panelet trenger fortsatt en fungerende forbindelse for lyden.

Still inn volumet på panelets mediespiller på forhånd ved behov. Hvis meldingen skal leses opp i flere rom, oppgir du en liste med entitetene for panelenes mediespillere i `media_player_entity_id`.
