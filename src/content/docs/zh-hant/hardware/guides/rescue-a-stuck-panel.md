---
title: 復原卡住的面板
description: Android 壁掛面板卡住時的復原步驟，先從用電安全和不清除資料的修復方式著手。
sidebar:
  label: 復原卡住的面板
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

螢幕變黑、主畫面沒有回應，或更新卡住了嗎？請先閱讀下方的安全步驟。

接上 USB 鍵盤，試試[方法 A](#option-a-plug-in-a-usb-keyboard)。如果無效，請用電腦試試[方法 B](#option-b-recover-over-adb)。

<a id="safety-and-cables-first"></a>

## 先檢查用電安全與傳輸線

:::danger
打開背蓋或將 USB 傳輸線接上電腦前，**務必關閉市電斷路器**，並將面板從牆壁底盒上取下。如果 USB 連接埠位於接有市電的背板後方，切勿讓面板同時接上市電和電腦的 USB 連接埠。
:::

- **使用可傳輸資料的 USB 線。** 使用只能充電的線材，電腦就無法偵測到面板。
- **使用 OTG 連接埠連接電腦。** 這個連接埠通常是 USB-C 或凹入式 micro-USB。

<a id="stage-1-rescue-without-wiping"></a>

## 第 1 階段：保留資料的復原方式

<a id="option-a-plug-in-a-usb-keyboard"></a>

### 方法 A：接上 USB 鍵盤

將任何標準 USB 鍵盤接到面板的 USB 或 OTG 連接埠，必要時可使用轉接器。

- **`Win + I`**：開啟 Android 設定（Android 14 以上版本）。
- **`Win + N`**：在較舊的面板上開啟通知欄，再點選齒輪圖示開啟設定。
- **`Alt + Tab`**：從卡住的應用程式切換出去。
- **`Win + Backspace`** 和 **`Win + Enter`**：分別執行返回與回到主畫面。
- **向上、向下方向鍵**及 **Enter**：操作 Android 復原模式的選單。

<a id="option-b-recover-over-adb"></a>

### 方法 B：透過 ADB 復原

ADB 可從電腦傳送指令到面板。請在電腦上安裝 Android Platform Tools（`adb`）：

- **Windows**：下載 [Platform Tools ZIP 壓縮檔](https://developer.android.com/tools/releases/platform-tools)，解壓縮到 `C:\platform-tools`，再於該資料夾開啟 **PowerShell**。
- **macOS**：在「終端機」執行 `brew install --cask android-platform-tools`。
- **Linux（Debian/Ubuntu）**：執行 `sudo apt install adb fastboot`。

如果面板本身的設定已開啟**保持 ADB 關閉**，請關閉這項設定。面板連線到 Home Assistant 時，這項設定會封鎖透過網路和 USB 的 ADB 連線。

請依電腦和連線方式，從下方的指令區塊中**只選一個**執行。這會設定後續指令要用的 `TARGET`。你可以在路由器的裝置清單中查看面板的 IP 位址。

下列面板開機時就已啟用網路 ADB：

- 執行 `1.0.2` 或 `1.1.0` 的 Smatek S9E
- 執行 Android 14 `V0.02` 的 Sunworld YC-SM55P（也已啟用 USB ADB）
- ZHICAI SMT1019 V2.0
- 已開啟開發人員模式的 Sonoff NSPanel Pro

其他面板請用[方法 A](#option-a-plug-in-a-usb-keyboard) 開啟設定，再[啟用偵錯功能](/zh-hant/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)。

**macOS 與 Linux，透過網路連線：**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS 與 Linux，透過 USB-OTG 連線：**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell，透過網路連線：**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell，透過 USB-OTG 連線：**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

面板在清單上應顯示為 `device`。如果顯示 `unauthorized`，請在面板螢幕上點選**允許**。如果清單是空的，請重新檢查傳輸線和 OTG 連接埠。

只執行與症狀相符的那組指令。這些指令都不會清除應用程式資料。

在 Windows 上，請用 `.\adb.exe -s $TARGET` 取代 `adb -s "$TARGET"`，並用 `$VAR = "value"` 取代 `VAR=value`。

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

<a id="removing-a-broken-app-or-standalone-webview-update"></a>

## 解除安裝出錯的應用程式或獨立安裝的 WebView 更新

解除安裝會**永久刪除該應用程式的本機設定與資料**。請先試用上方的 `pm disable-user`。只有在不必保留資料時，才解除安裝出錯的第三方應用程式或獨立安裝的 WebView 更新。

若要移除 Panel Assistant 本身，請改用 Home Assistant 中的**從這台面板移除**。請先閱讀[移除前要檢查的事項](/zh-hant/manage/removal-risks/)。

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## 第 2 階段：原廠復原方式

只有第 1 階段無法連線到面板時，才使用下列方式。**還原原廠設定或刷寫完整映像檔會清除面板上的使用者資料。**

如果使用 Sonoff、Smatek S9E 或 Tuya TPA10，ADB 可能仍有回應。若有回應，請執行 `adb -s "$TARGET" reboot recovery` 或 `adb -s "$TARGET" reboot loader`。否則，請在下方找到你的面板。

還原韌體後，請等待 **3 到 5 分鐘**，讓 Android 完成首次開機，期間切勿斷電。首次開機時斷電可能使 Sonoff 和 Smatek 主機板再度陷入復原迴圈。將面板裝回牆壁底盒前，請先拔除連接電腦的 USB 傳輸線。

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P、120P 和 Gen2 86

- **如果 ADB 沒有回應：** 連續**中斷 5 次開機**，即可開始還原原廠設定。**這會清除面板上的所有資料，包括 Panel Assistant 及其設定。** 面板會還原為復原分割區中的韌體，通常是出廠時的較舊版本。
  1. 保持外殼閉合，不要接上 USB。顯示開機標誌、Android 尚未載入完成時，切斷電源。
  2. 等待 5 秒，再重新通電。
  3. 重複 5 次。
- **透過 USB 復原（僅限 86P 或 120P）：** 切斷市電，接上 USB-OTG，再依照[各面板的韌體注意事項](/zh-hant/hardware/guides/firmware-backup-and-restore/#per-panel-notes)操作。上述所有面板都不可使用 `rkdeveloptool`。
- **切勿清除** `STSN`、`keypart`、`smatek`、`security`、`trust`、`vendor_storage` 或 `misc`。
- **切勿將 Gen 1 MG21 的 `.gbl` 無線模組檔案刷入** Gen2 MG24 面板。

詳見 [Sonoff 面板](/zh-hant/hardware/panels/sonoff/)。

### Smatek S9E

- **僅限 `1.0.2`：** 開機期間切斷電源 5 次即可啟動復原。**`1.1.0` 已移除此機制。**
- 接上 USB-OTG 前，請**確認供電類型**是市電（`100–240 V`）還是 PoE/DC（`S9PE-NZ`）。
- **如果 ADB 沒有回應：** 切斷市電，使用 [Windows 上的 `RKDevTool`](#setting-up-rockchip-tools-rockchip-panels-only) 透過 USB-OTG 還原完整的出廠 `.img` 映像檔。請向 Smatek 技術支援索取與你的確切型號相符的映像檔。
- **使用 `1.1.0` 時，請讓 `/data` 至少保留 100 MB 可用空間。** 如果可用空間不足，且未在 180 秒內完成開機，`storage_detection.sh` 可能會清除 `/data`。
- **切勿清除** `vendor_storage`、`security`、`trust` 或 `baseparameter`。

詳見 [Smatek S9E](/zh-hant/hardware/panels/smatek/s9e/)。

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019、Electron WF2489T 和 SMT156

**切勿清除或格式化 `updatekey` 分割區。**

1. 準備好 [Rockchip 工具](#setting-up-rockchip-tools-rockchip-panels-only)。
2. 如果 ADB 仍有回應，請點選 `RKDevTool` 中的**切換**，或執行 `adb -s "$TARGET" reboot loader`。
3. 如果沒有回應，請用迴紋針或 SIM 卡退卡針按住凹入式**針孔升級按鍵**，同時將 USB-OTG 接到電腦。等 `RKDevTool` 顯示 `Found One LOADER Device`，或 `rkdeveloptool ld` 顯示 `Loader` 後再放開。
4. 在 Windows 上使用 `RKDevTool`（`Upgrade Firmware`），刷入供應商針對此確切型號提供的完整出廠 `.img` 映像檔。

詳見 [Electron WF2489T](/zh-hant/hardware/panels/electron/wf2489t/)。

### Electron WF1589T

如果 ADB 有回應，可以[還原自己的備份](/zh-hant/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore)。如果沒有回應，目前沒有已知的復原方式。

### Sunworld / Portworld YC-SM55P

- **如果 ADB 沒有回應：** 切斷電源，打開背蓋。按住內部的 `RECOVERY` 開關，同時透過 USB-OTG 供電，即可進入 Loader 或復原模式。`MASKROM` 開關用於 Rockchip 底層救援。
- **無法安裝 32 位元 APK。** 這是正常現象，因為 Android 14 `V0.02` 僅支援 `arm64-v8a`。

詳見 [Sunworld YC-SM55P](/zh-hant/hardware/panels/sunworld/yc-sm55p/)。

### Tuya TPA10

- **請勿按壓凹入式針孔內的按鍵。**
- **進入 Android 復原模式：** 按住**右下方的實體按鍵**，同時從**牆上背板**供電開機。
- **進入 Rockchip Loader 模式：** 將面板從牆上背板取下。按住同一按鍵，同時**僅接上 USB-C 電源**。接著透過 USB-C OTG 使用 `RKDevTool`，或[還原自己的備份](/zh-hant/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore)。
- **切勿清除 `vendor_storage`。** 切勿混用不同硬體修訂版本的 `boot`、`dtbo` 與 `vbmeta` 映像檔。
- **接受廠商更新前**，請先查閱 [TPA10 頁面](/zh-hant/hardware/panels/tuya/tpa10/)。廠商的 `2.9.604` 和 `3.x` 更新會取代 `2.6.8` 組建。

<a id="shelly-wall-display-family"></a>

### Shelly Wall Display 系列

- **如果面板已連上網路：** 請使用 Shelly 裝置上的重設功能或本機 HTTP `POST /rpc/Shelly.FactoryReset`。
- **如果 ADB 有回應：** 停用或移除出錯的應用程式，再重新啟用 `cloud.shelly.stargate`。
- **使用韌體 `2.8.6` 或 `2.8.7` 時：** 還原原廠設定**不會**將 `/system/priv-app` 降回 `2.8.5`。`Shelly.UninstallAllUpdates` 已移除。
- Shelly 未發布官方完整 Rockchip 或 MediaTek 出廠復原映像檔。
- **V2 / X2i：** 連續在開機時斷電 5 次**不會**啟動復原。
- **切勿在裝置之間複製** `security` 或 `trust` 分割區。

詳見 [Shelly Wall Display 系列](/zh-hant/hardware/panels/shelly/)。

<a id="meta-portal-family"></a>

### Meta Portal 系列

**請勿將運作正常的 Meta Portal 還原為原廠設定**，除非已確認 Meta 的登入伺服器仍可啟用你的帳號。還原原廠設定會清除裝置佈建資料，使面板卡在 Meta 線上登入畫面。

請重新啟動面板，或透過 USB-C ADB（`Settings → Debug → ADB enabled`）復原。開機載入器已鎖定，因此無法刷入映像檔。

詳見 [Meta Portal](/zh-hant/hardware/panels/meta/)。

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View 和 Amazon Echo Show（LineageOS）

僅適用於已執行 LineageOS 的裝置。

1. 通電時按住**音量提高鍵**（部分機型為**音量降低鍵**），即可進入 LineageOS 復原模式。
2. 選擇**套用更新 → 從 ADB 套用**。
3. 執行 `adb -s "$TARGET" sideload lineage.zip`。這會修復系統並保留你的資料。

詳見 [Lenovo ThinkSmart View](/zh-hant/hardware/panels/lenovo/thinksmart-view/) 和 [Amazon Echo Show](/zh-hant/hardware/panels/amazon/echo-show-5-gen2/)。

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### 準備 Rockchip 工具（僅限 Rockchip 面板）

- **Windows**：安裝 Rockchip `DriverAssitant_v5.1.1`（`DriverInstall.exe`），接著**重新啟動 Windows**。開啟 [`RKDevTool`](/zh-hant/hardware/tools/#rockchip-flashing-and-recovery)（`v3.30`），查看是否出現 `Found One LOADER Device` 或 `Found One MASKROM Device`。
- **Debian 或 Ubuntu**：執行 `sudo apt install rkdeveloptool`。
- **macOS**：依照[準備 rkdeveloptool](/zh-hant/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) 的說明編譯工具。

在 macOS 和 Linux 上，面板連接成功後，執行 `rkdeveloptool ld` 會顯示 `Loader` 或 `Maskrom`。這個工具無法安裝完整的出廠映像檔。若要安裝，請使用 Windows 上的 `RKDevTool`。

寫入任何分割區前，請先閱讀[韌體備份與還原](/zh-hant/hardware/guides/firmware-backup-and-restore/)。切勿清除 `vendor_storage`、`misc`、`baseparameter`、`security`、`trust` 或 `updatekey`，也切勿刷入來自其他面板的這些分割區映像檔。

如果上述方式都無效，請參閱[更換故障的面板](/zh-hant/manage/replace-a-panel/)。
