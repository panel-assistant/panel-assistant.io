---
title: 復原卡住的面板
description: 適用於沒有復原組合鍵的 Android 壁掛面板的簡明復原步驟。先從用電安全和不清除資料的修復方式著手，再介紹原廠復原方式。
sidebar:
  label: 復原卡住的面板
  order: 4
---

多數 Android 復原指南的第一步是「按住音量降低鍵與電源鍵」。壁掛面板很少有這兩個按鍵。碰到螢幕變黑、啟動器沒有回應或更新卡住，很容易以為硬體壞了。

大多數情況下，硬體仍可正常運作。先完成下列安全檢查，再嘗試不清除資料的修復方式。只有在其他方法都無法連線到面板時，才考慮會刪除資料的應用程式解除安裝操作或原廠復原方式。

:::caution
本指南說明裝置擁有者如何使用標準 Android 工具、USB 鍵盤及原廠復原模式修復面板。這裡不涵蓋解鎖開機載入器、取得 root 權限或繞過廠商的安全防護。
:::

## 先檢查用電安全與傳輸線

使用任何復原工具前，先檢查供電安全與 USB 傳輸線。

:::danger
打開背蓋或將 USB 傳輸線接上電腦前，**務必關閉市電斷路器**，並將面板從牆壁底盒上取下。如果 USB 連接埠位於接有市電的背板後方，切勿讓面板同時接上市電和電腦的 USB 連接埠。
:::

- **使用可傳輸資料的 USB 線。** 只能充電的線材是電腦完全偵測不到面板最常見的原因。如果不確定，先用手機測試，確認可以傳輸資料。
- **使用 OTG 連接埠。** 許多壁掛面板有一個僅供連接周邊裝置的 USB 主機連接埠，以及一個用來連接電腦的獨立 **OTG** 連接埠（通常為 USB-C 或凹入式 micro-USB）。請將電腦接到 OTG 連接埠。

## 第 1 階段：保留資料的復原方式

壁掛面板卡住通常是軟體問題，例如第三方啟動器沒有回應、WebView 更新出錯、主畫面應用程式遭停用，或顯示尺寸設定錯誤。Android 多半仍在執行，請先嘗試下列可復原的操作，無須刪除應用程式資料或刷寫韌體。

### 方法 A：接上 USB 鍵盤（無須電腦）

如果觸控螢幕沒有回應，或 ADB 已停用，請將標準 USB 鍵盤接到面板的 USB 或 OTG 連接埠（必要時可用 USB-A 轉 USB-C 轉接器）。

- **`Win + I`**：直接開啟 Android 設定（Android 10 以上版本）。
- **`Win + N`**：拉下通知欄，即可點選齒輪圖示開啟設定。
- **`Alt + Tab`**：從卡住的前景應用程式切換出去。
- **`Esc`** 和 **`Win + Enter`**：分別執行返回與回到主畫面。
- **在 Android 復原模式下**：面板沒有音量鍵或電源鍵時，可用**向上、向下方向鍵**及 **Enter** 操作選單。

### 方法 B：從電腦透過 ADB 復原

在電腦上安裝 Google 提供的免費 Android Platform Tools（`adb`）。

