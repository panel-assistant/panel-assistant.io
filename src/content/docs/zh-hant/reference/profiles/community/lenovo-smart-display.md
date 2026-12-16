---
title: Lenovo Smart Display 7、8 和 10
description: 由持有者自行準備系統的 Lenovo Smart Display 7（ivy）、8（amber）和 10（blueberry）所用獨立社群設定檔的證據說明。
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
這些僅供匯入的社群設定檔來自對持有者自行準備的 Android Things 8.1（`OIMK` / `OIMC`）`userdebug` 韌體的靜態分析。它們嚴格限於獨立的社群設定範圍。項目未內建這些設定檔，不會自動選擇它們，也未在實機上驗證。Panel Assistant 不提供引導加載程式解鎖、EDL 或刷機工具。系統準備、恢復和 ROM 維護均不在項目範圍內。
:::

Lenovo 已停止為這些 Android Things 智慧顯示器提供雲服務。裝置分為兩個硬體系列：採用 Qualcomm Snapdragon 624 的 8 英吋和 10 英吋型號（`amber` 和 `blueberry`），以及採用 MediaTek MT8167S 的 7 英吋型號（`ivy`）。兩個系列均使用僅支援 32 位元 `armeabi-v7a` 的 Android 8.1（API 27）使用者空間，外圍裝置都遵循 Android Things 的行為。

|               | Smart Display 8（`amber`）和 10（`blueberry`）                                                                                                                                              | Smart Display 7（`ivy`）                                                                                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 設定檔        | `community-lenovo-smart-display-8-10.yaml`（適用於 Panel Assistant 1.1，位於 [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)） | `community-lenovo-smart-display-7.yaml`（適用於 Panel Assistant 1.1，位於 [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)） |
| 型號          | `SD-8501F`（8 英吋）、`SD-X701B` / `SD-X701F`（10 英吋）、`SD-X501F`（日本版 M10，無揚聲器功放）                                                                                            | `CD-17302F`（7 英吋）                                                                                                                                                                    |
| 設定檔指紋    | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                              | `model: iot_mt8167s_xl` + `device: mt8167s_xl`，或 `oem_product_name: cd-17302f`，或 `model: cd-17302f`                                                                                  |
| SoC           | Qualcomm Snapdragon 624（`APQ8053` / `MSM8953`），8× Cortex-A53                                                                                                                             | MediaTek `MT8167S`（`mt8516` 主機板）                                                                                                                                                    |
| Android / ABI | Android Things 8.1（`OIMK`，API 27，`userdebug`），僅 `armeabi-v7a`                                                                                                                         | Android Things 8.1（`OIMC`，API 27，`userdebug`）或社群版 `ivy-aosp81`，僅 `armeabi-v7a`                                                                                                 |
| 顯示器        | 800×1280（8.0 英吋，`amber`）或 1200×1920（10.1 英吋，`blueberry`）                                                                                                                         | 600×1024（7.0 英吋，`ivy`）                                                                                                                                                              |
| 環境光        | `com.google.android.things.sparrow.oem` 提供 Android `TYPE_LIGHT`                                                                                                                           | `com.google.android.things.sparrow.oem`（`OIMC`）或 `ivy-aosp81` 驅動提供 VCNL4200 的 `TYPE_LIGHT`                                                                                       |
| 關閉螢幕      | `brightness-zero`（背光亮度 0，加支援輕觸喚醒的黑色遮罩）                                                                                                                                   | `OIMC` 使用 `brightness-zero`，`ivy-aosp81` 提供標準 Android 休眠                                                                                                                        |
| WebView / TLS | 僅 `com.android.webview`（`armeabi-v7a`，最高 Chromium 138）或內建繪製引擎；有 `ISRG Root X1`，無 `ISRG Root X2`                                                                            | 僅 `com.android.webview`（`armeabi-v7a`，最高 Chromium 138）或內建繪製引擎；有 `ISRG Root X1`，無 `ISRG Root X2`                                                                         |

<a id="scope-and-owner-provisioned-boundary"></a>

## 適用範圍與持有者自行準備系統的要求

Panel Assistant 不會解鎖引導加載程式、執行 EDL 加載器或刷寫系統分割區。這些設定檔僅適用於持有者已在自己的裝置上準備好 `userdebug` Android Things 8.1（`OIMK` / `OIMC`）或完整社群 AOSP（`ivy-aosp81`）系統的情況。零售裝置的鎖定韌體不受支援。

<a id="screen-off-and-wake-behaviour"></a>

## 關閉螢幕與喚醒行為

