---
title: Sonoff NSPanel Pro
description: 初代 Sonoff NSPanel Pro 86P 與 120P 的硬體資訊。這兩款面板採用 Rockchip PX30，內建 Zigbee 無線電。
vendor: Sonoff
panelIndex: true
sidebar:
  label: 概覽
  order: 0
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

初代 NSPanel Pro 有兩款硬體不同的面板，分別是 **[86P](/zh-hant/hardware/panels/sonoff/nspanel-pro-86p/)** 和 **[120P](/zh-hant/hardware/panels/sonoff/nspanel-pro-120p/)**，名稱來自歐規 86 mm 與 120 mm 壁盒。兩款面板皆內建 **Zigbee 3.0 協調器**，沒有 NFC 或紅外線，CPU 在完整支援的面板中功耗最低。本頁的資訊大多同時適用於兩款面板，包括取得 root 的流程、WebView、LED、感測器與 Zigbee 閘道器。各型號頁面收錄各自的規格與少數差異。本頁主要根據一台 **86P** 實機的逆向分析撰寫（Android 8.1，已取得 root，使用 toolbox `su`），另有以 120P 實機驗證之處會個別註明。

**[NSPanel Pro Gen2 86](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/)** 是同平台、同韌體系列的雙繼電器型號（RK3326-**S**、雙繼電器、EFR32**MG24**）。它執行 Android 11，初代則使用 Android 8.1。從面板應用程式 1.0.5 起，NSPanel Pro Gen2 有專用設定檔，可切換兩個繼電器。感謝使用者 fxsml 提供兩台裝置的硬體資訊。

<a id="also-sold-as"></a>

## 其他名稱

Sonoff NSPanel Pro 86、NSPanel Pro 120、NSPanel Pro 86P、NSPanel Pro 120P、NSPanel120P、NSPanel Pro Gen1、px30_evb、SN_3326S、SN-RKPX30-NSP-01、nspanel-pro、nspanel-pro-ver120。[NSPanel Pro Gen2 86](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/) 有自己的頁面。Tuya S6E 與 T6E 電路板是不同的硬體，請勿混淆。

