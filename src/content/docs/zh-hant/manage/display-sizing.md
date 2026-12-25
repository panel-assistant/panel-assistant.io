---
title: 顯示大小設定
description: 調整畫面密度和文字大小，使面板上的 Home Assistant 儀表板與桌面瀏覽器中的顯示大小一致。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

如果面板上的卡片太大、遭到裁切或太小，請調整密度和文字大小。

1. 在桌面瀏覽器中開啟同一個儀表板。
2. 在 Home Assistant 的 Panel Assistant 側邊欄中選取面板。開啟「**安裝**」，再開啟「**顯示大小設定**」。
3. 調整「**邏輯密度（dpi）**」，直到兩邊的版面一致。密度越高，所有內容就越大；密度越低，所有內容就越小。
4. 調整「**文字大小**」，直到兩邊的文字大小一致。這個控制項會調整儀表板中的文字大小，密度則會調整整體版面。

變更會立即生效，重新啟動後仍會保留。「**重設**」會將密度還原為 Android 的原廠基準密度，並將文字大小還原為 1.0。

<a id="if-display-sizing-is-locked"></a>

## 如果顯示大小設定已鎖定

應用程式目前無法在這台面板上變更這些設定。如果面板使用[內建轉譯器](/zh-hant/manage/built-in-renderer/)，請改在「**設定**」分頁調整「**縮放比例（%）**」。

調整顯示大小通常需要製造商提供的 root 存取權（`su`）或 [root 輔助程式](https://github.com/panel-assistant/android/blob/main/helper/README.md)。即使兩者都沒有，只要面板韌體允許，仍有可能調整。

<a id="recommended-values"></a>

## 建議值

部分支援的型號有建議密度，其中大多數也有建議的文字大小。如果面板既沒有 `su`，也沒有 root 輔助程式，但回報了這些建議值，Panel Assistant 會在透過 ADB 設定時嘗試套用這些值，並在[移除應用程式](/zh-hant/manage/removal-risks/)時嘗試還原先前的數值。