在 Android Things `OIMK` 和 `OIMC` 建置中，`PowerManagerService` 會拒絕所有休眠請求（`goToSleep()` 和 `lockNow()`）。在 `amber` 和 `blueberry` 上切斷 Himax MIPI-DSI 顯示器的電源，也會使觸控喚醒失效。因此，這兩個社群設定檔都使用 `brightness-zero`，將背光亮度設為 `0`，使背光完全熄滅，同時顯示全屏黑色遮罩並繼續接收觸控，以支援輕觸喚醒。執行完整社群 AOSP（`ivy-aosp81`）的 7 英吋型號支援標準 Android 休眠，持有者也可按需在本機調整關閉螢幕方式。

<a id="keep-list-and-package-disable-recommendations"></a>

## 須保留的組件及可停用的套件

兩個設定檔都為未使用的 Google 和 Android Things 介面及遙測套件提供可選和建議的停用項目，並保留製造商的外設守護進程：

- **切勿停用 `com.google.android.things.sparrow.oem`：** 在 Android Things `OIMK` 和 `OIMC` 建置中，`sparrow.oem` 包含環境光感測器（包括 `ivy` 上的 VCNL4200）和實體音量按鍵所用的 Android Things 使用者空間 PIO 驅動。停用此套件會導致環境光感測和實體音量按鍵失效。在 `OIMK` 上也請保持 `com.google.assistant.gallium.client.androidthingshost` 啟用。
- **`amber` / `blueberry`（`OIMK`）上可安全停用：** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`、`com.google.android.apps.mediashell`、`com.google.android.things.checkin` 和 `com.google.android.things.customcheckin`。
- **`ivy`（`OIMC`）上可安全停用：** `com.google.android.apps.quartz`、`com.google.assistant.core`、`com.google.android.apps.mediashell`、`com.google.android.things.checkin` 和 `com.google.android.things.customcheckin`。

<a id="hardware-notes-and-known-quirks"></a>

## 硬體說明與已知行為

- **區分 8 英吋（`amber`）與 10 英吋（`blueberry`）：** 持有者經常在 8 英吋 `amber` 裝置上使用 10 英吋 `blueberry` 的 `OIMK` 映像檔，因此兩者的 `ro.oem.product.model` 都可能報告 `Lenovo Smart Display 10`。設定檔按 `ro.product.model=iot_msm8x53_som`、`ro.product.device=msm8x53_som` 和 `ro.oem.product.brand=Lenovo` 匹配（排除非 Lenovo 的 `iot_msm8x53_som` 裝置），並按物理分辨率（`800×1280` 或 `1200×1920`）區分 8 英吋和 10 英吋螢幕。
- **無揚聲器的日本版 M10：** `SD-X501F`（日本版 M10）將 `blueberry` 主機板與 8 英吋螢幕搭配使用，且未裝揚聲器功放，因此這款型號無法透過揚聲器播放聲音。
- **`amber` / `blueberry` 的麥克風增益（`mixer_paths.xml`）：** 原廠 `/system/etc/mixer_paths.xml` 未設定 `speaker-dmic-endfire-TERT_MI2S_TX` 的 `DEC1 Volume` 和 `DEC2 Volume`，預設增益為 0 dB，音量太低，無法可靠採集喚醒詞或 Assist 語音。要在 `userdebug` 建置中使用語音採集，持有者需在 `/system/etc/mixer_paths.xml` 添加 `DEC1 Volume=108` 和 `DEC2 Volume=108`。
- **僅 32 位元 `armeabi-v7a` 使用者空間與 TLS 信任：** 三款型號的 `ro.product.cpu.abilist64` 均為空，無法執行 64 位元 `arm64-v8a` APK 和原生套件。Android 8.1（API 27）的系統 WebView 最高可升級至 Chromium 138 的 `armeabi-v7a` 版 `com.android.webview`，也可使用 `armeabi-v7a` 版內建繪製引擎。系統 CA 信任庫包含 `ISRG Root X1`（`6187b673.0`），沒有 `ISRG Root X2`（`8794b4e3.0`）。使用 Let's Encrypt 憑證的反向代理應提供憑證鏈預設連結至 `ISRG Root X1` 的憑證。
- **輸入法和時區資料庫：** 執行 `OIMK` 的 10 英吋 `SD-X701B` 的 Lenovo 螢幕鍵盤可能無法顯示，可使用其他輸入法或透過 ADB 設定 Wi-Fi。原廠 `OIMK`（2021 年）和 `OIMC`（2019 年）建置的 `/system/usr/share/zoneinfo/tzdata` 文件停留在對應年份，若持有者不更新，夏令時時間可能相差 1 小時。

<a id="first-activation"></a>

## 首次啟用

按[社群目錄操作流程](/zh-hant/reference/profiles/community/)從 [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) 匯入 `community-lenovo-smart-display-8-10.yaml` 或 `community-lenovo-smart-display-7.yaml`（預計隨 Panel Assistant 1.1 提供）。請確認預覽資訊與實際裝置一致，並在您能看到並觸控面板時啟用。
