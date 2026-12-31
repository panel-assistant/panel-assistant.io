---
title: 更新系統 WebView
description: 更新過舊的 Android System WebView，讓壁掛面板能顯示 Home Assistant 儀表板。
sidebar:
  label: 更新 WebView
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

如果儀表板空白、顯示異常、缺少卡片，或顯示「不支援此瀏覽器」，請更新面板的 **Android System WebView**。它負責繪製儀表板。

<a id="update-from-home-assistant"></a>

## 從 Home Assistant 更新

1. 開啟**設定 → 系統 → 更新**，選取面板的更新項目。如果版本號碼後方顯示 **+ WebView**，就只會更新 WebView。
2. 安裝更新。NSPanel Pro 86P 或 120P 的更新可包含 WebView。使用 `2.6.8-beta.33` 的 TPA10 必須先以 root 權限替換 WebView。
3. 如果更新未完成，請開啟**設定 → 系統 → 修復**。在面板更新的[修復項目](/zh-hant/home-assistant/repairs/)中選取**再試一次**。

如果面板有 **Google Play**，請從 Play 商店更新 _Android System WebView_。

若要查看版本，請在 Home Assistant 的面板裝置頁面上選取**造訪**。開啟**儀表板**，找到 _系統 WebView_。

建議使用高於 Home Assistant [現代前端最低版本要求](/zh-hant/hardware/guides/home-assistant-frontend-floor/)的 WebView。若低於此門檻，儀表板會使用較舊、速度較慢的版本，或可能無法顯示。

<a id="if-the-webview-cannot-be-updated"></a>

## 如果無法更新 WebView

從 1.1.0-rc2 起，Panel Assistant 可在部分面板上安裝自帶 GeckoView 瀏覽器引擎的應用程式。在 Fire HD 10 上，或當 NSPanel Pro 或 TPA10 的 WebView 版本過舊而拒絕更新時，Panel Assistant 會自動安裝此版本。面板需要約 1.5 GB 的可用儲存空間。若要手動選用，請在**所有面板**中找到該面板的卡片，如果有提供**下次更新使用的轉譯引擎**選項，請將其設為 **GeckoView**。

使用 GeckoView 時，面板通知無法運作，來自廣播卡片的來電不會響鈴，視訊通話也只會傳送聲音。

<a id="stock-versions-and-known-working-replacements"></a>

## 出廠版本與已確認可用的替代版本

如果 Home Assistant 未提供 WebView，請使用下表中的更新方式。標示「未確認」的項目尚未在面板實機上驗證。

