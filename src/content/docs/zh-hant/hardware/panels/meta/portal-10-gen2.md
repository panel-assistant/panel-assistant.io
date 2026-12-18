---
title: Meta Portal 10 吋（第 2 代）
description: Meta Portal 10 吋（第 2 代，型號 WD50JM）的硬體資訊與選購建議。這款智慧顯示器採用 Qualcomm QCS605，執行 Android 10，資料來自在無 root 環境下執行 Panel Assistant 的實機量測。
vendor: Meta
model: Portal 10 吋（第 2 代），WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10.1 吋，1280 × 800
support: Preliminary
root: 無 root，使用 Meta 的 ADB 開關即可進行設定
webview_ships_with: '韌體 3051355900018050 搭載 Meta WebView，Chromium 131.0.6778.39'
webview_can_reach: 'Chromium 138。僅能透過製造商更新：Meta 在 2026 年 11 月將 WebView 更新至 16.0.1。系統不接受其他提供者。此 Chromium 主版本已不再收到安全性修正。'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10 吋（第 2 代）
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**本頁的原廠韌體設定流程和 Panel Assistant 行為，在一台零售版 Portal 10 吋（第 2 代）上實測。** 這台裝置使用 Meta 韌體 `QKQ1.210213.001.3051355900018050`（Android 10，安全性修補程式日期為 2020-08-05），在無 root 的情況下執行 Panel Assistant。Portal 需要 1.0 以上的面板應用程式才受支援。本頁內容均未在其他 Portal 型號上驗證。請參閱 [Meta Portal 系列頁面](/zh-hant/hardware/panels/meta/)，了解其他型號的處理方式。
:::

