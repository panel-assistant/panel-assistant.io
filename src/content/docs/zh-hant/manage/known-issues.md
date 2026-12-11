---
title: 已知問題
description: Panel Assistant 與相應面板應用程式的已知限制及處理方式。
---

這個頁面列出已知限制與各項處理方式。若遇到其他情況，請到[問題追蹤器](https://github.com/panel-assistant/ha-integration/issues)回報，並附上面板型號和你觀察到的情況。

<a id="voice-starts-on-where-the-device-profile-declares-a-microphone"></a>

## 裝置設定檔宣告有麥克風時，語音功能預設開啟

如果面板的裝置設定檔宣告有麥克風，語音功能預設會開啟。你先前若已關閉，就會維持關閉。如果不希望面板偵聽喚醒詞，請到面板的 **設定**頁面，在 **語音**區塊關閉 **語音助理**。

<a id="a-screen-lock-pin-may-be-needed-after-a-full-screen-off"></a>

## 螢幕完全關閉後可能需要輸入螢幕鎖定 PIN

如果面板透過 Android 的螢幕逾時或裝置管理功能關閉螢幕，且已設定螢幕鎖定 PIN，喚醒時可能需要輸入 PIN。若要讓面板喚醒後直接顯示儀表板，請移除 PIN。

<a id="two-entities-are-gone"></a>

## 兩個實體已移除

獨立的攝影機快照影像實體已移除，請改用面板的攝影機實體。有揚聲器的面板也移除了獨立的音量數值實體，請使用媒體播放器的音量功能，呼叫 `media_player.volume_set`。修復項目會列出仍使用音量數值實體的自動化和指令碼。已移除的快照影像實體沒有相應的修復項目，請自行檢查哪些地方仍在使用它。

<a id="restoring-a-backup-onto-a-panel-without-root-can-skip-settings"></a>

## 在沒有 root 權限的面板上還原備份時，可能會略過部分設定

在已取得 root 權限的面板上建立的設定備份，可能包含沒有 root 權限的面板無法套用的設定。還原時會列出略過的不可用設定，並套用支援的設定。請檢查還原結果，確認是否有設定遭略過或發生失敗。
