---
title: 連接面板
description: 在面板上顯示儀表板，並瞭解面板本身的硬體在 Home Assistant 中如何呈現。
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## 選擇儀表板

若要更換設定時選擇的儀表板：

1. 在 Home Assistant 中開啟 **設定 → 裝置與服務 → Panel Assistant**，然後選擇面板裝置。
2. 選擇 **造訪**。
3. 開啟 **設定** 分頁。
4. 在 **首頁儀表板** 下選擇另一個儀表板。

如果儀表板無法載入，請見[啟動與復原](/zh-hant/manage/built-in-renderer/#startup-and-recovery)。如果儀表板運作緩慢，請見[效能](/zh-hant/manage/performance/)。若要更換面板使用的 Home Assistant 帳號，請見[面板帳號](/zh-hant/manage/panel-security/)。

<a id="use-the-panels-hardware"></a>

## 使用面板的硬體

你的機型配備的螢幕、LED、按鈕、感應器和繼電器，都會顯示為面板裝置的實體。你可以在自動化中使用這些實體。[硬體頁面](/zh-hant/hardware/)會說明各面板配備哪些硬體。

<a id="open-the-status-page"></a>

## 開啟狀態頁面

選擇 **造訪** 即可在 Panel Assistant 側邊欄開啟狀態頁面。這個頁面會顯示面板目前的運作情況、診斷報告和 **設定** 分頁。

每個面板也會在你的區域網路上提供這個頁面，預設網址為 `http://<panel>:8888/`。請將 `<panel>` 替換成路由器裝置清單中的面板位址。當 Home Assistant 無法連上面板時，**造訪** 會改為連到這個區域網路上的頁面。

這個頁面是為[受信任的家庭網路](/zh-hant/reference/security/)設計的。請將此頁面的存取權視同面板本身的存取權。
