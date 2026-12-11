---
title: Sonoff NSPanel Pro 86P
description: Sonoff NSPanel Pro 86P 的硬體資訊。這款面板採用 Rockchip PX30，配備 480×480 正方形螢幕，內建 Zigbee 無線電。
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 吋，480 × 480，僅支援直向
support: Full
root: userdebug，ADB 無需密碼，關閉背光需 su
webview_ships_with: '韌體 1.5.0 和 3.5.1 搭載 Chromium 107，4.0.12 搭載 Chromium 131'
webview_can_reach: 'Chromium 138，已在開放的 userdebug 韌體上驗證可手動安裝，也是 Android 8/9 支援的最高主版本'
released: '2022-09（估計）'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

**86P** 是 [Sonoff NSPanel Pro](/zh-hant/hardware/panels/sonoff/) 系列的正方形款式，以歐規 86 mm 壁盒命名。本頁收錄此型號的規格，以及它與 [120P](/zh-hant/hardware/panels/sonoff/nspanel-pro-120p/) 的差異。取得 root 的流程、WebView 更新、LED、感測器、Zigbee 閘道器和韌體特性等共通資訊，請參閱下文連結的[系列頁面](/zh-hant/hardware/panels/sonoff/)各章節。

<a id="also-sold-as"></a>

## 其他名稱

Sonoff 將白色 86P 列為 **NSPanel86PW**，暗灰色 86P 列為 **NSPanel86PB**。請參閱 [Sonoff 型號清單](https://sonoff.tech/en-us/pages/eu-data-act)。

NSPanel Pro 86、NSPanel Pro 86P、NSPanel120P（部分 86P 賣場也會使用這個名稱）、NSPanel Pro Gen1、px30_evb、SN-RKPX30-NSP-01、nspanel-pro。[NSPanel Pro Gen2 86](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/) 有自己的頁面。Tuya S6E 與 T6E 電路板是不同的硬體，請勿混淆。

|          |                                                                                                                                                                                                                                                        |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC      | Rockchip **PX30**                                                                                                                                                                                                                                      |
| CPU      | 4 核 **Cortex-A35**，最高 **1.512 GHz**（閒置時為 408 MHz）                                                                                                                                                                                            |
| GPU      | **Mali-G31**（實機確認）                                                                                                                                                                                                                               |
| 螢幕     | **480×480 正方形**（1:1），約 4 吋、160 dpi（mdpi，與約 170 ppi 的實體像素密度相近）、60 Hz，顯示區域為 **480×480 dp**                                                                                                                                 |
| RAM      | **2 GB**（約 1960 MB 可用）                                                                                                                                                                                                                            |
| 儲存空間 | eMMC，`/data` 約 3.5 GB                                                                                                                                                                                                                                |
| Android  | 8.1（API 27）                                                                                                                                                                                                                                          |
| ABI      | arm64-v8a                                                                                                                                                                                                                                              |
| 無線通訊 | **Zigbee 3.0**（Silicon Labs EFR32 協調器，見[系列頁面](/zh-hant/hardware/panels/sonoff/#zigbee-gateway)）、Wi-Fi、藍牙。沒有 NFC、紅外線、乙太網路或行動網路。                                                                                        |
| 上市     | 約 2022 年 9 月（估計）。2022 年 8 月開放預購，預定從 2022 年 9 月 20 日開始出貨（[CNX Software 預購報導，2022 年 8 月](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)） |

`ro.product.model` 與 `ro.product.device` 都回報 `px30_evb`，這是共用的 Rockchip 電路板名稱，無法可靠區分 86P 與 120P。`ro.product.version` 會回報 86P 專用的 `NSPanel86P_x.y.z` 格式，部分韌體則回報 `s6_android_x.y.z`。直到 **4.0.12** 為止，OTA 以完整 ROM 提供。之後已編入目錄的版本採用差分或僅更新應用程式，詳見[韌體頁面](/zh-hant/hardware/firmware/nspanel-pro/)。86P 的接近感測韌體在 **4.0.12 恢復多級讀值**，120P 在 4.x 仍只有兩種讀值。請參閱系列頁面的[感測器](/zh-hant/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct)章節。

:::note
Cortex-A35 是能效核心，每個時脈週期的處理能力明顯低於 A55（TPA10）或 A72（WF1589T）。搭配 2 GB RAM，NSPanel Pro 在完整支援的面板中屬於**入門效能**，請參閱[效能比較](/zh-hant/hardware/#performance-comparison)。
:::

<a id="initial-debugging-access"></a>

## 初次取得偵錯存取權

是否能在不用電腦的情況下透過 TCP 連接埠 5555 使用網路 ADB，取決於已安裝的韌體，目前沒有適用於所有版本的開關。請依照 [NSPanel Pro 的初次 ADB 設定步驟](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)操作。無法使用網路存取時，請參照對應韌體的 USB 步驟。後續取得 root 的步驟需要先建立偵錯連線。
