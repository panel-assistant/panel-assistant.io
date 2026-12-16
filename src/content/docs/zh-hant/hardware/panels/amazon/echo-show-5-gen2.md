---
title: Amazon Echo Show 5（第 2 代，僅有 LineageOS 回報）
description: 一位面板持有者回報了 2021 年款 Echo Show 5 搭配 LineageOS 18.1 的使用情況。Panel Assistant 尚未在實機上驗證，也不支援原廠 Fire OS。
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5.5 吋 960×480
android: '11'
support: 僅有面板持有者回報
root: 原廠 Fire OS 沒有 root；持有者安裝的 LineageOS 18.1 userdebug 提供 root 偵錯
webview_ships_with: 'LineageOS 18.1 (Android 11) 上的 AOSP System WebView'
webview_can_reach: '目前的 Android 11 System WebView (com.android.webview 或 com.google.android.webview，僅限 32 位元 armeabi-v7a)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5（第 2 代，cronos），5.5 吋 960×480，一份 LineageOS 18.1 持有者回報'
covers:
  - name: Echo Show 5 （第 1 代）
    note: 代號 checkers，5.5 吋 960×480 顯示器，MT8163，僅有 LineageOS 18.1 韌體分析（未經實機測試）
  - name: Echo Show 8 （第 1 代）
    note: 代號 crown，8.0 吋 1280×800 顯示器，MT8163，僅有 LineageOS 18.1 韌體分析（未經實機測試）
  - name: Echo Spot （第 1 代）
    note: 代號 rook，2.5 英吋 480×480 圓形顯示器，TI OPT3001 僅感測環境光（無接近感測器），無攝影機遮蓋開關服務，MT8163，僅有 LineageOS 18.1 韌體分析（未經實機驗證）
ownerReports:
  - schemaVersion: 1
    id: android-28-generic
    source: https://github.com/panel-assistant/android/issues/28
    observed: '2026-07-10'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.0
      appBuild: '158'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: untested
        notes: 持有者表示應用程式使用 Generic 設定檔時運作良好。回報未提及儀表板、觸控或 Home Assistant 連線測試。
    limitations:
      - 這份回報僅涵蓋一個社群製作的 LineageOS 18.1 映像檔。Panel Assistant 沒有支援原廠 Fire OS 的安裝方式。
  - schemaVersion: 1
    id: android-28-profile
    source: https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989
    observed: '2026-07-15'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.2-rc1
      appBuild: '200'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: echo-show-5-gen2
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: 持有者回報 Android 的背光範圍為 10 到 255，並未另外說明是否能從 Home Assistant 調整亮度。
      - behavior: light
        outcome: untested
        notes: Android 回報有環境光輸入，但尚未確認實際光線變化時是否會有反應。
      - behavior: proximity
        outcome: untested
        notes: 回報未提及近距離感應器。
      - behavior: leds
        outcome: untested
        notes: 回報未提及 LED。
      - behavior: relays
        outcome: untested
        notes: 回報未提及繼電器。
    limitations:
      - 持有者在 7 月 12 日提供的診斷資料顯示，當時隨附的初版設定檔成功比對到裝置。自 v0.9.5 起，草案可供手動匯入。這份回報早於該草案。
      - 兩份回報出自同一位持有者，使用同一台 2021 年款第 2 代裝置及同一個 LineageOS 映像檔。
sourceCommit: ead1bdbb4717afd2d2256102c0163658d84a6bd9
---

一位面板持有者回報，曾在搭載 LineageOS 18.1 的 Echo Show 5（第 2 代，2021 年款，`cronos`）上執行 ha-paneld。專案尚未在實機上確認。不支援原廠 Fire OS。對社群 LineageOS 18.1 映像的靜態分析也記錄了同系列的 MediaTek MT8163 機型（上方列出的 `checkers`、`crown` 和 `rook`），這些機型仍未經實機測試；不涵蓋 Kids 版和更新世代（例如 Echo Show 8 Gen 2 或 Echo Show 5 Gen 3）。

我們建議選擇其他面板來顯示 Home Assistant 儀表板。若你已擁有執行 LineageOS 18.1 的這些 MT8163 Echo 機型之一，請參閱[社群設定檔與選購指南](/zh-hant/reference/profiles/community/echo-show-5-gen2/)，瞭解持有者回報的內容、設定檔草案的限制，以及支援較完善的選擇。

## 原廠韌體的限制

Echo Show 和 Echo Spot 裝置上的原廠 Amazon Fire OS 不提供可用的開發人員模式或一般第三方 Android 應用程式安裝途徑，因此不支援原廠韌體。Panel Assistant 不提供解鎖開機載入程式、刷機或安裝自訂作業系統的說明。在 Panel Assistant 1.1 中，僅供匯入的社群設定檔要求持有者已安裝 LineageOS 18.1（`ro.product.system.device` 為 `checkers`、`cronos`、`crown` 或 `rook`，且同時具有 LineageOS 建置識別），因此原廠 Fire OS 永遠不會符合（`main` 上較早的 1.0 `cronos` 草案早於這些 LineageOS 檢查條件）。

## 機型與主機板識別

