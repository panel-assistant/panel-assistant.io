---
title: Перетворення тексту на мовлення
description: Озвучуйте повідомлення Home Assistant через динамік панелі.
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## Використати голос синтезу мовлення

Будь-який голос синтезу мовлення Home Assistant, як-от Piper, може звучати через панель. Для цього вам не потрібні ні мікрофон, ні голосовий асистент. Home Assistant і панель усе одно потребують робочого маршруту для передавання аудіо.

1. За потреби [установіть гучність](/uk/reference/api/#automating-a-panel-from-home-assistant) медіаплеєра панелі.
2. Додайте цю дію до автоматизації. Замініть `tts.piper` на ідентифікатор сутності вашого голосу, а `media_player.living_room_panel` — на ідентифікатор медіаплеєра вашої панелі:

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

Щоб озвучити текст у кількох кімнатах, укажіть список медіаплеєрів панелей у `media_player_entity_id`.

<a id="announce-with-the-voice-assistant"></a>

## Озвучити оголошення за допомогою голосового асистента

Якщо [голосовий асистент](/uk/manage/voice-assistant/) увімкнений, `assist_satellite.announce` також може озвучувати повідомлення й за бажанням відтворювати перед ними короткий звуковий сигнал. Для цього потрібна панель із мікрофоном.
