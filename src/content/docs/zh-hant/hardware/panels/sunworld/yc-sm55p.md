---
title: Sunworld YC-SM55P
description: 將 Sunworld YC-SM55P 連上 Panel Assistant，並查看擁有者回報哪些功能可正常運作。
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
        notes: 擁有者回報，面板作為 Generic 裝置時可正常運作，內建算繪引擎回報已完成算繪。觸控操作並未另外確認。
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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## 首次連線偵錯

1. 將面板連上 Wi-Fi 或乙太網路，在設定中查看 IP 位址。
2. 在 Panel Assistant 中選擇**新增網路上的面板**，輸入該位址，不要加上連接埠號碼。Panel Assistant 會自動嘗試使用連接埠 5555。

也可接上可傳輸資料的 USB 線，再使用 [USB 安裝程式](/zh-hant/install/install-over-usb/)。這裡沒有記錄 USB 連接埠在機殼上的位置。

本次檢查的韌體版本執行 Android 14：`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`。出廠時已啟用 USB 偵錯和 TCP 連接埠 5555 上的網路 ADB。

如果你的面板未啟用偵錯，請在**設定 → 關於平板電腦 → 版本號碼**連點七次。接著開啟**系統 → 開發人員選項**，並[啟用偵錯](/zh-hant/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)。

面板卡住時，請參閱[復原卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)。

<a id="what-works"></a>

## 可正常運作的功能

一位擁有者回報，在 Android 14 上使用 Generic 設定檔時，儀表板可正常運作。上方的擁有者回報列出了各項控制功能和感測器。其他韌體版本的結果可能不同。

<a id="before-you-buy"></a>

## 購買前須知

請向賣家確認收到的面板會搭載哪個 Android 版本。部分商品頁面提供 Android 11 或 13，這兩個版本都尚未經過驗證。

2026 年 11 月查閱的[一個 AliExpress 商品頁面](https://www.aliexpress.com/item/1005012430488902.html)宣稱：

- IPS 螢幕，無相機
- 兩支麥克風，1 W 喇叭
- RJ45 網路插孔，僅商品標題提到 RS485
- 可使用 12 V 直流電或乙太網路供電
