---
title: 該買哪款面板
description: 購買壁掛面板前該確認什麼，以及哪些面板能在原廠韌體上執行 Panel Assistant。
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**請挑選採用 ARM 架構、執行 Android 8.0 或更新版本，且能開啟偵錯的壁掛面板。** 有些知名品牌的智慧顯示器已鎖定。

<a id="check-before-you-buy"></a>

## 購買前的檢查清單

1. **用面板的任一名稱到[我的面板有支援嗎？](/zh-hant/install/supported-panels/)查找。** 查看硬體頁面上記錄的測試韌體版本。後續更新可能改變面板允許的操作。
   - 列在「**需由擁有者自行準備 Android**」下的面板，無法在原廠韌體上安裝 Panel Assistant。
2. **確認商品頁標明 Android 8.0 或更新版本，且採用 ARM 架構。**
3. **如果面板不在清單上，請向賣家詢問偵錯功能。** 隨附的韌體能否開啟 USB 偵錯或網路偵錯（ADB）？
   - 光是在「設定」中看得到「開發人員選項」還不夠，廠商仍可能限制偵錯功能。
4. **確認牆面底盒尺寸。** 各國的底盒尺寸不同，有 86 mm、120 mm 等規格。請確認面板背面能裝進你的底盒。
5. **確認供電方式。** 同一型號可能有市電、乙太網路供電（PoE）和低電壓版本。
6. **若會切換負載，請確認繼電器的額定值。** [NSPanel Pro Gen2 86](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/) 標示的電阻性負載額定值是每個繼電器 5 A，總計 10 A。
   - 其他類型的負載可能需要採用較低的上限。繼電器需要面板接上市電才能運作。
7. **依儀表板挑選面板。** 小型方形螢幕適合放幾個控制項，只有 2 GB 的 RAM 會限制高負載儀表板的使用。

面板到手後，請依照[準備面板](/zh-hant/install/prepare-a-panel/)的步驟操作。

<a id="panels-that-run-on-their-own-firmware"></a>

## 可在原廠韌體上執行 Panel Assistant 的面板

