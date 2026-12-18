---
title: Meta Portal 系列
description: 說明哪些 Meta Portal 型號可執行 Panel Assistant、各型號的支援程度、面板應用程式如何辨識型號，以及購買二手或未拆封的 Portal 作為 Home Assistant 壁掛面板前應注意的事項。
vendor: Meta
panelIndex: true
sidebar:
  label: 概覽
  order: 0
sourceCommit: 8c7d72f1542ef68fa4ee7ee5cb4e71d20153e850
---

目前找不到與韌體目錄所收錄的 Portal 建置編號相符的原廠發行說明。韌體目錄記錄套件中繼資料及保存的下載檔案。Meta 的產品公告無法證明個別建置版本有哪些變更。

:::note
**已有一款型號經過實機檢查：[Portal 10"（第 2 代）](/zh-hant/hardware/panels/meta/portal-10-gen2/)。** 該頁記錄實測結果，包括可用與不可用的功能，以及重要的設定步驟。面板應用程式從 1.0 版起支援 Portal，並提供兩種 Portal 設定檔。較早的版本會使用通用設定檔。Panel Assistant 1.1 為 Portal（第 1 代）、Portal+（第 1 代）和 Portal Go 各新增專用設定檔。本頁其餘型號的資訊均來自 Meta 開發者文件與使用者的公開回報，尚未經過實機確認。
:::

Meta（原 Facebook）自 2018 年起販售 Portal，這是一款主打視訊通話的智慧顯示器。Meta 在 2022 年停止販售消費者機型（[MobileSyrup，2022 年 6 月](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)）。每款 Portal 都在 Meta 自家介面的底層執行 Android。依 Meta 開發者文件，所有型號都有 **Settings › Debug**（設定 › 偵錯）下的 **ADB Enabled** 開關（[Meta：設定 Portal 以開發 Android 應用程式](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)）。有了這個開關，Panel Assistant 就能安裝面板應用程式。Portal 因此成了少數價格低、容易買到，又無需 root 就能用作 Home Assistant 面板的智慧顯示器。

Portal 是值得考慮的二手選擇。它有做工良好的 10 吋螢幕、攝影機、麥克風、喇叭和隱私滑桿，價格通常很低。與專用壁掛面板相比，Portal 有額外條件，其中最主要的是 Meta 帳號必須保持登入，偵錯連線也無法在重新啟動後保留。購買前請閱讀 [10"（第 2 代）頁面](/zh-hant/hardware/panels/meta/portal-10-gen2/#before-you-buy)。

<a id="also-sold-as"></a>

## 其他名稱

Facebook Portal、Meta Portal、Portal (2nd gen)、Portal 10"、Portal Mini、Portal+、Portal Plus、Portal Go。型號 WD50JM（10 吋第 2 代），裝置代號 `omni`、`aloha`、`ohana`、`cipher` 和 `terry`，Meta 軟體套件前綴 `com.facebook.aloha`。

<a id="models-and-support"></a>

## 型號與支援狀態

| 型號                                                                 | 推出年份 | 螢幕                        | Android | 裝置代號                 | Panel Assistant 支援狀態                                                                                                     |
| -------------------------------------------------------------------- | -------- | --------------------------- | ------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Portal (2nd gen)**                                                 | 2019     | 10.1 吋、1280×800、橫向     | 10      | `omni`（實測）           | **[初步支援](/zh-hant/hardware/panels/meta/portal-10-gen2/)**，已測試一台，有專用硬體設定檔                                  |
| [Portal Mini](/zh-hant/hardware/panels/meta/portal-mini/)            | 2019     | 8 吋、1280×800              | 10      | `omni`（一位使用者回報） | 系列設定檔，未經測試                                                                                                         |
| [Portal+ (2nd gen)](/zh-hant/hardware/panels/meta/portal-plus-gen2/) | 2021     | 14 吋、2160×1440            | 10      | `cipher`（社群回報）     | 未經測試。使用系列設定檔                                                                                                     |
| [Portal Go](/zh-hant/hardware/panels/meta/portal-go/)                | 2021     | 10.1 吋、1280×800，內建電池 | 10      | `terry`（社群回報）      | 未經測試。Panel Assistant 1.1 提供專用設定檔，尚未經實機確認                                                                 |
| [Portal (1st gen)](/zh-hant/hardware/panels/meta/portal-gen1/)       | 2018     | 10.1 吋、1280×800           | 9       | `aloha`（使用者回報）    | 未經測試。Panel Assistant 1.1 提供專用設定檔，尚未經實機確認。採用較舊的平台，感測器較少。據回報有環境光感測器，無動作感測器 |
| [Portal+ (1st gen)](/zh-hant/hardware/panels/meta/portal-gen1/)      | 2018     | 15.6 吋、1920×1080、可旋轉  | 9       | `aloha`（使用者回報）    | 未經測試。Panel Assistant 1.1 提供專用設定檔，尚未經實機確認                                                                 |
| Portal TV                                                            | 2019     | 無螢幕，需接電視            | 9       | `ripley`（使用者回報）   | **不支援**，裝置本身沒有螢幕或觸控輸入                                                                                       |

Android 版本以 Meta 開發者文件為準。第 2 代系列、Mini 和 Go 使用 Android 10，第 1 代型號使用 Android 9。兩者均高於 Panel Assistant 要求的最低版本 Android 8.0。

<a id="how-to-tell-which-model-you-have"></a>

## 如何辨識型號

**10 吋（第 2 代）**的標籤上印有型號 **WD50JM**。查看二手商品時，請找這個型號。賣家往往只寫「Portal」，而第 1 代採用不同的舊平台。

自動選擇設定檔時，面板應用程式依據 Android 回報的裝置資訊辨識 Portal。Meta 印在外盒上的名稱不影響辨識結果。

- 型號回報為 **Portal** 且裝置代號為 **`omni`** 時，會辨識為 10 吋（第 2 代），並套用其[專用設定檔](/zh-hant/hardware/panels/meta/portal-10-gen2/)，依實測結果啟用攝影機、麥克風與光線感測器。
- 在 Panel Assistant 1.1 中，回報 **`terry`** 的 Portal 會使用 Portal Go 的專用設定檔。第 1 代 Portal 回報硬體識別碼 **`ohana`** 時，會使用 Portal（第 1 代）設定檔。裝置及硬體識別碼皆為 **`aloha`** 時，則會使用 Portal+（第 1 代）設定檔。這三個設定檔皆尚未經過實機確認。
- 其他回報 **`omni`**（Android 10 平台，據回報 Mini 也使用此平台）、**`aloha`** 或 **`ohana`**（第 1 代 Portal 與 Portal+ 的 Android 9 平台），或 **`cipher`**（據回報為 Portal+ 第 2 代所用）的 Portal，會使用 **Meta Portal 系列設定檔**。這個設定檔保留真正關閉螢幕的功能與對 Meta 啟動器的處理方式，攝影機和麥克風是否可用則交由面板自行檢查。這些型號尚未實測，因此設定檔不宣告光線感測器，也不指定螢幕密度。
- 回報其他代號的 Portal 會使用[通用設定檔](/zh-hant/install/supported-panels/#every-other-android-panel)，包括回報 `ripley` 的 Portal TV。

面板應用程式的診斷資訊會顯示所選的設定檔。如果你有 Portal Mini、Portal+ 或 Portal Go，歡迎[回報](https://github.com/panel-assistant/android/issues)裝置代號及所選的設定檔，協助確認[面板清單](/zh-hant/install/supported-panels/)中對應的項目。

<a id="what-applies-to-the-whole-family"></a>

## 全系列適用的事項

以下事項來自 Meta 的文件或其共用軟體的特性，已在 10 吋（第 2 代）上確認。其他型號預期也適用，仍有待驗證。

- **ADB 由 Meta 的設定控制，位於 Android 開發人員選項之外。** 開關位於 **Settings › Debug › ADB Enabled**。Meta 文件指出，若畫面要求輸入 PIN，請輸入 PIN。實測裝置使用的是初次設定時替 Meta 帳號建立的 PIN。
- **必須先登入 Meta 帳號，才能進入設定。** Meta 提供 Facebook 和 WhatsApp 登入，實測僅 Facebook 能成功登入。把 Portal 當作面板使用期間，請保持帳號登入。[10"（第 2 代）頁面](/zh-hant/hardware/panels/meta/portal-10-gen2/#before-you-buy)說明了原因。
- **原廠韌體沒有 root 權限。** 零售版 Portal 出廠時搭載鎖定的正式建置版本，沒有 `su`，也沒有已知的 bootloader 解鎖方式。社群研究已回報可在特定建置版本上暫時以特權執行佈建，見 [CVE-2026-43499](#cve-2026-43499-and-community-provisioning)。Panel Assistant 在 Portal 上無需 root，但需要 root 的自行更新與以螢幕截圖為基礎的遠端控制功能無法使用。實測的 Portal 執行 Android 10，低於無 root 時透過無障礙服務擷取螢幕截圖所需的 Android 11。
- **設定過程中，Panel Assistant 會嘗試關閉回報 `omni` 或 `aloha` 的 Portal 的套件驗證功能。** 關閉後，Android 安裝程式在安裝應用程式及其更新時會略過 Meta 的簽章檢查，面板應用程式的更新也在此範圍內。設定過程會記錄之後要還原的驗證設定。首次記錄時若驗證功能已關閉，則會記錄原廠預設的啟用狀態。在 Panel Assistant 中選擇 **Remove from this panel**（從此面板移除）時，會嘗試透過網路 ADB 還原記錄的設定。還原失敗時仍可繼續移除應用程式。
- **Meta 自家的 WebView。** 經驗證的原廠韌體只接受 Meta 的 WebView，因此只有 Meta 能提高版本。實測的 Portal 10 吋（第 2 代）出廠時搭載 Chromium **131**。2026 年 11 月，Meta 自家的更新程式安裝了 WebView 16.0.1（Chromium **138**）。Chromium 138 已不再收到 Chromium 安全性修正，不過目前沒有儀表板故障可歸因於它。下述社群佈建研究尚未確認有其他 WebView 升級方式。其他 Portal 型號的版本與可升級上限仍未經驗證。
- **Meta 正逐步停止 Portal 的服務。** Meta 在 2022 年停止販售 Portal，此後陸續撤除部分功能。未來可能有更多 Meta 自家的服務停止運作，登入方式也可能受影響。面板應用程式不依賴這些服務，但 Meta 帳號與需要透過帳號才能開啟的 ADB 開關，都由 Meta 掌控。

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 與社群佈建研究

**截至 2026 年 10 月 29 日：** [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) 於 2026 年 5 月 21 日公開。這是 Linux 核心 rtmutex/futex 鎖定機制中的漏洞，可能讓已在本機執行的程式碼取得更高權限。[官方 CVE 紀錄](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json)將其評為高風險，CVSS 3.1 分數為 **7.8**。惡意應用程式等不受信任的本機程式碼可能藉由此漏洞控制裝置，裝置擁有者也可藉此變更原本受限制的設定。

[社群對 Portal 佈建方式的研究](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088)將 GhostLock 漏洞利用方式調整至 Portal 韌體。研究作者[回報已測試以下特定組合](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models)。

| 型號                 | 代號     | Android | 韌體建置編號       | 核心版本        |
| -------------------- | -------- | ------- | ------------------ | --------------- |
| Portal (1st gen)     | `aloha`  | 9       | `1041515800015050` | `4.4.153+`      |
| Portal+ (1st gen)    | `aloha`  | 9       | `1041515800015050` | `4.4.153+`      |
| Portal 10" (2nd gen) | `omni`   | 10      | `3051355900018050` | `4.9.227-perf+` |
| Portal Mini          | `omni`   | 10      | `3051355900018050` | `4.9.227-perf+` |
| Portal+ (2nd gen)    | `cipher` | 10      | `4051355900018050` | `4.9.227-perf+` |
| Portal Go            | `terry`  | 10      | `5051355900018050` | `4.9.227-perf+` |

以上僅為研究作者回報可利用該漏洞的組合，Panel Assistant 未獨立驗證，也無法據此推論所有韌體版本皆受支援。連結中的來源記錄了完整的韌體指紋。研究專案也列出 Portal TV，但 Panel Assistant 仍不支援該型號。

該專案回報，暫時以特權執行即可讓無線 ADB 在重新啟動後繼續可用、變更受限制的音訊設定，或安裝功能有限的輔助程式，無須安裝永久保留的 `su` 或 root 常駐程式。該專案建議的 `kiosk` 預設組態會安裝另一個應用程式，將其設為主畫面和裝置擁有者，並移除 Meta 帳號及停用服務。因此，採用此組態會以另一個應用程式取代 Panel Assistant。

Panel Assistant 仍採用既有的[原廠韌體 USB 安裝方式](/zh-hant/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant)，未整合此漏洞利用方式。嘗試利用漏洞可能讓裝置當機或重新啟動，永久保留的佈建變更也無法修補漏洞。這些頁面所列的原廠韌體實測結果及型號支援狀態維持不變。

<a id="firmware"></a>

## 韌體

下列目錄列出已收錄的建置版本、Meta 原始下載網址及 Internet Archive 的存檔。原始下載網址為有簽章的 CDN 連結，可能到期失效。

- [Portal (1st gen)](/zh-hant/hardware/firmware/builds/meta-portal-10-gen1/)。
- [Portal+ (1st gen)](/zh-hant/hardware/firmware/builds/meta-portal-plus-gen1/)。
- [Portal 10" (2nd gen)](/zh-hant/hardware/firmware/builds/meta-portal-10-gen2/)。
- [Portal Mini](/zh-hant/hardware/firmware/builds/meta-portal-mini-8/)。
- [Portal+ (2nd gen)](/zh-hant/hardware/firmware/builds/meta-portal-plus-gen2/)。
- [Portal Go](/zh-hant/hardware/firmware/builds/meta-portal-go/)。
- [Portal TV](/zh-hant/hardware/firmware/builds/meta-portal-tv/)，無法作為 Panel Assistant 面板。

<a id="sources"></a>

## 資料來源

- [Meta 開發者文件：設定 Portal 以開發 Android 應用程式](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)說明 **Settings › Debug › ADB Enabled** 的操作程序，並列出支援的型號及其 Android 版本。
- [MobileSyrup，2022 年 6 月](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)報導 Meta 停售消費者版 Portal。
