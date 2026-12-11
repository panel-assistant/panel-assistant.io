---
title: Lenovo ThinkSmart View
description: 裝置持有者回報的 Lenovo ThinkSmart View（LineageOS 8.1）儀表板相容性、測試結果及適用範圍。
vendor: Lenovo
model: ThinkSmart View
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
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
      - 這部裝置使用具備 root 權限的社群 LineageOS 8.1 映像，與 Lenovo 原廠韌體不同。解鎖及刷寫韌體不在 Panel Assistant 的支援範圍內。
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
sourceCommit: 161663cc1017c4c51696b7e49bd7749771910b78
---

ThinkSmart View 曾推出 Microsoft Teams 版與 Zoom 版。兩款使用相同硬體，僅會議軟體不同，因此本頁適用於兩款。一位持有者回報，刷入 LineageOS 8.1 的 ThinkSmart View 可正常使用儀表板的基本功能。關閉螢幕及喚醒面板需要手動匯入[社群設定檔](/zh-hant/reference/profiles/community/lenovo-thinksmart-view/)，啟用步驟與完整證據請見該設定檔頁面。各項控制和感測器的結果分別列於持有者報告中。這些結果來自持有者的回報，並非實機檢測的結果，也無法用來判定 Lenovo 原廠韌體的相容性。
