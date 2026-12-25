---
title: Shelly Wall Display XL
description: Shelly Wall Display XL 的硬體資訊。這款 10.1 吋面板採用 RK3566，執行 Android 11，代號為 Blake。
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10.1 吋
support: 尚未測試
root: 此型號尚未確認
webview_ships_with: '回報者的韌體搭載 Google WebView 131.0.6778.105'
webview_can_reach: '尚未確認，已安裝版本的簽署者和更新途徑仍未驗證'
released: '2025-09 (est.)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[請維持韌體 2.8.5 或更早版本]
**目前請勿升級至韌體 2.8.6 或更新版本。** 在 2.8.6 和 2.8.7 版中，每當 Shelly 的應用程式執行或主畫面應用程式變更時，系統就會將你選用的主畫面換成 Shelly 的主畫面。

由於 Shelly 的設定選單已移除**解除安裝所有更新**選項，你無法從該選單復原韌體升級。請參閱[韌體公告](/zh-hant/hardware/panels/shelly/#current-firmware-and-compatibility)。
:::

<a id="install-panel-assistant"></a>

## 安裝 Panel Assistant

<a id="initial-debugging-access"></a>

### 初次取得偵錯存取權

安裝需要啟用 USB 偵錯，但 XL 的啟用方式尚未確認。能否不用電腦，透過 TCP 連接埠 5555 使用網路 ADB，也尚未確認。

1. 請向 Shelly 詢問如何在你的型號和韌體版本上啟用 USB 偵錯。[X2i 的操作步驟](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)僅在這款較小的 Shelly 面板上確認過。
2. 確認可透過 USB 資料連線使用 USB 偵錯後，請使用 [USB 安裝程式](/zh-hant/install/install-over-usb/)。

<a id="what-to-expect"></a>

## 功能支援情況

目前尚無人確認 XL 上的按鈕動作、接近喚醒或繼電器切換功能是否正常運作。

- **按鈕與接近喚醒：** 面板應用程式 1.0.1 及更新版本支援這些功能。這些功能需要[無障礙服務](/zh-hant/install/installing-ha-paneld/#on-the-panel)，應用程式會在啟動時自動啟用這項服務。
- **繼電器（內建開關）：** 需要面板應用程式 1.1。只有在無需 root 即可讀寫繼電器檔案時，應用程式才會提供這項功能。面板使用 USB 供電時，繼電器不會作用。
- **螢幕：** [X2i 的實測結果](/zh-hant/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line)顯示，無需 root 即可完全關閉螢幕，並有「返回」和「主畫面」按鈕，但沒有「最近使用的應用程式」按鈕。這些功能尚未在 XL 上驗證。
- **重新啟動：** 尚未確認能否在沒有 root 或特權輔助程式的情況下，從 Panel Assistant 重新啟動面板。
- **Shelly 內建的 Home Assistant 瀏覽器：** 搭配 Home Assistant 前端 2025.12 和 2026.1 預發行版時，曾出現[顯示問題](https://github.com/home-assistant/frontend/issues/28755)。使用系統 WebView 的應用程式則可正常顯示。

<a id="specifications"></a>

## 規格

[Shelly 知識庫](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|          |                                                                                                                                      |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| SoC      | Rockchip **RK3566**，Cortex-A55                                                                                                      |
| 螢幕     | 10.1 吋，1280×800                                                                                                                    |
| Android  | 11                                                                                                                                   |
| ABI      | arm64-v8a                                                                                                                            |
| WebView  | 回報的韌體搭載 Google WebView 131.0.6778.105                                                                                         |
| 韌體分支 | **WallDisplayV2**，內建 AppStore                                                                                                     |
| 音訊     | 文件記載有**四個麥克風**和兩個 2 W **喇叭**，尚無語音測試紀錄                                                                        |
| 感測器   | 光線感測器與可喚醒裝置的接近感測器                                                                                                   |
| 繼電器   | 1 路輸出                                                                                                                             |
| Root     | 尚未確認                                                                                                                             |
| 上市     | [約於 2025 年 9 月 10 日在歐洲上市](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## 裝置擁有者回報的硬體資訊

資料來自[裝置擁有者提供的診斷資料與輸入事件紀錄](https://github.com/panel-assistant/android/issues/165)。面板回報的裝置名稱為 **Shelly Blake**。

| 輸入裝置       | 回報的事件         | 已確認事項                      |
| -------------- | ------------------ | ------------------------------- |
| `adc-keys`     | `KEY_F1`–`KEY_F4`  | 正面四個按鈕，順序由上而下      |
| `rk805 pwrkey` | `KEY_F10`          | 螢幕電源按鈕                    |
| `gpio_keys`    | `KEY_F5`、`KEY_F6` | 動作事件。推測 F5 為近、F6 為遠 |

- **光線感測器：** 無需權限即可取得讀值。
- **接近感測器：** 已列在感測器清單中，無需權限。校正後的讀值與喚醒行為尚未確認。
- **接近感測原始資料檔案：** 找不到 `/sys/class/st_psensor/psensor_value`。
- **繼電器檔案：** `/sys/class/strelay/relay1`，極性反轉（寫入 `0` 時開啟）。
