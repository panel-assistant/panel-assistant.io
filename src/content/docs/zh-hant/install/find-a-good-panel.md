---
title: 尋找合適的面板
description: 還沒有壁掛面板？這份選購指南說明為什麼較不知名的廠牌所推出的面板往往比知名品牌的智慧顯示器更值得買、哪些疑慮確有其事，以及付款前該確認什麼。
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**日常用起來最省心的面板，往往出自你沒聽過的廠牌。** 商品頁的資訊不多，同一款面板會以好幾個品牌販售，通常也沒有附文件。不過，這類面板是為壁掛設計的，往往執行一般版本的 Android，並保留偵錯存取權限，讓 Panel Assistant 得以安裝。

知名品牌的智慧顯示器剛好相反。硬體做工好，軟體則設計成讓裝置留在自家生態系內。有些機型符合特定條件才會開放存取，有些用原廠韌體就完全無法執行 Panel Assistant。

<a id="two-kinds-of-panel"></a>

## 兩種面板

|            | 較不知名的廠牌所推出的面板                                                                                                                                              | 知名品牌的智慧顯示器                                                                                                                                                                                                                                                                  |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 購買前     | 可參考的資訊不多。我們在[硬體頁面](/zh-hant/hardware/)記錄已知面板的內部硬體，以及販售時使用的[其他名稱](/zh-hant/install/supported-panels/#面板支援情況與使用者回報)。 | 原廠資料和評測都很多。                                                                                                                                                                                                                                                                |
| 安裝       | [選擇面板](/zh-hant/install/supported-panels/)列出的面板，多半能在原廠韌體上安裝 Panel Assistant。                                                                      | [Aqara Panel Hub S1 Plus](/zh-hant/hardware/panels/aqara/panel-hub-s1-plus/)、執行 Fire OS 的 [Echo Show](/zh-hant/hardware/panels/amazon/echo-show-5-gen2/) 和 [Lenovo ThinkSmart View](/zh-hant/hardware/panels/lenovo/thinksmart-view/) 出廠時已鎖定，需要擁有者自行準備 Android。 |
| 使用條件   | 裝好後沒有原廠附加的條件。                                                                                                                                              | [Meta Portal](/zh-hant/hardware/panels/meta/) 可以安裝 Panel Assistant，但必須保持登入 Meta 帳號，且每次重新啟動都會失去偵錯連線。                                                                                                                                                    |
| 設計用途   | 裝在牆上的底盒，部分機型有繼電器、LED、按鈕和環境感測器。                                                                                                               | 放在桌上，使用原廠助理和進行視訊通話。                                                                                                                                                                                                                                                |
| 瀏覽器引擎 | 買來時往往是舊版本。許多機型[可以更新](/zh-hant/hardware/guides/update-the-webview/)。                                                                                  | 由原廠決定。Portal 10 吋（第 2 代）使用 Chromium 138，這個版本已不再收到安全性修正。                                                                                                                                                                                                  |
| 購買管道   | 可向電商平台的賣家購買新品。                                                                                                                                            | 往往只能買二手。Meta 已於 2022 年停止販售 Portal。                                                                                                                                                                                                                                    |

<a id="panels-that-run-on-their-own-firmware"></a>

## 可在原廠韌體上執行的面板

以下每款面板都曾在原廠韌體上執行 Panel Assistant。分組依據是硬體頁面是否已記錄第一步，也就是開啟偵錯。支援程度沿用[硬體頁面](/zh-hant/hardware/#panels)的分級。

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### 可用原廠韌體完成設定，且已有操作步驟

| 面板                                                                                                                                    | 支援程度       | 購買前先確認                                                                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/zh-hant/hardware/panels/sonoff/nspanel-pro-86p/) 和 [120P](/zh-hant/hardware/panels/sonoff/nspanel-pro-120p/) | 完整支援       | 1.4 版起，韌體已從設定中移除開發人員模式。[版本對照表](/zh-hant/hardware/panels/sonoff/#firmware-quirks-by-version)說明各版本允許的操作。          |
| [Tuya TPA10](/zh-hant/hardware/panels/tuya/tpa10/)                                                                                      | 完整支援       | 偵錯存取和瀏覽器引擎都取決於韌體版本。硬體頁面列出擁有者回報的版本。                                                                               |
| [Shelly Wall Display X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/)                                                            | 完整支援       | 能否解鎖開發人員模式[取決於韌體](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)。                                     |
| [Meta Portal 10 吋（第 2 代）](/zh-hant/hardware/panels/meta/portal-10-gen2/)                                                           | 初步支援       | 必須保持登入 Meta 帳號，且每次重新啟動後都得再次開啟偵錯。請閱讀[購買前須知](/zh-hant/hardware/panels/meta/portal-10-gen2/#before-you-buy)。       |
| [Smatek S9E](/zh-hant/hardware/panels/smatek/s9e/)                                                                                      | 經社群測試     | 檢查過的兩個組建都會在開機時啟用 5555 連接埠上的網路偵錯。請確認要買哪種供電版本（市電或 PoE/DC）。                                                |
| [Electron WF2489T](/zh-hant/hardware/panels/electron/wf2489t/)，也以 Apolosign WF2489T 和 ZHICAI SMT1019 販售                           | 經社群測試     | 原廠 V1.0A 可使用 Android 14 的標準開發人員選項，供應商 V2.0 則在開機時啟用 USB 偵錯和 5555 連接埠上的網路偵錯。原廠與供應商組建的 root 權限不同。 |
| [Sunworld YC-SM55P](/zh-hant/hardware/panels/sunworld/yc-sm55p/)                                                                        | 經社群測試     | 經檢查的 Android 14 組建在開機時就啟用 USB 偵錯和 5555 連接埠上的網路偵錯，但商品頁也提供 Android 11 或 13。購買前請確認版本。                     |
| [Sonoff NSPanel Pro Gen2 86](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                      | 僅有擁有者回報 | 檢查過的 4.8.0 至 4.9.6 韌體使用相同的 eWeLink 開發人員模式啟用流程。實機回報仍只來自兩台裝置，韌體分別為 4.6.0 和 4.7.0。                         |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### 已能執行，但尚未記錄第一步

請詢問賣家如何在面板隨附的韌體上開啟 USB 偵錯，並確認 USB 連接埠可以傳輸資料。

| 面板                                                                                            | 支援程度       | 購買前先確認                                                       |
| ----------------------------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------------ |
| [Electron WF1589T](/zh-hant/hardware/panels/electron/wf1589t/)                                  | 完整支援       | 如何開啟偵錯。後續步驟都有記錄。                                   |
| [Electron SMT156](/zh-hant/hardware/panels/electron/smt156/)                                    | 經社群測試     | 如何開啟偵錯。                                                     |
| [Portworld YC-SM10P](/zh-hant/hardware/panels/portworld/yc-sm10p/)，也以 Sunworld YC-SM10P 販售 | 經社群測試     | 同名產品有兩個版本。回報的是採用 RK3566 並執行 Android 11 的版本。 |
| [Electron SMT97T](/zh-hant/hardware/panels/electron/smt97t/)                                    | 僅有擁有者回報 | 一位擁有者的回報。                                                 |

<a id="where-you-live"></a>

## 因地區而異的三件事

以下三點會隨你住的地方而異。

- **牆面底盒。** 各國的底盒尺寸不同。[Sonoff NSPanel Pro](/zh-hant/hardware/panels/sonoff/) 有 86P 和 120P 兩款，分別以 86 mm 和 120 mm 底盒命名。[NSPanel Pro Gen2 86](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/) 則專為歐盟的 86 mm 底盒設計。確認面板背面能裝進你的底盒。
- **供電和繼電器。** 同一型號可能有市電、乙太網路供電或低電壓版本。[Smatek S9E](/zh-hant/hardware/panels/smatek/s9e/) 有 AC 100–240 V 版，S9PE-NZ 則使用 PoE 或 DC 9–24 V。請依要切換的負載確認繼電器額定值。NSPanel Pro Gen2 86 標示的電阻性負載額定值是每個繼電器 5 A，總計 10 A。其他類型的負載可能需要採用較低的上限。繼電器需要面板接上市電才能運作。[Shelly Wall Display X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/) 使用 USB 供電時，繼電器不會動作。
- **商品頁上的名稱。** [Aqara Panel Hub S1 Plus](/zh-hant/hardware/panels/aqara/panel-hub-s1-plus/) 在歐洲、美國、澳洲和韓國使用同一個型號識別碼，在中國則使用另一個。[Tuya T6E](/zh-hant/hardware/panels/tuya/t6e/) 也以 Smatek、Zemismart、Avatto 和 MOES 的品牌販售。[選擇面板](/zh-hant/install/supported-panels/)列出我們知道的所有名稱，同一硬體的各種名稱都會連到同一頁。

<a id="what-about-a-tablet"></a>

## 可以用平板嗎？

我們仍不建議把平板裝在牆上。你得拉一條電源線過去，而且線不容易藏好。電池會長年接著電源，而鋰電池可能帶來火災風險。舊平板看起來便宜，但往往已停止收到安全性更新，執行現代的儀表板也很吃力。壁掛面板能裝進牆面底盒，直接從牆內取電，沒有需要充電的電池，外觀看起來也俐落。

<a id="the-fears-honestly"></a>

## 哪些顧慮有道理？

多數糟糕的使用經驗都可以歸結為幾個問題。有些確實存在，多數則已經有解法。

<a id="real-so-check-before-you-buy"></a>

### 確實存在的問題，購買前先確認

- **銷售點終端看起來很合適，卻是最不看好的選擇。** 電子收銀或接單終端（EPOS）看起來可能像漂亮的壁掛面板，但在買得到的 Android 裝置中，它們幾乎肯定是限制最多的，也是最不可能執行 Panel Assistant 的。
- **有些面板出廠時就已鎖定。** 少數面板出廠時停用偵錯，也沒有開啟偵錯的設定。這些面板列在「選擇面板」的 [需由擁有者自行準備 Android](/zh-hant/install/supported-panels/) 區段，需要擁有者自行準備 Android。Panel Assistant 無法裝在隨附的韌體上。為其他用途設計的裝置最有可能已鎖定，例如會議室用的 [Lenovo ThinkSmart View](/zh-hant/hardware/panels/lenovo/thinksmart-view/)。
- **能否存取取決於韌體。** [部分 Sonoff NSPanel Pro 韌體](/zh-hant/hardware/panels/sonoff/)會隱藏偵錯開關。Shelly Wall Display X2i 也要看[韌體是否允許解鎖](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)。各硬體頁面都會記錄實際查驗的韌體。
- **原廠之後可能改變限制。** 更新可能改變面板允許的操作。NSPanel Pro 頁面保留[各韌體版本的記錄](/zh-hant/hardware/panels/sonoff/#firmware-quirks-by-version)。Meta 未公布 Portal 更新後降版的方法，因此 [Portal 的硬體頁面](/zh-hant/hardware/panels/meta/portal-10-gen2/#before-you-buy)建議在設定時拒絕下載更新。
- **有些瀏覽器引擎無法更新。** 只有 Meta 能更新 Portal 10 吋（第 2 代）的引擎。Meta 最近一次在 2026 年 11 月將它更新至 Chromium 138。Android 8 和 9 的面板最多只能用到 Chromium 138，這個版本已不再收到安全性修正。較新的 Android 版本有更多升級空間。
- **小型面板受限於記憶體。** 只有 2 GB 的 RAM，會限制高負載儀表板的使用。[效能比較](/zh-hant/hardware/#performance-comparison)並列入門、中階和高階面板各一款。

- **有些外觀相同的 4 英吋 Tuya 面板執行的是 Linux，並非 Android。** 電商平台上的「4 英吋 Tuya 智慧控制面板」既有 Android 8.1 Rockchip PX30 型號（如 [Tuya T6E](/zh-hant/hardware/panels/tuya/t6e/)、[Smatek S6E](/zh-hant/hardware/panels/smatek/s6e/) 和 Sznaner 86M、FX、F7，配有 1–2 GB 記憶體和 8 GB eMMC），也有外觀完全相同的 `TPP01-Z` 和 Smatek `P6EL` Linux 批次，採用 Rockchip RK3308、256 MB 記憶體、256 MB SPI NAND 和 Linux 5.10。只有 Android 8.1 PX30 面板能執行 Panel Assistant。RK3308 Linux `TPP01-Z` 無法執行 Android 應用。下單前，請核對所選商品確實使用 Android 8.1 和 PX30，且至少配有 1 GB 記憶體和 8 GB 儲存空間。

<a id="mostly-solved"></a>

### 大致已有解法

- **「儀表板一片空白」或「不支援的瀏覽器」。** 通常是系統 WebView 太舊。設定期間，Panel Assistant 可為支援的面板安裝經驗證的 WebView。其他情況請參閱[更新系統 WebView](/zh-hant/hardware/guides/update-the-webview/)。
- **「我的機型沒列在任何清單上。」** 就算機型不在清單上，只要符合[面板需求](/zh-hant/install/supported-panels/#面板需求)，仍可執行 Panel Assistant。面板需要採用 ARM 架構、執行 Android 8.0 或更新版本，並允許偵錯存取。Generic 設定檔提供儀表板、亮度調整、關閉螢幕、音訊和標準感測器功能。
- **「沒人寫這些面板的資料。」** [硬體頁面](/zh-hant/hardware/)列出各面板的內部硬體、資訊來源，以及販售時使用的所有名稱。
- **「我得先取得 root 權限。」** 安裝需要透過 USB 或網路存取 Android 偵錯功能，無須 root。只有部分機型的少數附加功能需要 root，各硬體頁面都有說明。
- **「面板需要固定的網路位址。」** 無須固定。面板的位址變更後，Panel Assistant 仍能找到它。

<a id="check-before-you-buy"></a>

## 購買前的檢查清單

1. **ARM 架構，Android 8.0 或更新版本。** 商品頁通常會標明 Android 版本。 對於 4 英吋 Tuya 面板（`T6E`、`S6E`、`86M`），還要確認有 PX30、1–2 GB 記憶體和 8 GB 儲存空間，以免買到外觀相同的非 Android RK3308 Linux `TPP01-Z`。
2. **用面板的任一名稱到[選擇面板](/zh-hant/install/supported-panels/)查找。** 找到後請閱讀硬體頁面，確認驗證時使用的韌體。如果面板列在需要擁有者自行準備 Android 的分組，就無法在原廠韌體上安裝 Panel Assistant。
3. **如果機型沒有列出，** 請詢問賣家能否在隨附韌體上開啟 USB 偵錯或網路偵錯（ADB）。光是在「設定」中看得到「開發人員選項」還不夠，因為廠商可能限制安裝程式使用的偵錯連線。
4. **確認安裝尺寸和供電方式。** 檢查底盒尺寸，以及使用市電、PoE 還是直流電。若會切換負載，也要確認繼電器的額定值。
5. **依儀表板挑選面板。** 小型方形螢幕適合放幾個控制項，RAM 較多的 10 吋螢幕適合完整的儀表板。
6. **打算買知名品牌的二手顯示器？** 先閱讀硬體頁面，確認原廠的條件。例如，Meta Portal 必須保持登入 Meta 帳號。

面板到手後，[準備面板](/zh-hant/install/prepare-a-panel/)會帶你完成新增面板前的兩項檢查。
