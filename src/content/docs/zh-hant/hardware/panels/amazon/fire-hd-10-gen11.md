---
title: 'Amazon Fire HD 10（第 11 代）'
description: '適用於執行 Fire OS 7.3.3.1 的 Amazon Fire HD 10（第 11 代，2021 年，KFTRWI / trona）的硬體規格與壁掛面板設定指南，涵蓋 Smart Suspend、Doze、鎖定畫面限制、Show Mode、霍爾感測器位置、電池保養及安全的原廠套件精簡。'
vendor: Amazon
model: 'Fire HD 10（第 11 代），KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10.1 吋，1200 × 1920'
support: 尚未測試
root: '原廠 Fire OS 無 Root 權限（Bootloader 已鎖定、SELinux 為 enforcing 模式）；使用 USB ADB 即足以完成設定'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium)，Fire OS 7.3.3.1 內建 Chromium 120'
webview_can_reach: '鎖定為 com.amazon.webview.chromium；僅能透過 Amazon OTA 或 Amazon Appstore 更新（低於 Home Assistant 2026.12 現代前端最低門檻 Chromium 132）'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10（第 11 代）'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**未經實機測試。** 本頁所有內容皆來自對原廠 Fire OS 7.3.3.1（`PS7331.4494N`，Android 9 / API 28）的靜態分析與公開硬體規格；我們尚未在測試台上實際執行過實體裝置。在 Panel Assistant 1.1 中，內建的 `amazon-fire-hd-10-trona` 設定檔會自動配對主機板為 `trona` 的 `KFTRWI` 型號。該設定檔不適用於第 11 代 Fire HD 10 Plus（`KFTRPWI`）或其他世代的 Fire 平板。
:::

Amazon Fire HD 10（第 11 代，2021 年，型號 `KFTRWI`，代號 `trona`）是一款 10.1 吋 1200×1920 消費級平板電腦，搭載聯發科 MT8183 處理器、3 GB 記憶體、32 GB 內建 eMMC 儲存空間、環境光感測器、加速度計、6300 mAh 電池、雙麥克風以及前後鏡頭。與執行 Fire OS 的 Echo Show 裝置不同，Fire HD 10 的原廠 Fire OS 提供開發人員選項與 USB 偵錯，因此無需解鎖或重刷平板，即可直接透過 USB 安裝 Panel Assistant。

