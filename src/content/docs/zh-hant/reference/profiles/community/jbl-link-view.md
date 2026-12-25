---
title: JBL Link View（opal）
description: 為已自行準備好且執行 Android Things 8.1 的 JBL Link View（opal）匯入並檢查社群設定檔。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

請在您已自行準備好的 JBL Link View（`opal`）上使用這個社群設定檔。列入目錄不代表面板應用程式能在出廠狀態的顯示器上執行。Panel Assistant 不提供解鎖或刷機工具。

這個設定檔來自對韌體 `OIMK.211005.001` 的靜態分析，專案團隊尚未在實機上測試。

<a id="try-the-profile"></a>

## 試用設定檔

請在有人能看到並觸控顯示器時進行以下操作。

1. 按照[社群目錄操作流程](/zh-hant/reference/profiles/community/#trying-a-community-profile-safely)匯入、驗證並啟用 `community-jbl-link-view.yaml`。請從 [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) 下載此設定檔，使用時需要 Panel Assistant 1.1。
2. 面板應用程式會重新啟動。確認「設定檔」頁面顯示 `Unofficial JBL Link View (opal)` 已啟用，且未切回「通用」。
3. 從面板介面和 Home Assistant 分別檢查調暗、關閉螢幕和輕觸喚醒功能。
4. 確認環境光讀數隨光線變化。切勿停用 `com.google.android.things.sparrow.oem`，它負責控制光線感測器和實體按鍵。
5. 讓面板在無人看管的情況下運作前，先測試能否復原變更。在「設定檔」頁面的 **您的面板** 下選擇 **自動**，確認設定檔已切換，然後再次選擇這個設定檔。

<a id="update-webview"></a>

## 更新 WebView

請升級已過時的原廠 WebView，內建繪製引擎也會使用它。請使用適用於 API 27 的 `armeabi-v7a` 版 `com.android.webview`，此韌體不接受其他套件。這個設定檔允許的最新版本是 Chromium 138。

系統憑證包含 `ISRG Root X1`（`6187b673.0`），但不包含 `ISRG Root X2`（`8794b4e3.0`）。

<a id="known-problems"></a>

## 已知問題

- **麥克風音量過低：** 原廠設定下的麥克風音量太低，無法使用喚醒詞或 Assist 語音控制。如果安裝的是 `userdebug` 版本，請在 `/system/etc/mixer_paths.xml` 的 `speaker-dmic-endfire-TERT_MI2S_TX` 中新增 `DEC1 Volume=108` 和 `DEC2 Volume=108`。
- **時鐘不準：** `/system/usr/share/zoneinfo/tzdata` 的資料來自 2021 年。如果您所在地的日光節約時間規則在此之後有變更，請更新此檔案，否則時間可能相差一小時。

<a id="hardware-and-profile-facts"></a>

## 硬體與設定檔資訊

|                  |                                                                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 設定檔指紋       | 型號 `iot_msm8x53_som`、裝置 `msm8x53_som`、`ro.oem.product.brand` 為 `jbl`                                                   |
| 不符合的裝置     | Lenovo Smart Display 8 和 10（`amber` / `blueberry`），或無品牌的 `iot_msm8x53_som` 主機板                                    |
| SoC              | Qualcomm Snapdragon 624（`APQ8053` / `MSM8953`），八個 Cortex-A53 核心                                                        |
| Android          | Android Things 8.1.0（API 27，`OIMK.211005.001`）                                                                             |
| 使用者空間 ABI   | 僅 32 位元 `armeabi-v7a`（`ro.product.cpu.abilist64` 為空）                                                                   |
| 顯示器           | 800×1280 MIPI-DSI 橫向顯示，8.0 英吋，`ro.sf.lcd_density=200`（`ro.display.defaultrotation=270`）                             |
| Root             | 無須 root（`su_form: none`，`app_can_su: false`）                                                                             |
| 感測器           | 透過 `ro.hardware.sensors=iot`（`com.google.android.things.sparrow.oem`）提供 Android 環境光感測（`TYPE_LIGHT`）              |
| 攝影機與音訊     | 配備隱私遮蓋的 500 萬像素前置攝影機、兩支麥克風和兩個 10 W 立體聲揚聲器（實機測試前，暫不宣告支援攝影機影像擷取和麥克風收音） |
| 繼電器與無線通訊 | 無繼電器、Zigbee 或 Thread                                                                                                    |
| 關閉螢幕         | `brightness-zero`：由於韌體拒絕讓 Android 進入休眠狀態，因此將背光亮度設為 `0`，並加上支援輕觸喚醒的遮罩層                    |
