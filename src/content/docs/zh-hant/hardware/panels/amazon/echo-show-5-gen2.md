---
title: Amazon Echo Show 5（第 2 代，僅有 LineageOS 回報）
description: 一位面板持有者回報了 2021 年款 Echo Show 5 搭配 LineageOS 18.1 的使用情況。Panel Assistant 尚未在實機上驗證，也不支援原廠 Fire OS。
vendor: Amazon
model: Echo Show 5（第 2 代）
soc: MediaTek MT8163
screen: 5.5 吋 960×480
android: '11'
support: 僅有面板持有者回報
root: 原廠 Fire OS 沒有 root 權限；持有者自行安裝的 LineageOS 18.1 userdebug 提供 root 偵錯功能
webview_ships_with: 'LineageOS 18.1（Android 11）上的 AOSP System WebView'
webview_can_reach: '目前的 Android 11 System WebView（com.android.webview 或 com.google.android.webview，僅限 32 位元 armeabi-v7a）'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5（第 2 代，cronos），5.5 吋 960×480，一位持有者回報使用 LineageOS 18.1 的情況'
covers:
  - name: Echo Show 5 (1st generation)
    note: 代號 checkers，5.5 吋 960×480 顯示器，MT8163，僅有 LineageOS 18.1 韌體分析（未經實機測試）
  - name: Echo Show 8 (1st generation)
    note: 代號 crown，8.0 吋 1280×800 顯示器，MT8163，僅有 LineageOS 18.1 韌體分析（未經實機測試）
  - name: Echo Spot (1st generation)
    note: 代號 rook，2.5 吋 480×480 圓形顯示器，TI OPT3001 僅感測環境光（無接近感測器），無鏡頭遮蓋服務，MT8163，僅有 LineageOS 18.1 韌體分析（未經實機測試）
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
        notes: 回報未提及接近感測器。
      - behavior: leds
        outcome: untested
        notes: 回報未提及 LED。
      - behavior: relays
        outcome: untested
        notes: 回報未提及繼電器。
    limitations:
      - 持有者在 7 月 12 日提供的診斷資料顯示，當時隨附的初版設定檔成功比對到裝置。自 v0.9.5 起，草案可供手動匯入。這份回報早於該草案。
      - 兩份回報出自同一位持有者，使用同一台 2021 年款第 2 代裝置及同一個 LineageOS 映像檔。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

打算為 Home Assistant 選購面板嗎？請從[面板指南](/zh-hant/install/supported-panels/)中選擇其他機型。

如果你的 Echo [列在下方](#models)，且已執行 LineageOS 18.1，請參閱[社群設定檔指南](/zh-hant/reference/profiles/community/echo-show-5-gen2/)，取得適用的設定檔。指南中的步驟僅適用於 Echo Show 5（第 2 代）。

其他三款機型需要 Panel Assistant 1.1。請下載 [`checkers` 和 `crown` 的設定檔](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml)或 [`rook` 的設定檔](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml)，然後[匯入設定檔](/zh-hant/reference/profiles/community/)。

Panel Assistant 不支援 Echo 隨附的 Fire OS。Fire OS 沒有可用的開發人員模式，也無法透過一般方式安裝第三方 Android 應用程式。Panel Assistant 不提供解鎖開機載入程式或將 Fire OS 換成 LineageOS 的說明。

<a id="what-has-been-tested"></a>

## 測試情況

[一位持有者回報](https://github.com/panel-assistant/android/issues/28)，曾在搭載 LineageOS 18.1 的 Echo Show 5（第 2 代，`cronos`）上執行面板應用程式（ha-paneld）。專案團隊尚未在實機上確認。

其他三款機型尚未經過實機測試。本頁不涵蓋 Kids 版，也不涵蓋較新的世代，例如 Echo Show 8（第 2 代）或 Echo Show 5（第 3 代）。

<a id="models"></a>

## 機型

Panel Assistant 1.1 的社群設定檔會檢查 `ro.product.system.device` 和 LineageOS 建置識別資訊。較早為 1.0 版面板應用程式製作的 `cronos` 設定檔草案不會檢查 LineageOS。

| 機型                   | `ro.product.system.device` | 螢幕                    | 已分析的 LineageOS 映像檔                    |
| ---------------------- | -------------------------- | ----------------------- | -------------------------------------------- |
| Echo Show 5（第 1 代） | `checkers`                 | 5.5 吋 960×480          | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5（第 2 代） | `cronos`                   | 5.5 吋 960×480          | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8（第 1 代） | `crown`                    | 8.0 吋 1280×800         | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot（第 1 代）   | `rook`                     | 2.5 吋 480×480 圓形螢幕 | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## 硬體詳細資訊

以下資料來自四個 LineageOS 映像檔的分析，尚未在實機上驗證。

- **處理器：** MediaTek MT8163，Android 11。只能執行 32 位元 `armeabi-v7a` 應用程式。
- **WebView：** `com.android.webview` 或 `com.google.android.webview`。
- **關閉螢幕：** 在取得實機測試結果前，1.1 版設定檔預設使用 `brightness-zero`，以保留觸控喚醒功能。目前尚未證實能否透過觸控喚醒，也尚未確認使用 `accessibility-lock` 時能否透過觸控喚醒，或必須按音量鍵。
- **觸控：** 在 `checkers`、`cronos` 和 `rook` 上，`goodix-ts.idc` 未宣告 `touch.wake = 1`。尚未確認 `crown` 使用的觸控控制器。
- **Root：** 1.1 版設定檔以無 root 模式執行，因此應用程式沒有 root 權限。請啟用 Android `AccessibilityService`，以便遠端點按、擷取螢幕畫面及控制導覽列。`/system/bin/adb_root` 僅供 ADB 偵錯使用。
- **儀表板大小：** `community-cronos-lineageos18.yaml` 設定了 `dashboard_zoom: 85`。Echo Show 8 在 100% 縮放比例下可完整顯示標準儀表板。Echo Spot 需要採用一覽卡片或時鐘卡片的版面配置。
- **鏡頭遮蓋：** 在 `checkers`、`cronos` 和 `crown` 上，Panel Assistant 將實體開關視為唯讀。Echo Spot 沒有鏡頭遮蓋服務。
- **攝影機與麥克風：** 四款機型均未經驗證。
- **Echo Show 5 和 8 的感測器（實機讀數尚未驗證）：** 映像檔提供環境光和接近感測功能（`JSA1214`）。持有者的回報中未列出 Echo Show 5（第 2 代）的接近感測器。
- **Echo Spot 的感測器（實機讀數尚未驗證）：** 配備 `OPT3001` 光線感測器，沒有光學接近感測器。
- **按鈕與音訊：** 音量鍵、麥克風靜音按鈕和標準 Android 音訊。
- **未配備：** 繼電器、乙太網路、PoE、Zigbee 和 Thread。
