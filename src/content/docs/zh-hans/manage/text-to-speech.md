---
title: 文本转语音
description: 通过面板的扬声器朗读 Home Assistant 消息。
verifiedAppVersion: 1.0.13
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="use-a-text-to-speech-voice"></a>

## 使用文本转语音音色

任何 Home Assistant 文本转语音音色（如 Piper）都可以通过面板朗读消息。无需配备麦克风，也无需启用语音助手。Home Assistant 与面板之间仍需有可用的音频传输路径。

1. 如有需要，请在面板的媒体播放器上[设置音量](/zh-hans/reference/api/#automating-a-panel-from-home-assistant)。
2. 将以下操作添加到您的自动化中。将 `tts.piper` 替换为您所用音色的实体 ID，将 `media_player.living_room_panel` 替换为面板的媒体播放器实体 ID：

   ```yaml
   action: tts.speak
   target:
     entity_id: tts.piper
   data:
     media_player_entity_id: media_player.living_room_panel
     message: 'The washing machine has finished'
   ```

要在多个房间中朗读，请在 `media_player_entity_id` 中提供面板媒体播放器实体列表。

<a id="announce-with-the-voice-assistant"></a>

## 使用语音助手播报

如果已启用[语音助手](/zh-hans/manage/voice-assistant/)，也可以使用 `assist_satellite.announce` 朗读消息，还可以选择在朗读前播放提示音。此功能需要面板配备麦克风。
