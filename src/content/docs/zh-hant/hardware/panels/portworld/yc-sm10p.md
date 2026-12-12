---
title: Portworld YC-SM10P
description: 裝置持有者回報的 Portworld YC-SM10P 儀表板相容性，以及測試結果與適用範圍。
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566（2026 年的 Android 14 版本搭載 RK3576）
android: '11'
screen: 10.1 吋，1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: '部分賣家以 Sunworld 名義刊登'
support: Community-tested
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-138-generic
    source: https://github.com/panel-assistant/android/issues/138
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.6
      appBuild: '527'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: 持有者回報，使用 Generic 設定檔時，內建繪製引擎能正常顯示儀表板。觸控操作未另行驗證。
    limitations:
      - 這項儀表板回報早於後續的社群設定檔測試。感測器的更正結果請參閱後續報告。
  - schemaVersion: 1
    id: android-138-corrected-hardware
    source: https://github.com/panel-assistant/android/issues/138#issuecomment-5570358840
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.7-rc3
      appBuild: '707'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.yc-sm10p
      revision: unknown
    results:
      - behavior: brightness
        outcome: works
        notes: 授予 WRITE_SETTINGS 權限後，即可調整亮度。
      - behavior: sleep-wake
        outcome: works
        notes: 持有者觀察到，休眠及喚醒時的背光電源值為 4 / 0，亮度值為 0 / 120。
      - behavior: light
        outcome: fails
        notes: '更正。最初提到的感測器沒有反應。記錄中的感測器啟動訊息並未證實有讀值。'
      - behavior: proximity
        outcome: fails
        notes: '更正。所列的感測器沒有反應。最初宣稱測試成功的說法已撤回。'
      - behavior: buttons
        outcome: not-fitted
        notes: 持有者未回報有實體按鍵。
      - behavior: leds
        outcome: not-fitted
        notes: 持有者未回報有 LED。
      - behavior: relays
        outcome: not-fitted
        notes: 持有者未回報有繼電器。
    limitations:
      - 當時啟用的社群設定檔為 0.1.1 版，確切的修訂雜湊值不詳。
      - 可直接使用 su。輔助程式能否持久保留仍未確認。
      - 較早的回報使用 Generic 設定檔。本次報告未另外確認使用社群設定檔時的儀表板相容性。
sourceCommit: 161663cc1017c4c51696b7e49bd7749771910b78
---

一位持有者回報，使用 Generic 設定檔時，可正常使用儀表板的基本功能。各項控制和感測器的結果分別列於持有者報告中。這些結果來自持有者的回報，並非實機檢測的結果，也無法代表所有韌體版本。

<a id="published-specifications"></a>

## 公開規格

AliExpress 的商品頁列出這款面板配備 10.1 吋螢幕，解析度為 1280 × 800。同一型號名稱下有兩種版本在售。其中一則商品頁標示 Rockchip RK3566 與 Android 11。上述持有者報告來自這個版本。另一則商品頁描述的是 2026 年版本，標示 RK3576、Android 14、4 GB RAM、IPS 螢幕，以及 RJ45、RS485 和 USB Type-C。第三則商品頁以 Sunworld YC-SM10P 的名稱販售這款面板。

這些規格來自 2026 年 11 月查閱的賣家說明，未經實測。商品頁上的品牌欄位無法用來判定賣家身分。請參閱 [RK3566 商品頁](https://www.aliexpress.com/item/1005011952795896.html)、[RK3576 商品頁](https://www.aliexpress.com/item/1005012371267912.html)和[使用 Sunworld 名稱的商品頁](https://www.aliexpress.com/item/1005012467458518.html)。
