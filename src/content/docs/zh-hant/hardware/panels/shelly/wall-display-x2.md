---
title: Shelly Wall Display X2
description: Shelly Wall Display X2 的硬體資訊。這款 6.9 吋面板採用 SC7731E，執行 Android 8.1，代號為 Pegasus。
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6.9 吋，1440 × 720
support: Untested
root: 此型號尚未確認
webview_ships_with: '尚未確認'
webview_can_reach: '尚未確認，此型號尚未驗證 WebView 提供者的更新方式'
released: '2025-01（估計）'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**未測試過此型號的實機。** Panel Assistant 會將它配對到隨附的舊版 Shelly 設定檔，這個設定檔尚未在 X2 上運行過。請參閱 [Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/)，了解整個系列共通的資料來源、韌體 OTA 機制、存取方式和安全性注意事項。
:::

Wall Display X2 的韌體代號為 **Pegasus**，是一款 6.9 吋 1440×720 的面板，採用 Spreadtrum/UNISOC SC7731E（Cortex-A7），搭載 Android 8.1。它與[初代](/zh-hant/hardware/panels/shelly/wall-display/)同屬舊版 **WallDisplay**（armeabi-v7a）OTA 更新分支。

<a id="initial-debugging-access"></a>

## 初次取得偵錯存取權

**不用電腦、透過 TCP 連接埠 5555 使用網路 ADB：此型號尚未確認。** 初次使用 USB 偵錯和解鎖製造商選單的方式也尚未驗證。[X2i 的操作步驟](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)僅在 X2i 上確認過。共用韌體不足以證明此型號也適用。請向 Shelly 詢問適用於你的型號和韌體的步驟。確定 USB 偵錯已啟用且有 USB 資料連線後，再使用 [USB 安裝程式](/zh-hant/install/install-over-usb/)。支援 root 的建置版本本身並不會啟用偵錯。

<a id="also-sold-as"></a>

## 其他名稱

Shelly Wall Display X2、SAWD-2A1XX10EU1，韌體代號 Pegasus，裝置 ID 為 e500_7731e_32u_o。

|         |                                                                                                                                                                                                                              |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Spreadtrum/UNISOC **SC7731E**，Cortex-A7                                                                                                                                                                                     |
| 螢幕    | **1440×720**，6.9 吋                                                                                                                                                                                                         |
| Android | 8.1                                                                                                                                                                                                                          |
| ABI     | armeabi-v7a                                                                                                                                                                                                                  |
| 感測器  | 文件記載有溫度、濕度、環境光與接近感測器，尚未驗證 Android API 是否可存取                                                                                                                                                    |
| 繼電器  | 1 路輸出                                                                                                                                                                                                                     |
| Root    | 此型號尚未確認，沒有可確認此特定型號之 OTA 建置類型的證據                                                                                                                                                                    |
| 上市    | 約 2025 年 1 月（估計），於 CES 2025 與 Shelly Gen4 系列一同發表（[Shelly 的 CES 2025 媒體頁面](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)）。 |

關於存取方式的完整說明、OTA 更新端點（`WallDisplay` 分支）與韌體版本記錄，請參閱 [Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/)。

<a id="source"></a>

## 資料來源

[Shelly Wall Display X2 知識庫](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)。
