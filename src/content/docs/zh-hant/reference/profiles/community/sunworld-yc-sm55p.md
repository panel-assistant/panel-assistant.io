---
title: Sunworld YC-SM55P
description: 社群設定檔的證據說明，涵蓋一位貢獻者採用 Portworld P76S01 主機板的 5.5 吋 Sunworld YC-SM55P。
sourceCommit: 9ed23605515042202889b6c00a0373444df17a42
---

:::caution
這是僅供匯入的社群設定檔，根據一位貢獻者的診斷回報，以及透過 GitHub [#129](https://github.com/panel-assistant/android/issues/129) 提供的廠商韌體映像檔建立。它並未內建、不會自動選用，也未經專案驗證。
:::

回報的面板以 5.5 吋 Sunworld YC-SM55P 名義銷售，使用 Portworld YC-P76S01 主機板。它在 Rockchip RK3576S 上執行 Android 14，擁有者已用 Magisk 取得 root。提交的廠商映像檔確認了主機板、螢幕、觸控與按鍵硬體，並非只依賴執行中的 Android 系統。 同一 P76S01 主機板系列也用於 8 英吋 **YC-SM08P**（`P76S01-…-SM08P-…`，也以 Wiren Board 「Wall panel 8 inches Portworld」、ALLNET 「Touch Display Tablet 8 Zoll」及 herry-24 「Android Panel 8 Zoll POR-Serie」銷售）。它們採用相同的 `rk3576s_u` 建置識別資訊、純 64 位元 `arm64-v8a` 使用者空間、只允許 `com.google.android.webview` 的 WebView 允許清單，以及低電平有效的 `/sys/ex_ctl/human` 人體移動輸入。

| 項目           | 資料                                                                                                                                |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 設定檔指紋     | 型號 `rk3576s_u`、裝置 `rk3576s_u`、產品版本 `1.0.0`（在 Panel Assistant 1.1 中，內建的 `sunworld-p76s01` 設定檔會比對 `P76S01-*`） |
| 型號           | 5.5 英吋 `YC-SM55P`（`P76S01-…-55P-…`）和 8 英吋 `YC-SM08P`（`P76S01-…-SM08P-…`）                                                   |
| SoC            | Rockchip RK3576S，四個 Cortex-A72 加四個 Cortex-A53 核心                                                                            |
| Android        | Android 14（API 34），userdebug                                                                                                     |
| 回報韌體       | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                   |
| 受檢廠商映像檔 | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                       |
| 螢幕           | 720×1280、5.5 吋；回報的面板邏輯密度為 240 dpi                                                                                      |
| RAM／儲存空間  | 回報的面板為 3.8 GB／62.5 GB                                                                                                        |
| Root           | 擁有者自行安裝 Magisk；回報中有可供應用程式存取的 Android 風格 `su`，以及運作中的 ha-paneld root 輔助程式                           |
| 觸控／按鍵     | CHSC 電容式觸控與標準 Android 音量鍵                                                                                                |
| 人體移動輸入   | `/sys/ex_ctl/human`（低電平有效：`"0"` = 檢測到移動，`"1"` = 無移動；原始輸出含末尾的 `\n\0`，須移除 NUL 位元組和 ASCII 空白）      |
| LED            | 沒有面板 RGB LED。韌體的 eMMC 活動 LED 並非供使用者使用的面板燈，因此不作處理                                                       |
| 關閉螢幕       | `brightness-zero`；已確認 PWM 背光，但尚未測試真正的面板電源控制途徑                                                                |

<span id="why-it-is-import-only"></span>

## 為何僅供匯入

韌體將自己識別為 `rk3576s_u`，產品版本為 `1.0.0`。這些是通用 Rockchip 組建值，並非獨特的零售產品指紋，因此若內建此設定檔，可能會在其他 P76S01 面板上被選用。手動匯入可讓能確認眼前產品的擁有者自行決定。 預計在 Panel Assistant 1.1 中內建的 `sunworld-p76s01` 設定檔透過主機板特有的 `P76S01-` 建置顯示前綴匹配 `YC-SM55P` 和 `YC-SM08P`。

設定檔刻意不宣告實體顯示密度。零售商品頁提供 5.5 吋對角線尺寸，但韌體中的面板尺寸似乎是通用主機板資料，而非成品的可靠量測值。

<span id="hardware-still-to-confirm"></span>

## 仍待確認的硬體

廠商映像檔包含 AHT20 溫濕度、EM3071x 光線與接近感測，以及 GC2145 相機的裝置樹項目。執行中的 I2C 匯流排也出現相符項目，但裝置樹節點不能證明元件已安裝、已提供給 Android，或可供 ha-paneld 使用。回報者表示成品沒有相機或接近感測器，因此此草稿不宣告任何這類選用裝置。

韌體也包含 Portworld 的 `com.portworld.humansensor`（`BodyInductionService`）工具。它每 2 秒輪詢 `/sys/ex_ctl/human`；當 `persist.sys.humansensor.switch=true` 時，會在探測不到移動 30 秒後使螢幕休眠。已在 `YC-SM08P` 實機上確認，`/sys/ex_ctl/human` 返回低電平有效的 `"0\n\0"`（檢測到移動）或 `"1\n\0"`（無移動），末尾包含 NUL 位元組（`0x00`）。在 Panel Assistant 1.1 中，面板應用程式會把這個位元組與結尾的 ASCII 空白一併移除。由 Panel Assistant 管理螢幕休眠和喚醒時，請保持 `persist.sys.humansensor.switch=false` 或停用 `com.portworld.humansensor`。

<span id="first-activation"></span>

## 首次啟用

請依已安裝版本適用的[社群目錄程序](/zh-hant/reference/profiles/community/)，檢查並試用 [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml)。請安排一位能看見並觸碰面板的人在現場。面板應用程式恢復後：

1. 確認執行中的設定檔是您試用修訂的 `Unofficial Sunworld YC-SM55P (P76S01)`。確認應用程式沒有還原先前的設定檔。
2. 分別從面板介面與 Home Assistant 檢查亮度、關閉螢幕與觸控喚醒。
3. 檢查音量鍵、音訊播放，以及零售實機若有配備的麥克風。
4. 記錄環境光、接近、溫度、濕度或相機資料是否實際可用。I2C 匯流排上的裝置項目，不能證明元件已安裝。
5. 在現場人員尚未離開前，先驗證並測試復原，再無人看管地依賴此設定檔。在已發布的面板應用程式 1.0 中，若**設定檔**分頁提供**回復**，請使用它。在搭配相容面板應用程式的 Panel Assistant 1.1 開發組建中，請於**面板工具**選擇測試面板，並檢查**復原**。中央指派或預設設定檔原則，可能覆寫或阻止復原。

只有在該組建上測試確切修訂並記錄結果後，才可將韌體組建加入 `tested_firmware`。只有實機測試確認選用裝置已安裝且可用時，才可宣告它。
