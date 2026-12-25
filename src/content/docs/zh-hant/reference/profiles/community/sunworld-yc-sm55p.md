---
title: Sunworld YC-SM55P
description: 如何為採用 Portworld P76S01 主機板的 5.5 吋 Sunworld YC-SM55P 選擇設定檔，以及哪些事項仍待確認。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

在面板上開啟**設定 → 關於平板電腦**，查看**版本號碼**。如果以 `P76S01-` 開頭，面板應用程式 1.0.10 或更新版本就能辨識面板，無須匯入設定檔。內建的 `sunworld-p76s01` 設定檔適用於 YC-SM55P 和 8 吋 YC-SM08P。

下方的社群設定檔須手動匯入，尚未經專案驗證。此設定檔是根據一位擁有者的回報，以及 GitHub [#129](https://github.com/panel-assistant/android/issues/129) 提供的廠商韌體映像檔建立。

<a id="try-the-community-profile"></a>

## 試用社群設定檔

請先試用內建設定檔。匯入前，請確認您的面板是 5.5 吋 YC-SM55P。其他 P76S01 面板也可能符合此社群設定檔的比對條件。

1. 下載適用於您所用版本的檔案：
   - 面板應用程式 1.1：[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml)。
   - 面板應用程式 1.0：[修訂版 `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml)。
2. 確保現場有人能看見並觸碰面板，再依照[試用社群設定檔的步驟](/zh-hant/reference/profiles/community/#trying-a-community-profile-safely)操作。
3. 面板應用程式恢復執行後，確認使用中的設定檔是 `Unofficial Sunworld YC-SM55P (P76S01)`，且修訂版與您試用的版本相符。
4. 分別從面板與 Home Assistant 檢查亮度、關閉螢幕與觸控喚醒功能。
5. 檢查音量鍵、音訊及面板配備的任何麥克風。
6. 在面板無人看管前，先測試能否回復到先前的設定檔。
   - 面板應用程式 1.0：若**設定檔**分頁提供**回復**，請使用此功能。
   - Panel Assistant 1.1 搭配 1.1 版面板應用程式：在**您的面板**下找到該面板，選擇**自動**或先前使用的設定檔。

<a id="motion-sensor"></a>

## 移動感測器

在 Panel Assistant 1.1 中，內建設定檔會讀取移動感測器的訊號，社群設定檔則不會。即時讀值來自一台 YC-SM08P。

如要選擇螢幕何時休眠，請參閱[螢幕休眠](/zh-hant/manage/adaptive-proximity/#screen-sleep)。

Portworld 的 `com.portworld.humansensor` 應用程式也能控制螢幕。當 `persist.sys.humansensor.switch=true` 時，應用程式會在偵測不到移動 30 秒後讓螢幕休眠。由 Panel Assistant 控制螢幕時，請將該屬性維持為 `false`，或停用此應用程式。

<a id="hardware-not-confirmed"></a>

## 尚未確認的硬體

擁有者表示面板沒有相機或接近感測器。廠商韌體列出以下零件，但尚未確認面板是否配備這些零件，社群設定檔也未包含這些零件：

- AHT20 溫濕度感測器
- EM3071x 光線與接近感測器
- GC2145 相機

<a id="panel-facts"></a>

## 面板資訊

|                         |                                                                                                                                  |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 社群設定檔比對條件      | 型號 `rk3576s_u`、裝置 `rk3576s_u`、產品版本 `1.0.0`                                                                             |
| 主機板                  | Portworld YC-P76S01                                                                                                              |
| 機型                    | 5.5 吋 `YC-SM55P`（`P76S01-…-55P-…`）和 8 吋 `YC-SM08P`（`P76S01-…-SM08P-…`）                                                    |
| YC-SM08P 的其他銷售名稱 | Wiren Board「Wall panel 8 inches Portworld」、ALLNET「Touch Display Tablet 8 Zoll」及 herry-24「Android Panel 8 Zoll POR-Serie」 |
| SoC                     | Rockchip RK3576S，四個 Cortex-A72 加四個 Cortex-A53 核心                                                                         |
| Android                 | Android 14（API 34），userdebug，僅支援 `arm64-v8a`                                                                              |
| WebView                 | 僅支援 `com.google.android.webview`                                                                                              |
| 回報韌體                | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                |
| 受檢廠商映像檔          | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                    |
| 螢幕                    | 720×1280、5.5 吋，回報的面板邏輯密度為 240 dpi                                                                                   |
| RAM／儲存空間           | 回報的面板為 3.8 GB／62.5 GB                                                                                                     |
| Root                    | 擁有者自行安裝 Magisk，回報時可供應用程式存取的 `su` 和 ha-paneld root 輔助程式均已啟用                                          |
| 觸控／按鍵              | CHSC 電容式觸控與標準 Android 音量鍵                                                                                             |
| 移動感測器輸入          | `/sys/ex_ctl/human`：`"0"` = 偵測到移動，`"1"` = 無移動。原始讀值以 `\n\0` 結尾，須移除這兩個字元                                |
| LED                     | 面板沒有 RGB LED                                                                                                                 |
| 關閉螢幕                | 社群設定檔：`brightness-zero`。已確認使用 PWM 背光，尚未測試關閉面板電源                                                         |

如要回報測試結果，請依照[應記錄的事項](/zh-hant/reference/profiles/testing/#what-to-record)操作。
