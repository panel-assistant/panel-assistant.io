---
title: Sonoff NSPanel Pro 120P
description: Sonoff NSPanel Pro 120P 的硬體資訊。這款面板採用 Rockchip RK3326-S，配備 750×1334 直向螢幕，內建 Zigbee 無線電。
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4.7 吋，750 × 1334，直向，也可橫向
support: 完整支援
root: userdebug，adb 無需密碼，關閉背光需 su
webview_ships_with: '韌體 4.0.12 搭載 Chromium 129.0.6668.70，其他韌體尚未確認'
webview_can_reach: 'Chromium 138，已在開放的 userdebug 韌體上驗證可手動安裝，也是 Android 8/9 支援的最高主版本'
released: '2024-08 (est.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**120P** 是 [Sonoff NSPanel Pro](/zh-hant/hardware/panels/sonoff/) 系列的長形款式，以歐規 120 mm 壁盒命名。此型號獲得完整支援。

[NSPanel Pro 頁面](/zh-hant/hardware/panels/sonoff/)說明如何取得 root 權限、更新 WebView 及使用 Zigbee。若要在兩種尺寸之間做選擇，請[與方形的 86P 比較](/zh-hant/hardware/panels/sonoff/#variants-86p-and-120p)。

<a id="turn-on-debugging"></a>

## 開啟偵錯功能

若要從電腦安裝應用程式，請依照 [NSPanel Pro 的 adb 設定步驟](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)操作。請先嘗試透過網路連線。能否透過網路使用 adb（TCP 連接埠 5555）取決於已安裝的韌體。

:::caution
有一台 120P 在透過 USB 連接埠供電後啟動了原廠更新，清除了面板上的應用程式和設定。只有在無法透過網路連線，且已準備好重新設定面板時，才使用 USB。連接埠藏在外殼內。
:::

<a id="specification"></a>

## 規格

|          |                                                                                                                                                                       |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**（`ro.board.platform=rk3326`，裝置樹為 `rockchip,px30`）                                                                                         |
| CPU      | 4 核 **Cortex-A35**，最高 **1.512 GHz**（閒置時為 408 MHz）                                                                                                           |
| GPU      | **Mali-G31**                                                                                                                                                          |
| 螢幕     | **750×1334** 直向，**240 dpi**（覆寫值 250），也可橫向顯示。比 [86P](/zh-hant/hardware/panels/sonoff/nspanel-pro-86p/) 窄約 1 公分，且更長                            |
| RAM      | **2 GB**（約 1960 MB 可用）                                                                                                                                           |
| 儲存空間 | eMMC，`/data` 約 3.5 GB                                                                                                                                               |
| Android  | 8.1（API 27）                                                                                                                                                         |
| ABI      | arm64-v8a                                                                                                                                                             |
| 無線通訊 | **Zigbee 3.0**（Silicon Labs EFR32 協調器，見 [Zigbee 閘道器](/zh-hant/hardware/panels/sonoff/#zigbee-gateway)）、Wi-Fi、藍牙。沒有 NFC、紅外線、乙太網路或行動網路。 |
| 音訊     | 內建**麥克風**和**喇叭**，麥克風可搭配[語音助理](/zh-hant/manage/voice-assistant/)使用                                                                                |
| 上市     | 約 2024 年 8 月 14 日（估計，見 [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site)）                                      |

在完整支援的面板中，NSPanel Pro 系列的效能屬於**入門等級**。請參閱[儀表板的預期效能](/zh-hant/hardware/panels/sonoff/#performance-expectations)和[效能比較](/zh-hant/hardware/#performance-comparison)。

<a id="check-which-model-you-have"></a>

## 確認面板型號

執行 `adb shell getprop ro.product.version`。120P 的回傳值以 `NSPanel120P_` 開頭。請忽略 `ro.product.model` 和 `ro.product.device`，因為 86P 也會回報相同的 `px30_evb`。

<a id="firmware-differences"></a>

## 韌體差異

- **接近感測：** 在 4.x 韌體上只會回報近或遠。請參閱[感測器](/zh-hant/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct)。
- **完整 ROM：** [韌體頁面](/zh-hant/hardware/firmware/nspanel-pro/)只列出 **4.0.12** 的完整 ROM。該頁面上的其他版本都是部分更新（差異更新）或僅更新應用程式。

<a id="also-sold-as"></a>

## 其他名稱

NSPanel Pro 120、NSPanel Pro 120P、NSPanel120P、NSPanel Pro Gen1、SN_3326S、nspanel-pro-ver120。86P 也以 Gen1 的名稱銷售。[NSPanel Pro Gen2](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/) 與 Tuya S6E、T6E 電路板是不同的硬體。
