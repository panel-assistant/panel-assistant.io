---
title: Smatek S9E
description: Smatek S9E 的硬體資料：10.1 吋 Rockchip RK3566 嵌牆面板，具備兩個市電繼電器、四個 LED 背光按鍵、雷達接近感測、Zigbee、Ethernet 與 RS485。
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10.1 吋，1920 × 1200
support: 社群已測試
root: 繼電器、按鍵 LED、接近感測（回報應用程式 su 可用）
webview_ships_with: '2024-07 韌體為 Chromium 83；2025-12 韌體為 131'
webview_can_reach: '尚未確定：只有 root 與 userdebug 並不能驗證替換版本可用'
released: '不早於 2021 年（依 RK3566 SoC 推估）'
sold_as_note: 'Zigbee（Tuya）版本，具備兩個市電繼電器，AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: '不含 Zigbee 閘道器的 Android 版本：RS485、四個按鍵、AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: '與 S9E-NZ 相同，但以 Ethernet 供電（PoE）或 DC 9-24 V 取代市電'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
---

未找到此處兩個版本的廠商韌體版本說明。比較結果以這兩個映像檔為依據。

:::note
規格來自 Smatek 商品頁。控制途徑來自 [seaky/nspanel_pro_tools_apk 議題 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98)、Home Assistant 社群討論串及擁有者回報。一位擁有者已在韌體 1.1.0 上，從 Home Assistant 切換繼電器與按鍵 LED（[議題 93](https://github.com/panel-assistant/android/issues/93)）。內建 S9E 設定檔屬實驗性。韌體映像檔與擁有者回報，確認了下列特定韌體上的個別途徑；並不代表所有 S9E 裝置皆獲完整支援。
:::

10.1 吋 **1920×1200** RK3566 嵌牆面板，與 TPA10 使用同系列 SoC，具備**兩個板載市電繼電器**、四個 LED 背光按鍵、雷達接近感測器，以及 **Zigbee、Ethernet 與 RS485**。

<span id="initial-debugging-access"></span>

## 初次啟用偵錯存取

經檢查的兩個原廠韌體組建（`S9_Android_1.0.2` / `20240712` 和 `S9_Android_1.1.0` / `20251202`）都使用原版 Android 11（包括 `Launcher3QuickStep` 和原版設定，沒有廠商的專用終端鎖定限制），並且**每次開機都會自動啟用 TCP 5555 連接埠上的網路 ADB**。將面板連上 Wi-Fi 或乙太網路，在 Android 設定中查看面板的 IP 位址，並讓 Panel Assistant 連線至 `<ip>:5555`。

若要透過 USB 連線，請透過標準 Android 11 的**設定 → 關於平板電腦 → 版本號碼**連點七次，再前往**系統 → 開發人員選項 → USB 偵錯**，接上可傳輸資料的 USB 線後使用 [USB 安裝程式](/zh-hant/install/install-over-usb/)。取得 root 權限與初次開啟偵錯是兩回事。面板卡住時，請參閱[復原卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)。

<span id="also-sold-as"></span>

## 其他銷售名稱

Smatek S9E、Smatek S9、S9E-NZ（無 Zigbee 閘道器）、S9PE、S9PE-NZ（PoE 變種）、`Build.MODEL` S9、`Build.DEVICE` rk3566_r、`ro.product.version` S9_Android_1.0.2 與 S9_Android_1.1.0。

:::tip
**繼電器會切換市電負載**（root sysfs，一位擁有者回報韌體 1.1.0 可用）。內建 [S9E 設定檔](#buttons-f1-to-f4-keyevents-app-direct)透過 root 輔助程式擷取四個 **F1 至 F4** 按鍵。請先檢查 WebView：2024-07 韌體內建 **Chromium 83**。
:::

| 項目           | 資料                                                                                                                                                                                                                                                           |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3566**（四核心 Cortex-A55），與 TPA10 同系列 SoC                                                                                                                                                                                                  |
| RAM 與儲存空間 | **2 GB** RAM、**16 GB** eMMC                                                                                                                                                                                                                                   |
| 螢幕           | **10.1 吋**、**1920×1200** 多點觸控                                                                                                                                                                                                                            |
| 連線           | Wi-Fi、Bluetooth、**Zigbee**、**RJ45 Ethernet**、**RS485**（另有 PoE 變種 **S9PE**）                                                                                                                                                                           |
| 感測器         | 接近感測**雷達**、環境**光線**、**溫度與濕度**                                                                                                                                                                                                                 |
| 輸入           | **4 個實體按鍵**，各有獨立 LED                                                                                                                                                                                                                                 |
| 繼電器         | **2 個板載市電繼電器**                                                                                                                                                                                                                                         |
| Root           | 廠商應用程式含 root 指令途徑（`execRootCmd`）。一位擁有者回報，在韌體 1.1.0 上可從應用程式沙箱使用 `su`。其他韌體的應用程式端 root 存取與輔助程式途徑，尚未驗證。                                                                                              |
| 推出時間       | 無法有把握地確定日期；RK3566 SoC 系列約在 2021 年才上市，這是目前找到此面板最可靠的最早時間界線（[CNX Software 於 2020 年 12 月的 RK3566 資料表報導](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)） |

:::danger
下列控制介面透過 **root 寫入 sysfs**，繼電器切換的是**市電負載**。一位使用者報告繼電器和按鍵 LED 在 1.1.0 上可用。檢查出廠映像檔確認，1.0.2 與 1.1.0 使用相同的 `boot.img` Linux 4.19.232 `st_relay` / `st-relay-timer` 驅動，也都透過 `uboot.img` 中的 U-Boot 從 `vendor_storage` 的 `ralaysave` 恢復通電時的繼電器狀態。1.0.2 尚未經實機驗證，請在依賴此功能前先在自己的 S9E 上驗證。
:::

:::tip
舊韌體內建 **Chromium 83**。2025-12 韌體內建 Chromium 131。此型號尚無經驗證的 WebView 替換方式。只有 root 與 userdebug 組建，不能證明替換相容性。請參閱[更新系統 WebView](/zh-hant/hardware/guides/update-the-webview/)。
:::

:::tip
S9E 正面有四個功能鍵，沒有記錄可透過電源鍵和音量鍵的組合進入復原模式。1.0.2 和 1.1.0 均在啟動時啟用 TCP 5555 連接埠上的網路 ADB。**1.1.0 的 U-Boot 移除了連續中斷 5 次啟動後進入恢復的 `smatekrepair` / `user_reboot_count` 機制**（1.0.2 的 U-Boot 保留此機制）。1.1.0 還新增 `storage_detection.sh`，如果 `/data` 可用空間低於 100 MB，且啟動未能在 180 秒內完成，就會觸發復原模式擦除 `/data`。在操作分割區之前，請參閱[韌體備份與恢復](/zh-hant/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。
:::

<span id="firmware-versions"></span>

## 韌體版本

已分析兩個原廠映像檔。它們是採 AOSP 動態分割區格式、以區塊為基礎的 OTA `.zip` 檔：使用 `brotli -d` 解壓縮 `.new.dat.br`，以 `lpunpack` 解開 super 映像檔，再用 `strings` 搜尋 `build.prop` 與 init `.rc` 檔案。兩者均回報 `Build.MODEL` 為 **`S9`**、`Build.DEVICE` 為 **`rk3566_r`**，Android 11；廠商組建代碼位於 **`ro.product.version`**：

| 映像檔                             | `ro.product.version` | 組建                         | 繼電器類別            |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**兩個已記錄的韌體映像檔，繼電器 sysfs 類別不同。** 1.0.2 映像檔使用 `/sys/class/st_relay`，1.1.0 映像檔使用 `/sys/class/strelay`。後者也出現在[擁有者回報](https://github.com/panel-assistant/android/issues/3)中。面板應用程式探查兩個類別名稱，使用面板實際提供的那一個。請參閱[繼電器](#relays-strelay-or-st_relay-class-root)。
:::

兩個映像檔均由回報者從 Smatek 取得並分享：`S9_1920x1200_20240712_Android_US`（**1.0.2**）及 `S9_1920x1200_20251202_Android_US`（**1.1.0**）。原本位於 `docs.smatek.store:10001` 的 Smatek 下載連結已無法連線；請聯絡 Smatek 支援或回報者索取副本。

兩個映像檔的產品版本皆以 S9 開頭。內建設定檔將此前綴作為其中一項比對規則。設定檔相符，並不能驗證其他韌體的硬體途徑。

<span id="relays-strelay-or-st_relay-class-root"></span>

## 繼電器：`strelay` 或 `st_relay` 類別（root）

面板應用程式僅在具有繼電器 sysfs 類別的面板上，將兩個市電繼電器提供為 `switch.<panel>_relay1` 與 `switch.<panel>_relay2`。

:::note
**類名取決於韌體**（參閱[韌體版本](#firmware-versions)）：已記錄的 1.0.2 映像檔使用 `st_relay`，1.1.0 映像檔使用 `strelay`。檢查出廠映像檔確認，兩版韌體共用 `boot.img` 中的 Linux 4.19.232 `st_relay` / `st-relay-timer` 驅動，且 `uboot.img` 中的 U-Boot 均會在通電時從 `vendor_storage` 的 `ralaysave` 恢復繼電器狀態。面板應用程式探測**兩個**名字。1.0.2 尚未經實機驗證。
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

<span id="buttons-f1-to-f4-through-the-root-helper"></span>

## 按鍵：透過 root 輔助程式讀取 `F1` 至 `F4`

在面板應用程式 1.0.8 與 1.1 開發版應用程式的內建實驗性 S9E 設定檔中，root 輔助程式透過 evdev 讀取四個按鍵。Home Assistant 會在 `event.<panel>_button` 收到 `KEYCODE_F1` 至 `KEYCODE_F4`，並在每個按鍵放開時收到相應的 `_RELEASED` 事件。設定檔會獨占按鍵，避免透過 Android 無障礙服務重複回報每次按下事件。

<span id="led-per-button-gpio-backlight"></span>

## LED：各按鍵的 GPIO 背光

每個按鍵的 LED 位於 `/sys/class/gpio/gpio<16+keycode>/value`，對 F1 至 F4 而言是 GPIO **147 至 150**。每個都是單色開關燈。面板應用程式將其提供為 `light.<panel>_button_led1` 至 `light.<panel>_button_led4`（透過 `su` 切換），從設定檔的 `hardware.button_led_gpio_base` 起算。這些 LED **不在** `/sys/class/leds` 下；S9E 該處只有 `mmc2::` SD 卡 LED。它們是原始 GPIO。

:::note
**韌體分析：**init 指令碼**只匯出 `gpio113`**。按鍵 LED 腳位 **gpio147 至 gpio150 不會在開機時匯出**，因此匯出前不存在 `/sys/class/gpio/gpioNNN/value` 節點。面板應用程式會在首次寫入前，依需要匯出各腳位，並設為輸出；這就是即使開機未匯出，LED 仍可運作的原因。
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
韌體另有 **RGB 狀態 LED**（`led_r`、`led_g`、`led_b`）、**震動馬達**與 **Ethernet 活動 LED**。面板應用程式均未提供。
:::

<span id="sensors-proximity-comes-from-gpio-18-not-sensormanager"></span>

## 感測器：接近感測來自 GPIO 18，而非 `SensorManager`

:::caution
`SensorManager` 註冊了一個接近感測器，資料為 `Proximity=yes · Binary · 0/1 cm`。回報者的 S9E 上，此感測器沒有傳送事件，但光感測器可用（約 46 lx）。回報者透過 `gpio18` 確認了接近感測。[後續回報](https://github.com/panel-assistant/android/issues/5)。
:::

應用程式的 S9E 設定檔，透過 root 輔助程式從 GPIO 18 讀取接近感測。

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

S9E 設定檔宣告 `sensors.proximity_gpio: 18`。root 輔助程式持續開啟數值描述元，在核心支援 GPIO 邊緣事件時立即串流變化；否則，每秒重新檢查同一描述元兩次。描述元遺失時會明確回報，因此 Home Assistant 將感測器顯示為無法使用，直到復原後的輔助程式串流提供目前數值。此訊號採用與 Android 感測器相同的引導設定與已儲存校準。設定成功後，即可提供經校準的存在感測與手勢輸出。回報者確認 GPIO 18 為 **0 遠、1 近**，引導設定則會量測兩端點。環境光使用 `SensorManager`。內建設定檔中的室內溫度與濕度，使用 root 輔助程式的直接 I²C 感測器途徑。

<span id="access-model-summary"></span>

## 存取模式摘要

- **繼電器：**透過繼電器 sysfs 類別（root）提供 `switch.<panel>_relay1` 與 `switch.<panel>_relay2`；同時探查 `strelay` 與 `st_relay`。
- **按鍵：**透過 root 輔助程式，在 `event.<panel>_button` 提供 `KEYCODE_F1` 至 `KEYCODE_F4` 及對應 `_RELEASED` 事件。
- **按鍵 LED：**透過 `su` 提供 `light.<panel>_button_led1` 至 `light.<panel>_button_led4`（GPIO 147 至 150，依需要匯出）。
- **接近感測：**由 root 輔助程式持續開啟的 `gpio18` 事件串流，提供經校準的 `binary_sensor.<panel>_proximity` 與正規化的 `sensor.<panel>_proximity_level`。
- **光線：**透過 `SensorManager` 提供 `sensor.<panel>_illuminance`，已有可用回報。
- **室內溫度與濕度：**由 root 輔助程式透過設定檔指定的直接 I²C 途徑讀取。
- **關閉螢幕：**內建設定檔選擇 `su-blpower`，在保持 Android 可互動的情況下關閉背光。應用程式先嘗試 root 輔助程式，若無回應，可使用應用程式端 `su`。

<span id="sources"></span>

## 資料來源

- [GitHub 上的 Smatek S9E 回報](https://github.com/panel-assistant/android/issues/3)：回報者的 `/diag`（偵測字串、`SensorManager` 接近感測）、繼電器類別從 `st_relay` 改名為 `strelay`，以及兩個韌體映像檔。
- 該回報者分享的 Smatek S9E 原廠韌體：1.0.2（20240712）與 1.1.0（20251202），即分析的兩個映像檔。原始 Smatek 下載連結（`docs.smatek.store:10001`）已無法連線。
- [seaky/nspanel_pro_tools_apk 議題 98，「新增 Smatek S9E 支援」](https://github.com/seaky/nspanel_pro_tools_apk/issues/98)：繼電器（`st_relay`）、按鍵（鍵碼 131 至 134）、按鍵 LED（GPIO 147 至 150）及接近感測（GPIO 18）控制途徑。
- [Home Assistant 社群：「Smatek S9E 觸控面板」](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244)：WebView 更新、GPIO 18 接近感測指令碼、整合說明。
- [Smatek S9E 產品頁面](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/)。
- [Smatek S9E-NZ 市電變種](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/)。
- [Smatek S9PE-NZ PoE 變種](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/)。
- [Smatek S9E 規格表（PDF）](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf)：僅含影像的掃描檔，無法擷取文字，但為原始資料表。
