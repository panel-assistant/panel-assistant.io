---
title: Amazon Echo Show 5（第 2 代，僅有 LineageOS 回報）
description: 一位面板持有者回報了 2021 年款 Echo Show 5 搭配 LineageOS 18.1 的使用情況。Panel Assistant 尚未在實機上驗證，也不支援原廠 Fire OS。
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: 僅有面板持有者回報
evidence: []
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
---

一位面板持有者回報，曾在搭載 LineageOS 18.1 的 Echo Show 5（第 2 代，2021 年款，`cronos`）上執行 ha-paneld。專案尚未在實機上確認。原廠 Fire OS 不受支援，而這份回報也無法證明兒童版（Kids 版）或其他 Echo Show 型號適用。

我們建議選用其他面板來顯示 Home Assistant 儀表板。如果你已經有這款 Echo，請參閱[社群設定檔與選購指南](/zh-hant/reference/profiles/community/echo-show-5-gen2/)，了解持有者回報的內容、設定檔草案的限制，以及支援較完善的選擇。
