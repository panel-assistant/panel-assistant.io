---
title: JBL Link View（opal）
description: 由持有者自行準備 Android Things 8.1 環境的 JBL Link View（opal）所用社群設定檔的硬體與設定說明。僅供匯入。
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
這是一個僅供匯入的社群設定檔，來自對持有者已自行準備系統的 JBL Link View（`opal`，Android Things 8.1.0 `OIMK.211005.001`）的韌體靜態分析。項目未內建該設定檔，不會自動選擇它，也未在實機上驗證。Panel Assistant 不提供引導加載程式解鎖、EDL 或刷機工具。
:::

JBL Link View（`opal`）是一款 8.0 英吋桌上型智慧顯示器，配有雙 10 W 立體聲揚聲器和 500 萬像素前置攝影機，攝影機有實體隱私遮蓋滑鈕。它搭載 Qualcomm Snapdragon 624（`APQ8053` / `MSM8953`），執行 Android Things 8.1.0（`OIMK.211005.001`），使用者空間僅支援 32 位元 `armeabi-v7a`。

|                  |                                                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 設定檔指紋       | 型號 `iot_msm8x53_som`、裝置 `msm8x53_som`、`ro.oem.product.brand` 為 `jbl`                                            |
| SoC              | Qualcomm Snapdragon 624（`APQ8053` / `MSM8953`），八個 Cortex-A53 核心                                                 |
| Android          | Android Things 8.1.0（API 27，`OIMK.211005.001`）                                                                      |
| 使用者空間 ABI   | 僅 32 位元 `armeabi-v7a`（`ro.product.cpu.abilist64` 為空）                                                            |
| 顯示器           | 800×1280 MIPI-DSI 橫屏，8.0 英吋，`ro.sf.lcd_density=200`（`ro.display.defaultrotation=270`）                          |
| Root             | 無須 root（`su_form: none`，`app_can_su: false`）                                                                      |
| 感測器           | 透過 `ro.hardware.sensors=iot`（`com.google.android.things.sparrow.oem`）提供 Android 環境光感測（`TYPE_LIGHT`）       |
| 攝影機與音訊     | 500 萬像素前置攝影機，邊框處帶實體隱私遮蓋開關，另有雙數位麥克風陣列及雙 10 W 立體聲揚聲器（實機驗證前不聲明採集功能） |
| 繼電器與無線模塊 | 無板載繼電器，無 Zigbee 或 Thread 無線模塊                                                                             |
| 關閉螢幕         | `brightness-zero`（亮度 `0`，並顯示支援輕觸喚醒的全屏黑色遮罩）                                                        |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## 透過品牌區分 `iot_msm8x53_som` 裝置

JBL Link View 與 Lenovo Smart Display 8 和 10（`amber` / `blueberry`）共用 `ro.product.model=iot_msm8x53_som` 和 `ro.product.device=msm8x53_som`。設定檔除了這兩項基本屬性，還要求 `ro.oem.product.brand=JBL`，因此不會匹配 Lenovo Smart Display 或無品牌的 `iot_msm8x53_som` 主機板。

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Android Things `OIMK` 的特殊行為與須保留的組件

- **關閉螢幕：** `OIMK.211005.001` 會拒絕標準 Android `PowerManager.goToSleep()` 和 `lockNow()` 調用。關閉螢幕使用 `brightness-zero`，把背光亮度設為 `0`，同時顯示支援輕觸喚醒的全屏黑色遮罩。
- **保留 `com.google.android.things.sparrow.oem`：** 此包包含用於環境光感測和實體按鍵的 Android Things 使用者空間 PIO 驅動。切勿停用 `sparrow.oem`，否則環境光感測將失效。
- **`mixer_paths.xml` 中的雙數位麥克風增益：** 原廠 `/system/etc/mixer_paths.xml` 未設定 `speaker-dmic-endfire-TERT_MI2S_TX` 的 `DEC1 Volume` 和 `DEC2 Volume`，導致採集增益為 0 dB，音量太低，無法可靠支援喚醒詞或 Assist 語音控制。在持有者自行準備的 `userdebug` 環境中，需新增 `DEC1 Volume=108` 和 `DEC2 Volume=108`，使增益達到可用水平。
- **停留在 2021 年的 `tzdata`：** 原廠 `/system/usr/share/zoneinfo/tzdata` 使用 2021 年的規則。在 2021 年之後調整過夏令時的地區，如果持有者不更新時區資料庫，時間可能偏差一小時。

<a id="webview-and-tls-trust"></a>

## WebView 與 TLS 信任

使用者空間僅支援 32 位元 `armeabi-v7a`，API 27 上的 `config_webview_packages.xml` 僅允許 `com.android.webview`。原廠 AOSP `com.android.webview` 已過時，且系統 CA 信任庫有 `ISRG Root X1`（`6187b673.0`），沒有 `ISRG Root X2`（`8794b4e3.0`）。請升級至適用於 API 27 的 `armeabi-v7a` 版 `com.android.webview`（最高 Chromium 138），或使用 `armeabi-v7a` 版內建繪製引擎。

<a id="first-activation"></a>

## 首次啟用

按[社群目錄操作流程](/zh-hant/reference/profiles/community/)匯入 `docs/profiles/unofficial/community-jbl-link-view.yaml`（預計隨 Panel Assistant 1.1 提供），驗證設定檔，並在有人能看到並觸控裝置時啟用。重新啟動後：

1. 確認「設定檔」頁面顯示 `Unofficial JBL Link View (opal)` 已啟用，且沒有退回 Generic。
2. 從面板介面和 Home Assistant 分別檢查調暗、`brightness-zero` 關閉螢幕和輕觸喚醒。
3. 確認環境光讀數隨光線變化，借此驗證 `com.google.android.things.sparrow.oem` 仍處於啟用狀態。
4. 在無人在場使用該設定檔前，先測試**Rollback**（復原）。
