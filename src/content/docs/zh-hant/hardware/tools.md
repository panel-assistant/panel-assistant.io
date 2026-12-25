---
title: 第三方工具
description: 面板硬體頁面用到的外部工具及其取得方式。
sidebar:
  label: 第三方工具
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

請先到[你的面板硬體頁面](/zh-hant/hardware/)查看已知的設定步驟。部分面板和韌體需要透過存取工具開啟偵錯功能，才能安裝 Panel Assistant。

<a id="access-and-shell"></a>

## 存取與 Shell

| 工具                          | 用途                                                                                                                                                                                                                                                                                                                          | 取得方式                                                                            |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| **adb**（Android 偵錯橋接器） | 透過 USB 或網路（連接埠 5555）執行指令、安裝應用程式（APK）及[複製分割區映像檔](/zh-hant/hardware/guides/firmware-backup-and-restore/)。Home Assistant 的 SSH 附加元件未內建 adb。若要在附加元件中使用，請在其設定中加入 `android-tools`。Terminal & SSH 要加在 `apks` 下，Advanced SSH & Web Terminal 則加在 `packages` 下。 | [Android 開發人員說明文件](https://developer.android.com/tools/adb)                 |
| **SuperSU `su` 2.76**         | [在 Sonoff NSPanel Pro 上授予面板應用程式 root 權限](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)。                                                                                                                                                                                                          | 未提供連結，這是用 `adb push` 複製的靜態二進位檔                                    |
| **ultra-small-launcher**      | 若 NSPanel Pro 韌體中的 eWeLink 應用程式未提供開發人員模式，可用此工具進入開發人員選項。也能讓卡在廠商 QR 碼畫面的面板恢復運作。**安裝此工具時，啟動復原模式會清除面板上的應用程式和設定。** 請先閱讀[取得 adb 存取權和 root 權限](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)。                            | [從 blakadder 下載](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) |
| **Tuya 診斷應用程式**         | [首次存取 Tuya TPA10](/zh-hant/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)。此應用程式開啟時，透過 USB 使用 adb 不需要密碼。                                                                                                                                                                                     | 位於面板的「開發人員選項」中                                                        |

<a id="webview-builds"></a>

## WebView 版本

WebView 負責顯示你的儀表板。請參閱[更新系統 WebView](/zh-hant/hardware/guides/update-the-webview/)，查看各款面板適用的版本及檔案下載連結。

| 工具                           | 用途                                                                                                                                                                                                                | 取得方式                                                                                                                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LineageOS System WebView**   | 建議使用的替代版本（`com.android.webview`）。Android 8.1（NSPanel Pro）使用 138 版，Android 10 以上版本（TPA10）使用 150 版。使用此版本時，Home Assistant 攝影機串流會自動播放。Smatek S9E 上尚未驗證任何替代版本。 | [Panel WebView 鏡像發布頁面](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                                     |
| **Cromite SystemWebView**      | 備用方案（TPA10 使用 Cromite 147）。此版本會阻擋自動播放，因此需要輕觸一下才能播放攝影機串流。請使用 SystemWebView 版本，別使用 Cromite 瀏覽器應用程式。                                                            | [Panel WebView 鏡像發布頁面](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                                     |
| **APKMirror**                  | 另一個可取得 LineageOS WebView 138 APK 的來源。                                                                                                                                                                     | [APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download) |
| **Magisk OpenWebView**         | 社群回報可用於 Smatek S9E 的方法。                                                                                                                                                                                  | 未提供連結                                                                                                                                                                               |
| **Shelly WebView 更新 ZIP 檔** | 在初代 Wall Display（`SAWD-0A1XX10EU1`）上安裝 `com.google.android.webview` 119 版。若要保留 `ISRG Root X2` 憑證，請在安裝韌體 `2.8.x` **之前**套用此更新，或在更新後重新安裝 `2.8.x`。                             | [repo.shelly.cloud](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip)                                                                         |

<a id="rockchip-flashing-and-recovery"></a>

## Rockchip 刷寫與復原

| 工具                             | 用途                                                                                                                                                                                     | 取得方式                                                                                    |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| **rkdeveloptool**                | 透過 USB 還原分割區，僅適用於 TPA10 和 WF1589T。[設定 rkdeveloptool](/zh-hant/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) 涵蓋 macOS、Linux 和 Windows。      | [rockchip-linux/rkdeveloptool](https://github.com/rockchip-linux/rkdeveloptool)             |
| **RKDevTool** 和 **AndroidTool** | 較舊的 Rockchip 工具，僅支援 Windows，且需要專用驅動程式。據社群回報，透過 USB 重新刷寫 NSPanel Pro 原始映像檔時，會在 Maskrom 模式下使用 AndroidTool，搭配 **RKDumper**（未提供連結）。 | [Radxa 的 Rockchip 刷寫工具概覽](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools) |

<a id="firmware-analysis"></a>

## 韌體分析

設定面板時不需要這些工具。

| 工具               | 用途                                                                                  | 取得方式                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **curl** 和 **od** | [檢查 NSPanel Pro 韌體網址](/zh-hant/hardware/firmware/nspanel-pro/#cdn-url-scheme)。 | [curl](https://curl.se/)                                                                                      |
| **brotli**         | 解壓縮 `.new.dat.br` 系統映像檔，例如 Smatek S9E 韌體中的映像檔。                     | [google/brotli](https://github.com/google/brotli)                                                             |
| **lpunpack**       | 解開 Android `super` 映像檔。                                                         | [AOSP 分割區工具](https://android.googlesource.com/platform/system/extras/+/refs/heads/main/partition_tools/) |
