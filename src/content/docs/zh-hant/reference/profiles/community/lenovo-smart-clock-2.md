---
title: Lenovo Smart Clock 2（CD-24502F）
description: 執行原廠 Android 10 Go 的 Lenovo Smart Clock 2（CD-24502F、Helios）所用社群設定檔的硬體與設定說明。僅供匯入。
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
這是一個僅供匯入的社群設定檔，來自對 Lenovo Smart Clock 2（`CD-24502F`、`Helios`、`1.2.2`）原廠韌體的靜態分析。項目未內建該設定檔，不會自動選擇它，也未在實機上驗證。Panel Assistant 不提供引導加載程式解鎖、BROM/EDL 或刷機工具。
:::

Lenovo Smart Clock 2（`LenovoCD-24502F`，主機板 `Helios`）是一款 4.0 英吋桌上型智慧時鐘，執行原廠 Android 10 Go（`QP1A.190711.020`、`ro.config.low_ram=true`），配有 1 GB 記憶體，使用者空間僅支援 32 位元 `armeabi-v7a`。零售裝置的外殼沒有外露 USB 連接埠（USB 資料走背面的磁吸底座彈簧觸點），原廠 `user/release-keys` 韌體也不提供 `su`。因此，此設定檔僅適用於由持有者自行準備系統的無 root 啟動器及自助終端設定。

|                          |                                                                                                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| 設定檔指紋               | 型號 `lenovocd-24502f`                                                                                                   |
| SoC                      | MediaTek MT8167S（`mt8167s-som`）                                                                                        |
| Android                  | Android 10 Go（API 29，`QP1A.190711.020`、`user/release-keys`、`ro.config.low_ram=true`）                                |
| 使用者空間 ABI           | 僅 32 位元 `armeabi-v7a`（`ro.product.cpu.abilist64` 為空）                                                              |
| 顯示器                   | 480×800 WVGA，4.0 英吋，`ro.sf.lcd_density=240`                                                                          |
| 記憶體                   | 1 GB（`low_ram`）                                                                                                        |
| Root                     | 無（`su_form: none`，`app_can_su: false`）                                                                               |
| 感測器                   | Android 環境光與接近感測有兩種感測器來源（`stk3x1x` / `ltr559`），另有檢測輕拍以延後鬧鈴的加速度計（`mc3416` / `da213`） |
| 實體控件                 | 音量加鍵、音量減鍵和背面低電平有效的麥克風靜音滑鈕（`KEY_MICMUTE`，鍵碼 248）                                            |
| 攝影機、繼電器和無線模塊 | 無前置攝影機（`camera: false`）、板載繼電器或 Zigbee / Thread 無線模塊                                                   |
| 關閉螢幕                 | `brightness-zero`（保守的預設設定；原廠 Android 10 Go 也支援標準 Android 休眠）                                          |

<a id="memory-webview-and-tls-trust"></a>

## 記憶體、WebView 與 TLS 信任

由於只有 1 GB 記憶體，且 Android 10 Go 會按低記憶體裝置限制資源，較複雜的 Home Assistant 儀錶盤或同時執行 WebView 和攝影機串流都可能導致記憶體不足，進程被系統終止。請用輕量的儀錶盤，例如床頭時鐘或尺寸適合 480×800 螢幕的緊湊磁貼卡片。

所有 APK、內建繪製引擎套件和原生輔助程式都必須包含 `armeabi-v7a` 二進位檔，因為裝置無法執行 64 位元 `arm64-v8a` 文件。API 29 上的原廠 AOSP `com.android.webview` 已過時，且系統 CA 信任庫有 `ISRG Root X1`（`6187b673.0`），沒有 `ISRG Root X2`（`8794b4e3.0`）。請升級 `armeabi-v7a` 版 `com.android.webview`（避開存在反向代理相容性回歸的舊版 Bromite），或使用 `armeabi-v7a` 版內建繪製引擎。

<a id="vendor-packages"></a>

## 製造商套件

當持有者選擇 Panel Assistant 作為啟動器時，可以安全地停用下列原廠套件或限制其行為：

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell`（Cast 接收器）
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` 和 `AsseccoryOTA`（底座 OTA）

請保留 `com.google.oem` 啟用，除非已確認目標裝置不使用它。

<a id="first-activation"></a>

## 首次啟用

按[社群目錄操作流程](/zh-hant/reference/profiles/community/)匯入 `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`（預計隨 Panel Assistant 1.1 提供），驗證設定檔，並在有人能看到並觸控時鐘時啟用。重新啟動後：

1. 確認「設定檔」頁面顯示 `Unofficial Lenovo Smart Clock 2 (CD-24502F)` 已啟用，且沒有退回 Generic。
2. 從面板介面和 Home Assistant 分別檢查調暗、關閉螢幕和喚醒。
3. 確認環境光和接近讀數會隨實際情況變化，並檢查音量鍵與背面的麥克風靜音滑鈕。
4. 在無人在場使用該設定檔前，先測試**Rollback**（復原）。
