---
title: Portworld YC-SM10P
description: 裝置持有者回報的 Portworld YC-SM10P 相容性與規格。
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566（2026 年的 Android 14 版本搭載 RK3576）
android: '11'
screen: 10.1 吋，1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: '部分賣家以 Sunworld 名義刊登'
support: 經社群測試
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
        notes: '更正：最初提到的感測器沒有反應。記錄中的感測器啟動訊息並未證實有讀值。'
      - behavior: proximity
        outcome: fails
        notes: '更正：所列的感測器沒有反應。最初宣稱測試成功的說法已撤回。'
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
      - 可直接使用 su，但輔助程式的持久性問題仍未解決。
      - 先前的儀表板相容性回報使用的是 Generic 設定檔。本次報告未另行驗證使用此社群設定檔時的儀表板相容性。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

一位持有者回報，搭載 RK3566 和 Android 11 的版本使用 Generic 設定檔時，可正常使用儀表板的基本功能。上述報告分別列出各項控制和感測器的測試結果。這些結果並非由我們親自測試，也未涵蓋所有韌體版本。

<a id="published-specifications"></a>

## 公開規格

同一型號有兩種版本，購買前請先確認晶片（RK3566 或 RK3576）和 Android 版本。賣家標示的螢幕規格為 10.1 吋，解析度為 1280 × 800。

- **[RK3566 商品頁](https://www.aliexpress.com/item/1005011952795896.html)：** Android 11，即上述持有者回報的版本。
- **[RK3576 商品頁](https://www.aliexpress.com/item/1005012371267912.html)：** 2026 年版本，搭載 Android 14、4 GB RAM、IPS 螢幕，並配備 RJ45、RS485 和 USB Type-C。

這款面板也以 [Sunworld YC-SM10P](https://www.aliexpress.com/item/1005012467458518.html) 的名稱販售。以上規格來自 2026 年 11 月查閱的賣家說明，未經實測。