- **Echo Show 5（第 1 代）：** `ro.product.system.device=checkers`、`ro.product.system.model=Echo Show 5`，5.5 吋 960×480 橫向顯示（`amazon-checkers-lineage-18.1-checkers-v0.9`）。
- **Echo Show 5（第 2 代）：** `ro.product.system.device=cronos`、`ro.product.system.model=Echo Show 5 (2nd Generation)`，5.5 吋 960×480 橫向顯示（`amazon-cronos-lineage-18.1-cronos-v0.6`）。
- **Echo Show 8（第 1 代）：** `ro.product.system.device=crown`、`ro.product.system.model=Echo Show 8`，8.0 吋 1280×800 橫向顯示（`amazon-crown-lineage-18.1-crown-v0.7`）。
- **Echo Spot（第 1 代）：** `ro.product.system.device=rook`、`ro.product.system.model=Echo Spot`，2.5 吋 480×480 圓形顯示器（`amazon-rook-lineage-18.1-rook-v0.3`）。代號 `rook` 代表第 1 代 Echo Spot，不涵蓋 Echo Show 8（第 2 代）。

## 由持有者自行準備 Android 環境的硬體參考

以下硬體資料來自對四個社群 LineageOS 18.1 映像的靜態分析，尚未在實體測試裝置上驗證。

- **SoC 與 ABI：** MediaTek MT8163，Android 11（API 30、`RQ3A.211001.001`、`userdebug`、SELinux 為 permissive 模式），**使用者空間僅支援 32 位元 `armeabi-v7a`**（`ro.product.cpu.abilist=armeabi-v7a,armeabi`；`abilist64` 為空）。無法執行 64 位元（`arm64-v8a`）二進位檔。Android 11 框架設定的允許清單同時包含 `com.android.webview` 和 `com.google.android.webview`（`armeabi-v7a`）。
- **顯示器背光與關閉螢幕：** 亮度透過 `mediatek,lcd-backlight` 使用標準 `Settings.System.screen_brightness`（`0`–`255`）。背光採用 MediaTek LED 類，沒有 Linux 背光 `bl_power` 節點。在已確認使用 Goodix 觸控控制器的型號（`checkers`、`cronos`、`rook`）上，映像檔中的 `goodix-ts.idc` 未聲明 `touch.wake = 1`。靜態分析尚未確認 `crown` 的觸控控制器。在測試台上實測確認 Android 11 的 `accessibility-lock`（`GLOBAL_ACTION_LOCK_SCREEN`）能透過觸控喚醒還是必須按實體音量按鍵之前，Panel Assistant 1.1 中的社群設定檔預設使用 `brightness-zero` 關閉螢幕，無須 root，旨在保留觸控喚醒。
- **無 root 執行：** 原版 LineageOS 18.1 的 `/system/bin/adb_root` 僅供 ADB 調試，應用無法調用 `su`。在 Panel Assistant 1.1 中，社群設定檔按無 root 模式執行（`platform.su_form: none`、`platform.app_can_su: false`）。在面板啟用 Android `AccessibilityService` 後，無須應用層 `su` 即可遠端點擊、截圖和控制導覽列。
- **預設縮放：** `community-cronos-lineageos18.yaml` 為橫向較寬、縱向較短的 5.5 英吋 960×480 顯示區域設定 `setting_defaults.dashboard_zoom: 85`。Echo Show 8（`1280×800`）在 100% 縮放下可顯示標準儀錶盤。Echo Spot（`480×480` 圓形屏）需要專門設計便覽卡片或時鐘卡片佈局。
- **攝影機隱私遮罩（唯讀）：** 在 `checkers`、`cronos` 和 `crown` 上，`EchoParts` 管理硬體開關 `9`（`SW_CAMERA_LENS_COVER`）。Panel Assistant 嚴格將實體遮罩開關視為唯讀，絕不獨佔或寫入該開關。Echo Spot（`rook`）沒有 `EchoParts` 攝影機遮罩服務。
- **感測器：** Echo Show 5/8（`checkers`、`cronos`、`crown`）透過 Android `SensorManager` 提供環境光和接近感測器（Solteam `JSA1214`、I2C `0x44`）。Echo Spot（`rook`）主機板僅搭載 TI `OPT3001` 環境光感測器（I2C `0x44`），沒有光學接近感測器，因此專用設定檔不探測接近感測器。實機讀數特性尚未確認。
- **按鈕、音訊與溫度：** 音量鍵和實體麥克風靜音按鈕透過 `gpio-keys` / `mute-gpio`；標準 Android `AudioRecord` / `AudioTrack`（`amazon_wrapper`，`cronos` 上使用 TI TAS5805M 喇叭放大器）；標準 MediaTek 溫度區域 `/sys/class/thermal/thermal_zone*/temp`（千分之一攝氏度）；持有者在開發人員選項中啟用後，可使用 LineageOS 18.1 的標準 root 偵錯（`/system/bin/adb_root`）。
- **不具備：** 在原廠 Fire OS 上安裝、在原版 LineageOS 18.1 上調用內建的應用級 `su`、Echo Spot（`rook`）的光學接近感測器、64 位元（`arm64-v8a`）執行能力，以及板載繼電器、乙太網路/PoE 或 Zigbee/Thread 無線硬體。
