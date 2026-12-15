---
title: Lenovo ThinkSmart View（LineageOS）
description: 一位貢獻者將 Lenovo ThinkSmart View 刷入 LineageOS 15.1 (Android 8.1)，本頁記錄該裝置的社群設定檔所依據的資料。
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

:::caution
這個社群設定檔僅供手動匯入，依據是 GitHub [#130](https://github.com/panel-assistant/android/issues/130) 中一位貢獻者的診斷報告及有人在場的螢幕測試。資料適用於已刷入 LineageOS 15.1 (Android 8.1) 的 Lenovo ThinkSmart View，不適用於 Lenovo 出廠韌體。專案未在應用程式中隨附此設定檔，也不會自動選用，且尚未驗證。
:::

回報的面板是 Lenovo ThinkSmart View，在 Android 回報的識別值為 `lenovo starview`／`starfire`，使用已取得 root 權限的社群版 LineageOS 15.1 (Android 8.1) 映像檔。授予 <span lang="en">**Modify system settings**</span>（修改系統設定）權限後，Generic 設定檔能調暗螢幕，但由於這個韌體沒有提供 Linux 背光類別裝置，即使 Android 的亮度設為零，螢幕仍明顯亮著。有人在場的測試已確認，`KEYCODE_SLEEP` 能讓 Android 進入完全休眠。

|                |                                                                                                                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 設定檔比對特徵 | 連結指向的 `0.3.0` 草案比對型號 `lenovo starview` 和裝置 `starfire`；設定檔修訂版 `0.4.0`（適用於面板應用程式 1.1.0+）還要求 `ro.lineage.device=starfire`，因此 Lenovo 原廠韌體永遠不會符合 |
| SoC            | Qualcomm Snapdragon 624／MSM8953，8 個 Cortex-A53 核心（使用者空間僅支援 32 位元 `armeabi-v7a`）                                                                                            |
| Android        | LineageOS 15.1（Android 8.1，API 27），userdebug，SELinux 為 permissive 模式                                                                                                                |
| 回報的韌體     | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                     |
| 螢幕           | 1280×800，8.0 吋（`ro.sf.lcd_density=260`），約 189 ppi                                                                                                                                     |
| RAM／儲存空間  | 回報的面板為 1.8 GB／7.8 GB                                                                                                                                                                 |
| Root           | 回報中，應用程式可使用 Android 形式的 `su`，且 ha-paneld 的 root 輔助程式正在運作                                                                                                           |
| 感測器         | 匯出的設定檔草案含 Android 環境光和接近感測器，Lenovo 也在這款產品的規格中列出兩者                                                                                                          |
| LED            | 沒有受支援的面板 RGB LED。診斷報告中的 Linux LED 項目未被宣告為供使用者操作的燈光                                                                                                           |
| 關閉螢幕       | 使用 `keyevent`，已驗證 `KEYCODE_SLEEP` 能讓 Android 真正進入休眠                                                                                                                           |

<a id="screen-and-wake-behaviour"></a>

## 螢幕關閉與喚醒

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) 設定檔把關閉螢幕的方式從 `brightness-zero` 改為 `keyevent`。這樣一來，Home Assistant 的 **螢幕**（**Screen**）控制項會要求 Android 進入休眠，而非將亮度調到韌體仍會發光的最低值。 連結指向的 `0.3.0` 草案比對 `lenovo starview` / `starfire`，沒有 LineageOS 屬性檢查條件；設定檔修訂版 `0.4.0`（適用於面板應用程式 1.1.0+）加入 `ro.lineage.device=starfire`，因此 Lenovo 原廠韌體永遠不會符合。

實機測試確認了面板上的操作結果：觸控無法喚醒休眠中的面板，但任一實體音量按鈕都可以。使用此設定檔後，貢獻者也確認了 Home Assistant 能調暗面板、讓面板完全進入休眠，再將它喚醒（[#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)）。直接下達 `KEYCODE_WAKEUP` 指令無法喚醒使用此韌體的面板，但 ha-paneld 的 keyevent 喚醒方式除了這個指令，還會短暫取得無須特權的 wakelock。

請勿設定 PIN、解鎖圖形或密碼。若面板設有鎖定憑證，keyevent 方式會拒絕讓面板休眠，改為調暗螢幕。壁掛裝置在喚醒後若停在要求輸入憑證的畫面，可能會無法繼續操作。

<a id="sensors-and-other-hardware"></a>

## 感測器與其他硬體

匯出的裝置設定檔草案記錄了 Android 環境光和接近感測器，Lenovo 的產品規格也列出這兩種感測器。因此，設定檔採用一般的 Android 感測器驅動程式，未設裝置專用的閾值或校正。啟用後，請確認這兩項讀值會隨實際環境變化而變動。

Lenovo 的 ThinkSmart View 配置規格列有攝影機和麥克風，但在此社群韌體上尚未證實能擷取影像或音訊。這一版仍停用兩者。診斷報告中的 GPIO 與 Linux LED 名稱也未使用，因為尚未確認有受支援的方式能讓使用者控制 LED。

<a id="first-activation"></a>

## 首次啟用

請依照[社群設定檔目錄的步驟](/zh-hant/reference/profiles/community/)，匯入 [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (連結指向的 `0.3.0` 草案缺少 `ro.lineage.device=starfire` 檢查條件，該條件在適用於面板應用程式 1.1.0+ 的設定檔修訂版 `0.4.0` 中加入)，在有人位於面板前方時驗證並啟用。重新啟動後：

1. 確認目前使用的設定檔為 `Unofficial Lenovo ThinkSmart View (LineageOS)`，且面板沒有退回使用 Generic。
2. 在 Home Assistant 關閉 **螢幕**（**Screen**），確認 Android 完全進入休眠。
3. 在 Home Assistant 開啟 **螢幕**（**Screen**），確認面板回到儀表板且不會出現鎖定畫面。如果失敗，請使用實體音量按鈕恢復操作。
4. 確認只觸碰螢幕無法喚醒面板，與原本的實機測試結果一致。
5. 確認環境光和接近感測讀值會隨實際環境變化而變動。
6. 請趁仍有人在面板旁，依社群設定檔目錄的步驟測試復原方式，再讓面板在無人看管的情況下使用此設定檔。

貢獻者的回報只涵蓋所回報韌體上的步驟 2 和 3，這項測試紀錄列於 `tested_firmware` 欄位。
