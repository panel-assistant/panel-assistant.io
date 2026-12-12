---
title: Szövegfelolvasás
description: Home Assistant-szövegfelolvasás és Assist-közlemények lejátszása a panel hangszóróján.
verifiedAppVersion: 1.0.8
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Bármely Home Assistant-szövegfelolvasó hang, például a Piper vagy a Home Assistant Cloud hangja, megszólalhat a panel médialejátszóján. A hangszóró használatához nem kell mikrofon, és a hangasszisztenst sem kell bekapcsolni.

<a id="play-an-announcement-with-the-voice-assistant-on"></a>

## Közlemény lejátszása bekapcsolt hangasszisztenssel

Ha a panelnek van mikrofonja, és a [hangasszisztense](/hu/manage/voice-assistant/) be van kapcsolva, az `assist_satellite.announce` közvetlenül a panelen olvassa fel az üzenetet, igény szerint rövid jelzőhang után.

<a id="use-a-text-to-speech-voice"></a>

## Szövegfelolvasó hang használata

Válassz egy beállított szövegfelolvasó motort és a panel `media_player` entitását. Például így olvastathatsz fel egy üzenetet:

```yaml
action: tts.speak
target:
  entity_id: tts.piper
data:
  media_player_entity_id: media_player.living_room_panel
  message: 'A mosógép végzett'
```

Cseréld ki mindkét entitásazonosítót a saját Home Assistantodban szereplő azonosítóra. A motor előállítja a hangot, a Panel Assistant pedig a panel meglévő natív kapcsolatán küldi el a lejátszási utasítást. A hang továbbításához a Home Assistant és a panel között működő hálózati útvonal szükséges.

Ha szükséges, előre állítsd be a panel médialejátszójának hangerejét. Ha több helyiségben szeretnéd felolvasni az üzenetet, add meg a panelek médialejátszó-entitásainak listáját a `media_player_entity_id` mezőben.