| 面板                                                    | ABI                     | 出廠 WebView                                                                                       | 更新方式                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------- | ----------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                                  | arm64-v8a               | 韌體 1.5.0 和 3.5.1 搭載 Chromium **107.0.5304.105**，4.0.12 搭載 **131.0.6778.200**               | **手動安裝** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk)（[APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)），已驗證 |
| NSPanel Pro 120P (RK3326-S)                             | arm64-v8a               | 韌體 4.0.12 搭載 Chromium **129.0.6668.70**，其他韌體版本尚未確認                                  | **手動安裝** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk)，已驗證                                                                                                                                                                                             |
| Smatek T6E / S6E 與 Sznaner 86M（PX30）                 | arm64-v8a + armeabi-v7a | Android 8.1 的 `com.android.webview`                                                               | **手動安裝** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk)（未確認）                                                                                                                                                                                           |
| Lenovo ThinkSmart View（LineageOS 15.1）                | **僅 armeabi-v7a**      | Android 8.1 的 `com.android.webview`                                                               | **手動安裝** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk)（未確認）                                                                                                                                                                                           |
| Aqara Panel Hub S1 Plus（R818）                         | **僅 armeabi-v7a**      | Chromium **74.0.3729.186**（版本過舊）                                                             | 只有面板已在執行您自行安裝的 Android 時，才可**手動安裝** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk)（未確認）                                                                                                                                          |
| Amazon Echo Show 5/8 第 1 代和第 2 代（LineageOS 18.1） | **僅 armeabi-v7a**      | Android 11 的 `com.android.webview`                                                                | **手動安裝** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk)，請注意記憶體僅有 1 GB（未確認）                                                                                                                                                                |
| Tuya TPA10 (rk3566)                                     | armeabi-v7a             | 2.6.8-beta.33 搭載 **Chrome 83**（版本太舊），3.6.023 搭載 **141.0.7390.111**（一位使用者回報）    | 在 2.6.8-beta.33 上，需[以 root 權限替換一次](/zh-hant/hardware/panels/tuya/tpa10/#webview-update-this-first)，改用 [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk)。直接側載會遭拒。之後已用相同簽署者的更新套件升級至 156.0.8078.47                        |
| Electron WF1589T (rk3576)                               | arm64-v8a               | Google Play 版 WebView                                                                             | **Google Play**                                                                                                                                                                                                                                                                                                                                             |
| ZHICAI SMT1019 / WF2489T (rk3576)                       | arm64-v8a               | Android 14 的 `com.google.android.webview` **124.0.6367.179**                                      | **Google Play**。請勿手動安裝 `com.android.webview`，因為面板可能不會選用它                                                                                                                                                                                                                                                                                 |
| ZX-SMT156 (RK3566_T)                                    | arm64-v8a               | Google WebView **149.0.7827.164**（裝置擁有者回報）                                                | **Google Play**                                                                                                                                                                                                                                                                                                                                             |
| Sunworld YC-SM55P（P76S01）                             | **僅 arm64-v8a**        | Android 14 的 `com.google.android.webview`                                                         | **Google Play**。切勿手動安裝 `com.android.webview`，Android 會忽略它                                                                                                                                                                                                                                                                                       |
| 初代 Shelly Wall Display（MT6580）                      | armeabi-v7a             | **未知**（Android 7）                                                                              | [Shelly 官方 ZIP](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip)，`com.google.android.webview` **119.0.6045.194**（未確認）。請在刷入 `2.8.x` **之前**安裝 ZIP，或在安裝後重新刷入 `2.8.x`，以保留 `ISRG Root X2` 憑證。參閱 [Shelly WebView](/zh-hant/hardware/panels/shelly/#webview)                       |
| Shelly Wall Display X2 (SC7731E)                        | armeabi-v7a             | **未知**（Android 8.1）                                                                            | 尚無已知可行方式                                                                                                                                                                                                                                                                                                                                            |
| Shelly Wall Display X2i (RK3326-S)                      | arm64-v8a               | 原廠韌體 2.5.4 搭載 Chromium **131.0.6778.200**                                                    | 2.8.5 之前只能使用製造商提供的 **131** 版。韌體 2.8.5 新增了讓裝置擁有者自行選擇 WebView 的設定，但可選的 WebView 提供者尚未驗證                                                                                                                                                                                                                            |
| Shelly Wall Display X1i                                 | arm64-v8a               | **未知**（Android 11）                                                                             | 尚無已知可行方式                                                                                                                                                                                                                                                                                                                                            |
| Shelly Wall Display XL                                  | arm64-v8a               | Google WebView **131.0.6778.105**（裝置擁有者回報）                                                | 尚無已知可行方式                                                                                                                                                                                                                                                                                                                                            |
| Smatek S9E (rk3566)                                     | **arm64-v8a**           | 2024-07 韌體搭載 Chromium **83.0.4103.120**，2025-12 韌體搭載 **131.0.6778.200**                   | 尚無已知可行方式                                                                                                                                                                                                                                                                                                                                            |
| Meta Portal 第 1 代、第 2 代、Go、Plus 第 2 代          | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`，10 吋第 2 代的韌體 3051355900018050 搭載 Chromium **131.0.6778.39** | **僅限 Meta 更新**。Meta 的更新程式在一台實測的 10 吋第 2 代裝置上安裝了 WebView 16.0.1（Chromium **138.0.7204.180**），其他型號尚未驗證                                                                                                                                                                                                                    |
| Amazon Fire HD 10（第 11 代，`KFTRWI`）                 | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`，Fire OS 7.3.3.1（`PS7331.4494N`）搭載 Chromium **120**              | **僅限 Amazon OTA 或 Appstore**。請勿手動安裝 `com.android.webview` 或 `com.google.android.webview`                                                                                                                                                                                                                                                         |

Chromium 138 是適用於 Android 8 和 9 的最後一個主版本，已不再收到安全性修正。光憑 Android 版本無法判斷面板是否接受較新的 WebView。如果面板的更新方式標示為**尚無已知可行方式**，表示目前沒有已知可用的替代版本，請勿手動安裝。

如果表中未列出您的面板，表示我們尚未確認有可用的替代版本。

<a id="provider-regimes"></a>

## WebView 提供者規則

Android 會忽略或拒絕韌體不接受的 WebView。請只安裝表中對應面板列出的套件。

<a id="vendor-locked-panels"></a>

### 由製造商鎖定的面板

Meta Portal 和 Fire HD 10 只接受各自製造商提供的 WebView。只有製造商的更新才能替換它。

### Shelly Wall Display V2

如果 V2 面板（X1i、X2i、XL、U1 和 D1）的韌體版本為 2.8.5 或以上，請使用韌體中的 WebView 設定。

<a id="manual-fallback"></a>

## 手動備用方式

只有在表中標示為**手動安裝**時，才可按照以下步驟操作。您需要一台裝有 Android `adb` 工具的電腦。請先在面板上[開啟偵錯功能](/zh-hant/install/prepare-a-panel/)，再[安裝 `adb` 並連線至面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。

<a id="sideload-and-verify"></a>

## 手動安裝及驗證

1. 從表中對應面板的連結下載建置版本。

   如果選用其他 **Android System WebView**，套件名稱必須是 **`com.android.webview`**。ABI 必須與表中所列的相符，且必須使用與已安裝的 WebView 相同的金鑰簽署。150 版需要 Android 10 或以上版本。

   Cromite 147 會封鎖自動播放，因此 Home Assistant 的攝影機串流不會自動開始播放。

2. 使用下載的檔案名稱執行安裝：

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`：面板無法接受這個建置版本。請在此停止。TPA10 的 root 替換方式並非其他面板的通用做法。
   - `INSTALL_FAILED_NO_MATCHING_ABIS`：檔案的 ABI 不符。

3. 查看 `Current WebView package` 這一行，確認目前使用的 WebView 及其版本：

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. 如果仍在使用舊版 WebView，請開啟**開發人員選項 → WebView 實作方式**。如果列出多個選項，請在其中選取新版，或執行：

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