Portal 10 吋（第 2 代）的型號為 **WD50JM**，是一款 10.1 吋橫向智慧顯示器。它採用 Qualcomm QCS605，配備約 3 GB RAM、附專用指示燈的 1300 萬像素攝影機、兩個麥克風、一個喇叭及一個實體隱私滑桿。Panel Assistant 只需要 Meta 的 [ADB 開關](#enabling-adb)。面板應用程式可透過 USB 安裝，辨識 Portal 並載入專用硬體設定檔。儀表板、攝影機、麥克風、喚醒詞、語音回覆、光線感測器，以及完全關閉螢幕等功能都能在沒有 root 的情況下運作。

這是一款好用的面板，但有一些特別的使用條件，多半來自 Meta。花錢前值得知道的事項列於[購買前須知](#before-you-buy)。

:::tip
**請保持 Meta 帳號登入**，因為開啟 ADB 時需要該帳號的 PIN。**ADB 開關在開啟與關閉時外觀相同**，請從電腦確認狀態。**重新啟動後，請準備再次開啟 ADB**。Panel Assistant 更新時使用的網路偵錯連線也無法在重啟後保留。若要恢復原廠設定，請**在接上電源時同時按住兩個音量鍵，並確保沒有透過 USB 接上電腦**。
:::

<a id="also-sold-as"></a>

## 其他名稱

Meta Portal、Facebook Portal、Portal（第 2 代）、Portal 10"、型號 WD50JM。Android 回報的型號為 `Portal`，裝置與電路板為 `omni`，產品為 `omni_prod`，製造商與品牌為 `Facebook`，硬體平台為 `atlas`。

|          |                                                                                                                                                                         |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Qualcomm **QCS605**，8 核                                                                                                                                               |
| RAM      | 約 **3 GB**（Android 回報 2.85 GB）                                                                                                                                     |
| 儲存空間 | 6.7 GB 供應用程式和資料使用，設定後約剩 3.9 GB。沒有記憶卡插槽                                                                                                          |
| 螢幕     | **1280×800** 橫向，10.1 吋，**約 149 ppi**，Android 基準密度為 160 dpi。FocalTech 觸控控制器支援點兩下喚醒                                                              |
| Android  | 10（API 29），正式 `user` 建置版本，SELinux 採強制執行模式，arm64-v8a                                                                                                   |
| WebView  | Meta 自家的 WebView，出廠時為 Chromium **131**，經 Meta 在 2026 年 11 月更新後為 Chromium **138**。系統只接受製造商的 WebView。此 Chromium 主版本已不再收到安全性修正。 |
| 感測器   | **加速度計**與傾斜感測、**環境光及色彩感測**。**沒有接近感測器**                                                                                                        |
| 攝影機   | 邊框左上角有 **1300 萬像素**感測器，旁邊有**綠色攝影機指示燈**。面板應用程式等應用程式能取得 1280×720 畫面                                                              |
| 音訊     | **兩個麥克風**、一個喇叭                                                                                                                                                |
| 隱私防護 | **三段式滑桿**：攝影機和麥克風皆開啟、遮住攝影機、遮住攝影機並關閉麥克風                                                                                                |
| 按鈕     | 調高和調低音量，沒有電源按鈕                                                                                                                                            |
| 無線通訊 | Wi-Fi、支援**低功耗藍牙**的藍牙                                                                                                                                         |
| 連接埠   | **USB-C**，供 ADB 使用                                                                                                                                                  |
| Root     | 無。沒有 `su`，也沒有已知的 bootloader 解鎖方式。ADB 由 Meta 自家的 Debug 設定提供                                                                                      |
| 上市     | 2019 年（9 月發表，10 月開賣）                                                                                                                                          |

<a id="before-you-buy"></a>

## 購買前須知

這些條件都不必成為放棄購買 Portal 的理由，但事先知道會比較方便。

- **你需要 Facebook 帳號。** Meta 的設定流程要先登入，才能進入設定。系統提供 Facebook 或 WhatsApp 登入選項，但實測時並未出現 WhatsApp 的 QR 碼，使用 Facebook 則可以登入。可以為面板另外開一個帳號。
- **帳號必須保持登入。** 開啟 ADB 時，系統會要求輸入初次設定時為 Meta 帳號建立的 PIN。沒有帳號登入時，實測未能重新開啟 ADB，Meta 的螢幕上恢復原廠設定功能也失效。最後只能透過[硬體重設](#recovery-factory-reset)恢復 Portal。請勿移除帳號，也不要停用 Meta 的設定應用程式。
- **ADB 不會一直保持開啟。** 據回報，Meta 的 ADB 設定會在每次重新啟動後自行關閉，請準備再次啟用。實測每次重啟也都會中斷 Panel Assistant 用於更新的網路偵錯連線。這會影響[更新](#updates)。
- **設定時若可以略過韌體下載，請略過。** Meta 的設定流程會詢問是否下載更新。我們在測試時略過，因此本頁所有測試都使用頁首所列的韌體建置版本。較新的 Meta 韌體是否會改變 ADB 存取方式，目前未知，Meta 也沒有公開降版方式。
- **Meta 正逐步停止 Portal 的服務。** Meta 於 2022 年停止販售 Portal，此後陸續撤除功能。未來可能有更多 Meta 自家的服務停止運作，登入方式也可能受影響。面板應用程式不依賴這些服務。
- **需要一台裝有 Chromium 系瀏覽器的電腦和一條 USB-C 資料線**才能安裝，與其他[透過 USB 安裝](/zh-hant/install/install-over-usb/)的面板相同。

<a id="enabling-adb"></a>

## 啟用 ADB

Meta 為所有 Portal 提供操作步驟（[Meta 的 Portal Android 應用程式設定說明](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)）：

1. 在 Portal 上開啟 **Settings › Debug**（設定 › 偵錯）。
2. 輕觸 **ADB Enabled**，系統要求時輸入 Meta 帳號的 PIN。
3. 透過 USB-C 將 Portal 接到電腦。
4. 第一次連線時，在 Portal 上輕觸 **Allow**（允許）以信任電腦。

:::caution
**不論 ADB 開啟還是關閉，ADB Enabled 項目的外觀都完全相同，每輕觸一次就會切換狀態。** Portal 螢幕上沒有任何狀態提示。只能從電腦確認：查看 Portal 是否出現在瀏覽器的 USB 裝置清單或 `adb devices` 的輸出中。若沒有出現，請再輕觸該項目一次後重新檢查，避免連續輕觸多次。
:::

目前沒有經驗證的方法，能在不用電腦的情況下透過 TCP 連接埠 5555 啟用網路 ADB。請先使用上述 USB 方式。單獨開啟 Meta 的 ADB 開關，尚不能確認可透過網路安裝。USB 安裝程式會設定後續更新所需的網路偵錯，無需 root。

<a id="installing-panel-assistant"></a>

## 安裝 Panel Assistant

按照上文開啟 ADB，並用 USB-C 將 Portal 接到電腦。接著從 Home Assistant 透過 [USB 安裝程式](/zh-hant/install/install-over-usb/)安裝面板應用程式。安裝、連線和更新面板應用程式都需要 Panel Assistant。實測的 Portal 正常完成安裝，面板應用程式隨後開啟儀表板設定畫面，並在初次啟動時自動選用 Portal 10 吋（第 2 代）的設定檔。

在 Portal 上安裝時，Panel Assistant 也會做好面板的初始設定。它會將面板應用程式設為主畫面、授予麥克風權限，並停用 Meta 的螢幕保護程式及向上滑動列。這些項目都無法在 Meta 自己的設定應用程式中變更。第一次開啟攝影機時，Portal 螢幕會要求授予攝影機權限。

你可以自行選擇**儀表板的縮放比例**。使用 Portal 的原生密度時，儀表板會比其他橫向面板顯示得更大。硬體設定檔預設將**縮放 (%)** 設為 **85**，讓 Android 自己的畫面保持清晰。如果偏好其他大小，可以在[內建轉譯器](/zh-hant/manage/built-in-renderer/)的設定中調整。

接著按照一般步驟，在 Panel Assistant [新增面板](/zh-hant/install/installing-ha-paneld/)。

<a id="what-works"></a>

## 可用功能

- **儀表板**可在 Meta 自家的 WebView 中順暢顯示（Chromium 131，以及 Meta 在 2026 年 11 月更新後的 Chromium 138）。
- **攝影機。** 和其他面板一樣預設關閉，可在「設定」的「**攝影機**」卡片上開啟。啟用後會向 Home Assistant 提供 1280×720 串流和靜態影像。使用時，Portal 的綠色攝影機指示燈會亮起。
- **麥克風、喚醒詞與語音回覆。** 實測成功辨識喚醒詞，Home Assistant 的語音流程也透過 Portal 的喇叭回覆。請參閱[語音助理](/zh-hant/manage/voice-assistant/)。
- **環境光及色彩資料**由標準 Android 感測器提供，供自適應亮度和 Home Assistant 使用。
- **無需 root 即可完全關閉螢幕。** 面板應用程式使用 Android 自己的休眠逾時設定關閉螢幕，因此背光會完全熄滅，不會只是降到最低亮度。對 Portal 而言，將亮度設為零後畫面仍然可見。如果逾時設定沒有生效，應用程式會先嘗試用 Android 裝置管理員的螢幕鎖定功能。若兩種方式都不成功，則會將螢幕調暗。
- **喚醒。** 點兩下螢幕即可喚醒。有人在附近移動時，Meta 自己的動作偵測也會喚醒螢幕。
- 面板應用程式導覽列中的「**啟動器**」按鈕會開啟應用程式自己的啟動器。設定檔讓它略過 Meta 的啟動器，因為後者顯示的是時鐘，而非應用程式清單。

<a id="current-limitations"></a>

## 目前的限制

- **自動休眠預設關閉，建議維持關閉。** Portal 沒有接近感測器，所以面板應用程式無法判斷面板前是否有人。實測時，有人坐在面板前一段時間未觸控，螢幕便進入休眠，接著又被 Meta 的動作偵測喚醒，如此反覆。只要偵測到動作就會喚醒螢幕，包括有人經過。實測有時房間裡沒人，螢幕也會喚醒。其他應用程式無法讀取該偵測結果，因此面板應用程式無法將它用於在場偵測。你仍可在 Home Assistant 開關螢幕。
- **兩個攝影機使用指示。** 面板應用程式會在螢幕頂端中央顯示攝影機使用中的指示，而 Portal 的鏡頭及綠色指示燈位於左上角。畫面上的指示在這台裝置上是重複的，也無法關閉。
- **Meta 的音量滑桿不會改變媒體音量**，而語音回覆和廣播使用的是媒體音量。初始媒體音量可能為零，導致第一則回覆沒有聲音。請用面板的「**面板音量**」設定或 Home Assistant 的音量實體調整。Meta 的滑桿不會改變它。
- **大多數 Android 設定無法從面板存取。** Meta 用自家的精簡版設定應用程式取代了 Android 的設定應用程式。Panel Assistant 會在安裝時套用面板應用程式所需的設定。Android 的其他設定無法直接在面板上變更。

:::danger
**請勿停用 Meta 的設定應用程式（`com.facebook.alohaapps.devicesetup`），也不要移除 Meta 帳號。** 實測移除帳號並停用該應用程式後，Portal 的 ADB 開關和 Meta 的螢幕上恢復原廠設定功能都無法使用，只能透過[硬體重設](#recovery-factory-reset)恢復。請保留 Meta 的帳號、設定及設定應用程式。
:::

<a id="updates"></a>

## 更新

自行安裝應用程式更新需要 root，因此 Portal 無法自行更新。Panel Assistant 會透過網路偵錯更新。Portal 每次重新啟動時都會關閉網路偵錯，包括停電後重新開機。此時面板會繼續使用目前的版本，Home Assistant 則會顯示一項修復事項，詳見[更新與復原](/zh-hant/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)。

若要讓 Panel Assistant 再次更新，請開啟 [ADB](#enabling-adb)，用 USB 將 Portal 接到電腦，再從 Home Assistant 啟動 USB 安裝程式，詳見[面板無法更新時](/zh-hant/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)。如果 Portal 已安裝面板應用程式，安裝程式不會安裝任何內容，只會重新開啟網路偵錯，好讓 Panel Assistant 執行更新。更新後請確認 Portal 仍將儀表板開啟為[主畫面](#installing-panel-assistant)。

<a id="privacy"></a>

## 隱私權

Portal 仍是搭載 Meta 軟體的 Meta 裝置，面板應用程式不會改變這一點。以下是單台實機的量測結果，範圍未涵蓋完整的稽核。

**Meta 的軟體。** 恢復原廠設定後約 25 分鐘內，Meta 的所有應用程式總共上傳了約 3 MB。Meta 的攝影機分析與在場偵測服務各傳送不到 0.05 MB。持續上傳影片的流量會大得多，因此在這段時間內未觀察到影片上傳。不過測試時間很短，仍可能有偶發上傳。多項 Meta 服務會持續連線至 Meta 的伺服器。Meta 的系統軟體也會記錄分析事件，包括隱私滑桿的每一次使用，以及攝影機指示燈的狀態。

**Meta 的攝影機分析不會點亮綠燈。** Meta 自己的動作與在場偵測使用獨立、資料量較少的攝影機串流持續觀察房間，期間不會開啟攝影機指示燈。綠燈只表示其他應用程式正在使用的攝影機串流。面板應用程式無法開啟 Meta 的分析串流，所以每當面板應用程式使用攝影機，綠燈就會亮起。

**面板應用程式會反映隱私滑桿的狀態。** 滑桿移到遮住攝影機的位置時，Android 會回報攝影機無法使用，面板應用程式的攝影機也會停止提供影像。在麥克風關閉的位置，面板應用程式的語音助理沒有收到聲音。在 1.0 版中，面板應用程式除了參考 Android 的靜音狀態，也會接收 Meta 的隱私事件，因此可以顯示麥克風靜音。實際切換滑桿，以及在麥克風開啟時啟動裝置，這兩種情況下的狀態回報仍未經驗證。

**面板應用程式。** 攝影機在手動啟用前保持關閉。啟用後，你的區域網路上的用戶端可取得串流。若已允許存取麥克風，串流也會包含室內聲音。Assist 和 Home Assistant 實體會使用你自己的 Home Assistant 連線。

<a id="recovery-factory-reset"></a>

## 復原：恢復原廠設定

Portal 的硬體重設無需 Meta 應用程式、可正常使用的螢幕或 ADB：

1. 拔掉電源，並**拔除連接電腦的所有 USB 線**。
2. **同時按住兩個音量鍵**，重新接上電源。保持按住，直到 Portal 顯示正在清除資料。

重設會清除所有內容，包括面板應用程式及其設定。之後請重新完成 Meta 的設定流程，[啟用 ADB](#enabling-adb)並[安裝 Panel Assistant](#installing-panel-assistant)。

:::caution
**在 USB 線仍接著電腦時，按住同樣的按鍵組合不會重設 Portal。** 這會啟動 Qualcomm 緊急下載模式，此時在電腦上會看到一個 Qualcomm USB 裝置。進入此模式不會變更任何內容。請拔掉電源以離開該模式，拔除 USB 線後再試一次。
:::

<a id="firmware"></a>

## 韌體

社群研究回報，此型號在裝置代號為 `omni`、韌體為 `3051355900018050`、核心為 `4.9.227-perf+` 時，是 CVE-2026-43499 的已測試目標。可能的用途、限制和資料來源請參閱[系列頁面的安全性及佈建說明](/zh-hant/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。Panel Assistant 尚未獨立測試此漏洞利用方式。

請參閱 [Portal 10 吋（第 2 代）韌體目錄](/zh-hant/hardware/firmware/builds/meta-portal-10-gen2/)，其中收錄已編入目錄的建置版本、Meta 的原始下載網址與 Internet Archive 副本。

<a id="source"></a>

## 資料來源

[Meta 開發人員文件的 Portal Android 應用程式設定說明](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)提供 ADB 操作步驟和支援型號清單。
