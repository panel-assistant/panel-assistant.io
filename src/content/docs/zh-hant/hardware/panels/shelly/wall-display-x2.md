---
title: Shelly Wall Display X2
description: Shelly Wall Display X2 的硬體資訊。這款 6.9 吋面板採用 SC7731E，執行 Android 8.1，代號為 Pegasus。
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6.9 吋，1440 × 720
support: 尚未測試
root: 此型號尚未確認
webview_ships_with: '尚未確認'
webview_can_reach: '尚未確認，此型號尚未驗證 WebView 提供者的更新方式'
released: '2025-01 (est.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**未測試過此型號的實機。** 請向 Shelly 詢問如何在你的型號和韌體上啟用 USB 偵錯。啟用後，請搭配 USB 資料傳輸線使用 [USB 安裝程式](/zh-hant/install/install-over-usb/)。

<a id="initial-debugging-access"></a>

## 初次取得偵錯存取權

[X2i 的解鎖步驟](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)僅在 X2i 上確認過。尚未確認 X2 是否能在不用電腦的情況下，透過 TCP 連接埠 5555 使用網路 ADB 安裝。

<a id="panel-profile"></a>

## 面板設定檔

從面板應用程式 1.0.10 版起，X2 有了專屬設定檔。這份設定檔是根據 Shelly 的韌體建立的，尚未在實機上驗證。應用程式會依下列代號或型號選用這份設定檔。如果面板只回報主機板名稱 `e500_7731e`，就會使用共用的舊版 Shelly 設定檔。

<a id="specifications"></a>

## 規格

|              |                                                                                           |
| ------------ | ----------------------------------------------------------------------------------------- |
| 型號         | SAWD-2A1XX10EU1                                                                           |
| 代號         | Pegasus                                                                                   |
| 裝置 ID      | e500_7731e_32u_o                                                                          |
| SoC          | Spreadtrum/UNISOC **SC7731E**，Cortex-A7                                                  |
| 螢幕         | **1440×720**，6.9 吋                                                                      |
| Android      | 8.1                                                                                       |
| ABI          | armeabi-v7a                                                                               |
| 音訊         | 文件記載有**麥克風**和 0.8 W **喇叭**，尚未測試語音功能                                   |
| 感測器       | 文件記載有溫度、濕度、環境光與接近感測器，尚未驗證應用程式能否讀取這些感測器的資料        |
| 繼電器       | 1 路輸出，請參閱[繼電器控制](/zh-hant/hardware/panels/shelly/#built-in-sensors-and-relay) |
| Root         | 尚未確認                                                                                  |
| 韌體更新分支 | **WallDisplay**（舊版）                                                                   |
| 上市         | 2025 年 1 月（估計）                                                                      |

韌體更新與存取方式請參閱 [Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/)。

<a id="source"></a>

## 資料來源

- [Shelly X2 知識庫](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Shelly 的 CES 2025 媒體頁面](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