將 Fire 平板作為全年無休的 Home Assistant 壁掛面板，需要處理多項 Fire OS 預設的電源、鎖定畫面與啟動器行為。在將平板安裝到牆上前，請先完成下方的[壁掛面板設定](#wall-panel-setup-on-fire-os-7331)檢查清單。

## 硬體摘要

|            |                                                                                                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 型號       | `KFTRWI`（`ro.product.device=trona`、`ro.product.board=trona`，套件 `com.amazon.trona.android.os`）                                                                 |
| SoC        | MediaTek **MT8183**，8 核心（4× Arm Cortex-A73 + 4× Arm Cortex-A53）                                                                                                |
| 記憶體     | **3 GB**（約 2.86 GB 可用，無 swap）                                                                                                                                |
| 儲存空間   | **32 GB** eMMC（`24 GiB` `/data`，ext4 搭配 `noatime`，無 `dirsync`，無 `discard`）；enforcing 模式的 SELinux 會拒絕存取 eMMC sysfs 磨損節點，因此遙測改用 `StatFs` |
| 顯示器     | **1200×1920** 原生直向 IPS LCD，10.1 吋，基準密度 240 dpi，60 Hz，支援自動旋轉；透過 `Settings.System` 調整亮度（`3`–`255`，預設 `77`）                             |
| Android    | **9**（API 28）/ Fire OS **7.3.3.1**（`PS7331.4494N`），正式版 `user` 建置，SELinux enforcing，`arm64-v8a` + `armeabi-v7a`                                          |
| WebView    | **僅限 `com.amazon.webview.chromium`**（`PS7331.4494N` 為 Chromium **120**）；無法選用 Google Play 或 AOSP 的 `com.android.webview`                                 |
| TLS 根憑證 | 134 個系統 CA，包含 **ISRG Root X1**（`6187b673.0`）；缺少 **ISRG Root X2**（`8794b4e3.0`）                                                                         |
| 感測器     | **環境光感測器**（`TYPE_LIGHT`，MTK）、**加速度計**（`TYPE_ACCELEROMETER`，MTK）、**霍爾磁吸保護套開關**。**無距離感測器、陀螺儀或羅盤**                            |
| 相機       | **前鏡頭 200 萬畫素**（`Camera2 FULL`，1600×1200，可選作相機串流或移動喚醒輸入）與 **後鏡頭 500 萬畫素**（`Camera2 FULL`，2592×1944，貼牆安裝時會被遮擋）           |
| 音訊       | 雙內建麥克風、喇叭、3.5 mm 耳機孔、USB-C 與藍牙音訊；**25 段媒體音量**（`ro.config.media_vol_steps=25`），已啟用安全音量保護                                        |
| 電池       | **6300 mAh** 鋰離子電池，透過 `BatteryManager` 公開（於 Home Assistant 中提供電量、狀態、溫度、健康度與外部電源實體）                                               |
| 無線通訊   | 雙頻 Wi-Fi（`wlan0`）、藍牙 / BLE；可透過 USB-C OTG 乙太網路/PD 分接器使用有線乙太網路                                                                              |
| 連接埠     | **USB-C**（ADB、充電、OTG、液體偵測）、microSD 卡槽、3.5 mm 音訊插孔                                                                                                |
| 按鍵       | 電源、音量調高、音量調低；無觸覺震動馬達                                                                                                                            |
| Root 權限  | 原廠 Fire OS 無 Root 權限（Bootloader 已鎖定、`ro.adb.secure=1`、SELinux enforcing）                                                                                |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Fire OS 7.3.3.1 壁掛面板設定

### 1. 啟用 USB 偵錯並安裝 Panel Assistant

1. 開啟 **Settings › Device Options › About Fire Tablet**，點選 **Serial Number** 七次以解鎖開發人員選項。
2. 開啟 **Settings › Device Options › Developer Options**，並開啟 **Enable ADB**（USB 偵錯）。
3. 使用 USB-C 傳輸線將平板連接至電腦，在畫面上允許偵錯提示，然後使用 [USB 安裝程式](/zh-hant/install/install-over-usb/)安裝 Panel Assistant。

由於原廠 Fire OS 沒有 Root 權限且重新開機後會清除網路 ADB，若重開機在應用程式更新前中斷了網路偵錯，請預期需要重新以 USB 連線（請參閱[無法更新的面板](/zh-hant/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)）。

### 2. 停用 Fire OS Smart Suspend（防止夜間關閉 Wi-Fi）

Fire OS 預設啟用 **Smart Suspend**（`config_smartsuspend_enabled=1`、`config_smartsuspend_autowifiEnabled=1`，內建夜間排程）。若保持啟用，平板會在閒置與夜間中斷 Wi-Fi，導致面板在 Home Assistant 中離線。

請在 **Settings › Battery › Smart Suspend** 中關閉 Smart Suspend。若 ADB 權限允許，也可確認 `smartsuspend_enabled=0` 與 `smartsuspend_auto_wifi_enabled=0`，或在接上壁面電源時保持平板喚醒。

### 3. 將 Panel Assistant 排除於 Doze 之外（Fire OS Smart Idle）

Fire OS 設定了 `config_AmazonSmartIdle_bypass_motion=true`，這使靜止不動的壁掛平板即使在動作感測器未偵測到活動時也能快速進入 Deep Doze。請在 Fire OS 設定中將 Panel Assistant 排除於電池最佳化之外，或透過 USB ADB 將其加入 Doze 白名單：

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. 鎖定畫面覆蓋限制與 Special Offers 廣告

Fire OS 設定了 `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`，阻止第三方應用程式顯示於鎖定畫面之上（`FLAG_SHOW_WHEN_LOCKED`）。含廣告版本的 Fire 平板也會執行 Special Offers（`com.amazon.kindle.kso`），會在鎖定畫面插入廣告，且在 Fire OS 7.3.2.2+ 上無法以 `pm disable-user` 停用。

為了獲得可靠的喚醒直達儀表板體驗，請使用無廣告鎖定畫面（透過您的 Amazon 帳戶或裝置設定移除 Special Offers），並將 **Screen Lock** 設為 **None**。若無法移除鎖定畫面廣告，請在接上壁面電源時保持螢幕常亮，並將亮度調暗至 Panel Assistant 的最低亮度（`Settings.System` `3`–`255` 刻度中的 `3`），而非讓 Android 休眠至鎖定畫面。

### 5. 停用 Show Mode、Alexa Hands-Free 與 Screen Saver (Dreams)

Fire OS 預設在連接底座或電源狀態切換時啟用 Screen Saver / Dreams（`config_dreamsActivatedOnDockByDefault=true`），而 Show Mode（`com.amazon.alexa.multimodal.gemini`）在供電中斷後恢復時可能會奪走 Home Assistant 的前景焦點。請在 Fire OS 設定中關閉 **Alexa Hands-Free**、**Show Mode** 與 **Screen Saver / Dreams**，並可選擇參考下方[安全免 Root 精簡原廠應用程式](#safe-rootless-vendor-app-taming-fire-os-7322)清單來停用 `com.amazon.alexa.multimodal.gemini`。

### 6. 避免在霍爾感測器附近使用磁吸支架，並避免在潮濕房間內使用 USB-C 連接埠

Fire HD 10 具備磁吸保護套 **霍爾感測器**並啟用 `config_lidControlsSleep=true`。若磁吸壁掛支架靠近霍爾感測器，會立即觸發螢幕休眠並與保持喚醒設定衝突。最終安裝前請在螢幕開啟狀態下測試磁鐵位置，或改用非磁性壁掛框。

Fire OS 也啟用了 **USB-C 液體偵測**（`com.amazon.feature.liquiddetection`），若偵測到連接埠內有濕氣，可能會暫停 USB-C 充電。安裝於潮濕的浴室或廚房時請多加留意，並保持 USB-C 接頭乾燥與通風良好。

### 7. 使用智慧插座保護 6300 mAh 電池（20–80%）

原廠 Fire OS 不提供需要 Root 的 sysfs 充電上限控制，因此讓 6300 mAh 鋰離子電池平板長期插電維持在 100% 會加速電池膨脹。在 Panel Assistant 1.1 中，`amazon-fire-hd-10-trona` 設定檔會宣告真實電池，並向 Home Assistant 公開 **Battery level**、**Battery status**、**Battery temperature**、**Battery health** 與 **External power** 實體。

請將平板充電器接在 Home Assistant 智慧插座上，並設定自動化在電量達 **80%** 時關閉充電、降至 **20%** 時重新開啟。若使用封閉式壁掛框，請留意電池溫度實體。

## 顯示器、音訊、感測器、WebView 與 HTTPS

- **亮度（`3`–`255`，`Settings.System`）：** 本平板未公開 `/sys/class/backlight` 節點。亮度透過 Android `Settings.System.SCREEN_BRIGHTNESS` 控制，硬體下限為 `3`（預設 `77`），因此設定檔設定了 `min_brightness: 3` 與 `backlight.route: setting`。
- **媒體音量（25 段）：** Fire OS 將 `ro.config.media_vol_steps=25` 設為 25 段而非 AOSP 的 15 段，並啟用安全媒體音量。Panel Assistant 會動態查詢 `AudioManager.getStreamMaxVolume()`，讓 Home Assistant 的音量百分比能準確對應全部 25 段。
- **感測器與可選前鏡頭：** 環境光感測器（`TYPE_LIGHT`）支援自動調整亮度與 Home Assistant 照度（lux）回報，加速度計則支援直向或橫向安裝。本機**沒有硬體距離感測器**、陀螺儀、磁力計或震動馬達；如需操作或觸發，請使用觸控、外部 Home Assistant 在場觸發器，或在需要相機檢視或移動觸發時啟用可選的 200 萬畫素前鏡頭（`Camera2 FULL`，於設定介面中預設關閉）。
- **儲存空間遙測：** `/data`（`24 GiB`，未啟用 `dirsync` 或 `discard` 的 ext4）比 8 GB `dirsync` 壁掛面板具有更低的快閃記憶體磨損風險。由於 enforcing 模式的 SELinux 會阻擋一般應用程式讀取 `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`，Panel Assistant 會妥善降級為透過 `StatFs("/data")` 取得可用與總容量空間，而不會反覆產生錯誤日誌。請注意，`/cache`（`519 MiB`）可能因暫存的 Fire OS OTA 映像檔而接近 98% 滿，這在原廠韌體上屬於正常現象。
- **WebView（僅限 `com.amazon.webview.chromium`）與 Let's Encrypt TLS：** `config_webview_packages.xml` 白名單**僅允許 `com.amazon.webview.chromium`**。切勿嘗試側載 `com.android.webview` 或 `com.google.android.webview`——Android 會忽略它們，Panel Assistant 也會在此設定檔下拒絕它們。Fire OS `7.3.3.1` 內建 Chromium **120**，目前可繪製 Home Assistant 儀表板，但低於 Home Assistant 的[現代前端最低門檻](/zh-hant/hardware/guides/home-assistant-frontend-floor/)（2026.12 版本為 Chromium 132），因此除非 Amazon 透過 OTA 或 Amazon Appstore 提供較新的 WebView，否則 Home Assistant 會改送舊版前端。針對 HTTPS 反向代理伺服器，請提供憑證鏈可追溯至 **ISRG Root X1** 的標準憑證（系統已內建 `6187b673.0`）；Fire OS 7.3.3.1 的 CA 存放區中缺少 **ISRG Root X2**（`8794b4e3.0`）。

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## 安全免 Root 精簡原廠應用程式（Fire OS 7.3.2.2+）

Fire OS 7.3.2.2 及更新版本（包含 7.3.3.1）在 `system_server` 中強制執行 `LauncherHijackPreventer` 與 `ControlProtectedPackagesCallback`。嘗試對 Amazon 受保護的套件執行 `pm disable-user --user 0` 按設計會直接失敗。Panel Assistant 的 Fire HD 10 設定檔已將所有受保護套件排除在精簡預設之外，確保初始設定不會遇到無效的錯誤。

- **Fire OS 7.3.2.2+ 受保護套件（切勿嘗試停用）：** `com.amazon.firelauncher`、`com.amazon.device.software.ota`、`com.amazon.device.software.ota.override`、`com.amazon.kindle.otter.oobe.forced.ota`、`com.amazon.kindle.kso`、`com.amazon.dcp`。請改用保持喚醒的資訊站模式、Screen Pinning、無障礙前景還原，或是在恢復原廠設定後、登入 Amazon 帳戶前進行 Device Owner 佈建，而非嘗試停用 Fire Launcher。
- **保持啟用（維持系統、WebView 與介面穩定所必需）：** `com.amazon.webview.chromium`、`com.amazon.settings`、`com.android.settings`、`com.android.systemui`、`com.android.launcher3`（近期應用程式/總覽）、`com.amazon.platform`，以及 `com.amazon.venezia`（若需仰賴 Amazon Appstore 取得 `com.amazon.webview.chromium` 更新）。
- **專用壁掛儀表板用途下可透過 USB ADB 安全停用（可用 `pm enable <pkg>` 復原）：**
  - _建議停用（Show Mode、Alexa、零售展示與遙測）：_ `com.amazon.alexa.multimodal.gemini`、`com.amazon.dee.app`、`com.amazon.kor.demo`、`com.amazon.advertisingidsettings`、`com.amazon.hybridadidservice`、`com.amazon.device.metrics`、`com.amazon.client.metrics`、`com.amazon.wirelessmetrics.service`。
  - _選擇性停用（消費級媒體、瀏覽器、兒童與辦公應用程式）：_ `com.amazon.kindle`、`com.amazon.mp3`、`com.amazon.cloud9`、`com.amazon.cloud9.kids`、`com.amazon.comms.kids`、`com.amazon.avod`、`com.audible.application.kindle`、`com.amazon.tahoe`、`com.amazon.imdb.tv.mobile.app`、`com.amazon.photos`、`com.amazon.ags.app`、`com.amazon.windowshop`、`com.amazon.weather`、`com.kingsoft.office.amz`。

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```
