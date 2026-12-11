---
title: Síntese de voz
description: Como reproduzir vozes de síntese de voz do Home Assistant e anúncios do Assist no altifalante de um painel.
verifiedAppVersion: 1.0.3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Qualquer voz de síntese de voz do Home Assistant, como Piper ou Home Assistant Cloud, pode falar através do leitor multimédia do painel. Para usar o altifalante, não precisa de um microfone nem de ativar o assistente de voz.

<a id="play-an-announcement-with-the-voice-assistant-on"></a>

## Reproduzir um anúncio com o assistente de voz ativo

Se o painel tiver microfone e o [assistente de voz](/pt-pt/manage/voice-assistant/) estiver ativo, `assist_satellite.announce` lê uma mensagem diretamente no painel, que pode ser precedida por um breve sinal sonoro.

<a id="use-a-text-to-speech-voice"></a>

## Usar uma voz de síntese

Escolha um motor de síntese de voz configurado e a entidade `media_player` do painel. Por exemplo:

```yaml
action: tts.speak
target:
  entity_id: tts.piper
data:
  media_player_entity_id: media_player.living_room_panel
  message: 'A máquina de lavar roupa terminou'
```

Substitua os dois identificadores de entidade pelos do seu Home Assistant. O motor gera o áudio da frase e o Panel Assistant envia-o para reprodução no painel pela ligação nativa já existente. O Home Assistant e o painel continuam a precisar de uma via funcional para o áudio.

Se necessário, ajuste primeiro o volume do leitor multimédia do painel. Para falar em várias divisões, indique uma lista de entidades de leitor multimédia dos painéis em `media_player_entity_id`.
