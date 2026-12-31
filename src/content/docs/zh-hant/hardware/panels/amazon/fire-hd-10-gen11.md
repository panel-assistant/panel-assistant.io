---
title: 'Amazon Fire HD 10（第 11 代）'
description: '如何將執行 Fire OS 7.3.3.1 的 Amazon Fire HD 10（第 11 代，2021 年，KFTRWI / trona）設為壁掛面板，以及這款平板的硬體規格。'
vendor: Amazon
model: 'Fire HD 10（第 11 代），KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10.1 吋，1200 × 1920'
support: 尚未測試
root: '原廠 Fire OS 無 Root 權限（Bootloader 已鎖定、SELinux 為 enforcing 模式）；使用 USB ADB 即可完成設定'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium)，Fire OS 7.3.3.1 內建 Chromium 120'
webview_can_reach: '鎖定為 com.amazon.webview.chromium；僅能透過 Amazon OTA 或 Amazon Appstore 更新（低於 Home Assistant 2026.12 現代前端的最低要求 Chromium 132）'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10（第 11 代）'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

請在將平板裝上牆之前完成以下設定。**尚未測試：** 我們尚未實際操作過這款平板。以下資訊來自原廠 Fire OS 7.3.3.1 韌體與公開規格。

Panel Assistant 1.1 會自動辨識型號 `KFTRWI`，並使用 `amazon-fire-hd-10-trona` 設定檔。此設定檔不適用於 Fire HD 10 Plus（`KFTRPWI`）或其他世代的 Fire 平板。

<a id="set-up-the-tablet"></a>

## 設定平板

<a id="1-install-panel-assistant-over-usb"></a>

### 1. 透過 USB 安裝 Panel Assistant

1. 開啟 **設定 › 裝置選項 › 關於 Fire 平板**，點選 **序號** 七次。
2. 開啟 **設定 › 裝置選項 › 開發人員選項**，並開啟 **啟用 ADB**（USB 偵錯）。
3. 使用 USB-C 傳輸線將平板連接至電腦，並在提示出現時允許偵錯。
4. 使用 [USB 安裝程式](/zh-hant/install/install-over-usb/)安裝 Panel Assistant。

重新開機會關閉網路偵錯。若之後應用程式更新失敗，請[重新透過 USB 連線](/zh-hant/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)。

<a id="2-turn-off-smart-suspend"></a>

### 2. 關閉智慧暫停

請關閉 **設定 › 電池 › 智慧暫停**。這項功能會在平板閒置時及夜間中斷 Wi-Fi 連線。

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. 將 Panel Assistant 排除於電池最佳化之外

