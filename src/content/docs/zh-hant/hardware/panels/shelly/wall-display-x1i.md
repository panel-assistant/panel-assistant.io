---
title: Shelly Wall Display X1i
description: Shelly Wall Display X1i 的硬體資訊。這款 4 吋面板採用 RK3326-S，執行 Android 11，代號為 Cally。
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 吋，720 × 720
support: 尚未測試
root: 此型號尚未確認
webview_ships_with: '尚未確認'
webview_can_reach: '尚未確認，此型號尚未驗證 WebView 提供者的更新方式'
released: '2026-07 (est.)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[請維持韌體 2.8.5 或更早版本]
**目前請勿升級至韌體 2.8.6 或更新版本。**

在 2.8.6 和 2.8.7 版中，每當 Shelly 的啟動器執行或主畫面應用程式變更時，Shelly 的主畫面就會取代 Panel Assistant。這兩個版本也移除了**解除安裝所有更新**選項，因此無法從 Shelly 的設定還原至舊版。

請參閱[目前的韌體與相容性](/zh-hant/hardware/panels/shelly/#current-firmware-and-compatibility)。
:::

**未測試過此型號的實機。**

<a id="initial-debugging-access"></a>

## 初次取得偵錯存取權

X1i 啟用 USB 偵錯的方式尚未驗證。

1. 請向 Shelly 詢問如何在你的型號和韌體版本上啟用 USB 偵錯。[X2i 的解鎖方式](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)僅在 X2i 上確認過。
2. 確認 USB 偵錯和 USB 資料連線都能正常運作後，請使用 [USB 安裝程式](/zh-hant/install/install-over-usb/)。

**不用電腦、透過 TCP 連接埠 5555 使用網路 ADB：尚未確認。**

<a id="what-to-expect"></a>

## 預期功能

從面板應用程式 1.0.10 版起，X1i 有了以 [X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/) 為基礎的專屬設定檔。以下功能均未在 X1i 實機上確認：

- 無需 root 即可完全關閉螢幕。
- 返回和主畫面功能可正常使用。沒有「最近使用的應用程式」按鈕。
- 如果應用程式無需 root 即可讀寫繼電器檔案，最多可控制兩個繼電器（開關輸出）。否則，請使用 [Home Assistant 的 Shelly 整合](/zh-hant/hardware/panels/shelly/#built-in-sensors-and-relay)。

<a id="hardware"></a>

## 硬體

|          |                                                                              |
| -------- | ---------------------------------------------------------------------------- |
| 韌體代號 | **Cally**                                                                    |
| SoC      | Rockchip **RK3326-S**，Cortex-A35                                            |
| 螢幕     | **720×720 正方形**，4 吋                                                     |
| Android  | 11                                                                           |
| ABI      | arm64-v8a                                                                    |
| 韌體分支 | **WallDisplayV2**，內建 AppStore                                             |
| 音訊     | 文件記載有**麥克風**和 1 W **喇叭**，語音功能尚未測試                        |
| 感測器   | 文件記載有環境光和接近感測器，尚未驗證應用程式能否讀取。沒有溫度或濕度感測器 |
| 繼電器   | 底座可更換，標準底座為 1 路輸出，可選購 2 路輸出底座                         |
| Root     | 尚未確認                                                                     |

<a id="source"></a>

## 資料來源

[Shelly Wall Display X1i 知識庫](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i)。
