---
title: Sonoff NSPanel Pro 120P
description: Sonoff NSPanel Pro 120P 的硬體資訊。這款面板採用 Rockchip RK3326-S，配備 750×1334 直向螢幕，內建 Zigbee 無線電。
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4.7 吋，750 × 1334，直向，也可橫向
support: Full
root: userdebug，ADB 無需密碼，關閉背光需 su
webview_ships_with: '韌體 4.0.12 搭載 Chromium 129.0.6668.70，其他韌體尚未確認'
webview_can_reach: 'Chromium 138，已在開放的 userdebug 韌體上驗證可手動安裝，也是 Android 8/9 支援的最高主版本'
released: '2024-08（估計）'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

**120P** 是 [Sonoff NSPanel Pro](/zh-hant/hardware/panels/sonoff/) 系列的長形款式，以歐規 120 mm 壁盒命名。本頁收錄此型號的規格，以及它與 [86P](/zh-hant/hardware/panels/sonoff/nspanel-pro-86p/) 的差異。取得 root 的流程、WebView 更新、LED、感測器、Zigbee 閘道器和韌體特性等共通資訊，請參閱下文連結的[系列頁面](/zh-hant/hardware/panels/sonoff/)各章節。

<a id="also-sold-as"></a>

## 其他名稱

NSPanel Pro 120、NSPanel Pro 120P、NSPanel120P、NSPanel Pro Gen1、SN_3326S、nspanel-pro-ver120。NSPanel Pro Gen2 與 Tuya S6E、T6E 電路板是不同的硬體，請勿混淆。

|          |                                                                                                                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**（與 86P 同屬 PX30/RK3326 系列，`ro.board.platform=rk3326`，裝置樹為 `rockchip,px30`）                                                                                 |
| CPU      | 4 核 **Cortex-A35**，最高 **1.512 GHz**（閒置時為 408 MHz）                                                                                                                                 |
| GPU      | **Mali-G31**（實機確認）                                                                                                                                                                    |
| 螢幕     | **750×1334** 直向，**240 dpi**（覆寫值 250），也可橫向顯示。比 86P 窄約 1 公分，且更長                                                                                                      |
| RAM      | **2 GB**（約 1960 MB 可用）                                                                                                                                                                 |
| 儲存空間 | eMMC，`/data` 約 3.5 GB                                                                                                                                                                     |
| Android  | 8.1（API 27）                                                                                                                                                                               |
| ABI      | arm64-v8a                                                                                                                                                                                   |
| 無線通訊 | **Zigbee 3.0**（Silicon Labs EFR32 協調器，見[系列頁面](/zh-hant/hardware/panels/sonoff/#zigbee-gateway)）、Wi-Fi、藍牙。沒有 NFC、紅外線、乙太網路或行動網路。                             |
| 上市     | 約 2024 年 8 月（估計）。約於 2024 年 8 月 14 日在 Sonoff 網站開賣（[haade.fr 上市報導，2024 年 8 月](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site)） |

`ro.product.model` 與 `ro.product.device` 都回報 `px30_evb`，這是共用的 Rockchip 電路板名稱，無法可靠區分 120P 與 86P。`ro.product.version` 會回報 120P 專用的 `NSPanel120P_x.y.z` 格式（OTA 頻道為 `nspanel-pro-ver120`，完整 ROM 為 `SN_3326S_750X1334_…`）。其餘 OTA 形式與 86P 相同，詳見[韌體頁面](/zh-hant/hardware/firmware/nspanel-pro/)。120P 的接近感測韌體在 **4.x 仍只有兩種讀值**。86P 則在 4.0.12 恢復多級讀值，兩款型號的核心也各自發展。請參閱系列頁面的[感測器](/zh-hant/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct)章節。在韌體為 `NSPanel120P_3.7.1` 的 120P 實機上確認，`wm size` 為 750×1334、密度為 240，且 `ro.board.platform=rk3326`。

:::note
Cortex-A35 是能效核心，每個時脈週期的處理能力明顯低於 A55（TPA10）或 A72（WF1589T）。搭配 2 GB RAM，NSPanel Pro 在完整支援的面板中屬於**入門效能**，請參閱[效能比較](/zh-hant/hardware/#performance-comparison)。
:::

<a id="initial-debugging-access"></a>

## 初次取得偵錯存取權

是否能在不用電腦的情況下透過 TCP 連接埠 5555 使用網路 ADB，取決於已安裝的韌體，目前沒有適用於所有版本的開關。請依照 [NSPanel Pro 的初次 ADB 設定步驟](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)操作。無法使用網路存取時，請參照對應韌體的 USB 步驟。後續取得 root 的步驟需要先建立偵錯連線。
