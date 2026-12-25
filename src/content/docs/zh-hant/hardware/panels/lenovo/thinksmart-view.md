---
title: Lenovo ThinkSmart View
description: 一位持有者回報 Lenovo ThinkSmart View 在 LineageOS 15.1（Android 8.1）上可正常使用的功能，以及裝置的硬體規格。
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8.0 吋 1280×800
android: '8.1'
support: 經社群測試
root: Lenovo 原廠韌體（Teams 或 Zoom 版）沒有 root；持有者安裝的 LineageOS 15.1 userdebug 提供 root 和網路 ADB
webview_ships_with: 'LineageOS 15.1（Android 8.1）上過時的 AOSP System WebView'
webview_can_reach: 'Android 8.1 最高支援 Chromium 138（com.android.webview，僅限 32 位元 armeabi-v7a）'
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
requires_custom_os: true
ownerReports:
  - schemaVersion: 1
    id: android-130-generic
    source: https://github.com/panel-assistant/android/issues/130
    observed: '2026-08-29'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: 持有者回報，除了無法關閉螢幕，其餘功能都能運作。觸控操作未另行驗證。
      - behavior: brightness
        outcome: works
        notes: 授予「修改系統設定」權限後，即可調暗螢幕。
      - behavior: sleep-wake
        outcome: fails
        notes: 使用 Generic 設定檔時，即使亮度設為零，儀表板仍明顯亮著。這個韌體沒有可關閉螢幕的背光控制功能。
    limitations:
      - 這部裝置使用具備 root 權限的社群 LineageOS 15.1（Android 8.1）映像，並非 Lenovo 原廠韌體。解鎖及重新刷寫韌體不在 Panel Assistant 的支援範圍內。
  - schemaVersion: 1
    id: android-130-community-profile
    source: https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655
    observed: '2026-09-09'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: unknown
      appBuild: unknown
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.lenovo-thinksmart-view-lineageos
      revision: unknown
    results:
      - behavior: sleep-wake
        outcome: works
        notes: 使用社群設定檔後，可從 Home Assistant 調暗面板、完全關閉螢幕，再將面板喚醒。觸碰螢幕無法喚醒面板，按任一音量鍵則可以。
      - behavior: light
        outcome: untested
        notes: Android 顯示有環境光感測器。報告未說明感測器對實際光線變化是否有反應。
      - behavior: proximity
        outcome: untested
        notes: Android 顯示有接近感測器。報告未說明感測器是否有反應。
      - behavior: microphone
        outcome: untested
        notes: 麥克風在這個韌體上的功能尚未獲得驗證。此設定檔未宣告有麥克風，因此面板應用程式 1.0 及後續版本僅在 Android 顯示有內建麥克風時才提供語音助理，並會在開始聆聽前確認麥克風能收到聲音。
    limitations:
      - 僅有一位持有者使用其面板及韌體建置版本進行測試。這個設定檔須手動匯入，系統不會自動選用。
      - 請勿在面板上設定 PIN 碼、圖形鎖或密碼。設定上述任一鎖定方式後，關閉螢幕的操作只會調暗螢幕，不會讓面板進入休眠。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

使用 Panel Assistant 前，必須先將 Lenovo 原廠軟體換成 LineageOS 15.1（Android 8.1）。Teams 版和 Zoom 版的原廠韌體均不受支援。Panel Assistant 不提供解鎖或重新刷寫韌體的說明。

[一位持有者回報](https://github.com/panel-assistant/android/issues/130)，在 LineageOS 15.1 上可正常使用儀表板的基本功能。

1. 請勿設定 PIN 碼、圖形鎖或密碼。設定後，面板在應關閉螢幕時只會調暗螢幕。
2. 授予面板應用程式[**修改系統設定**權限](/zh-hant/home-assistant/repairs/#panel-permissions)，讓它能調暗螢幕。
3. [匯入並啟用社群設定檔](/zh-hant/reference/profiles/community/lenovo-thinksmart-view/#first-activation)，才能完全關閉螢幕。只將亮度設為零，螢幕仍會亮著。
4. 從 Home Assistant 關閉或開啟**螢幕**。觸碰螢幕無法喚醒面板，按任一音量鍵則可以。

<a id="community-profile-version"></a>

## 社群設定檔版本

社群設定檔的修訂版為 `0.4.1`，需要面板應用程式 1.1.0-rc1 或更新版本。此設定檔僅適用於回報 `ro.lineage.device=starfire` 的 LineageOS 建置版本。

若要確認你的裝置是否符合條件，請執行 `adb shell getprop ro.lineage.device`。

較早的修訂版 `0.3.0` 不會檢查 LineageOS。如果你已匯入此版本，更新應用程式後它仍會維持啟用，直到你匯入並啟用新版檔案為止。

<a id="stock-firmware-limits"></a>

## 原廠韌體的限制

原廠韌體只能執行指定的會議應用程式（Teams 版使用 Microsoft Teams，Zoom 版使用 Zoom），無法透過一般方式安裝 Android 應用程式。

<a id="hardware-details"></a>

## 硬體規格

以下資料來自上述持有者報告及對 LineageOS 映像 `lenovo-thinksmart-view-lineage-15.1-20240531` 的檢查。報告中未標示為可正常運作的項目均未經驗證。

- **型號：** `CD-18781Y`。Teams 版和 Zoom 版使用相同的硬體。
- **處理器：** Qualcomm Snapdragon 624 / APQ8053（`msm8953`）。僅能執行 32 位元 `armeabi-v7a` 應用程式。
- **WebView：** Android 8.1（API 27）僅接受 `com.android.webview`，最高支援 Chromium 138。
- **螢幕：** 8.0 吋 1280×800 電容式觸控螢幕。設定檔使用 `KEYCODE_SLEEP` 關閉螢幕。
- **感測器：** 環境光、接近及面板本身的移動感測器。尚無持有者確認能取得即時讀值。
- **攝影機：** 500 萬畫素前置攝影機，配有滑動式遮罩。
- **音訊：** 兩個麥克風，配有硬體靜音開關，另有一個 10 W 喇叭。尚無持有者回報確認攝影機或麥克風能正常運作。
- **不具備：** 板載繼電器、Zigbee 或 Thread 無線電硬體。
