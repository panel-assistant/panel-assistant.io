---
title: Shelly Wall Display（初代）
description: 初代 Shelly Wall Display 的硬體資訊。這款 4 吋面板採用 MT6580，執行 Android 7，代號為 Stargate。
vendor: Shelly
model: Wall Display（初代）
soc: MT6580
android: '7.0'
screen: 4 吋，480 × 480
support: Research
root: 尚未確認。基礎建置版本為 userdebug，未經實機驗證
webview_ships_with: '原廠版本尚未確認'
webview_can_reach: '可透過 Shelly 官方 WebView ZIP 使用 Chromium 119.0.6045.194，這是 Android 7 支援的最高主版本'
released: '2023-09（估計）'
evidence: [firmware, documented]
sidebar:
  label: Wall Display（初代）
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**僅供研究，未測試過此型號的實機。** 請參閱 [Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/)，了解整個系列共通的資料來源、韌體 OTA 機制、存取方式和安全性注意事項。
:::

:::caution
**出廠搭載 Android 7.0**，低於 Panel Assistant 支援的最低 Android 版本。
:::

初代 Wall Display 的韌體代號為 **Stargate**，是 [Shelly Wall Display 系列](/zh-hant/hardware/panels/shelly/)的入門型號。這款 4 吋 480×480 面板採用 MediaTek MT6580，搭載 Android 7，與 [X2](/zh-hant/hardware/panels/shelly/wall-display-x2/) 同屬舊版 **WallDisplay**（armeabi-v7a）OTA 更新分支。

<a id="initial-debugging-access"></a>

## 初次取得偵錯存取權

**不用電腦、透過 TCP 連接埠 5555 使用網路 ADB：此型號尚未確認。** 初次使用 USB 偵錯和解鎖製造商選單的方式也尚未驗證。[X2i 的操作步驟](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)僅在 X2i 上確認過。共用韌體不足以證明此型號也適用。請向 Shelly 詢問適用於你的型號和韌體的步驟。即使能取得偵錯存取權，也無法安裝。Android 7.0 低於 Panel Assistant 支援的最低版本，因此此型號沒有適用的安裝方式。

<a id="also-sold-as"></a>

## 其他名稱

Shelly Wall Display、SAWD-0A1XX10EU1，韌體代號 Stargate，裝置 ID 為 k400_mt6580_32_n。

|         |                                                                                                                                                                                                                                                                          |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC     | MediaTek **MT6580**                                                                                                                                                                                                                                                      |
| 螢幕    | **480×480 正方形**，4 吋                                                                                                                                                                                                                                                 |
| Android | 7.0                                                                                                                                                                                                                                                                      |
| ABI     | armeabi-v7a                                                                                                                                                                                                                                                              |
| 感測器  | 文件記載有溫度、濕度和環境光感測器，尚未驗證 Android API 是否可存取                                                                                                                                                                                                      |
| 繼電器  | 1 路輸出                                                                                                                                                                                                                                                                 |
| WebView | 標準 OTA 不含 WebView。Shelly 另行提供 ZIP，可安裝 `com.google.android.webview` **119.0.6045.194**                                                                                                                                                                       |
| Root    | 此型號尚未確認。OTA 宣告基礎建置版本為 `userdebug`（`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`），因此**若**能建立 ADB 連線，`adb root` 可能可用，但還未在實機上確認。                                                                                 |
| 上市    | 約 2023 年 9 月（估計）。Shelly 於 2023 年 9 月在柏林 IFA 首次展出 Wall Display（[Maison et Objet Domotique 對 Shelly 在 2023 年柏林 IFA 展出的產品報導](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/)）。 |

關於存取方式的完整說明、OTA 更新端點（`WallDisplay` 分支）與韌體版本記錄，請參閱 [Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/)。

<a id="source"></a>

## 資料來源

[Shelly Wall Display 知識庫](https://kb.shelly.cloud/knowledge-base/shelly-wall-display)。