以下每款面板都曾執行 Panel Assistant。硬體頁面說明了[支援程度](/zh-hant/hardware/#panels)的分級。

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### 可用原廠韌體完成設定，且已有操作步驟

| 面板                                                                                                                                    | 支援程度       | 購買前先確認                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/zh-hant/hardware/panels/sonoff/nspanel-pro-86p/) 和 [120P](/zh-hant/hardware/panels/sonoff/nspanel-pro-120p/) | 完整支援       | 先試試 eWeLink 手機應用程式中的開發人員模式。如果找不到這個選項，[其他步驟](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)需要電腦和 USB 傳輸線。 |
| [Tuya TPA10](/zh-hant/hardware/panels/tuya/tpa10/)                                                                                      | 完整支援       | 能否使用偵錯功能及採用哪種瀏覽器引擎，都取決於韌體版本。硬體頁面列出使用者回報的版本。                                                                           |
| [Shelly Wall Display X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/)                                                            | 完整支援       | 能否解鎖開發人員模式[取決於韌體](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)。使用 USB 供電時，繼電器不會動作。                  |
| [Meta Portal 10" (2nd gen)](/zh-hant/hardware/panels/meta/portal-10-gen2/)                                                              | 初步支援       | 請閱讀下方關於 Meta Portal 的警告。                                                                                                                              |
| [Smatek S9E](/zh-hant/hardware/panels/smatek/s9e/)                                                                                      | 經社群測試     | 檢查過的兩個組建都會在開機時啟用 5555 連接埠上的網路偵錯。請確認要買哪種供電版本（市電或 PoE/DC）。                                                              |
| [Electron WF2489T](/zh-hant/hardware/panels/electron/wf2489t/)，也以 Apolosign WF2489T 和 ZHICAI SMT1019 販售                           | 經社群測試     | 原廠 V1.0A 可使用 Android 14 的開發人員選項，供應商 V2.0 則在開機時啟用 USB 偵錯和 5555 連接埠上的網路偵錯。兩個組建的 root 權限不同。                           |
| [Sunworld YC-SM55P](/zh-hant/hardware/panels/sunworld/yc-sm55p/)                                                                        | 經社群測試     | 經檢查的 Android 14 組建在開機時就啟用 USB 偵錯和 5555 連接埠上的網路偵錯，但商品頁也提供 Android 11 或 13。購買前請確認版本。                                   |
| [Sonoff NSPanel Pro Gen2 86](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                      | 僅有擁有者回報 | 檢查過的 4.8.0 至 4.9.6 韌體使用相同的 eWeLink 開發人員模式啟用流程。擁有者回報的兩台實機分別使用 4.6.0 和 4.7.0 韌體。                                          |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### 已能執行，但尚未記錄第一步

請詢問賣家如何在面板隨附的韌體上開啟 USB 偵錯，並確認 USB 連接埠能否傳輸資料。

| 面板                                                                                            | 支援程度       | 購買前先確認                                                       |
| ----------------------------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------------ |
| [Electron WF1589T](/zh-hant/hardware/panels/electron/wf1589t/)                                  | 完整支援       | 如何開啟偵錯。後續步驟都有記錄。                                   |
| [Electron SMT156](/zh-hant/hardware/panels/electron/smt156/)                                    | 經社群測試     | 如何開啟偵錯。                                                     |
| [Portworld YC-SM10P](/zh-hant/hardware/panels/portworld/yc-sm10p/)，也以 Sunworld YC-SM10P 販售 | 經社群測試     | 同名產品有兩個版本。回報的是採用 RK3566 並執行 Android 11 的版本。 |
| [Electron SMT97T](/zh-hant/hardware/panels/electron/smt97t/)                                    | 僅有擁有者回報 | 一位擁有者的回報。                                                 |

<a id="think-twice-about-these"></a>

## 購買這些裝置前請三思

- **4 英吋 Tuya 面板。** 外觀完全相同的 Linux 機型無法執行 Android 應用程式。請核對所選商品確實採用 Android 8.1 或更新版本和 PX30，且至少配有 1 GB 記憶體和 8 GB 儲存空間。
  - Android 機型包括 [Tuya T6E](/zh-hant/hardware/panels/tuya/t6e/)、[Smatek S6E](/zh-hant/hardware/panels/smatek/s6e/) 和 Sznaner 86M。這幾款都尚未確認能執行 Panel Assistant。
  - 請避開執行 Linux 的 `TPP01-Z` 和 Smatek `P6EL`（RK3308、256 MB 記憶體、256 MB 儲存空間）。
- **已鎖定的智慧顯示器。** [Aqara Panel Hub S1 Plus](/zh-hant/hardware/panels/aqara/panel-hub-s1-plus/)、執行 Fire OS 的 [Echo Show](/zh-hant/hardware/panels/amazon/echo-show-5-gen2/) 和 [Lenovo ThinkSmart View](/zh-hant/hardware/panels/lenovo/thinksmart-view/) 需要擁有者自行準備 Android。
- **[Meta Portal](/zh-hant/hardware/panels/meta/) 必須保持登入 Meta 帳號。** 每次重新啟動都會關閉偵錯。面板應用程式的「**保持開啟 USB ADB**」設定可以重新開啟 USB 偵錯，但無法重新開啟網路偵錯。
  - Meta 未公布更新後降版的方法，因此若能選擇，請[在設定時拒絕下載更新](/zh-hant/hardware/panels/meta/portal-10-gen2/#enabling-adb)。
- **電子收銀終端（EPOS）。** 外觀看起來可能像壁掛面板，但幾乎可以確定已鎖定，也是最不可能執行 Panel Assistant 的裝置。
- **Android 8 和 9 面板。** 瀏覽器引擎最多只能用到 Chromium 138，這個版本已不再收到安全性修正。Portal 10" (2nd gen) 也使用 Chromium 138，而且只有 Meta 能更新。
- **平板。** 我們不建議把平板裝在牆上。鋰電池長年接著電源，可能帶來火災風險。

<a id="common-worries"></a>

## 常見疑慮

- **儀表板一片空白或顯示「不支援的瀏覽器」。** 通常是系統 WebView 太舊。設定期間，Panel Assistant 可為支援的面板安裝經驗證的 WebView。許多其他機型也可以[自行更新](/zh-hant/hardware/guides/update-the-webview/)。
- **機型不在清單上。** 只要符合[面板需求](/zh-hant/install/supported-panels/#what-a-panel-needs)，仍可執行 Panel Assistant。
- **Root 權限。** 安裝無須 root 權限。部分機型的[少數附加功能](/zh-hant/hardware/guides/root-access/)才需要。