- **Windows**：下載官方 [Android SDK Platform Tools ZIP 壓縮檔](https://developer.android.com/tools/releases/platform-tools)，解壓縮到 `C:\platform-tools` 之類的簡單路徑，再於該資料夾開啟 **PowerShell**。
- **macOS**：在「終端機」執行 `brew install --cask android-platform-tools`。
- **Linux（Debian/Ubuntu）**：執行 `sudo apt install adb fastboot`。

接著連線到面板，將面板確切的目標 ID 存入 `TARGET`（PowerShell 中為 `$TARGET`）。即使還連接其他 Android 裝置，每道指令也只會送到這台面板。根據電腦和連線方式，**只選用**對應的網路或 USB-OTG 指令區塊。

**macOS 與 Linux（終端機），透過網路連線**（Smatek S9E、執行 Android 14 V0.02 的 Sunworld YC-SM55P、ZHICAI SMT1019 V2.0，以及已開啟開發人員模式的 Sonoff NSPanel Pro，均會在開機時啟用網路 ADB）：

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS 與 Linux（終端機），透過 USB-OTG 連線**（先執行 `adb devices` 取得面板的 USB 序號，再設定 `TARGET`）：

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows（在 `C:\platform-tools` 中開啟的 PowerShell），透過網路連線：**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows（在 `C:\platform-tools` 中開啟的 PowerShell），透過 USB-OTG 連線**（先執行 `.\adb.exe devices` 取得面板的 USB 序號，再設定 `$TARGET`）：

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

確認目標在清單上顯示為 `device`，而非 `unauthorized`。如果顯示 `unauthorized`，請查看面板螢幕並點選 **允許**。如果清單是空的，請重新檢查傳輸線和 OTG 連接埠。

面板有回應後，只執行與症狀相符且可復原的指令。在 Windows PowerShell 中，請分別用 `.\adb.exe -s $TARGET` 和 `$VAR = "value"` 取代 `adb -s "$TARGET"` 和 `VAR=value`。以下指令均不會清除應用程式資料：

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3
HOME_ACTIVITY=com.android.launcher3/.Launcher
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## 解除安裝出錯的應用程式或獨立安裝的 WebView 更新（會刪除該應用程式的資料）

:::caution
`adb uninstall` 會**永久刪除該應用程式的本機設定與資料**。請先試用上方的 `pm disable-user`。只有出錯的第三方應用程式或獨立安裝的 WebView 更新不必保留資料時，才可使用解除安裝指令。若要移除 Panel Assistant 本身，請在 Home Assistant 使用 **從這台面板移除**（請參閱[移除 ha-paneld 之前](/zh-hant/manage/removal-risks/)）。
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## 第 2 階段：原廠復原方式

只有第 1 階段無法連線到面板時，才使用下列方式。還原原廠設定或刷寫完整映像檔會清除面板上的使用者資料。

### 準備 Rockchip 工具（僅限 Rockchip 面板）

下列壁掛面板多數採用 Rockchip 處理器。只有 ADB 無法連線到面板，而且要透過 USB-OTG 還原官方出廠韌體映像檔時，才需要這些工具。

- **Windows**：安裝 Rockchip `DriverAssitant_v5.1.1`（`DriverInstall.exe`），接著**重新啟動 Windows**。重新啟動後，Windows 才能可靠地為 Rockchip USB 裝置載入驅動程式。接著開啟 `RKDevTool`（`v3.30`），查看底部狀態列是否出現 `Found One LOADER Device`（或 `Found One MASKROM Device`）。
- **macOS 與 Linux**：安裝 `rkdeveloptool`（`brew install rkdeveloptool` 或 `sudo apt install rkdeveloptool`），並執行 `rkdeveloptool ld` 確認是否偵測到裝置。連接成功後會顯示 `Loader` 或 `Maskrom`。

還原韌體後，請等待 **3 到 5 分鐘**，讓 Android 完成首次開機，期間切勿斷電。首次開機時斷電可能使 Sonoff 和 Smatek 主機板再度陷入復原迴圈。將面板裝回牆壁底盒前，請先拔除連接電腦的 USB 傳輸線。

### 各面板的復原方式

| 面板系列                                                                                                                                                             | 按鍵或開關                                       | 無須一般組合鍵的復原入口                                                                                                                                                                      | 開機載入器或原廠還原                                                                                                                                                                                                                                  | 重要警告                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P、120P 和 Gen2 86](/zh-hant/hardware/panels/sonoff/)**                                                                                      | 正面邊框無按鍵                                   | **連續中斷 5 次開機：** 顯示開機標誌、Android 尚未載入完成時切斷電源，等待 5 秒後再通電。重複 5 次即可進入復原模式。                                                                          | 如 ADB 有回應，執行 `adb -s "$TARGET" reboot recovery` 或 `adb -s "$TARGET" reboot loader`。否則請先切斷市電，再接上 USB-OTG，使用 Rockchip 工具或參閱[各面板的韌體注意事項](/zh-hant/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。 | 切勿清除 `STSN`、`keypart`、`smatek`、`security`、`trust`、`vendor_storage` 或 `misc`（其中保存序號、金鑰、MAC 位址，以及 Gen2 繼電器的持久化資料）。切勿將第一代 MG21 的 `.gbl` 無線模組檔案刷入採用 MG24 的 Gen2 面板。                                              |
| **[Smatek S9E](/zh-hant/hardware/panels/smatek/s9e/)**                                                                                                               | 正面有四個功能鍵（沒有音量鍵和電源鍵的復原組合） | `1.0.2` 和 `1.1.0` **每次開機都會啟用網路 ADB（`:5555`）**，請先試用 `adb connect "$TARGET"`。`1.0.2` 仍保留中斷 5 次開機後進入復原的機制，**`1.1.0` 已移除此機制**。                         | 如 ADB 有回應，執行 `adb -s "$TARGET" reboot recovery` 或 `adb -s "$TARGET" reboot loader`。否則請先切斷市電，再用 `RKDevTool` 或 `rkdeveloptool` 透過 USB-OTG 還原出廠 `.img` 映像檔。                                                               | 確認裝置是市電版（`100–240 V`）還是 PoE/DC 版（`S9PE-NZ`），接上 USB-OTG 前請先切斷市電。使用 `1.1.0` 時，請讓 `/data` 至少保留 100 MB 可用空間，以免 `storage_detection.sh` 觸發自動清除 `/data`。切勿清除 `vendor_storage`、`security`、`trust` 或 `baseparameter`。 |
| **[ZHICAI SMT1019、Electron WF2489T 和 SMT156](/zh-hant/hardware/panels/electron/wf2489t/)**                                                                         | 凹入式**針孔升級按鍵**                           | 用 SIM 卡退卡針或迴紋針按住針孔內的按鍵，同時將 USB-OTG 接到電腦。等 `RKDevTool` 顯示 `Found One LOADER Device`（或 `rkdeveloptool ld` 顯示 `Loader`）後再放開。                              | 在 Loader 模式中，以 `RKDevTool`（`Upgrade Firmware`）或 `rkdeveloptool` 刷寫完整的出廠 `.img` 映像檔。如果 ADB 仍有回應，可按下 `RKDevTool` 中的 **Switch**，或執行 `adb -s "$TARGET" reboot loader`。                                               | **切勿清除或格式化 `updatekey` 分割區。** 其中保存原廠接近感測器校正資料及麥克風 DSP 授權檔。Windows 安裝 `DriverAssitant_v5.1.1` 後須重新啟動。                                                                                                                       |
| **[Sunworld / Portworld YC-SM55P](/zh-hant/hardware/panels/sunworld/yc-sm55p/)**                                                                                     | 內部電路板開關（`RECOVERY`、`MASKROM`、`RESET`） | Android 14 `V0.02` **開機時即啟用 USB ADB 和網路 ADB（`:5555`）**，請先嘗試第 1 階段。                                                                                                        | 切斷電源，打開背蓋。按住電路板上的 `RECOVERY` 開關，同時透過 USB-OTG 供電，即可進入 Loader 或復原模式（也可按住 `MASKROM` 進入 Rockchip 底層救援模式）。                                                                                              | Android 14 `V0.02` 是純 64 位元系統（僅 `arm64-v8a`）。無法安裝 32 位元 APK 是正常現象，並不表示面板已故障。                                                                                                                                                           |
| **[Tuya TPA10](/zh-hant/hardware/panels/tuya/tpa10/)**                                                                                                               | 側邊有音量提高鍵（`vol-up`）與電源鍵             | 按住**右下方的實體按鍵**，同時從**牆上背板**供電，即可進入 Android 復原模式。將面板與牆上背板分離後，按住同一按鍵並**僅透過 USB-C 供電**，即可進入 Rockchip Loader 模式。                     | 如 ADB 有回應，執行 `adb -s "$TARGET" reboot recovery` 或 `adb -s "$TARGET" reboot loader`。也可透過 USB-C OTG 使用 `RKDevTool` 或 `rkdeveloptool`。                                                                                                  | 切勿清除 `vendor_storage`，也切勿混用不同硬體修訂版本的 `boot`、`dtbo` 與 `vbmeta` 映像檔。廠商的 `2.9.604` 和 `3.x` 更新會取代 `2.6.8` 組建。接受廠商更新前，請先查閱 [TPA10 頁面](/zh-hant/hardware/panels/tuya/tpa10/)。                                            |
| **[Shelly Wall Display 系列](/zh-hant/hardware/panels/shelly/)**                                                                                                     | 無（XL 側邊有 4 個按鍵）                         | 如果可以透過網路連線到面板，請使用 Shelly 裝置上的重設功能或本機 HTTP `POST /rpc/Shelly.FactoryReset`。如果 ADB 有回應，可停用或解除安裝出錯的應用程式，再重新啟用 `com.shelly.walldisplay`。 | Shelly 未發布官方完整 Rockchip 或 MediaTek 出廠復原映像檔。V2 / X2i 韌體**沒有**中斷 5 次開機後觸發復原的機制。                                                                                                                                       | **韌體 `2.8.6` 和 `2.8.7` 的注意事項：** 已移除 `Shelly.UninstallAllUpdates`，還原原廠設定**不會**將 `/system/priv-app` 降回 `2.8.5`。切勿在裝置之間複製 `security` 或 `trust` 分割區。                                                                                |
| **[Meta Portal 系列](/zh-hant/hardware/panels/meta/)**                                                                                                               | 實體音量提高鍵、音量降低鍵與電源／靜音鍵         | 軟體卡住時，可透過 USB-C ADB（`Settings → Debug → ADB enabled`，即設定 → 偵錯 → 啟用 ADB）或用實體按鍵重新啟動來復原。                                                                        | 開機載入器已鎖定，沒有可供擁有者使用的映像檔刷寫方式。                                                                                                                                                                                                | **請勿將運作正常的 Meta Portal 還原為原廠設定**，除非已確認 Meta 的線上登入伺服器仍可啟用你的帳號。還原原廠設定會清除裝置佈建資料，使面板卡在 Meta 線上登入畫面。                                                                                                      |
| **[Lenovo ThinkSmart View](/zh-hant/hardware/panels/lenovo/thinksmart-view/) 和 [Amazon Echo Show](/zh-hant/hardware/panels/amazon/echo-show-5-gen2/)（LineageOS）** | 實體音量提高鍵與音量降低鍵                       | 通電時按住**音量提高鍵**（部分機型為**音量降低鍵**），即可進入 LineageOS 復原模式。                                                                                                           | 選擇 **Apply update → Apply from ADB** 並執行 `adb -s "$TARGET" sideload lineage.zip`，即可修復系統並保留資料。                                                                                                                                       | 僅適用於已執行由擁有者自行準備的 LineageOS 裝置，不適用於鎖定的原廠韌體。                                                                                                                                                                                              |

## 分割區層級的備份與還原

若打算備份或還原支援且可正常開機的 Rockchip 面板上的個別分割區，請先閱讀[韌體備份與還原](/zh-hant/hardware/guides/firmware-backup-and-restore/)。個別還原分割區時，切勿清除 `vendor_storage`、`misc`、`baseparameter`、`security`、`trust` 或 `updatekey`，也切勿將這些分割區的映像檔刷入另一台裝置。
