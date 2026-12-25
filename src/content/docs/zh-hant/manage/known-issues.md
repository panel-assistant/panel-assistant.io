---
title: 已知問題
description: Panel Assistant 與面板應用程式的已知限制及各項處理方式。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

若遇到其他問題，請到[問題追蹤器](https://github.com/panel-assistant/ha-integration/issues)回報，並附上面板型號和你觀察到的情況。

<a id="voice-can-start-switched-on"></a>

## 語音功能可能預設開啟

如果不希望面板偵聽喚醒詞，請開啟面板的[**設定**頁面](/zh-hant/manage/voice-assistant/#turn-it-on)，在 **語音** 區塊關閉 **語音助理**。如果 Panel Assistant 已知道面板有麥克風，語音功能預設會開啟，除非你先前已將它關閉。

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## 面板喚醒時可能會要求輸入 PIN

若要讓面板喚醒後直接顯示儀表板，請移除螢幕鎖定 PIN。部分面板可能會在螢幕關閉時鎖定。

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## 沒有 root 權限的面板在還原時可能會略過部分設定

請檢查還原結果，確認是否有設定遭略過或還原失敗。已取得 root 權限的面板所建立的備份，可能包含[沒有 root 權限的面板](/zh-hant/hardware/guides/root-access/#routes-by-panel)無法套用的設定。還原時會列出略過的設定，並套用支援的設定。
