---
title: Sinteză vocală
description: Redarea vocilor de sinteză din Home Assistant și a anunțurilor Assist prin difuzorul panoului.
verifiedAppVersion: 1.0.3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Orice voce de sinteză din Home Assistant, de exemplu Piper sau Home Assistant Cloud, poate reda mesaje prin playerul media al panoului. Poți folosi difuzorul fără microfon și fără să activezi asistentul vocal.

<a id="play-an-announcement-with-the-voice-assistant-on"></a>

## Redă un anunț cu asistentul vocal activat

Dacă panoul are microfon și [asistentul vocal](/ro/manage/voice-assistant/) este activat, acțiunea `assist_satellite.announce` redă un mesaj direct pe panou, opțional cu un semnal sonor scurt înainte.

<a id="use-a-text-to-speech-voice"></a>

## Folosește o voce de sinteză

Alege un motor de sinteză vocală configurat și entitatea `media_player` a panoului. De exemplu:

```yaml
action: tts.speak
target:
  entity_id: tts.piper
data:
  media_player_entity_id: media_player.living_room_panel
  message: 'Mașina de spălat a terminat'
```

Înlocuiește ambele ID-uri de entitate cu cele din Home Assistant. Motorul generează sunetul, iar Panel Assistant trimite panoului cererea de redare prin conexiunea nativă existentă. Home Assistant și panoul au în continuare nevoie de o cale funcțională pentru transmiterea sunetului.

Dacă este nevoie, reglează mai întâi volumul playerului media al panoului. Pentru a reda mesajul în mai multe încăperi, specifică în `media_player_entity_id` o listă de entități ale playerelor media de pe panouri.
