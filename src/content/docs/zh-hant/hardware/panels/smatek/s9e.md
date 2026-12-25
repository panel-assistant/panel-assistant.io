---
title: Smatek S9E
description: 連接 Smatek S9E，這款 10.1 吋 Rockchip RK3566 嵌牆面板具備兩個市電繼電器、四個背光按鍵、Zigbee、乙太網路與 RS485。
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10.1 吋，1920 × 1200
support: 社群已測試
root: 繼電器、按鍵 LED、接近感測（有使用者回報可從應用程式使用 su）
webview_ships_with: '2024-07 韌體為 Chromium 83；2025-12 韌體為 131'
webview_can_reach: '尚未確定：只有 root 與 userdebug 並不能驗證替換版本可用'
released: 'not before 2021 (est., RK3566 SoC)'
sold_as_note: 'Zigbee（Tuya）版本，具備兩個市電繼電器，AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: '不含 Zigbee 閘道器的 Android 版本：RS485、四個按鍵、AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: '與 S9E-NZ 相同，但以乙太網路供電（PoE）或 DC 9-24 V 取代市電'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## 初次啟用偵錯存取

1. 將面板連上 Wi-Fi 或乙太網路。
2. 在 Android 設定中查看面板的 IP 位址。
3. 在 [Panel Assistant](/zh-hant/install/installing-ha-paneld/#over-the-network) 中選擇**新增網路上的面板**，輸入該位址，不要加上連接埠號碼。

韌體 1.0.2 和 1.1.0 每次開機都會自動在 TCP 連接埠 5555 啟用網路 ADB。Panel Assistant 會自動嘗試連線至該連接埠。

如果無法透過網路連線，請改用 USB 試試。USB 連線尚未在 S9E 實機上驗證，也沒有 USB 連接埠的位置記錄。

1. 開啟**設定 → 關於平板電腦**，連點**版本號碼**七次。
2. 啟用**系統 → 開發人員選項 → USB 偵錯**。
3. 連接電腦前，請先切斷市電。目前沒有記錄可確認單靠 USB 是否能為面板供電。
4. 接上可傳輸資料的 USB 線，依照 [USB 安裝程式](/zh-hant/install/install-over-usb/)的指示操作。

如果面板停止回應，請參閱[復原卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)。

<a id="what-works-in-home-assistant"></a>

## Home Assistant 中可用的功能

有使用者在韌體 1.1.0 上成功透過 Home Assistant 開關繼電器與按鍵 LED。也有使用者回報光感測器與原始接近感測訊號可用。

應用程式的 S9E 設定檔仍屬實驗性，尚未確認是否支援所有 S9E 面板或韌體版本。

繼電器會切換**市電負載**。請先在自己的 S9E 上測試，確認可正常運作後再使用。繼電器尚未在執行韌體 1.0.2 的實機上驗證。

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| 控制項         | 在 Home Assistant 中的功能                                                        |
| -------------- | --------------------------------------------------------------------------------- |
| 繼電器         | `switch.<panel>_relay_1` 與 `_relay_2`                                            |
| F1 至 F4 按鍵  | `event.<panel>_button`：`KEYCODE_F1` 至 `KEYCODE_F4`，各有對應的 `_RELEASED` 事件 |
| 按鍵 LED       | `light.<panel>_button_led_1` 至 `_button_led_4`，可開啟或關閉                     |
| 接近感測       | `binary_sensor.<panel>_proximity` 與 `sensor.<panel>_proximity_level`             |
| 光線           | `sensor.<panel>_illuminance`                                                      |
| 室內溫度與濕度 | `sensor.<panel>_room_temperature` 與 `_room_humidity`，由 root 輔助程式讀取       |
| 關閉螢幕       | 關閉背光，Android 繼續執行                                                        |

- 除了光感測器，上述功能都需要 root 權限。
- 按鍵需要面板應用程式 1.0.0 或更新版本。
- 使用接近感測前，須先完成[引導設定](/zh-hant/manage/adaptive-proximity/#guided-setup)。
- 應用程式未提供 RGB 狀態 LED、震動馬達或乙太網路活動 LED 的控制功能。

<a id="hardware"></a>

## 硬體

|                |                                                                        |
| -------------- | ---------------------------------------------------------------------- |
| SoC            | Rockchip **RK3566**（四核心 Cortex-A55）                               |
| RAM 與儲存空間 | **2 GB** RAM、**16 GB** eMMC                                           |
| 螢幕           | **10.1 吋**、**1920×1200** 多點觸控                                    |
| Android        | 11                                                                     |
| 連線           | Wi-Fi、藍牙、**Zigbee**、**RJ45 乙太網路**、**RS485**                  |
| 感測器         | 接近感測**雷達**、環境**光線**、**溫度與濕度**                         |
| 音訊           | **四個麥克風**與兩個 2 W **喇叭**，沒有語音測試記錄                    |
| Root           | 一位擁有者回報，在韌體 1.1.0 上可從應用程式使用 `su`。其他韌體尚未驗證 |

規格來自 Smatek 商品頁。

<a id="dashboard-looks-broken"></a>

## 儀表板顯示異常

請檢查負責顯示儀表板的 WebView。韌體 1.0.2 內建 Chromium 83，1.1.0 內建 Chromium 131。此型號尚無經驗證的 WebView 替換版本。請參閱[更新系統 WebView](/zh-hant/hardware/guides/update-the-webview/)。

<a id="also-sold-as"></a>

## 其他銷售名稱

Smatek S9、S9E-NZ（無 Zigbee 閘道器）、S9PE 與 S9PE-NZ（PoE）。Android 回報的 `Build.MODEL` 為 `S9`，`Build.DEVICE` 為 `rk3566_r`。

<a id="firmware-versions"></a>

## 韌體版本

未找到廠商針對這兩個韌體版本發布的版本說明。若要查看面板的韌體版本，請執行 `adb shell getprop ro.product.version`。

| 映像檔                             | `ro.product.version` | 組建                         | 繼電器類別            |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

兩個映像檔都含有相同的繼電器驅動程式，也都有通電時恢復繼電器狀態的功能。這兩項功能均未在執行韌體 1.0.2 的實機上測試。應用程式會檢查兩個繼電器類別名稱。

原始 Smatek 下載連結已失效。請聯絡 Smatek 支援團隊或[分享映像檔的擁有者](https://github.com/panel-assistant/android/issues/3)索取副本。

:::caution
韌體 1.1.0 可能會清除面板上的資料。如果 `/data` 的可用空間低於 100 MB，且未能在 180 秒內完成開機，韌體就會清除 `/data`。
:::

韌體 1.0.2 在開機中斷五次後會觸發復原模式，1.1.0 已移除此機制。兩個版本都沒有透過電源鍵與音量鍵組合進入復原模式的記錄。對分割區進行任何操作前，請先閱讀[韌體備份與還原](/zh-hant/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。

<a id="sources"></a>

## 資料來源

- [GitHub 上的 Smatek S9E 回報](https://github.com/panel-assistant/android/issues/3)：兩個韌體映像檔。
- [韌體 1.1.0 上的繼電器與按鍵 LED 可用](https://github.com/panel-assistant/android/issues/93)及[透過 GPIO 18 進行接近感測](https://github.com/panel-assistant/android/issues/5)：擁有者回報。
- [seaky/nspanel_pro_tools_apk 議題 98，「新增 Smatek S9E 支援」](https://github.com/seaky/nspanel_pro_tools_apk/issues/98)：控制途徑。
- [Home Assistant 社群：「Smatek S9E 觸控面板」](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244)。
- [Smatek S9E 產品頁面](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/)。
- [Smatek S9E-NZ 市電供電版](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/)。
- [Smatek S9PE-NZ PoE 供電版](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/)。
- [Smatek S9E 規格表（PDF）](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf)。
