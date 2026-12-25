---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus 的原廠韌體已鎖定，不受支援。本頁提供硬體資訊，供已在面板上使用自備 Android 系統的使用者參考。
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: 研究
root: 原廠韌體沒有 root 權限，開機載入程式已鎖定，使用正式版 user 建置
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186（armeabi-v7a，韌體 4.5.80_0016.0017）'
webview_can_reach: '在自備的 Android 系統上，需將 WebView 升級至新版 32 位元 armeabi-v7a 版本'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant 不支援使用 Aqara 原廠韌體的這款面板。如果你還在選購，請[選擇受支援的面板](/zh-hant/install/supported-panels/)。

以下資訊供已在面板上使用自備 Android 系統的使用者參考。資訊來自韌體 `4.5.80_0016.0017`，我們尚未進行實機測試。由於未隨附此面板的設定檔，面板應用程式會使用 Generic 設定檔，無法控制繼電器或 Zigbee 無線模組。

<a id="stock-firmware"></a>

## 原廠韌體

面板的開機載入程式和 Android 10 正式版系統均已鎖定。設定應用程式 `LumiSettings` 未提供使用者可操作的開發人員選項或 ADB 開關，也無法在沒有 root 權限的情況下透過 ADB 安裝。我們不提供解鎖、刷機或取得更高權限的說明。

<a id="models"></a>

## 機型

| 項目                               | 值                                               |
| ---------------------------------- | ------------------------------------------------ |
| 型號 ID，全球版（EU、US、AU、KR）  | `lumi.switch.agl003`                             |
| 型號 ID，中國版                    | `lumi.switch.acn034`                             |
| 產品代碼，Wi-Fi 版                 | `JYMKP01LM`                                      |
| 產品代碼，USB 乙太網路版（`eth0`） | `JYMKP02LM`                                      |
| 主機板                             | `Allwinner/peony_evb2/peony-perf1`，平台 `peony` |

<a id="apps-webview-and-https"></a>

## 應用程式、WebView 與 HTTPS

- **應用程式：** 只能執行 32 位元的 `armeabi-v7a` 版本，無法執行 `arm64-v8a` 版本。
- **WebView：** 原廠 Chromium `74.0.3729.186` 版本太舊，無法執行新版 Home Assistant 儀表板。請改用[表中此面板對應的](/zh-hant/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements)新版 `armeabi-v7a` WebView。我們尚未在這款面板上驗證此版本。Panel Assistant 的內建繪製引擎也需要這個版本。
- **HTTPS：** 原廠憑證存放區包含 `ISRG Root X1`，但沒有 `ISRG Root X2`。如果你使用 Let's Encrypt，憑證鏈必須直接或透過交叉簽章追溯到 `ISRG Root X1`。[修正憑證錯誤](/zh-hant/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors)。

<a id="replacing-the-aqara-apps"></a>

## 替換 Aqara 應用程式

每次開機時，`com.lumi.systemmanager` 都會執行 `setprop sys.gateway.config 3` 來啟動接近感測器。只有在其他程式會於開機時執行這項指令時，才能停用此應用程式，否則感測器永遠不會啟動。

請保留 `com.lumi.settings`，因為系統沒有標準的 Android 設定應用程式。

根據韌體靜態分析，可考慮停用以下應用程式，但全都未經實機測試。`com.lumi.ota` 是負責更新的應用程式。

- **Aqara：** `com.aqara.inhome.launcher`、`com.aqara.inhome.manager`、`com.aqara.inhome.vassistant`、`com.aqara.inhome.embedded_chat`、`com.aqara.music`
- **Lumi：** `com.lumi.siri`、`com.lumi.dream`、`com.lumi.ota`、`com.lumi.aging`、`com.lumi.factory`
- **其他：** `com.goodix.rawdata`、`com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## 繼電器與功率計量

請先停止原廠的 `ha_*` 背景服務（`sys.svc.gateway=100`），以免爭用序列埠。可拆卸的牆上底座透過 `/dev/ttyS3`，以 `115200 8N1` 控制繼電器，沒有可直接控制繼電器的 GPIO 或 sysfs 節點。

指令：`/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| 資源 ID                      | 功能                                                          |
| ---------------------------- | ------------------------------------------------------------- |
| `4.1.85`、`4.2.85`、`4.3.85` | 繼電器 1 至 3                                                 |
| `0.12.85`                    | 負載功率（W）                                                 |
| `0.13.85`                    | 累計電量                                                      |
| `8.0.2014`                   | 保護狀態：`0` 正常、`1` 過熱（`85 °C`）、`2` 過載（`2200 W`） |
| `8.0.2022`                   | 牆上底座韌體版本                                              |

<a id="zigbee-and-thread-radio"></a>

## Zigbee 與 Thread 無線模組

直接使用無線模組前，請先停止原廠的 `zigbee_*` 背景服務（`sys.zigbee.ota=21`）。此模組採用 Silicon Labs EFR32MG Multi-PAN 無線電協同處理器（RCP）。

| 連線 | 值                                               |
| ---- | ------------------------------------------------ |
| SPI  | `/dev/spidev2.0`，執行時 `4 MHz`，更新時 `2 MHz` |
| 中斷 | `PH19` / `gpio243`                               |
| 喚醒 | `PB8` / `gpio40`                                 |
| 重設 | `PB7` / `gpio39`                                 |

<a id="sensors-sound-and-screen"></a>

## 感測器、音訊與螢幕

- **接近感測器：** `VI5300`，Android `TYPE_PROXIMITY`，採用**反向二值**（`1.0` = 近，`0.0` = 遠）。重新開機後，感測器會保持閒置，直到執行 `/system/bin/vi5300 -s`（`setprop sys.gateway.config 3`）。
- **距離（毫米）：** `/dev/vi5300`。`ioctl` `0x8010700c` 讀取 16 位元組的測距結構體，`0x4004700f` 設定觸發閾值。
- **環境光：** `MK6212`、`TYPE_LIGHT`。
- **音訊：** 揚聲器和 4 通道數位麥克風陣列（`AudioRecord`，麥克風控制項為 ALSA 音效卡 `1` 上的 `0` 至 `3`）。
- **螢幕：** 直向 `720x1440` 或橫向 `1440x720`，密度 `240`。
- **背光：** `Settings.System.screen_brightness`，範圍為 `0` 至 `255`。只有 `system` 能存取 `/sys/class/leds/lcd-backlight/brightness`。
- **處理器溫度：** `/sys/class/thermal/thermal_zone0/temp`，單位為千分之一攝氏度。
- **未配備：** 攝影機、加速度計、陀螺儀、磁力計、溫度或濕度感測器。
