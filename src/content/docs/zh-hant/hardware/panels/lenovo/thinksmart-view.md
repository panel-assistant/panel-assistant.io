---
title: Lenovo ThinkSmart View
description: 裝置持有者回報的 Lenovo ThinkSmart View（LineageOS 15.1 (Android 8.1)）儀表板相容性、測試結果及適用範圍。
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8.0 吋 1280×800
android: '8.1'
support: Community-tested
root: Lenovo 原廠韌體（Teams 或 Zoom 版）沒有 root；持有者安裝的 LineageOS 15.1 userdebug 提供 root 和網路 ADB
webview_ships_with: 'LineageOS 15.1 (Android 8.1) 上過時的 AOSP System WebView'
webview_can_reach: 'Android 8.1 最高支援 Chromium 138 (com.android.webview，僅限 32 位元 armeabi-v7a)'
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
        notes: 授予「修改系統設定」（Modify system settings）權限後，即可調暗螢幕。
      - behavior: sleep-wake
        outcome: fails
        notes: 使用 Generic 設定檔時，即使亮度設為零，儀表板仍明顯亮著。這個韌體沒有可關閉螢幕的背光控制功能。
    limitations:
      - 這部裝置使用具備 root 權限的社群 LineageOS 15.1 (Android 8.1) 映像，與 Lenovo 原廠韌體不同。解鎖及刷寫韌體不在 Panel Assistant 的支援範圍內。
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
        notes: 麥克風在這個韌體上的功能尚未獲得驗證。此設定檔仍停用麥克風。
    limitations:
      - 結果僅適用於一位持有者的面板及其韌體建置版本。這個設定檔須手動匯入，系統不會自動選用。
      - 請勿在面板上設定 PIN 碼、圖形鎖或密碼。設定上述任一鎖定方式後，關閉螢幕的操作只會調暗螢幕，不會讓面板進入休眠。
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

ThinkSmart View 曾推出 Microsoft Teams 版與 Zoom 版。兩款使用相同硬體，僅會議軟體不同，因此本頁適用於兩款。一位持有者回報，刷入 LineageOS 15.1 (Android 8.1) 的 ThinkSmart View 可正常使用儀表板的基本功能。關閉螢幕及喚醒面板需要手動匯入[社群設定檔](/zh-hant/reference/profiles/community/lenovo-thinksmart-view/)，啟用步驟與完整證據請見該設定檔頁面。各項控制和感測器的結果分別列於持有者報告中。這些結果來自持有者的回報，並非實機檢測的結果，也無法用來判定 Lenovo 原廠韌體的相容性。

## 原廠韌體的限制

Lenovo ThinkSmart View 原廠韌體鎖定為專用會議用戶端（Teams 版使用 Microsoft Teams，Zoom 版使用 Zoom），不提供一般 Android 應用程式安裝途徑。兩個版本均不支援原廠韌體。Panel Assistant 不提供解鎖開機載入程式、刷機或安裝自訂作業系統的說明。設定檔修訂版 `0.4.0`（適用於面板應用程式 1.1.0+）加入 `ro.lineage.device=starfire` 檢查條件，因此 Lenovo 原廠韌體永遠不會符合（連結指向的 `main` 上的 `0.3.0` 草案只比對型號和裝置，未包含此 LineageOS 檢查條件）。

## 機型與主機板識別

- **銷售名稱與型號 ID：** Lenovo ThinkSmart View（`CD-18781Y`，以 Microsoft Teams 版和 Zoom 版銷售）。
- **LineageOS 主機板識別：** `ro.product.model=Lenovo StarView`、`ro.product.device=starfire`、`ro.lineage.device=starfire`。
- **分析的社群韌體：** `lenovo-thinksmart-view-lineage-15.1-20240531`（`OPM7.181205.001`、`lineage_starfire-userdebug`）。

## 由持有者自行準備 Android 環境的硬體參考

以下硬體資料來自對社群 LineageOS 15.1 映像的靜態分析，並結合上方唯一一位持有者的回報；持有者報告中未標示為可正常運作的項目，均未經實機驗證。

- **SoC 與 ABI：** Qualcomm Snapdragon 624 / APQ8053（`msm8953`），Android 8.1.0（API 27，SELinux 為 permissive 模式），**使用者空間僅支援 32 位元 `armeabi-v7a`**（`ro.product.cpu.abilist=armeabi-v7a`；`abilist64` 為空）。無法執行 64 位元（`arm64-v8a`）二進位檔。
- **WebView 執行階段上限：** Android 8.1 框架設定僅允許 `com.android.webview`（系統允許清單拒絕 `com.google.android.webview`），API 27 上限為 Chromium 138。
- **顯示器、背光與關閉螢幕：** 8.0 吋 1280×800（`ro.sf.lcd_density=260`）Goodix（`gt9xx-i2c@14`）電容觸控螢幕。授予 <span lang="en">**Modify system settings**</span>（修改系統設定）權限後，亮度使用標準 `Settings.System.screen_brightness`（`0`–`255`）。由於 Android 亮度為零時螢幕仍明顯亮著，真正關閉螢幕透過社群設定檔的 `keyevent` 路徑使用 `KEYCODE_SLEEP`；本機觸控無法喚醒螢幕，而實體音量按鈕可以。請勿設定鎖定畫面的 PIN、解鎖圖形或密碼。
- **感測器：** 環境光、接近和 IMU 感測器透過 Android `SensorManager`（`sensors.qcom` 和 `/sys/devices/iio:device*`）提供，但持有者報告尚未確認實際讀值的特性。
- **按鈕、攝影機與音訊：** 實體按鈕透過標準按鍵配置對應（`VOLUME_UP`、`HOMEPAGE`、`POWER`、`VOLUME_DOWN`）；帶實體滑動遮罩的 500 萬畫素前置攝影機透過 Android `Camera2`；帶硬體靜音開關的雙麥克風陣列及 10 W 喇叭透過標準 Android 音訊 API（社群建置上的攝影機與麥克風擷取仍未經驗證）。
- **溫度與偵錯：** 標準 Linux 溫度區域位於 `/sys/class/thermal/thermal_zone*/temp`（千分之一攝氏度）；持有者在開發人員選項中啟用後，LineageOS 15.1 提供網路 ADB（`service.adb.tcp.port=5555`）。
- **不具備：** 在原廠作業系統上安裝、執行 64 位元（`arm64-v8a`）程式、板載繼電器，以及 Zigbee 或 Thread 無線電硬體。
