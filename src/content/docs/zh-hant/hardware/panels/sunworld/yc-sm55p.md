---
title: Sunworld YC-SM55P
description: 擁有者回報的 Sunworld YC-SM55P 儀表板相容性與有限測試證據。
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5.5 吋，1280 × 720
support: 經社群測試
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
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
        notes: 擁有者回報面板以 Generic 裝置運作，內建繪製引擎回報已完成繪製。觸控操作並未另外確認。
      - behavior: proximity
        outcome: not-fitted
        notes: 擁有者確認未搭載接近感測硬體。
      - behavior: leds
        outcome: not-fitted
        notes: 擁有者回報沒有彩色 LED。
    limitations:
      - 這是在 Generic 設定檔下的回報。後來發布的社群設定檔無法證明該設定檔已在這台面板啟用，也無法證明硬體受支援。
      - 產品以 Sunworld YC-SM55P 名義販售，使用 Portworld P76S01 電路板，Android 回報的原始型號為 rk3576s_u。
      - 擁有者確認未搭載相機。韌體中的宣告本身無法證明有對應的實體硬體。
---

一位擁有者回報，在使用 Generic 設定檔時具備基本的儀表板相容性。各項控制及感測器的結果分列於下方。這些結果來自擁有者回報，未經實機檢測，也不代表所有韌體版本。

## 初次啟用偵錯存取

經檢查的 Android 14 組建（`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`）採用原版 Android 14（包括 `Launcher3QuickStep` 和原版設定，沒有廠商的專用終端鎖定限制），**USB 偵錯和 TCP 5555 連接埠上的網路 ADB 預設啟用**。將面板連上 Wi-Fi 或乙太網路，在設定中查看 IP 位址，並讓 Panel Assistant 連線至 `<ip>:5555`。也可接上可傳輸資料的 USB 線，再使用 [USB 安裝程式](/zh-hant/install/install-over-usb/)。若要用 Android 14 的標準方式進入開發人員選項，請在**設定 → 關於平板電腦 → 版本號碼**連點七次，再前往**系統 → 開發人員選項**。

賣家也列出 Android 11 與 13 機型，這些版本尚未經韌體檢查驗證。下單前請先確認要購買哪個 Android 版本。面板卡住時，請參閱[復原卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)。

<a id="published-specifications"></a>

## 公開規格

一則品牌標示為 Sunworld 的 AliExpress 商品頁面列出 5.5 吋、1280 × 720 的 IPS 螢幕、兩支麥克風、1 W 喇叭、RJ45，並列明不含相機，可使用 12 V 直流電或乙太網路供電。商品標題還提到 RS485。賣家列出的系統為 Android 11 或 13。上述擁有者回報的裝置則執行 Android 14。這些規格是 2026 年 11 月查閱到的賣家說明，並未實測。[商品頁面](https://www.aliexpress.com/item/1005012430488902.html)。
