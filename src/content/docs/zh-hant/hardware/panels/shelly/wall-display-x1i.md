---
title: Shelly Wall Display X1i
description: Shelly Wall Display X1i 的硬體資訊。這款 4 吋面板採用 RK3326-S，執行 Android 11，代號為 Cally。
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 吋，720 × 720
support: Untested
root: 此型號尚未確認
webview_ships_with: '尚未確認'
webview_can_reach: '尚未確認，此型號尚未驗證 WebView 提供者的更新方式'
released: '2026-07（估計）'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[請維持韌體 2.8.5 或更早版本]
**在相容性驗證完成前，請勿將 Shelly Wall Display X1i 升級至韌體 2.8.6 或 2.8.7。** 韌體 2.8.6 和 2.8.7 移除了允許個別型號略過裝置擁有者鎖定的檢查，並加入 `ACTION_PREFERRED_ACTIVITY_CHANGED` 監控機制。每當 Stargate 的主要 Activity 執行或 HOME 應用程式變更時，這個機制都會無條件將 Shelly 的 Stargate 啟動器重新設為永久偏好的 HOME 應用程式。韌體也移除了 **Uninstall all updates**（解除安裝所有更新）選項。請參閱[系列韌體公告](/zh-hant/hardware/panels/shelly/#current-firmware-and-compatibility)。
:::

:::note
**未測試過此型號的實機。** 請參閱 [Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/)，了解整個系列共通的資料來源、韌體 OTA 機制、存取方式和安全性注意事項。
:::

Wall Display X1i 的韌體代號為 **Cally**，是一款 4 吋 720×720 的面板，採用 Rockchip RK3326-S（Cortex-A35），搭載 Android 11。它與 [X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/)、[XL](/zh-hant/hardware/panels/shelly/wall-display-xl/)、Maverick 和 Dayna 同屬新版 **WallDisplayV2**（arm64-v8a）OTA 更新分支，可使用內建的 AppStore。

<a id="initial-debugging-access"></a>

## 初次取得偵錯存取權

**不用電腦、透過 TCP 連接埠 5555 使用網路 ADB：此型號尚未確認。** 初次使用 USB 偵錯和解鎖製造商選單的方式也尚未驗證。[X2i 的操作步驟](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)僅在 X2i 上確認過。共用韌體不足以證明此型號也適用。請向 Shelly 詢問適用於你的型號和韌體的步驟。確定 USB 偵錯已啟用且有 USB 資料連線後，再使用 [USB 安裝程式](/zh-hant/install/install-over-usb/)。支援 root 的建置版本本身並不會啟用偵錯。

<a id="also-sold-as"></a>

## 其他名稱

Shelly Wall Display X1i，韌體代號 Cally。

|         |                                                                                                                                                                                                                                                      |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **RK3326-S**，Cortex-A35                                                                                                                                                                                                                    |
| 螢幕    | **720×720 正方形**，4 吋                                                                                                                                                                                                                             |
| Android | 11                                                                                                                                                                                                                                                   |
| ABI     | arm64-v8a                                                                                                                                                                                                                                            |
| 感測器  | 文件記載有環境光和接近感測器。沒有溫度或濕度感測器，尚未驗證 Android API 是否可存取感測器                                                                                                                                                            |
| 繼電器  | 底座可更換，標準底座為 1 路輸出，可選購 2 路輸出底座                                                                                                                                                                                                 |
| Root    | 此型號尚未確認。新版 OTA 未宣告建置類型。在原廠韌體 2.5.4 的 [Wall Display X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/) 上實測，可從設定應用程式解鎖開發人員選項與 USB 偵錯，接著即可連上 ADB，仍無 root 權限。此型號是否相同，尚未測試。 |
| 上市    | 約 2026 年 7 月（估計）。Shelly 於 2026 年 7 月 15 日發表 X1i（[TechBuzz Ireland 上市報導，2026 年 7 月](https://techbuzzireland.com/2026/07/15/shelly-expands-its-smart-home-portfolio-with-wall-display-x1i-and-blu-motion-zb/)）。                |

從 Panel Assistant 1.0 起，X1i 使用共用的 Shelly 設定檔，沿用 [X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/) 對此韌體的實測結果：無需 root 即可完全關閉螢幕，並提供返回和主畫面功能，但無最近使用的應用程式功能。Panel Assistant 啟動時會在面板上檢查 X1i 自身的感測器。目前沒有經過確認的 X1i 實機，歡迎裝置擁有者提供回報。請參閱 [X2i 的測試結果對其他型號的意義](/zh-hant/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line)。

關於存取方式的完整說明、OTA 更新端點（`WallDisplayV2` 分支）與韌體版本記錄，請參閱 [Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/)。

<a id="source"></a>

## 資料來源

[Shelly Wall Display X1i 知識庫](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i)。
