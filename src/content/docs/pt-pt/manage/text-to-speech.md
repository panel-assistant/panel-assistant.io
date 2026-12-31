---
title: Síntese de voz
description: Ouça as mensagens do Home Assistant em voz alta pelo altifalante de um painel.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Usar uma voz de síntese

Qualquer voz de síntese do Home Assistant, como o Piper, pode falar através do painel. Não precisa de um microfone nem do assistente de voz. Continua a ser necessária uma ligação funcional para transmitir o áudio do Home Assistant para o painel.

1. Se necessário, [ajuste o volume](/pt-pt/reference/api/#automating-a-panel-from-home-assistant) do leitor multimédia do painel.
2. Adicione esta ação à sua automatização. Substitua `tts.piper` pelo ID da entidade da voz escolhida e `media_player.living_room_panel` pelo ID da entidade do leitor multimédia do painel:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Para falar em várias divisões, indique uma lista de leitores multimédia dos painéis em `media_player_entity_id`.

<a id="announce-with-the-voice-assistant"></a>

## Fazer anúncios com o assistente de voz

Se o [assistente de voz](/pt-pt/manage/voice-assistant/) estiver ativo, `assist_satellite.announce` também pode ler uma mensagem, que pode ser precedida por um breve sinal sonoro. Para isso, precisa de um painel com microfone.
