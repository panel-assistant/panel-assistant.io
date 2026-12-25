---
title: Shelly Wall Display（初代）
description: 初代 Shelly Wall Display 的硬體資訊。這款 4 吋面板採用 MT6580，執行 Android 7，代號為 Stargate。
vendor: Shelly
model: Wall Display（初代）
soc: MT6580
android: '7.0'
screen: 4 吋，480 × 480
support: 研究中
root: 尚未確認。基礎建置版本為 userdebug，未經實機驗證
webview_ships_with: '原廠版本尚未確認'
webview_can_reach: '可透過 Shelly 官方 WebView ZIP 使用 Chromium 119.0.6045.194，這是 Android 7 支援的最高主版本'
released: '2023-09 (est.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display（初代）
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**此型號無法安裝 Panel Assistant。** 它搭載的 Android 7.0 低於最低需求 Android 8.0。如果韌體版本為 2.3.0 或更新版本，仍可使用 Shelly [內建的 Home Assistant 瀏覽器](/zh-hant/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware)。

尚未測試過此型號的實機。韌體和更新資訊請參閱 [Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/)。

<a id="initial-debugging-access"></a>

## 初次取得偵錯存取權

尚未確認如何在此型號上啟用 USB 偵錯。也尚未確認能否不用電腦，透過 TCP 連接埠 5555 使用網路 ADB。

[X2i 的操作步驟](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)僅在 X2i 上確認過。共用韌體不足以證明此型號也適用。請向 Shelly 詢問適用於你的型號和韌體的步驟。

<a id="specification"></a>

## 規格

|                       |                                                                                                                                                                                          |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 型號                  | SAWD-0A1XX10EU1                                                                                                                                                                          |
| 韌體                  | 代號為 **Stargate**，裝置 ID 為 `k400_mt6580_32_n`，與 [X2](/zh-hant/hardware/panels/shelly/wall-display-x2/) 共用舊版 **WallDisplay** OTA 更新分支                                      |
| SoC                   | MediaTek **MT6580**                                                                                                                                                                      |
| 螢幕                  | **480×480 正方形**，4 吋                                                                                                                                                                 |
| Android               | 7.0                                                                                                                                                                                      |
| ABI                   | armeabi-v7a                                                                                                                                                                              |
| 音訊                  | 尚未確認是否配備**麥克風**或**喇叭**                                                                                                                                                     |
| 感測器                | 文件記載有溫度、濕度和環境光感測器，尚未驗證 Android API 是否可存取                                                                                                                      |
| 繼電器                | 1 路輸出                                                                                                                                                                                 |
| WebView（瀏覽器引擎） | 標準 OTA 不含 WebView。[Shelly 另行提供的 ZIP](/zh-hant/hardware/panels/shelly/#webview) 可安裝 `com.google.android.webview` **119.0.6045.194**，這是 Android 7 可用的最新版本           |
| Root（完整控制權）    | 尚未確認。OTA 宣告基礎建置版本為 `userdebug`（`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`），因此**若**能透過 adb 連線，`adb root` 可能可用，但尚未在實機上確認。       |
| 上市                  | 2023 年 9 月（估計），同月在柏林 IFA 首次展出（[Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/)） |

<a id="source"></a>

## 資料來源

[Shelly Wall Display 知識庫](https://kb.shelly.cloud/knowledge-base/shelly-wall-display)。
