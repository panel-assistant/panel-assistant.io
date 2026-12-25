---
title: Lenovo ThinkSmart View（LineageOS）
description: 為已刷入 LineageOS 15.1（Android 8.1）的 Lenovo ThinkSmart View 設定社群設定檔。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

匯入此社群設定檔，讓 Home Assistant 能完全關閉螢幕並重新開啟。只將亮度調到零，螢幕仍會明顯亮著。此設定檔僅適用於已執行 LineageOS 15.1（Android 8.1）的 ThinkSmart View，不適用於 Lenovo 出廠韌體。

專案尚未驗證此設定檔，面板應用程式也絕不會自動選用。一位貢獻者[回報了此設定檔](https://github.com/panel-assistant/android/issues/130)，並[確認](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655) Home Assistant 能調暗面板、完全關閉螢幕並喚醒面板。測試使用的是[硬體詳細資料](#hardware-details)中列出的回報韌體。

<a id="first-activation"></a>

## 首次啟用

請全程留在面板前。

1. 移除所有 PIN、解鎖圖形或密碼，日後也請勿設定。若設有其中任何一項，關閉**螢幕**只會調暗面板，因為面板喚醒後可能會卡在鎖定畫面。
2. 如果面板應用程式為 1.1.0-rc1 或更新版本，請下載 [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml)。如果使用面板應用程式 1.0，請下載[較舊的 `0.3.0` 草案](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml)，此版本不會檢查是否使用 LineageOS。
3. 依照[社群設定檔的操作步驟](/zh-hant/reference/profiles/community/#trying-a-community-profile-safely)匯入、檢查並啟用檔案。
4. 重新啟動後，確認目前使用的設定檔為 `Unofficial Lenovo ThinkSmart View (LineageOS)`，而非 Generic。面板應用程式必須具備[**修改系統設定**權限](/zh-hant/home-assistant/repairs/#panel-permissions)才能調暗螢幕。
5. 在 Home Assistant 關閉**螢幕**，確認面板完全進入休眠。觸碰螢幕應無法喚醒面板。
6. 開啟**螢幕**，確認面板回到儀表板且不會出現鎖定畫面。如果螢幕仍未亮起，請按任一音量按鈕。
7. 確認環境光和接近感測讀值會隨實際環境變化而變動。
8. 在讓面板無人看管之前，請先測試能否切回先前的設定檔。這是社群設定檔操作步驟的最後一步。

<a id="which-firmware-matches"></a>

## 適用的韌體

連結指向的設定檔適用於面板應用程式 1.1 或更新版本，只有在設定了 `ro.lineage.device=starfire` 時，才會與 `lenovo starview`／`starfire` 相符。Lenovo 原廠韌體絕不會符合此條件。適用於面板應用程式 1.0 的舊版 `0.3.0` 草案沒有這項檢查。

若要檢查您的韌體版本，請執行 `adb shell getprop ro.lineage.device`。輸出結果必須為 `starfire`。

<a id="hardware-details"></a>

## 硬體詳細資料

|                  |                                                                                                                   |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| Android 識別資訊 | 型號 `lenovo starview`，裝置 `starfire`                                                                           |
| SoC              | Qualcomm Snapdragon 624／MSM8953，8 個 Cortex-A53 核心（使用者空間僅支援 32 位元 `armeabi-v7a`）                  |
| Android          | LineageOS 15.1（Android 8.1，API 27），userdebug，SELinux 為 permissive 模式                                      |
| 回報的韌體       | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                           |
| 螢幕             | 1280×800，8.0 吋（`ro.sf.lcd_density=260`），約 189 ppi                                                           |
| RAM／儲存空間    | 回報的面板為 1.8 GB／7.8 GB                                                                                       |
| Root             | 據回報，應用程式可使用的 `su` 和 ha-paneld 的 root 輔助程式均已啟用                                               |
| 感測器           | 環境光和接近感測器，未針對此裝置校正或設定閾值，尚未確認讀值是否會隨實際環境變化而變動                            |
| LED              | 不支援任何 LED                                                                                                    |
| 關閉螢幕         | `keyevent`：`KEYCODE_SLEEP` 能讓 Android 真正進入休眠。使用 `brightness-zero`（亮度為零）時，螢幕仍會明顯亮著     |
| 喚醒             | 可透過 Home Assistant 或任一音量按鈕喚醒，觸碰螢幕或單獨使用 `KEYCODE_WAKEUP` 均無法喚醒                          |
| 攝影機和麥克風   | Lenovo 規格中有列出，但尚未在此驗證，設定檔也未包含這兩項功能。若有提供**攝影機**和**語音助理**設定，預設均為關閉 |
