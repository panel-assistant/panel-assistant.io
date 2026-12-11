---
title: 文字轉語音
description: 透過面板喇叭播放 Home Assistant 的文字轉語音和 Assist 廣播。
verifiedAppVersion: 1.0.3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Home Assistant 文字轉語音的各種語音，包括 Piper 或 Home Assistant Cloud 提供的語音，都可以透過面板的媒體播放器播放。使用喇叭無需麥克風，也無需啟用語音助理。

<a id="play-an-announcement-with-the-voice-assistant-on"></a>

## 啟用語音助理時播放廣播

如果面板有麥克風，而且已啟用[語音助理](/zh-hant/manage/voice-assistant/)，`assist_satellite.announce` 就能直接在面板上朗讀訊息，也可以先播放一聲簡短的提示音。

<a id="use-a-text-to-speech-voice"></a>

## 使用文字轉語音

選擇已設定的文字轉語音引擎和面板的 `media_player` 實體。例如：

```yaml
action: tts.speak
target:
  entity_id: tts.piper
data:
  media_player_entity_id: media_player.living_room_panel
  message: '洗衣機已洗完衣服'
```

將兩個實體 ID 換成你在 Home Assistant 使用的 ID。引擎會合成這句話的音訊，Panel Assistant 會利用既有的原生連線讓面板播放。Home Assistant 和面板之間仍須有可用的音訊傳輸途徑。

如有需要，可以事先調整面板媒體播放器的音量。若要在多個房間播放，請在 `media_player_entity_id` 提供面板媒體播放器的實體清單。
