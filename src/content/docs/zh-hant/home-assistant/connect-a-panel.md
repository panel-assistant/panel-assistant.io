---
title: 連線面板
description: 在面板上顯示你的儀表板，並瞭解面板本身的硬體會如何出現在 Home Assistant。
---

面板加入 Home Assistant 後會用兩種方式連線。一種在面板螢幕上顯示儀表板，另一種將面板自己的硬體接入 Home Assistant，成為其中的實體。

## 在面板上顯示儀表板

新增面板時，請在面板的設定精靈中選擇儀表板。日後若要更換，請在 Home Assistant 的面板裝置頁面選擇 **造訪**（Visit），開啟面板的狀態頁面後再選另一個儀表板。儀表板由面板自行載入。[開啟實體篩選](/zh-hant/manage/performance/)後，面板會找出儀表板用到的實體，只向 Home Assistant 取得那些實體。儀表板如何載入，以及載入失敗時面板會怎麼處理，請見[內建繪製引擎](/zh-hant/manage/built-in-renderer/)。

## Home Assistant 中的面板硬體

你的機型配備的螢幕、LED、按鈕、感應器和繼電器，都會顯示為 Home Assistant 中該面板裝置的實體。這樣一來，實體按鈕可以觸發自動化，LED 則可顯示任意狀態。可用的實體取決於該機型的硬體設定檔。[硬體頁面](/zh-hant/hardware/)會說明各面板提供哪些實體。

## 面板的狀態頁面

在 Home Assistant 的面板裝置頁面選擇 **造訪**（Visit），即可開啟面板的狀態頁面。這個頁面由各面板在區域網路上提供，預設使用連接埠 **8888**，例如 `http://<panel>:8888/`。你可以在這裡選擇儀表板、查看面板目前的運作情況，並閱讀診斷報告。這個頁面是為受信任的家庭網路設計的，請比照你管理面板本身存取權的方式管理這個頁面。[API 參考資料](/zh-hant/reference/api/)和[安全性參考資料](/zh-hant/reference/security/)說明可用功能及信任模型。
