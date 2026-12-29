---
title: Sonoff NSPanel Pro Gen2 86
description: Sonoff NSPanel Pro Gen2 86 的硬體資訊。這款雙繼電器面板沿用 86P 的 Rockchip 平台和韌體版本系列。
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3.95 吋，480 × 480
support: 僅有使用者回報
root: 有。使用者回報採用 userdebug 組建，且可使用 su
webview_ships_with: '韌體 4.10.0 搭載 131.0.6778.200（一位使用者回報）'
webview_can_reach: '透過 adb install 安裝 155.0.8059.39（一位使用者回報）'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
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
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## 初次啟用偵錯存取

1. 在手機的 eWeLink 應用程式中開啟 **eWeLink 開發人員模式**，請勿在面板上操作。由於尚無 Gen2 USB 連接埠位置的記錄，請按照[韌體 1.3.2 及更新版本的步驟](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)操作。
2. 這會啟用 **TCP 5555 連接埠上的網路 ADB** 和 USB 偵錯。每次重新啟動後，兩者都會再次啟用。
3. [透過網路安裝](/zh-hant/install/installing-ha-paneld/#over-the-network)。

上述偵錯流程已透過檢查國際版韌體 `4.8.0` 至 `4.9.6` 確認，尚未在面板上實測。此偵錯流程的實機驗證僅來自使用 `4.6.0` 和 `4.7.0` 的面板擁有者回報。面板卡住時，請參閱[復原卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)。

<a id="what-works"></a>

## 功能支援情況

- **安裝：** 一位使用者回報，在面板應用程式 1.0.5 推出前就已順利安裝並正常使用。也有使用者在兩部面板上安裝了 1.0.6。
- **繼電器：** Panel Assistant 面板應用程式 1.0.5 及更新版本可辨識 Gen2 並控制兩個繼電器。兩者會顯示為 `switch.<panel>_relay_1` 和 `_relay_2`。
- **Zigbee：** 面板應用程式無法在 Gen2 上控制 Zigbee。你將無法使用 86P 上可擴展 Zigbee 網路的 [Zigbee 路由器開關](/zh-hant/hardware/panels/sonoff/#zigbee-gateway)。
- **接近感測（靠近時喚醒面板）：** 請使用面板應用程式 1.0.7 或更新版本，然後執行[引導設定](/zh-hant/manage/adaptive-proximity/#guided-setup)。1.0.7 在 Gen2 設定檔中加入光線與接近感測器，並可沿用先前儲存的相容校正資料。
- **1.0.6 的接近感測：** 一位使用者的兩部面板從第一代設定檔切換到 Gen2 設定檔後，都無法完成設定。這裡的使用者回報均未涵蓋 1.0.7。

如果你的 Gen2 表現不同，歡迎[回報錯誤或提供支援報告](https://github.com/panel-assistant/android/issues/new/choose)。

<a id="specifications"></a>

## 規格

這款面板以 NSPanel Pro Gen2 的名稱販售，適用於歐規 86 mm 壁盒，有黑色（NSPanel86PB-Relay）和白色（NSPanel86PW-Relay）兩款。較早推出的 86P 執行 Android 8.1。

|          |                                                                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**，4 核 Cortex-A35、最高 1.5 GHz，搭配 Mali-G31（原廠標示）                                                             |
| 螢幕     | **480×480 正方形**，3.95 吋（原廠標示）                                                                                                     |
| RAM      | 2 GB（原廠標示）                                                                                                                            |
| 儲存空間 | 32 GB eMMC（原廠標示）                                                                                                                      |
| Android  | **11**（API 30），`userdebug` 組建、有 `su`，SELinux 為 permissive 模式（使用者回報）                                                       |
| 繼電器   | **兩個**，每路 5 A，電阻性負載合計 10 A（原廠標示）                                                                                         |
| 無線通訊 | **Zigbee 3.0**（Silicon Labs EFR32**MG24**，[86P](/zh-hant/hardware/panels/sonoff/nspanel-pro-86p/) 則使用 MG21）、雙頻 Wi-Fi、Bluetooth LE |
| 音訊     | **麥克風**和**喇叭**（原廠標示）。一位使用者的兩部裝置上，麥克風都通過了語音檢查                                                            |
| 感測器   | 光線與接近感測器（原廠標示）                                                                                                                |
| 資料來源 | [Sonoff 產品頁面](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                 |

<a id="reported-by-an-owner"></a>

## 使用者回報

fxsml 在 [android #227](https://github.com/panel-assistant/android/issues/227) 回報了兩部裝置的以下資訊。

|                                                                | Gen2 86（兩部裝置）                                                                                |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 韌體                                                           | 一部為 `ns_relay_4.6.0`，另一部為 `ns_relay_4.7.0`                                                 |
| 產品代號                                                       | `PX30_Android11`                                                                                   |
| 光線與接近感測器                                               | `2-0048` 的 `ls_stk3acx` 和 `ps_stk3acx`（Sensortek）                                              |
| 觸控                                                           | `1-002e` 的 `chsc_cap_touch`                                                                       |
| 接近訊號                                                       | 透過 Android 感測器取得 0 或 1。`/sys/class/st_psensor/psensor_value` 提供一定範圍內變動的原始讀值 |
| [System WebView](/zh-hant/hardware/guides/update-the-webview/) | 已安裝 131.0.6778.200                                                                              |

兩部裝置的接近感測靜止基準值不同，因此只需看讀值相對於靜止基準值的變化量。

另一位使用者 pete1 [在 eWeLink 論壇回報](https://forum.ewelink.cc/t/209666)，韌體 `4.10.0` 內建 WebView 131.0.6778.200。使用 `adb install` 將其替換為 155.0.8059.39 後，Home Assistant 應用程式就不再閃退。
