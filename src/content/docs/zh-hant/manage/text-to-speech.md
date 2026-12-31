---
title: 文字轉語音
description: 透過面板喇叭朗讀 Home Assistant 的訊息。
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## 使用文字轉語音

Home Assistant 的任何文字轉語音服務（例如 Piper）都可以透過面板朗讀訊息。無需麥克風，也無需啟用語音助理。Home Assistant 和面板之間仍須有可用的音訊傳輸途徑。

1. 如有需要，請在面板的媒體播放器上[調整音量](/zh-hant/reference/api/#automating-a-panel-from-home-assistant)。
2. 將以下動作加入自動化。將 `tts.piper` 換成你使用的文字轉語音實體 ID，並將 `media_player.living_room_panel` 換成面板媒體播放器的實體 ID：

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

若要在多個房間朗讀訊息，請將 `media_player_entity_id` 設為面板媒體播放器的實體 ID 清單。

<a id="announce-with-the-voice-assistant"></a>

## 使用語音助理廣播

如果已啟用[語音助理](/zh-hant/manage/voice-assistant/)，也可以使用 `assist_satellite.announce` 朗讀訊息，並可選擇先播放一聲提示音。這項功能需要配備麥克風的面板。
