---
title: Sonoff NSPanel Pro 86P
description: Sonoff NSPanel Pro 86P 的硬體資訊。這款面板採用 Rockchip PX30，配備 480×480 正方形螢幕，內建 Zigbee 無線電。
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 吋，480 × 480，僅支援直向
support: 完整支援
root: userdebug，adb 無需密碼，關閉背光需 su
webview_ships_with: '韌體 1.5.0 和 3.5.1 搭載 Chromium 107，4.0.12 搭載 Chromium 131'
webview_can_reach: 'Chromium 138，已在開放的 userdebug 韌體上驗證可手動安裝，也是 Android 8/9 支援的最高主版本'
released: '2022-09 (est.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## 開啟偵錯

要連接電腦，請依照韌體版本對應的 [NSPanel Pro 偵錯步驟](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)操作。由於 USB 連接埠位於機殼內，請先嘗試網路連線步驟。如果面板無法透過網路連線，請改用 USB 連線步驟。

[NSPanel Pro 頁面](/zh-hant/hardware/panels/sonoff/)也說明了 WebView 更新、LED、感測器、Zigbee 和韌體的特殊情況。

<a id="specifications"></a>

## 規格

|          |                                                                                                                                                                                  |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **PX30**                                                                                                                                                                |
| CPU      | 4 核 **Cortex-A35**，最高 **1.512 GHz**                                                                                                                                          |
| GPU      | **Mali-G31**                                                                                                                                                                     |
| 螢幕     | **480×480 正方形**（1:1），約 4 吋、160 dpi（mdpi，實體像素密度約 170 ppi）、60 Hz，顯示區域為 **480×480 dp**                                                                    |
| RAM      | **2 GB**（約 1960 MB 可用）                                                                                                                                                      |
| 儲存空間 | eMMC，`/data` 約 3.5 GB                                                                                                                                                          |
| Android  | 8.1（API 27）                                                                                                                                                                    |
| ABI      | arm64-v8a                                                                                                                                                                        |
| 無線通訊 | **Zigbee 3.0**（[Silicon Labs EFR32 協調器](/zh-hant/hardware/panels/sonoff/#zigbee-gateway)）、Wi-Fi、藍牙。沒有 NFC、紅外線、乙太網路或行動網路。                              |
| 音訊     | 內建**麥克風**和**揚聲器**，麥克風可搭配[語音助理](/zh-hant/manage/voice-assistant/)使用                                                                                         |
| 上市     | 預定從 2022 年 9 月 20 日開始出貨（[CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)） |

在完整支援的面板中，NSPanel Pro 系列的效能屬於入門等級。請參閱[效能比較](/zh-hant/hardware/#performance-comparison)。

<a id="check-which-model-you-have"></a>

## 確認面板型號

**86P** 是第一代 NSPanel Pro 的正方形款式，以歐規 86 mm 壁盒命名。[120P](/zh-hant/hardware/panels/sonoff/nspanel-pro-120p/) 是長形直式款。[NSPanel Pro Gen2 86](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/) 也是正方形，但配備兩個繼電器，執行 Android 11。

- **透過軟體區分 86P 和 120P：** 執行 `adb shell getprop ro.product.version`。86P 會顯示 `NSPanel86P_x.y.z`，部分韌體則會顯示 `s6_android_x.y.z`。請忽略 `ro.product.model` 和 `ro.product.device`，兩款面板的這兩個屬性都會回報 `px30_evb`。
- **Sonoff 型號：** **NSPanel86PW** 是白色款，**NSPanel86PB** 是暗灰色款（[Sonoff 型號清單](https://sonoff.tech/en-us/pages/eu-data-act)）。
- **其他銷售名稱：** NSPanel Pro 86 和 NSPanel Pro Gen1。120P 也以 Gen1 的名稱銷售。
- **其他名稱：** SN-RKPX30-NSP-01 和 nspanel-pro。部分 86P 商品頁面會標示為 NSPanel120P，請確認螢幕是否為正方形。

Tuya S6E 與 T6E 電路板是不同的硬體。一台疑似 S6E 的裝置在更換韌體後[也顯示了 `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)。

<a id="firmware"></a>

## 韌體

已收錄的完整 ROM 包括 **3.0.0** 及更早版本，以及 **4.0.12**。[韌體頁面](/zh-hant/hardware/firmware/nspanel-pro/)上的其他版本為差分更新或僅更新應用程式。

韌體 **4.0.12** 恢復了 86P 的多級[接近感測讀值](/zh-hant/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct)。
