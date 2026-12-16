---
title: Sonoff NSPanel Pro Gen2 86
description: Sonoff NSPanel Pro Gen2 86 的硬體資訊。這款雙繼電器面板沿用 86P 的 Rockchip 平台和韌體版本系列。
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3.95 吋, 480 × 480
support: Owner report only
root: 有。使用者回報採用 userdebug 組建，且可使用 su
webview_ships_with: '兩部使用者裝置上皆為 131.0.6778.200，未確定是否為出廠版本'
webview_can_reach: '此型號可安裝的最高版本尚未確認'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86（雙繼電器）
    firmware:
      build: ns_relay_4.6.0 和 ns_relay_4.7.0（兩部裝置），產品代號 PX30_Android11，userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: 回報涵蓋硬體與接近感測，未描述儀表板。
      - behavior: proximity
        outcome: fails
        notes: 在第一代 NSPanel Pro 設定檔下可作為 Android 二元感測器。1.0.6 將兩部裝置切換到 Gen2 設定檔後，先前的校正資料不再適用，且無法完成引導設定。/sys/class/st_psensor/psensor_value 的原始讀值會隨距離改變。
    limitations:
      - Sonoff 自家的面板應用程式啟動時會移除 Panel Assistant 的無障礙服務，因此回報者一直讓 Sonoff 的應用程式保持停用。
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
---

:::note
**以新品上市，沿用既有平台。** Gen2 86 是 [NSPanel Pro 系列](/zh-hant/hardware/panels/sonoff/)的雙繼電器款式，跟 [86P](/zh-hant/hardware/panels/sonoff/nspanel-pro-86p/)使用同一系列的韌體版本，但作業系統為 Android 11，86P 則為 Android 8.1。從面板應用程式 1.0.5 起，Gen2 有專用的 NSPanel Pro Gen2 設定檔，可辨識 `PX30_Android11` 產品代號並控制兩個繼電器。感謝使用者 fxsml 提供下列資訊。他在兩部 Gen2 裝置上安裝了 Panel Assistant 1.0.6。如果你的 Gen2 表現不同，歡迎[回報錯誤或提供支援報告](https://github.com/panel-assistant/android/issues/new/choose)。
:::

Sonoff 將 NSPanel Pro Gen2 86 定位為適用於歐規 86 mm 壁盒的新面板，有黑色（NSPanel86PB-Relay）和白色（NSPanel86PW-Relay）。相較 86P，Gen2 仍在同一平台上運作，硬體改用了兩個繼電器、較新的 Zigbee 無線電和 Rockchip 的 RK3326-S 晶片款式。從取得 root、更新 WebView 到使用 Zigbee 閘道器，可以先查閱[系列頁面](/zh-hant/hardware/panels/sonoff/)的共通說明。如果發現 Gen2 有不一樣的表現，歡迎回報。

## 初次啟用偵錯存取

經檢查的國際版韌體（`4.8.0` 至 `4.9.6`）採用與[執行 4.x 韌體的第一代 86P 和 120P](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)相同的 eWeLink 開發人員模式啟用流程。開啟開發人員模式時，面板會啟用 **TCP 5555 連接埠上的網路 ADB** 和 USB 偵錯，將開關狀態儲存到 Rockchip 的 `vendor_storage`，並在每次重新啟動後重新套用。

實機驗證仍來自使用 `4.6.0` 和 `4.7.0` 的擁有者回報。`4.8.0` 至 `4.9.6` 的行為已透過檢查韌體確認，尚未在測試台上以實機驗證。面板卡住時，請參閱[復原卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)。

<a id="also-sold-as"></a>

## 其他名稱

NSPanel Pro Gen2、NSPanel86PB-Relay、NSPanel86PW-Relay、NSPanel Pro Gen2 dual-channel relay smart home control panel, 86 type。

|          |                                                                                                                             |
| -------- | --------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**，4 核 Cortex-A35、最高 1.5 GHz，搭配 Mali-G31（原廠標示）                                             |
| 螢幕     | **480×480 正方形**，3.95 吋（原廠標示）                                                                                     |
| RAM      | 2 GB（原廠標示）                                                                                                            |
| 儲存空間 | 32 GB eMMC（原廠標示）                                                                                                      |
| Android  | **11**（API 30），`userdebug` 組建、有 `su`，SELinux 為 permissive 模式（使用者回報）                                       |
| 繼電器   | **兩個**，每路 5 A，電阻性負載合計 10 A（原廠標示）。從面板應用程式 1.0.5 起可用 Gen2 設定檔控制                            |
| 無線通訊 | **Zigbee 3.0**（Silicon Labs EFR32**MG24**，86P 則使用 MG21）、雙頻 Wi-Fi、Bluetooth LE                                     |
| 感測器   | 光線與接近感測器，以及喇叭和麥克風（原廠標示）                                                                              |
| 資料來源 | [Sonoff 產品頁面](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type) |

<a id="reported-by-an-owner"></a>

## 使用者回報

fxsml 在 [android #227](https://github.com/panel-assistant/android/issues/227) 回報了兩部配備繼電器的 Gen2 86，一部使用 `ns_relay_4.6.0` 韌體，另一部使用 `ns_relay_4.7.0`。以下觀察在兩部裝置上相符，有幾點與[第一代 NSPanel Pro](/zh-hant/hardware/panels/sonoff/)不同。

|                  | Gen2 86（兩部裝置）                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| 韌體             | `ns_relay_4.6.0` 和 `ns_relay_4.7.0`                                                               |
| Android          | 11（API 30），`userdebug`，可使用 `su`，SELinux 為 permissive 模式                                 |
| 產品代號         | `PX30_Android11`                                                                                   |
| 光線與接近感測器 | `2-0048` 的 `ls_stk3acx` 和 `ps_stk3acx`（Sensortek）。原有面板使用 `2-0046` 的 `stk3a5x`          |
| 觸控             | `1-002e` 的 `chsc_cap_touch`                                                                       |
| 接近訊號         | 透過 Android 感測器取得 0 或 1。`/sys/class/st_psensor/psensor_value` 提供一定範圍內變動的原始讀值 |
| 系統 WebView     | 已安裝 131.0.6778.200，未確定這是出廠版本或更新後的版本                                            |

跟原有面板一樣，兩部裝置的接近感測基準值不同，應以相對於靜止基準值的變化量為準。使用 4.7.0 韌體的裝置在無人站在前方時，原始讀值約為 5,780。有人站在正常操作距離時約為 7,950。將手移到距感測器約 10 cm 時，讀值為 28,000 至 36,000。

在 1.0.6 版中，兩部裝置從第一代 NSPanel Pro 設定檔移至 Gen2 設定檔後，都無法完成接近感測的引導設定。面板應用程式 1.0.7 隨附的 Gen2 設定檔修訂版 1.0.2 已宣告麥克風、光線及接近感測器。應用程式也可以沿用先前設定檔中為同一個感測器儲存的相容校正資料。這兩部裝置的回報早於上述變更。

<a id="what-carries-over-from-the-86p"></a>

## 與 86P 共通的功能

Sonoff 的 Gen2 和原有面板使用同一系列的韌體版本，4.7.0 版適用於兩者。面板應用程式 1.0.5 之前會依 RK3326 主機板名稱套用 NSPanel Pro 設定檔，因此安裝、儀表板、螢幕控制和 NSPanel Pro 的共通功能都與 86P 相同。已有一位使用者回報在一部 Gen2 上確認了這些功能。自 1.0.5 起，Gen2 使用自己的設定檔，新增繼電器控制。Android 版本、感測器晶片和觸控控制器與 86P 不同，詳見上文。
