---
title: Lenovo Smart Display 7、8 和 10
description: Lenovo Smart Display 7（ivy）、8（amber）和 10（blueberry）的社群設定檔，適用於已由持有者自行設定系統的裝置。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

這些設定檔僅適用於持有者已安裝 `userdebug` 版 Android Things 8.1 的顯示器。不支援已鎖定的零售版軟體，該軟體也不符合任何一個設定檔的比對規則。Panel Assistant 不會為這些顯示器解鎖或刷機。

這些設定檔來自韌體分析，尚未在實機上測試。面板應用程式絕不會自動選用這些設定檔。

<a id="import-the-profile"></a>

## 匯入設定檔

兩個設定檔都需要 Panel Assistant 1.1。

1. 將面板的裝置資訊與下表「**必須全部符合**」一列逐一比對，不分大小寫。步驟 3 的**檢查**按鈕不會執行這項比對。

   [社群頁面](/zh-hant/reference/profiles/community/#trying-a-community-profile-safely)說明了在哪裡可以找到主要的裝置資訊。若要查看 `oem_product_name`，請執行 `adb shell getprop ro.oem.product.name`。

2. 從 [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) 下載適用於您裝置型號的檔案。
3. 依照[社群設定檔操作步驟](/zh-hant/reference/profiles/community/#trying-a-community-profile-safely)匯入設定檔。
4. 僅在您能看到並觸控面板時啟用設定檔。

<a id="models-and-match-rules"></a>

## 型號與比對規則

|              | Smart Display 8（`amber`）和 10（`blueberry`）                                                                                                                                                              | Smart Display 7（`ivy`）                                                                                                                           |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 設定檔       | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                  | `community-lenovo-smart-display-7.yaml`                                                                                                            |
| 型號         | `SD-8501F`（8 英吋）、`SD-X701B` / `SD-X701F`（10 英吋）                                                                                                                                                    | `CD-17302F`（7 英吋）                                                                                                                              |
| 必須全部符合 | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`、`sd-x701b` 或 `sd-x701f` + `build_display` 以 `oimk` 開頭 + `build_type: userdebug` 或 `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` 以 `oimc` 開頭 + `build_type: userdebug` 或 `eng` |
| 晶片         | Qualcomm Snapdragon 624（`APQ8053` / `MSM8953`），8× Cortex-A53                                                                                                                                             | MediaTek `MT8167S`（`mt8516` 主機板）                                                                                                              |
| Android      | Android Things 8.1（`OIMK`，API 27）                                                                                                                                                                        | Android Things 8.1（`OIMC`，API 27）                                                                                                               |
| 顯示器       | 800×1280（8.0 英吋）或 1200×1920（10.1 英吋）                                                                                                                                                               | 600×1024（7.0 英吋）                                                                                                                               |

三款型號皆適用：

- **應用程式：** 僅支援 32 位元 `armeabi-v7a`。
- **環境光感測器：** 由 `com.google.android.things.sparrow.oem` 提供 `TYPE_LIGHT`（7 英吋款使用 VCNL4200）。
- **關閉螢幕：** 韌體不允許裝置正常休眠，因此設定檔使用 `brightness-zero`。背光會完全熄滅，輕觸即可喚醒。在 8 和 10 英吋款上，若改為切斷螢幕電源，觸控喚醒功能也會失效。
- **WebView：** 僅支援 `com.android.webview`，最高支援 Chromium 138。

8 英吋裝置可能會將自身型號顯示為 `Lenovo Smart Display 10`。兩種尺寸共用同一個設定檔。

以下兩個版本不符合比對規則：

- **日本版 M10（`SD-X501F`）：** 無法透過揚聲器播放聲音。
- **執行 `ivy-aosp81` 的 Smart Display 7：** 您需要自行複製一份設定檔，並依此版本修改比對規則、關閉螢幕的方式、套件建議和 WebView 版本上限。此版本支援標準 Android 休眠。

<a id="packages-you-can-disable"></a>

## 可停用的套件

切勿停用 `com.google.android.things.sparrow.oem`。停用後，環境光感測器和音量按鍵都會失效。在 8 和 10 英吋款上，也請保持 `com.google.assistant.gallium.client.androidthingshost` 啟用。

三款型號都可安全停用以下套件：

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

以下套件僅可在部分型號上安全停用：

- **Smart Display 8 和 10：** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7：** `com.google.android.apps.quartz` 和 `com.google.assistant.core`

<a id="known-problems"></a>

## 已知問題

- **WebView 版本過舊：** 請[更新 WebView](/zh-hant/hardware/guides/update-the-webview/)。應用程式的內建繪製引擎也會使用 WebView。該指南尚未列出經確認適用於這些顯示器的版本。
- **Let's Encrypt 憑證：** 系統缺少 `ISRG Root X2`。反向代理應提供憑證鏈連至 `ISRG Root X1` 的預設憑證。
- **8 和 10 英吋款的麥克風音量太低，無法使用語音控制：** 請編輯 `/system/etc/mixer_paths.xml`，在 `speaker-dmic-endfire-TERT_MI2S_TX` 中加入 `DEC1 Volume=108` 和 `DEC2 Volume=108`。
- **螢幕鍵盤未顯示：** 在執行 `OIMK` 的 10 英吋 `SD-X701B` 上，Lenovo 鍵盤可能無法顯示。請使用其他鍵盤應用程式，或透過 ADB 設定 Wi-Fi。
- **時鐘相差 1 小時：** 在您更新 `/system/usr/share/zoneinfo/tzdata` 之前，日光節約時間可能不正確。