否則，Fire OS 可能很快就會讓平板進入深度休眠。您可以在 Fire OS 設定中變更此選項，或透過 USB 執行以下指令。請先[在電腦上安裝 `adb`](/zh-hant/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. 移除鎖定畫面及其廣告

1. 透過 Amazon 帳戶或裝置設定移除特別優惠（Special Offers，即廣告）。
2. 將 **螢幕鎖定** 設為 **無**。Fire OS 不允許其他應用程式顯示在鎖定畫面上方。

若無法移除廣告，請將亮度調至最低（`3`，最高為 `255`），並保持螢幕常亮。[內建繪製器](/zh-hant/manage/built-in-renderer/#setting-it-up)會在開啟 **防止閒置時變暗** 且關閉 **自動休眠** 時保持螢幕常亮，這兩項都是預設設定。

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. 關閉展示模式、Alexa 與螢幕保護程式

在 Fire OS 設定中，關閉 **Alexa 免持操作**、**展示模式（Show Mode）** 與 **螢幕保護程式 / 夢境（Dreams）**。接通或切斷電源時，展示模式和螢幕保護程式可能會遮住儀表板。

<a id="6-limit-charging-to-80"></a>

### 6. 將充電上限設為 80%

長期維持 100% 電量會加速電池膨脹。Panel Assistant 無法在原廠 Fire OS 上限制充電。

1. 將充電器插入 Home Assistant 智慧插座。
2. 在 Panel Assistant 1.1 中，使用 **電池電量** 實體，在電量達 **80%** 時關閉插座，降至 **20%** 時重新開啟。
3. 若使用封閉式壁掛框，請留意 **電池溫度** 實體的讀值。

<a id="7-check-the-mount"></a>

### 7. 檢查壁掛支架

- 磁鐵靠近保護套感測器時會使螢幕關閉。請使用不含磁鐵的壁掛框，或在螢幕開啟時測試磁鐵的位置。
- 保持 USB-C 連接埠乾燥且通風良好。連接埠受潮可能會導致充電中斷。

<a id="return-to-the-dashboard-automatically"></a>

## 自動返回儀表板

使用[內建繪製器](/zh-hant/manage/built-in-renderer/#setting-it-up)顯示 Home Assistant 儀表板。該頁面說明如何登入、選擇儀表板及開啟 **設定**。

在 **設定** 頁面的 **行為** 進階設定中，開啟 **應用程式監控**。若其他應用程式持續開啟，約五分鐘後就會自動返回儀表板。

**將 Android 鎖定在儀表板** 需要 Root 權限。原廠 Fire OS 不提供此權限，因此無法使用這項功能。

<a id="webview-and-https"></a>

## WebView 與 HTTPS

切勿側載 `com.android.webview` 或 `com.google.android.webview`。Android 會忽略這些套件，Panel Assistant 也會拒絕使用。只能透過 Fire OS 或 Amazon Appstore 取得更新。

Fire OS 7.3.3.1 內建 Chromium 120，目前可顯示 Home Assistant 儀表板，但低於 Home Assistant 2026.12 的[最低要求 Chromium 132](/zh-hant/hardware/guides/home-assistant-frontend-floor/)，因此 Home Assistant 會提供速度較慢的舊版前端。

從 1.1.0-rc2 起，如果儲存空間足夠，Panel Assistant 會改為安裝[自帶的瀏覽器引擎](/zh-hant/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated)。如果平板電腦上的應用程式仍是 1.0 版，就得多更新一次才能取得內建的瀏覽器引擎。

若使用 Let's Encrypt 憑證搭配 HTTPS，憑證鏈必須可追溯至 **ISRG Root X1**。Fire OS 7.3.3.1 不含 **ISRG Root X2**。

<a id="disable-amazon-apps-optional"></a>

## 停用 Amazon 應用程式（選用）

在 Fire OS 7.3.2.2 及更新版本上，可透過 USB 執行以下指令。若要重新啟用某個套件，請執行 `adb shell pm enable <package>`。

以下指令區塊無法在 Windows PowerShell 中執行。請改為針對每個套件名稱各執行一次 `.\adb.exe shell pm disable-user --user 0 <package>`。

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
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

請保持以下套件啟用：

- **平板運作所需：** `com.amazon.webview.chromium`、`com.amazon.settings`、`com.android.settings`、`com.android.systemui`、`com.android.launcher3`、`com.amazon.platform`
- **透過 Appstore 更新 WebView 所需：** `com.amazon.venezia`
- **受 Fire OS 保護：** `com.amazon.firelauncher`、`com.amazon.device.software.ota`、`com.amazon.device.software.ota.override`、`com.amazon.kindle.otter.oobe.forced.ota`、`com.amazon.kindle.kso`、`com.amazon.dcp`。嘗試停用這些套件會失敗。

<a id="hardware"></a>

## 硬體

|           |                                                                                                                    |
| --------- | ------------------------------------------------------------------------------------------------------------------ |
| 型號      | `KFTRWI`，代號 `trona`                                                                                             |
| 處理器    | MediaTek **MT8183**，8 核心（4× Cortex-A73、4× Cortex-A53），`arm64-v8a` 與 `armeabi-v7a`                          |
| 記憶體    | **3 GB** RAM、**32 GB** eMMC 儲存空間（24 GiB 供應用程式與資料使用）、microSD 卡槽                                 |
| 顯示器    | 10.1 吋 IPS LCD，直向 **1200×1920**，240 dpi，60 Hz；可直向或橫向安裝                                              |
| 亮度      | 透過 Android 設定，範圍為 `3` 至 `255`，預設為 `77`                                                                |
| Android   | **9**（API 28），Fire OS **7.3.3.1**（`PS7331.4494N`）                                                             |
| 感測器    | 環境光感測器、加速度計、霍爾磁吸保護套開關。**無近接感測器、陀螺儀或羅盤**；請以觸控或透過 Home Assistant 喚醒平板 |
| 相機      | 200 萬畫素前鏡頭（可選用串流，預設關閉，不支援移動偵測）；500 萬畫素後鏡頭，貼牆安裝時會被遮擋                     |
| 音訊      | 雙麥克風、喇叭、3.5 mm 耳機孔、USB-C 與藍牙音訊；25 段音量                                                         |
| 電池      | 6300 mAh 鋰離子電池                                                                                                |
| 網路      | 雙頻 Wi-Fi、藍牙 / BLE；可透過 USB-C 乙太網路與電源分接器使用有線乙太網路                                          |
| 按鍵      | 電源、音量調高、音量調低；無震動馬達                                                                               |
| Root 權限 | 原廠 Fire OS 無 Root 權限（Bootloader 已鎖定、SELinux 為 enforcing 模式）                                          |