:::tip
面板出廠時採用 **`userdebug` 建置版本，adb 不需密碼**，因此可以直接執行 `adb root`。**目前未確認 LED 的控制方式**，尚未找到可控制的 RGB 節點。應用程式可**直接讀取光線與接近感測器**。內建的 **EFR32 Zigbee 無線電**透過本機代理伺服器管理，無需重新刷寫。從 Home Assistant 啟動安裝或更新面板應用程式時，可以安裝經過驗證的 WebView。請參閱 [WebView：請先更新](#webview-update-this-first)。
:::

|          |                                                                                                                                   |
| -------- | --------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **PX30 / rk3326**                                                                                                        |
| CPU      | 4 核 **Cortex-A35**，最高 **1.512 GHz**（閒置時為 408 MHz）                                                                       |
| GPU      | **Mali-G31**（實機確認）                                                                                                          |
| 螢幕     | **480×480 正方形**（1:1），約 4 吋、160 dpi（mdpi，與約 170 ppi 的實體像素密度相近）、60 Hz，顯示區域為 **480×480 dp**            |
| RAM      | **2 GB**（約 1960 MB 可用）                                                                                                       |
| 儲存空間 | eMMC，`/data` 約 3.5 GB                                                                                                           |
| Android  | 8.1（API 27）                                                                                                                     |
| ABI      | arm64-v8a                                                                                                                         |
| 無線通訊 | **Zigbee 3.0**（透過 UART `ttyS5` 連接的 Silicon Labs EFR32 協調器，見下文）、Wi-Fi、藍牙。沒有 NFC、紅外線、乙太網路或行動網路。 |

:::note
Cortex-A35 是能效核心，每個時脈週期的處理能力明顯低於 A55（TPA10）或 A72（WF1589T）。搭配 2 GB RAM，NSPanel Pro 在完整支援的面板中屬於**入門效能**，請參閱[效能比較](/zh-hant/hardware/#performance-comparison)。
:::

:::tip
要為沒有按鈕的面板更換韌體嗎？請先閱讀[韌體備份與還原](/zh-hant/hardware/guides/firmware-backup-and-restore/)。NSPanel Pro 使用 [seaky 針對各型號提供的工具](/zh-hant/hardware/guides/firmware-backup-and-restore/#per-panel-notes)，無需使用 `rkdeveloptool`。
:::

<a id="variants-86p-and-120p"></a>

## 型號差異：86P 與 120P

上方規格表和本頁多數資訊取自 **86P**，而 **120P** 採用不同的電路板。各型號的規格表和照片請參閱 [86P](/zh-hant/hardware/panels/sonoff/nspanel-pro-86p/) 與 [120P](/zh-hant/hardware/panels/sonoff/nspanel-pro-120p/) 頁面。

|                      | NSPanel Pro **86P**                                                                                                                             | NSPanel Pro **120P**                                                                                    |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| SoC                  | Rockchip **PX30**                                                                                                                               | Rockchip **RK3326-S**（同屬 PX30/RK3326 系列，`ro.board.platform=rk3326`，裝置樹為 `rockchip,px30`）    |
| 螢幕                 | **480×480** 正方形，約 160 dpi，僅支援直向                                                                                                      | **750×1334** 直向，**240 dpi**（覆寫為 250），支援橫向。比 86P 約窄 1 cm，長度也較長                    |
| 建置識別碼           | 兩者都回報 `ro.product.model/device/name = px30_evb`，這是 Rockchip 共用的電路板名稱，_無法_可靠地區分兩個型號                                  | 同 86P                                                                                                  |
| `ro.product.version` | 格式為 `NSPanel86P_x.y.z` 或 `s6_android_x.y.z`                                                                                                 | `NSPanel120P_x.y.z`（OTA 管道為 `nspanel-pro-ver120`，完整 ROM 為 `SN_3326S_750X1334_…`）               |
| OTA 形式             | 到 **4.0.12** 為止提供完整 ROM，之後收錄的發行版本以差異套件或僅更新應用程式的套件提供（見[韌體頁面](/zh-hant/hardware/firmware/nspanel-pro/)） | 同 86P                                                                                                  |
| 接近感測韌體         | **4.0.12 恢復多階讀值**                                                                                                                         | 4.x **仍只有兩態讀值**（各型號使用不同的核心，見[感測器](#sensors-light-and-proximity-are-app-direct)） |

兩者皆採用 EFR32 Zigbee 無線電、Android 8.1（AOSP）和 arm64-v8a，以下取得 root 和復原的說明也都適用。在 120P 實機（韌體 `NSPanel120P_3.7.1`）已確認 `wm size` 為 750×1334，密度為 240，`ro.board.platform=rk3326`。

:::note
<span lang="en">This page does not recommend a firmware version in prose;</span> 請以網站產生的[韌體索引](/zh-hant/hardware/firmware/)為準。刷寫程序已在實機上驗證至 **4.4.0**。索引中後續版本僅經 CDN 查證，未在實機上刷寫。截至 2026-08-14，[Sonoff 的公開變更記錄](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq)記錄到 **4.6.0**。4.6.2 和 4.8.0 僅在探查 CDN 時找到，4.7.0 則僅見於 [eWeLink 使用者意見討論串](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789)。該討論串並非發行公告。**4.5.3** 在 120P 上是 ROM 差異套件，在 86P 上則只更新應用程式，而 **4.6.2** 在兩個管道上都只更新應用程式，沒有 ROM 差異套件，因此升級有時需要經過中間版本。索引中沒有列出的建置版本，是探查時未找到的版本。CDN 無法列出檔案清單，因此未找到的版本仍可能存在。

**社群回報 4.5.1 和 4.5.2 會反覆重新啟動**，兩款型號都有人回報約每 10 到 60 分鐘發生一次。4.7.0 的意見討論串有人回報更新後子裝置連線出現問題，部分案例重新啟動後恢復，另有案例的問題持續存在。這些問題尚未重現或量化，請將其視為未驗證的使用者回報。若要將較新的版本部署到多台面板，請先在一台面板上驗證。**4.0.12** 仍是適合鎖定的保守完整 ROM 版本。
:::

<a id="firmware-quirks-by-version"></a>

### 各韌體版本的特性

以下按 eWeLink 韌體版本從舊到新列出行為變更。`ro.product.version` 是**內部**識別碼（86P 為 `NSPanel86P_x.y.z` 或 `s6_android_x.y.z`，120P 為 `NSPanel120P_x.y.z`），與 eWeLink 應用程式顯示的行銷或 OTA 版本號（4.0.12、4.5.x）不同。偵測及任何依版本判斷的邏輯都必須讀取 `ro.product.version`。

| 韌體                                       | 特性或行為                                                                                                                                                                                                                                                                                                                                                                       | 處理方式                                                                                                                                                                                             |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **舊版（1.3.2 之前）**                     | 應用程式內沒有 adb 開關，無法透過介面進入開發人員選項                                                                                                                                                                                                                                                                                                                            | 打開外殼，透過內部 **OTG 連接埠**啟用 adb，見[取得 adb 和 root 權限](#gaining-adb-and-root-access)。                                                                                                 |
| **1.3.2 <span lang="en">and later</span>** | adb 改由 eWeLink 應用程式啟用                                                                                                                                                                                                                                                                                                                                                    | 在 eWeLink 的 _Device Settings_ 中點按 **Device ID** 八次，啟用開發人員模式，再啟用 adb。                                                                                                            |
| **1.4 以上**                               | 開發人員模式從介面中**移除**                                                                                                                                                                                                                                                                                                                                                     | 在 Sonoff 開機動畫播放時**斷電再通電五次**，以啟用 adb。見[取得 adb 和 root 權限](#gaining-adb-and-root-access)。                                                                                    |
| **3.5.1（86P，已驗證）**                   | 原廠系統 WebView 為 **Chromium 107.0.5304.105**，版本太舊，無法顯示目前的 Home Assistant 儀表板。其他韌體可能不同                                                                                                                                                                                                                                                                | 使用受管理的 WebView 更新或 adb 手動備用方式，見 [WebView：請先更新](#webview-update-this-first)。面板應用程式的健康狀態橫幅也會提示低於 Chromium 110 的 WebView 版本。                              |
| **3.7.1（120P，實機驗證）**                | 作為比較基準的建置版本                                                                                                                                                                                                                                                                                                                                                           | `wm size` 為 750×1334，密度為 240，`ro.board.platform=rk3326`。                                                                                                                                      |
| **4.0.0**（自 2025-09-19 起推出）          | 原廠韌體內建 F-Droid 應用程式商店，操作介面明顯變快                                                                                                                                                                                                                                                                                                                              | 確認 **APP** 與 **OS** 版本都顯示 4.0.0 或以上。                                                                                                                                                     |
| **4.0.12**                                 | **86P** 恢復多階接近讀值，**120P 維持兩態**（各型號使用不同的核心）                                                                                                                                                                                                                                                                                                              | 適合鎖定的保守穩定版。原始輸入格式因型號及韌體而異，引導式接近感測設定可校正並正規化兩種格式。見[感測器](#sensors-light-and-proximity-are-app-direct)。                                              |
| **4.5.1 與 4.5.2**                         | **社群有大量反覆重新啟動的回報**（兩款型號約每 10 至 60 分鐘一次）。4.5.2 在 4.5.1 的基礎上只更新應用程式                                                                                                                                                                                                                                                                        | 已由後續版本取代。可鎖定 **4.0.12** <span lang="en">for maximum stability</span>，或先在一台面板上測試較新的版本。                                                                                   |
| **4.5.3**                                  | Matter 自動探索及螢幕管理最佳化。120P 提供 ROM 差異套件，86P 則只更新應用程式                                                                                                                                                                                                                                                                                                    | 未發現特定於 4.5.3 的反覆重新啟動證據，已由後續版本取代。                                                                                                                                            |
| **4.6.0**（2026 年 6 月）                  | **本機網頁入口**（`nspanelpro.local`，支援區域網路設定、透過 MQTT Discovery 匯出到 Home Assistant，以及 Matter 橋接器）。在 CDN 找到從 4.0.12、4.4.0 和 4.5.1 升級的差異套件                                                                                                                                                                                                     | Sonoff 的公開變更記錄有收錄。**4.6.2** 收錄為僅更新應用程式的版本，兩個管道都沒有 ROM 差異套件。尚未找到 4.6.1。                                                                                     |
| **4.7.0**（2026 年 7 月）                  | eWeLink 使用者意見討論串有提及，**Sonoff 的公開變更記錄未收錄**。涵蓋 Gen1 與 Gen2 面板。使用者回報新增第五代 Basic 繼電器（BASIC-1GS）支援。在 CDN 找到兩款型號從 4.0.12、4.4.0、4.5.1 和 4.6.0 升級的差異套件，另有僅供 120P 從 4.5.3 升級的套件                                                                                                                               | 社群回報子裝置連線問題，部分在重新啟動後恢復，另有回報表示問題持續，均未經驗證。擴大部署前請先在一台面板上驗證。                                                                                     |
| **4.8.0**（2026 年 8 月）                  | **未找到發行公告或變更記錄**，是在探查 CDN 時發現的版本。eWeLink 工作人員於 2026-07-16 在[開發路線圖討論串](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240)中排定 8 月推出，並確認有一項功能：可透過 eWeLink 應用程式設定自動更新面板。在 CDN 找到兩款型號從 4.0.12、4.4.0、4.5.1、4.6.0 和 4.7.0 升級的差異套件，另有僅供 120P 從 4.5.3 升級的套件 | 其餘變更未知，也未找到意見討論串，因此沒有穩定性方面的回報。請將此版本視為尚未評估。**如果這個版本推出時已預設開啟自動更新，面板可能會在無人操作時更新韌體**，因此在依賴鎖定版本前，請先確認此設定。 |
| **4.9.x**（`4.9.0` / `4.9.5` / `4.9.6`）   | `com.eWeLinkControlPanel` 新增原生 **BTHome BLE 閘道器**（`BTHomeService` / `BTHomeBleHandler`，使用 Android `BluetoothLeScanner`，經 `127.0.0.1:1884` 橋接），並有 Matter 控制器（`ChipDeviceController`）和升級後的 Termux Zigbee2MQTT（`ember` 適配器，EmberZNet `8.0.2.0` / EZSP v14）                                                                                       | **BLE 共存：** 如果在面板上執行藍牙代理或其他 BLE 掃描器，請停用 `com.eWeLinkControlPanel`，避免其中的 BTHome BLE 掃描器、Matter 控制器和 60 秒週期的 Termux Zigbee 看門狗爭搶 BLE 掃描時隙。        |

:::note
以上是初代 86P 與 120P 的特性。[NSPanel Pro Gen2 86](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/)（RK3326-**S**、雙繼電器、EFR32**MG24**）有自己的頁面。Sonoff 對 Gen1 與 Gen2 採用同一套韌體版本編號（4.7.0 涵蓋兩代）。請勿推論兩代的韌體版本分開發行，或認定所有初代的說明都適用於 Gen2。
:::

一位懷疑面板使用 **S6E** 電路板的使用者回報，刷寫韌體映像後，shell 提示字元顯示 `px30_evb`，產品版本為 `s6_android_1.0.2`。這些值反映刷入的映像。Seaky 比較採用 3.3.5 的 **T6E** 與採用 3.7.0 的 NSPanel Pro 86P，發現兩者的 SystemUI 程式碼、服務程式碼和 SELinux 設定相當。見 [S6E 回報](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852)、[產品版本](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)與 [T6E 比較](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918)。

一位表示自己使用 **S6** 的使用者回報，刷寫 NSPanel Pro 3.0 OTA 後，Zigbee 無線電韌體維持相同版本。S6E 和 T6E 的相容性仍未經驗證。Seaky 提醒，Sonoff 更新可能無法安裝，或讓另一款 T6E 變體無法開機。請使用適用於確切型號的韌體。見 [S6 刷寫回報](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944)與 [T6E 韌體討論](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643)。

[**Smatek S9E**](/zh-hant/hardware/panels/smatek/s9e/) 與 [**Tuya TPA10**](/zh-hant/hardware/panels/tuya/tpa10/)（RK3566、Cortex-A55、Android 11）是不同的硬體。

:::danger
辨識型號時不能依賴 `ro.product.model`，因為兩款都回報 `px30_evb`。請使用 `ro.product.version`、螢幕規格 <span lang="en">or `ro.board.platform`</span> 區分 86P 和 120P。接近感測的行為也因型號與韌體而異，因此引導式接近感測設定會校正目前的讀值並儲存結果，不會選用特定韌體的分類方式。
:::

<a id="gaining-adb-and-root-access"></a>

## 取得 adb 和 root 權限

NSPanel Pro 的 **adb 不需密碼**，這點與 TPA10 不同。它出廠時採用以測試金鑰簽署的 `userdebug` 建置版本（`ro.debuggable=1`），因此可以使用 `adb root` 並重新掛載 `/system`。主要難處是找到開發人員選項，eWeLink 韌體各版本隱藏選項的方式不同。以下根據 blakadder 的[手動安裝指南](https://blakadder.com/nspanel-pro-sideload/)與[進階操作指南](https://blakadder.com/nspanel-pro-secrets/)整理。

**首次連線（86P 與 120P）。** 是否能在沒有電腦的情況下啟用 TCP 連接埠 5555 的網路 ADB，取決於韌體。目前未確認有適用於所有面板的內建開關。下述 eWeLink 開發人員模式的方式已有文件說明適用於列出的韌體，但無法據此確認所有後續版本都可啟用 TCP5555。如果無法使用網路 ADB，請依你的韌體所適用的 USB 方式操作。root 指令無法開啟初次連線所需的存取權。

**1. 啟用 adb。** 方式依韌體而異。

- **舊版韌體：** 拆開外殼（卸下背面的螺絲並拔開觸控接頭），露出 OTG USB 連接埠，再連接電腦。adb 可直接透過 USB 運作。
- **韌體 1.3.2 <span lang="en">and later</span>：** 在 **eWeLink 應用程式**中開啟面板的 _Device Settings_，點按 **Device ID** 八次以啟用開發人員模式，即可恢復 adb。
- **韌體 1.4 以上**（已移除開發人員模式）：在 Sonoff 開機動畫播放時，讓面板**斷電再通電五次**，強制進入復原模式，並在這段期間執行 `adb install ultra-small-launcher.apk`。重新啟動後，將此啟動器設為預設，再依序進入 _Settings, System, About tablet, Build number_，點按 Build number 七次以重新啟用開發人員選項，然後開啟 USB 偵錯。

**2. 切換到網路 adb**，這樣就能保持外殼關閉。

<div lang="en">

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # survive reboot (service prop resets)
```

</div>

**3. 取得 root 權限。** 因為此建置版本是 `userdebug`，`adb root` 可以立即取得有 root 權限的 adbd shell。面板應用程式會在沙箱中呼叫 `su`，因此需要在 `/system` 安裝可持續使用的 `su`。已測試的版本是位於 `/system/xbin/su` 的 **SuperSU `su` 2.76**。

<div lang="en">

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

</div>

:::danger
請**先**確認 adb 與 `su` 都可正常運作，而且有其他方式可以回到主畫面及返回上一頁，再停用 eWeLink 應用程式（`com.eWeLinkNSPro.dev`、`com.eWeLinkControlPanel`）。面板應用程式提供這兩項導覽操作。eWeLink 的 **Zigbee 閘道器**軟體獨立於這些應用程式，仍會持續運作。請使用 [Zigbee 路由器開關](#zigbee-gateway)管理，無需移除閘道器。
:::

<a id="webview-update-this-first"></a>

## WebView：請先更新

86P 實機剛刷入韌體 `3.5.1`（建置編號 `164637`）時，已確認 `com.android.webview` 為 **107.0.5304.105**（Chromium 107），版本太舊，無法顯示現行的 Home Assistant 儀表板。其他韌體和型號可能不同，因此請先查看已安裝的提供者，再決定是否更新。封存的 OTA 差異套件不含 WebView APK，因此此版本是在實機上用 `dumpsys webviewupdate` 讀取的。該裝置透過 adb 更新後執行 Chromium **138**。從 Home Assistant 啟動安裝或更新面板應用程式時，可以安裝已驗證的相容 WebView。如果該次更新尚未完成，請在面板的更新修復項目中選擇 **再試一次**以繼續。手動備用方式是透過 adb 更新。見[更新系統 WebView](/zh-hant/hardware/guides/update-the-webview/#manual-fallback)。

## LED

在這台裝置上沒有找到 `/sys/class/leds` 下的 RGB 節點，也沒有找到 `/dev/ledjni`，因此 **NSPanel Pro 尚未確認有可透過應用程式或 sysfs 控制的 RGB LED**（可對照 TPA10 的 `avsux` 節點和 WF1589T 的 `/dev/ledjni`）。螢幕亮度和背光使用標準 Android 介面。

<a id="sensors-light-and-proximity-are-app-direct"></a>

## 感測器：應用程式可直接讀取光線與接近訊號

TPA10 的溫濕度感測器需要 root 才能讀取。NSPanel Pro 則透過標準的 `SensorManager` 提供 Sensortek 複合式感測器的 `android.sensor.light`、`android.sensor.proximity` 與 `android.sensor.accelerometer`，一般應用程式無需 root 即可讀取。面板應用程式會直接讀取光線與接近訊號。這款面板未配備溫度或濕度感測器。

:::note
**接近感測讀值取決於韌體與型號。** 這是 Sensortek STK3A5x 感測器，安裝在保護玻璃後方上側電路板的開孔處。各台裝置的靜止基準值差異很大（一台約為 1000，另一台約為 4000）。只有_相對_變化有意義，較高的靜止基準值屬正常情況。約到韌體 **3.3** 為止，每隔約 50 ms 回報一次多階讀值。約在 **3.3 到 3.4** 之間，核心驅動程式改為回報二元值 0 或 1。**4.0.12 只在 86P 恢復多階讀值**，**120P 仍是兩態**。引導式接近感測設定可校正任一種訊號並儲存結果，接著面板在各台裝置間正規化有用的範圍。設定檔因此不需要內建各韌體的門檻值，也無須區分多階和兩態分類方式。來源為 seaky 工具的問題回報 [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142)、[144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144)、[171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) 與 [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262)。
:::

<a id="bound-ic-devices"></a>

### 已繫結的 I²C 裝置

| I²C 位址            | 驅動程式或名稱               | 元件                                               |
| ------------------- | ---------------------------- | -------------------------------------------------- |
| `0-0020`            | `rk809`                      | 電源管理晶片（PMIC）                               |
| `1-001a` / `1-005a` | `CST226` / `CST226SE`        | Hynitron 電容式觸控控制器                          |
| `2-003c`            | `tp`                         | 觸控面板                                           |
| `2-0046`            | `ls_stk3a5x` 與 `ps_stk3a5x` | Sensortek **STK3A5x** 環境光與接近複合式感測器     |
| `2-0047`            | `ls_stk3x3x` 與 `ps_stk3x3x` | Sensortek **STK3x3x** 光線與接近感測器（替代元件） |

據一位使用者在兩台裝置上的回報，[NSPanel Pro Gen2 86](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/) 有所不同。光線和接近感測器是位址 `2-0048` 的 `ls_stk3acx` 與 `ps_stk3acx`，觸控元件是位址 `1-002e` 的 `chsc_cap_touch`。

<a id="zigbee-gateway"></a>

## Zigbee 閘道器

NSPanel Pro 內建 **Silicon Labs EFR32 Zigbee 3.0 無線電**，連接於 UART `/dev/ttyS5`，由原廠主機軟體堆疊（`/vendor/bin/siliconlabs_host/zgateway`）透過本機 MQTT 代理伺服器控制。eWeLink 應用程式使用同一套軟體，因此面板出廠便可作為 eWeLink Zigbee 中樞。

面板應用程式會直接管理這套軟體。開啟 `switch.<panel>_zigbee_router` 會啟動閘道器，確保使用 Repeater 角色，讓面板成為 Zigbee **路由器**來擴充既有的網狀網路。關閉開關則停止閘道器並釋放無線電。<span lang="en">It works over the local broker, with no credentials and no direct `ttyS5` handling.</span> 面板之後在 ZHA 或 Zigbee2MQTT 協調器中會顯示為一般路由器。

:::note
切換角色**無需重新刷寫**，沒有 `.gbl` 或 bootloader 步驟。<span lang="en">it only sets the EZSP node type.</span> 如需處理分割區層級的韌體，請參閱[韌體備份與還原](/zh-hant/hardware/guides/firmware-backup-and-restore/)。
:::

:::note
**未找到 Thread 邊界路由器的文件，也未在硬體上確認。** 已安裝的原廠軟體將 EFR32 當作 Zigbee NCP 使用。EFR32MG21 晶片支援多種通訊協定，但僅憑晶片規格無法確認面板有 Thread 韌體或邊界路由器。Sonoff 文件記載的是 Matter 橋接器。

**韌體 4.x 重新設計了 Zigbee 軟體堆疊。** 社群檢查發現分支版本的 Zigbee2MQTT、不同的裝置端 MQTT 密碼，以及不同的開機順序。[Sonoff 記載現行韌體可在協調器與路由器間切換](https://sonoff.tech/blogs/news/nspanel-pro-v4-3-0-central-heating-redefining-whole-home-temperature-automation)，但面板應用程式透過本機代理伺服器控制的方式是依 3.x 和更早版本設計，在 **4.x 上可能需要調整**。社群來源為 seaky 工具的問題回報 [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241)、[244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244)、[255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) 及 [roottool 問題回報 3](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3)。
:::

:::caution
**一位回報者已在搭載原廠韌體 3.8.0 的 NSPanel Pro 120 上確認舊版原廠 Zigbee 看門狗存在缺陷。** 若韌體包含[該問題回報](https://github.com/panel-assistant/android/issues/34)所述的遞迴 `LD_LIBRARY_PATH` 指派，日後看門狗啟動的所有外部指令都可能因 `E2BIG` 而失敗。看門狗還可能占滿一個 CPU 核心，並無法復原失效的 `zgateway`。重新啟動只能暫時排除問題。請參閱[效能調校](/zh-hant/manage/performance/)中的證據與安全修復條件。回報者提供的解法尚未經過獨立驗證。社群檢查 4.0.12 和 4.6.0 時，未發現有問題的指派。
:::

<a id="requirements-firmware-220-or-later"></a>

### 需求：韌體 2.2.0 以上

這套主機軟體是 **eWeLink 與 Sonoff 的原廠閘道器**，版本與面板韌體對應，例如 `sonoff-v3.5.4`。Zigbee **路由器模式**從 **NSPanel Pro 韌體 2.2.0**（2023 年）開始提供，位於 eWeLink 應用程式的 _Device Settings, Pilot Features, Zigbee Mode_，本機主機軟體對中繼器的支援則從閘道器套件 1.1.9 開始。實際行為如下。

- **已有閘道器**（韌體 2.2.0 以上，或曾手動安裝）：面板應用程式會偵測到閘道器並發布 `switch.<panel>_zigbee_router`。<span lang="en">Turn it on and the panel joins your coordinator as a router.</span>
- **沒有閘道器**（韌體很舊，從未佈建閘道器）：開關**不會出現**，因為它需要閘道器的啟動指令碼。請將韌體更新到 2.2.0 以上。

面板應用程式**控制**閘道器。可執行檔由 eWeLink 提供，因此面板應用程式不隨附或安裝它。韌體 4.x 新增 Matter 橋接器，也能透過 MQTT Discovery 將 Zigbee 裝置匯出到 Home Assistant。兩者都可替代路由器角色。

<a id="gateway-health-and-automatic-containment"></a>

### 閘道器的健康狀態與異常時的自動處置

在支援 Zigbee 的面板上，`sensor.<panel>_zigbee_gateway_health` 會獨立於路由器開關回報原廠軟體的狀態。因此，即使未設定原廠閘道器，也能查到其狀態，無需授予面板應用程式停止閘道器的權限。

使用者明確開啟路由器開關後，面板應用程式會保留 15 分鐘供啟動與配對，然後每分鐘檢查兩種失控跡象。第一種是網路明確無效或尚未加入網路，且連續五次取樣都使用超過一個 CPU 核心的 50%。第二種是閘道器的處理程序 ID 在十分鐘內至少變更三次。已加入網路的路由器若持續占用大量 CPU，只會發出警告，並繼續運作。若無法辨識 4.x 的配置，或缺少可證明該韌體已加入網路的資訊，則以 `unknown` 回報。

即使原廠閘道器已在執行，開啟 Zigbee 路由器開關仍會明確要求使用 Repeater 模式。<span lang="en">so turning it on while your ZHA or Zigbee2MQTT coordinator permits joining acts as a fresh join attempt without starting a second gateway supervisor.</span>

「設定」分頁在 Zigbee 路由器開關正下方提供 **送出加入要求** 操作。開關是唯一能開啟和關閉路由器的控制項。請先在 ZHA 或 Zigbee2MQTT 中允許加入，再要求加入並確認允許加入仍開啟。此操作會重新要求 Repeater 模式、開始另一段 15 分鐘的寬限期，並輪詢健康狀態。它不會讓面板重新開機或重新啟動。在 Panel Assistant 1.1 中，對韌體 4.x 的面板執行此操作時，還會請閘道器搜尋你的網路。路由器開關不會觸發搜尋，因此 4.x 面板要加入網路時，請使用 **送出加入要求**。路由器已停用、已加入網路，或最近一次要求仍在冷卻期間時，按鈕無法使用。

寬限期過後，如果已啟用的閘道器仍未加入網路，儀表板與「安裝」分頁會持續顯示警告，連結到「設定」分頁的這項操作。請勿讓閘道器停留在這種狀態，反覆嘗試加入可能消耗大量 CPU 資源。請讓面板以路由器身分加入，或關閉 Zigbee 路由器開關。

如果已設定的舊版閘道器符合任一失控條件，面板應用程式會將路由器開關持續設為關閉，並執行一次範圍受限的處置。針對原廠軟體的處置僅能涉及 Sonoff 監控程序、`zgateway` 及對應的本機代理伺服器。若無法停止某個處理程序，會盡可能移除讓它重新啟動的機制。仍在執行的閘道器相關工作會降為 nice 19，並移至 Android 的背景 cpuset。稍後再開啟路由器開關，會重新開始一段寬限期並再嘗試一次。

健康狀態屬性包括韌體與產品版本、閘道器的配置與套件版本、加入狀態與角色、四捨五入後的閘道器及監控程序 CPU 使用率、近期重新啟動次數及處置結果。這些屬性不會包含 Zigbee 網路金鑰、本機代理伺服器的原始憑證、無線電 MAC 位址或閘道器的原始 `netinfo`。

<a id="migrating-from-nspaneltools"></a>

### 從 NSPanelTools 遷移

若 NSPanelTools 在舊面板上安裝了 Sonoff 閘道器，移除 NSPanelTools 後，`/vendor` 中的主機軟體仍會保留。請先移除 NSPanelTools，再啟用 Panel Assistant 的螢幕與感測器控制，以免重複觸發操作。Panel Assistant 可以控制既有的閘道器。若 Zigbee 路由器開關保持開啟，即使先前的開機掛鉤已移除，面板仍會在開機時啟動閘道器。

<a id="ezsp-host-stack-internals"></a>

### EZSP 主機軟體的運作方式

在舊版原廠軟體（3.x 及更早版本）中，無線電執行 **EZSP NCP 韌體**（EFR32MG21、EZSP v8）。`zgateway` 是位於 `/vendor/bin/siliconlabs_host/` 的 EZSP _主機_可執行檔，由自己的監控指令碼 `guard_process.sh` 維持運作（開機時啟動，每 5 秒執行一輪），並透過位於 `127.0.0.1:1883` 的**本機 mosquitto 代理伺服器**控制。代理伺服器允許匿名連線，`mosquitto.conf` 中的 `password_file` 設定行已被註解。4.x 軟體的差異如上所述。

- 角色狀態：`zigbee/system/network-role/information` 傳回 `{"role":"Repeater"|"Coordinator"}`
- 切換角色：將 `{"role":"Repeater"}` 發布至 `zigbee/system/network-role/switch`

「Repeater」是路由器模式，可延伸既有的網狀網路。角色會保存在 NCP 的非揮發性記憶體中。即使移除 eWeLink _應用程式_，原廠 `zgateway` 仍會保留，因為它位於 `/vendor`，不在 APK 內。

若要_在面板上_執行完整且獨立的 Zigbee2MQTT 或 ZHA 協調器，請參閱 [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee)。這種做法會取代主機軟體堆疊，需要較多資源。面板應用程式採用的是前述閘道器控制方式。

<a id="access-model-summary"></a>

## 存取方式摘要

- **光線、接近和加速度：** 應用程式直接讀取（`SensorManager`）。
- **螢幕亮度、休眠、導覽和文字轉語音：** 使用標準 Android 介面（完全關閉背光需要 `su`）。
- **LED：** 目前未確認控制方式。
- **Zigbee：** EFR32 無線電透過裝置端閘道器的本機代理伺服器管理（`switch.<panel>_zigbee_router`）。
- **無線通訊：** Zigbee 3.0、Wi-Fi 和藍牙。

<a id="performance-expectations"></a>

## 效能表現

NSPanel Pro 顯示內容豐富的儀表板時，**容易受到 CPU 和 RAM 限制**。

- 閒置時 CPU 為 408 MHz，約使用 500 MB RAM。負載重的儀表板會大幅增加兩者的使用量。
- **2 GB RAM 是主要瓶頸。** 儀表板 WebView、Android 和背景應用程式共用這些記憶體。大型儀表板若有大量卡片、大圖、長時間範圍的歷史圖表，或耗用較多資源的自訂卡片，可能引發 WebView 重新載入與畫面卡頓。
- A35 核心的頁面切換與動畫比 A55 或 A72 面板明顯更慢。

若使用內建的繪製引擎，請先使用[效能調校](/zh-hant/manage/performance/)介紹的自動儀表板實體篩選器，避免面板處理儀表板用不到的狀態。再到「儀表板」分頁查看效能卡片，找出仍然耗用大量資源的檢視、記憶體壓力或散熱限制，再簡化儀表板。
