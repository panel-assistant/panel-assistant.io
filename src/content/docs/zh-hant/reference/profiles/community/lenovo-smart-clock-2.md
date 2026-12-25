---
title: Lenovo Smart Clock 2（CD-24502F）
description: 如何在執行原廠 Android 10 Go 的 Lenovo Smart Clock 2（CD-24502F、Helios）上試用社群設定檔。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

請在你已自行準備好的 Lenovo Smart Clock 2（`LenovoCD-24502F`，主機板 `Helios`）上使用這個社群設定檔。此設定檔以原廠 `1.2.2` 韌體為基礎，專案團隊尚未在實機上測試。

Panel Assistant 不提供時鐘解鎖或刷機工具。USB 資料透過磁吸底座的觸點傳輸，時鐘沒有 USB 連接埠。時鐘沒有 root 權限、前置攝影機或繼電器，也沒有 Zigbee 或 Thread 無線模組。

<a id="first-activation"></a>

## 首次啟用

1. 請在伸手就能碰到時鐘的地方，依照[社群目錄操作流程](/zh-hant/reference/profiles/community/#trying-a-community-profile-safely)匯入、檢查並啟用 `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`。此設定檔需要 Panel Assistant 1.1，[目錄](/zh-hant/reference/profiles/community/#catalogue)中有連結可前往檔案所在的資料夾。
2. 重新啟動後，確認「設定檔」頁面顯示目前啟用的是 `Unofficial Lenovo Smart Clock 2 (CD-24502F)`，而非「通用」。
3. 從面板介面和 Home Assistant 分別檢查調暗、關閉螢幕和喚醒功能。
4. 確認環境光和接近感測器的讀數會變化，再試用音量鍵與背面的麥克風靜音滑鈕。
5. 離開時鐘前，先練習切回原來的設定檔。在「設定檔」頁面的**你的面板**下，選擇**自動**，確認設定檔已變更，再重新選擇此設定檔。

當時鐘使用手動選定的設定檔時，無法使用**復原**下的**還原至上次可正常運作的設定檔**。請改選**自動**。

<a id="webview-and-memory"></a>

## WebView 與記憶體

請使用 32 位元 `armeabi-v7a` 版本升級系統 WebView（`com.android.webview`）。原廠版本已過時。請避開較舊的 Bromite 版本，這些版本的反向代理功能有回歸問題。

內建算繪引擎使用同一個 WebView，因此也需要這項升級。專案團隊尚未確認哪些版本或安裝方式適用於這款時鐘。

請使用輕量的儀表板，例如床頭時鐘或尺寸適合 480×800 螢幕的小型磁貼卡片。由於只有 1 GB 記憶體，使用耗用大量資源的儀表板，或同時開啟儀表板和攝影機串流，都可能導致 Android 關閉應用程式。

<a id="vendor-packages"></a>

## 製造商套件

使用 Panel Assistant 作為啟動器時，可以安全地停用下列原廠套件：

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell`（Cast 接收器）
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent`（`lenovoAdminAgent`）和 `com.tonly.helios.ota`（`AsseccoryOTA`，底座 OTA）

除非已確認你的時鐘不使用 `com.google.oem`，否則請保持啟用此套件。

<a id="hardware-and-software"></a>

## 硬體與軟體

|                          |                                                                                                                      |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| 設定檔指紋               | 型號 `lenovocd-24502f`                                                                                               |
| SoC                      | MediaTek MT8167S（`mt8167s-som`）                                                                                    |
| Android                  | Android 10 Go（API 29，`QP1A.190711.020`、`user/release-keys`、`ro.config.low_ram=true`）                            |
| 使用者空間 ABI           | 僅支援 32 位元 `armeabi-v7a`（`ro.product.cpu.abilist64` 為空），無法執行 `arm64-v8a` 應用程式                       |
| 顯示器                   | 480×800 WVGA，4.0 英吋，`ro.sf.lcd_density=240`                                                                      |
| 記憶體                   | 1 GB（`low_ram`）                                                                                                    |
| Root 權限                | 無（`su_form: none`，`app_can_su: false`）                                                                           |
| 感測器                   | Android 環境光與接近感測器有兩種來源（`stk3x1x` / `ltr559`），另有偵測輕拍以延後鬧鈴的加速度計（`mc3416` / `da213`） |
| 實體控制鍵               | 音量加鍵、音量減鍵和背面低電位有效的麥克風靜音滑鈕（`KEY_MICMUTE`，鍵碼 248）                                        |
| 攝影機、繼電器與無線模組 | 無前置攝影機（`camera: false`），主機板上沒有繼電器，也沒有 Zigbee 或 Thread 無線模組                                |
| 關閉螢幕                 | 預設使用 `brightness-zero`（原廠 Android 10 Go 也支援標準休眠）                                                      |

系統憑證存放區包含 `ISRG Root X1`（`6187b673.0`），但沒有 `ISRG Root X2`（`8794b4e3.0`）。
