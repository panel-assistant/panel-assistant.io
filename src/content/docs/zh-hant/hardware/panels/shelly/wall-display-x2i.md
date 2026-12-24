---
title: Shelly Wall Display X2i
description: Shelly Wall Display X2i 的硬體資料：代號 Jenna、執行 Android 11 的 6.9 吋 RK3326-S 面板，以實機量測。
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6.9 吋，1440 × 720
support: 完整支援
root: '不需要 root；設定需要 USB 偵錯，其解鎖方式依韌體而異'
webview_ships_with: '韌體 2.5.4 內建 Chromium 131.0.6778.200'
webview_can_reach: 'Chromium 131：韌體 2.8.5 之前的量測僅限廠商提供者；未有較新的 Shelly 簽署提供者。2.8.5 加入擁有者可選的 WebView，但其提供者尚未在此 X2i 上驗證。Chromium 131 已不再接收上游 Chromium 安全性修正'
released: '2025-12（推估）'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[請維持韌體 2.8.5 或更早版本]
**在相容性驗證完成前，請勿將 Shelly Wall Display X2i 升級至韌體 2.8.6 或 2.8.7。** 韌體 2.8.6 和 2.8.7 移除了允許個別型號略過裝置擁有者鎖定的檢查，並加入 `ACTION_PREFERRED_ACTIVITY_CHANGED` 監控機制。每當 Stargate 的主要 Activity 執行或 HOME 應用程式變更時，這個機制都會以裝置擁有者權限，無條件將 Shelly 的 Stargate 啟動器重新設為永久偏好的 HOME 應用程式。韌體 2.8.6 還移除了 **Uninstall all updates**（解除安裝所有更新）選項，因此升級後無法透過設定還原版本。請參閱[系列韌體公告](/zh-hant/hardware/panels/shelly/#current-firmware-and-compatibility)。
:::

:::note
**這是唯一已在實機上檢查的 Shelly Wall Display。** 歷史量測來自單一零售裝置，先使用出廠韌體 2.5.4，再使用 2.7.4。之後在 1.0 版本開發期間，已於 2.8.2、2.8.3、2.8.4 與 2.8.5 檢查部分操作；[韌體章節](#firmware-and-why-the-shipped-version-matters)記錄其限制。規格表結合這些量測與 Shelly 本身的產品資料。對 X2i 韌體的了解也影響 [X1i](/zh-hant/hardware/panels/shelly/wall-display-x1i/) 與 [XL](/zh-hant/hardware/panels/shelly/wall-display-xl/) 的支援，如[系列頁面](/zh-hant/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line)所述；本頁的硬體細節僅屬於 X2i。
:::

Wall Display X2i 的韌體代號為 **Jenna**，是一款採用 Rockchip RK3326（四個 Cortex-A35）、Android 11、arm64-v8a 的 6.9 吋 1440×720 面板。Shelly 規格標示 RK3326-S 變種；晶片本身只回報 RK3326 系列，與該規格一致。它與 X1i、XL、Maverick 和 Dayna 同屬現代 **WallDisplayV2** OTA 分支，並可使用內建 AppStore。

Panel Assistant 以一般 Android 應用程式身分執行。**量測過的設定與日常控制均不需要 root**：安裝、授予自身權限、感測器、亮度、接管主畫面、完全關閉螢幕及再次喚醒。[2.8.2 開發測試](#firmware-and-why-the-shipped-version-matters)只涵蓋該處列出的操作。root 仍能提供少數特權附加功能，列於[此韌體不具備的功能](#what-this-firmware-does-not-have)。因此，X2i 是此處記錄中限制最少的 Shelly Wall Display，也是唯一具有已確認安裝途徑的型號。

<span id="also-sold-as"></span>

## 其他銷售名稱

Shelly Wall Display X2i，韌體代號 Jenna。

| 項目     | 資料                                                                                                                                                                                                                                   |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | 依 Shelly 規格為 RK3326-S；晶片回報 RK3326 系列，四個 Cortex-A35                                                                                                                                                                       |
| 螢幕     | **1440×720**、6.9 吋、240 dpi                                                                                                                                                                                                          |
| Android  | 11（API 30）、arm64-v8a、`user` 組建                                                                                                                                                                                                   |
| WebView  | 內建 Chromium **131.0.6778.200**，高於 Panel Assistant 最低要求；2.8.5 之前僅限廠商提供者，沒有較新的 Shelly 簽署提供者；Shelly 在 2.8.5 引入的可選 WebView 實作，尚未在此 X2i 上驗證。Chromium 131 已不再接收上游 Chromium 安全性修正 |
| 感測器   | 接近與環境光，皆為不需權限的一般 Android 感測器；**沒有溫度或濕度感測器**                                                                                                                                                              |
| 麥克風   | 已內建；靠近面板時喚醒詞與語音指令可用，但跨房間收音較弱                                                                                                                                                                               |
| 繼電器   | 可更換底座：標準為 1 個輸出，可選 2 輸出底座。已確認無 root 切換；面板應用程式 1.0.1 起提供 Panel Assistant 直接控制；見[繼電器](#relays)                                                                                              |
| Root     | 不需要。設定使用 USB 偵錯；見依韌體而異的[開發者模式解鎖](#unlocking-developer-mode)                                                                                                                                                   |
| 推出時間 | 約 2025 年 12 月（推估）；Shelly 約於 2025 年 12 月 22 日在歐洲悄然推出 X2i（[Notebookcheck，2025 年 12 月上市報導](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html)）         |

<span id="unlocking-developer-mode"></span>

## 解鎖開發者模式

下列隱藏解鎖程序，已在執行較早韌體（包括 2.5.4）的 X2i 上確認。能否使用取決於韌體：[2.8.4 擁有者回報](https://github.com/RapierXbox/ShellyElevate/issues/125)表示，「關於裝置」的操作順序已無法開啟開發者模式。此回報不能證明功能永久移除，也不能代表所有型號的行為。若無法使用，嘗試安裝前，請向 Shelly 詢問適用於確切型號與韌體、受支援的開發者模式啟用程序。

在已確認的韌體上，開啟 **<span lang="en">Settings → General → About Device</span>**，依下列順序點按這兩列右側的**值**：

> **<span lang="en">FW Version:</span>**、**<span lang="en">Hardware Revision:</span>**、**<span lang="en">FW Version:</span>**、**<span lang="en">FW Version:</span>**、**<span lang="en">Hardware Revision:</span>**、**<span lang="en">FW Version:</span>**、**<span lang="en">Hardware Revision:</span>**、**<span lang="en">Hardware Revision:</span>**

![X2i 的「關於裝置」畫面。「硬體資訊」卡片列出序號、裝置 ID、數字裝置 ID 與硬體修訂；此截圖將前三項的值留白。下方「軟體資訊」卡片列出 FW Version、FW Date、WebView 與 WebView Version。在上方卡片的 Hardware Revision 列及下方卡片的 FW Version 列中，右側的值以實線框標示，左側的標籤以虛線框標示。卡片下方有當機回報開關與檢查更新按鈕。](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**請點按實線框中的兩個值。如果沒有開啟任何畫面，請依相同順序點按虛線框中的兩個標籤。** 我們曾解鎖兩台 X2i，一台只對點按值有反應，另一台只對點按標籤有反應。兩台的韌體版本都是 2.5.4，我們尚不清楚原因。

點按卡片標題「<span lang="en">Hardware Information</span>」或「<span lang="en">Software Information</span>」不會有任何反應。點按目標正確，也不保證您的韌體提供此解鎖方式。

幾秒未操作後，畫面便會返回主畫面，因此請以穩定節奏點按，不要每次之間停下確認。

在量測的較早韌體上，之後「設定」便出現開發人員選項與 USB 偵錯。使用 USB-A 對 USB-C 線將面板連至 adb，**畫面上沒有需要接受的授權提示**。這些觀察不能證明較新韌體也有相同設定行為。

目前沒有已知方法，可在不使用電腦的情況下開啟 X2i 網路 ADB，因此 USB 偵錯可用後，請透過 USB 使用[瀏覽器安裝程式](/zh-hant/install/install-over-usb/)安裝。

:::caution
USB-C 對 USB-C 線**無法**為面板供電或讓主機列舉它。USB 連接埠依傳統主機供電方式配線，因此 USB-C 電源不會啟動供電。請依 Shelly 文件使用 USB-A 對 USB-C 線。

**線材類型並非全部問題，這正是可能耗掉整個下午的一點。** 能正常供電的線，仍可能無法傳輸資料，而兩種情況螢幕都會亮。此處試了五條線才成功。請參閱系列頁面的[將面板連接至電腦](/zh-hant/hardware/panels/shelly/#connecting-a-panel-to-a-computer)。

另請注意，**面板以 USB 供電時，繼電器端子不會動作**。只有經電源底座連接市電，才能檢查繼電器行為。
:::

<span id="installing-panel-assistant"></span>

## 安裝 Panel Assistant

[瀏覽器安裝程式](/zh-hant/install/install-over-usb/)已在出廠狀態實機上，透過 USB、無 root 完成安裝：側載應用程式並授予所有必要權限，包括無障礙、寫入設定與覆蓋顯示存取。之後 Panel Assistant 1.0 會完成 X2i 設定：

- **授予完全關閉螢幕所需的額外一項權限。** Shelly 韌體在面板有電時保持螢幕開啟；應用程式需有權限，才能在關閉螢幕時取消此行為，並於之後還原。Panel Assistant 在設定及每次更新後授予此權限。
- **設定適合此螢幕的顯示大小與文字大小**，讓儀表板與面板本身的頁面，從首次啟動起便有適當比例。
- **關閉 Shelly 角落覆蓋控制項**，避免韌體在每個應用程式上方繪製小型 Shelly 控制項，讓儀表板保持清爽。顯示導覽列，且其啟動器設為 **<span lang="en">Auto</span>** 時，開啟 **<span lang="en">Launcher</span>**，若應用程式抽屜出現 Shelly 應用程式即可選取；量測的 X2i 即是如此。
- **引導完成接近感測設定。** 在面板前移動手部數次，讓它學習靠近與前方無物的狀態，才能揮手喚醒螢幕。

開始前，請留意兩個設定細節：

- **安裝期間於面板上連接 Wi-Fi。** 剛拆箱的新面板尚未連網。應用程式安裝完成後，USB 安裝程式會透過傳輸線在 X2i 上開啟 Wi-Fi 設定並等待你在面板上連線，接著於同一個瀏覽器分頁直接繼續設定。如果略過這一步，稍後可以從面板螢幕上的 **網路設定** 加入 Wi-Fi。
- **設定程序會嘗試將 Panel Assistant 設為主畫面應用程式，並檢查結果。** 如有必要，請依尚未完成的選擇器指示操作。設為主畫面應用程式不需 root，之後會穩定維持主畫面。Shelly 的返回主畫面監控程式不會將其搶回。

<span id="screen-off-and-waking"></span>

## 關閉螢幕與喚醒

自 Panel Assistant **1.0** 起，面板應用程式透過 Shelly 本機 Stargate API，在無 root 情況下完全關閉 X2i 背光，同時保持 Android 運作。首次喚醒手勢會被攔截，不會同時操作儀表板。較早版本只能調暗螢幕。

**若啟用 Shelly 密碼保護**，其螢幕 API 需要 Digest 驗證。如果本機 API 無法關閉螢幕，面板應用程式會嘗試 Android 螢幕逾時，再嘗試可用的裝置管理員螢幕鎖定。若兩者皆無法使用，便可改為調暗螢幕。Android 睡眠後，Home Assistant 可要求開啟螢幕。在[韌體檢查](#firmware-and-why-the-shipped-version-matters)中，移除 Shelly 密碼保護後，螢幕成功恢復。

喚醒控制方式：

- **觸控。** 觸碰一次即可喚醒，不需點按兩次。
- **揮手或靠近。** Panel Assistant 監看接近感測器，有人靠近時喚醒面板。這需要透過設定程序校準接近感測。
- **Home Assistant。** 手動或透過自動化開啟面板螢幕。

接近感測校準也可讓有人留在附近時，面板持續醒著。這些能力已由較早量測確立；[2.8.2 開發測試](#firmware-and-why-the-shipped-version-matters)涵蓋注入的喚醒與 Home Assistant 復原，實際觸控與接近感測檢查仍待進行。X2i 沒有實體按鍵，也沒有喚醒後需要通過的鎖定畫面。

<span id="sensors"></span>

## 感測器

接近與環境光皆透過標準 Android 感測器 API 提供，不需權限。Panel Assistant 回報，其接近感測是透過原始 Sensortek 途徑，而非 Android 感測器讀取；其診斷將此途徑稱為 `driver_raw16`，並以有範圍的訊號回報，而非近／遠旗標。不論哪種途徑，皆以一般應用程式讀取，不涉及特權。接近感測器註冊為喚醒感測器，螢幕完全關閉時仍持續回報，因此可透過揮手喚醒。兩個元件皆為 Sensortek STK3A5x 裝置，使用同一 I²C 位址。

X2i **沒有實體按鍵**。XL 的 F1–F4 正面按鍵對應不適用此型號。

X2i **沒有溫度或濕度感測器**，因此面板本身不提供室內溫濕度讀值。

<span id="relays"></span>

## 繼電器

X2i 電源底座提供 `/sys/class/strelay/relay1` 與 `relay2`，所有使用者皆可讀寫。在量測實機上，非特權寫入可聽見接點切換。**面板應用程式 1.0.1 起提供 Panel Assistant 直接繼電器控制**：當所選設定檔宣告此途徑，且執行中的應用程式能讀寫時，以一般應用程式使用這些檔案。這不能證明所有 Shelly 型號皆可控制繼電器。

此量測途徑有兩項條件：

- 面板以 USB 供電時，繼電器不會動作。它們需要經電源底座連接市電。
- 量測韌體採 permissive 模式。若韌體更新開始強制執行拒絕存取的原則，即使檔案權限看似未變，仍可能阻擋應用程式。

當面板設定檔與執行中的韌體支援時，Home Assistant 才會出現繼電器控制。

<span id="what-this-firmware-does-not-have"></span>

## 此韌體不具備的功能

- **完全沒有最近使用項目。** 韌體忽略最近使用項目按鍵，Android 無障礙服務的最近使用項目動作也無效；兩者皆在一般應用程式與「設定」位於前景時測試過。原因位於兩者下層：系統記錄最近使用工作目錄不存在，因此沒有途徑可產生工作切換器。Panel Assistant 在此面板提供返回與主畫面，不提供最近使用項目控制。
- **沒有相機。** 韌體宣告了沒有對應硬體的相機功能，Android 未列舉任何相機。設定檔也未宣告相機，因此 Panel Assistant 在此正確地不提供相機。
- **沒有 root。** 原廠 shell 沒有 `su`，也沒有受支援的 root 取得方式。設定與日常使用不需要 root，Panel Assistant 在此面板安裝與更新應用程式也不需要。從面板應用程式重開機仍需要 root。量測韌體上的導覽列可開啟 Shelly 介面，見[安裝 Panel Assistant](#installing-panel-assistant)。Android 11 或更新版本也能透過已啟用的無障礙服務，在無 root 情況下提供截圖與點按。遠端點按仍受安全性設定限制。板載繼電器已於上文說明。

<span id="firmware-and-why-the-shipped-version-matters"></span>

## 韌體，以及出廠版本為何重要

受檢實機全新出廠時為 **2.5.4**，之後更新至 **2.7.4**、**2.8.2** 與 **2.8.3**；下列檢查來自這些版本。後來也在 2.8.4 與 2.8.5 檢查，記錄於[系列頁面](/zh-hant/hardware/panels/shelly/#firmware-versions-that-affect-third-party-apps)。觀察到的 2.7.4 更新，改變裝置擁有者，但沒有中斷 Panel Assistant：

- 2.5.4 **完全沒有裝置擁有者或裝置管理員**。
- **2.7.4 將 Shelly 啟動器安裝為裝置擁有者。** 在此受檢實機上，Panel Assistant 沒有因此失去任何功能：仍是主畫面、持續執行，且在 Home Assistant 中保持連線；裝置擁有者未對其他應用程式施加限制。自 2.7.4 起，Shelly 啟動器是受保護套件，無法停用；出廠 2.5.4 行為不同，因此不要依賴可停用的行為。
- **2.8.3 保留相同的裝置擁有者，仍未施加限制。** 其擁有權檔案與 2.7.4 相同；Shelly 啟動器不會阻止安裝其他應用程式、使用 adb 或執行無障礙服務。在 **2026-10-15**，透過 Home Assistant 網路途徑於 2.8.3 全新安裝 Panel Assistant 1.0 預覽組建成功，之後面板顯示其 Home Assistant 儀表板。
- **2.8.5 安全性套件**是與標準 2.8.5 更新分開的下載，在受測 X2i 上啟用 adb 金鑰授權：之後 adb 會要求在螢幕上接受金鑰。這不代表標準套件、舊韌體或其他型號的行為。

**2026-10-12** 檢查時，兩個韌體分支皆提供**穩定版 2.8.3**，組建為 `20261012-141904/2.8.3-48174502c`，沒有 beta。**2026-10-13**，一台執行 **2.8.3**、組建 `20261012-141904/2.8.3-48174502c` 的 X2i，以 Panel Assistant **1.0** 開發期間的簽署組建進行檢查。廠商韌體更新保留了應用程式設定、主畫面選擇及 Home Assistant 連線。下列量測操作也在 2.8.2、組建 `20261008-101206/2.8.2-7bb488885` 上檢查：

- **設定還原：**還原了 84 項受支援設定，明確將開機音效抑制與網路 ADB 標為不可用並略過。沒有回報還原失敗或回復失敗。廠商更新後，也在 2.8.3 檢查了實際還原。
- **透過 Panel Assistant 更新，僅限 2.8.2：**經 Home Assistant 完成一般原地更新，並接受 Android 安裝確認。應用程式保留設定並維持主畫面，之後 Home Assistant 回報狀態正常。不需重開機、重設或解除安裝。此途徑尚未在 2.8.3 驗證。
- **啟動與重開機亮度：**要求的亮度在啟動與重開機後保留。API 關閉螢幕及注入喚醒後，亮度在第 5 與第 30 秒均保持；亮度指令重疊時，以最新指令為準。首次注入手勢被攔截，沒有開啟底下的儀表板選單。
- **螢幕控制：**關閉 Shelly 驗證時，API 關閉螢幕可用。開啟密碼保護時，Android 睡眠提供備援；移除密碼保護後，Home Assistant 開啟螢幕使面板恢復。該測試中，注入點按未喚醒睡眠面板；密碼保護下的實際觸控喚醒仍未驗證。

這些測試僅涵蓋上述操作；螢幕控制修正已於 1.0 推出。它們不能證明任一韌體完全相容。真實手指觸控、成對近／遠接近感測與環境光量測仍待驗證。接近感測驅動程式狀態正常，但仍需校準。回報更新後問題時，請附上韌體版本。

在 **2.8.0** 至 **2.8.5** 之間，新版型號提供 **<span lang="en">Uninstall all updates</span>**（解除安裝所有更新），可回到原廠應用程式的出廠版本。**韌體 2.8.6 移除了這個選項**，並在所有 WallDisplayV2 型號（`X2i`、`X1i`、`U1`、`D1` 和 `XL`）上以裝置擁有者權限無條件鎖定 HOME。2.8.7 沿用此機制。第一代 `WallDisplay` 編入不執行任何操作的 `DeviceAdminBridge` 虛設實作。在 2.8.6 及更新版本完成相容性驗證前，請讓 X2i 維持在 **2.8.5 或更早版本**。此實機的出廠韌體 2.5.4 早於 2.6.2，因此 Shelly 表示該操作也會重設為原廠預設值。請先分別備份 Panel Assistant 與 Shelly 的設定，兩份備份都不是完整的 Android 還原映像檔。尚未驗證此操作是否會保留 Panel Assistant。確切限制見[系列復原說明](/zh-hant/hardware/panels/shelly/#returning-to-the-shipped-version)。

`WallDisplayV2` 分支的 OTA 端點與韌體版本歷史，請參閱 [Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/)。

<span id="lower-level-access"></span>

## 更底層的存取

為完整起見列出，Panel Assistant 並不需要以下任何一項：

- `adb reboot loader` 會將面板重新啟動至 Rockchip Loader 模式，此時可正常讀取分割區表。**32 MiB 讀回陷阱：** 讀取絕對 LBA `65536`（`32.0 MiB`）及其之後的扇區時，工具會靜默返回填充位元組 `0xCC`，卻仍返回結束代碼 0。這會使 `boot` 映像檔在 7 MiB 處截斷，並損壞 `recovery`、`super`、`stback` 和 `userdata` 的轉儲，因而無法透過此途徑獲取可信的完整分割區映像檔。請驗證魔術位元組，勿僅憑結束代碼判斷成功，並且絕不能在裝置之間交叉寫入 `security` 或 `trust`。
- Maskrom 模式拒絕未簽署的 loader：開機 ROM 強制驗證簽章。
- 開機載入程式回報自身為安全且已鎖定。社群 root 方式會修改目前啟動用的 boot 分割區，而此受檢實機沒有經驗證、可還原該分割區的復原映像檔。Panel Assistant 不使用這類修改。

<span id="source"></span>

## 資料來源

[Shelly Wall Display X2i 知識庫](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i)。
