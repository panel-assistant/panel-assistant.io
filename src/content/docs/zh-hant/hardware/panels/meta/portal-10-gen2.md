---
title: Meta Portal 10 吋（第 2 代）
description: Meta Portal 10 吋（第 2 代，型號 WD50JM）的硬體資訊與選購建議。這款智慧顯示器採用 Qualcomm QCS605，執行 Android 10，資料來自未取得 root 權限、執行 Panel Assistant 的實機量測。
vendor: Meta
model: Portal 10 吋（第 2 代），WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10.1 吋，1280 × 800
support: 初步支援
root: 無需 root，使用 Meta 的 ADB 開關即可進行設定
webview_ships_with: '韌體 3051355900018050 搭載 Meta WebView，Chromium 131.0.6778.39'
webview_can_reach: 'Chromium 138。僅能透過製造商更新：Meta 在 2026 年 11 月將 WebView 更新至 16.0.1。系統不接受其他提供者。此 Chromium 主版本已不再收到安全性修正。'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10 吋（第 2 代）
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Portal 10 吋（第 2 代）的型號為 **WD50JM**，無需 root 即可當作 Home Assistant 面板使用。先用 Facebook 登入，再[開啟 ADB](#enabling-adb)，讓電腦可以安裝應用程式。接著[透過 USB 安裝](#installing-panel-assistant)。

Portal 需要 1.0 以上版本的面板應用程式才受支援。

:::caution
**請保持 Meta 帳號登入，並且不要停用 Meta 的設定應用程式（`com.facebook.alohaapps.devicesetup`）。** 實測登出帳號並停用該應用程式後，Portal 的 ADB 開關和 Meta 在螢幕上提供的恢復原廠設定功能都消失了。最後只能透過[硬體重設](#recovery-factory-reset)恢復，但這會清除所有內容。
:::

<a id="enabling-adb"></a>

## 啟用 ADB

你需要一台裝有 Chrome、Edge 或其他 以 Chromium 為基礎的瀏覽器的電腦，以及一條 USB-C 資料線。

1. 在 Meta 的設定流程中，用 Facebook 登入。如果可以，請拒絕下載韌體。Meta 沒有公開降版方式。
2. 在 Portal 上開啟**設定 › 偵錯**。
3. 輕觸一次**啟用 ADB**。系統要求時，輸入你登入的 Meta 帳號的 PIN。
4. 透過 USB-C 將 Portal 接到電腦。
5. 第一次連線時，在 Portal 上輕觸**允許**。使用 USB 安裝程式時，按下**尋找我的面板**後才會出現提示。

**不論 ADB 開啟還是關閉，「啟用 ADB」的外觀都完全相同，每輕觸一次就會切換狀態。** 若要確認，請啟動 [USB 安裝程式](/zh-hant/install/install-over-usb/)，按下**尋找我的面板**。如果清單中沒有 Portal，請再輕觸一次**啟用 ADB**，然後重新檢查。

如果已安裝面板應用程式，請改用以下方式完成步驟 2 和 3。在應用程式的導覽列中輕觸**啟動器**，開啟**開發人員選項**，再開啟 **USB 偵錯**。

目前沒有經驗證的方法，能在不用電腦的情況下開啟網路偵錯（透過網路使用 ADB）。

<a id="installing-panel-assistant"></a>

## 安裝 Panel Assistant

1. 從 Home Assistant 啟動 [USB 安裝程式](/zh-hant/install/install-over-usb/)。
2. Portal 顯示儀表板設定畫面時，在 Panel Assistant [新增面板](/zh-hant/install/installing-ha-paneld/)。

安裝程式會將面板應用程式設為主畫面，並授予麥克風和攝影機權限。它也會停用 Meta 的螢幕保護程式及向上滑動列。

安裝程式也會嘗試停用 Android 的套件驗證工具。如果成功，Portal 就不再檢查新應用程式是否由 Meta 簽署。

如果儀表板大小不合適，請在[內建轉譯器](/zh-hant/manage/built-in-renderer/)的設定中調整**縮放 (%)**。

<a id="before-you-buy"></a>

## 購買前須知

- **你需要 Facebook 帳號。** 可以為面板另外開一個帳號。實測無法使用 WhatsApp 登入。
- **帳號必須保持登入。** 未登入時，我們找不到重新開啟 ADB 的方法。
- **ADB 不會一直保持開啟。** 據回報，ADB 會在每次重新啟動後自行關閉，實測每次重新啟動也都會中斷網路偵錯。一般[更新](#updates)不需要這兩項功能。
- **Meta 正逐步停止支援 Portal。** Meta 的服務可能會停止運作，登入方式也可能失效。

如果希望每次重新啟動後自動恢復 USB 偵錯，請開啟**保持 USB ADB 開啟**。這個選項位於面板的**設定**頁面，在進階的**系統**設定中。

<a id="what-works"></a>

## 可用功能

我們在一台未取得 root 權限的零售版 Portal 上進行測試，韌體為 `QKQ1.210213.001.3051355900018050`（安全性修補程式日期為 2020-08-05）。這台裝置之後已更新至韌體 `3051392000021050`，應用程式仍可正常運作。

- **儀表板：** 運作順暢。
- **攝影機：** 預設關閉。可在「設定」的**攝影機**卡片上開啟。
- **語音：** 麥克風、喚醒詞和語音回覆都能搭配[語音助理](/zh-hant/manage/voice-assistant/)使用。
- **環境光：** 可感測亮度和色彩。
- **關閉螢幕：** 背光會完全熄滅。
- **喚醒：** 點兩下螢幕即可喚醒。附近有動靜時也會喚醒螢幕。

<a id="current-limitations"></a>

## 目前的限制

- **自動休眠預設關閉，請維持關閉。** 即使你就在螢幕前，螢幕也可能反覆關閉又喚醒。
- **第一則語音回覆可能沒有聲音。** 初始媒體音量可能為零。請在 Home Assistant 中使用面板的**媒體播放器**實體調整音量。
- **Meta 的設定應用程式會隱藏 Android 的設定應用程式。** 若要開啟 Android 的設定，請在面板應用程式的導覽列中輕觸**啟動器**，再輕觸**設定**。
- **在面板應用程式 1.1.0-rc2 之前，無法關閉應用程式在螢幕上顯示的攝影機使用指示。**

<a id="updates"></a>

## 更新

從 Home Assistant 啟動更新。如果 Android 的安裝提示一直停留在 Portal 螢幕上，請輕觸**安裝**。從 1.0 版起，重新啟動後也能更新，無需 root 或網路偵錯。

如果面板應用程式沒有安裝更新的權限，Portal 重新啟動後，Home Assistant 會顯示一項修復事項。從 1.1.0-rc2 起，如果 Android 的套件驗證功能拒絕更新，也會顯示修復事項。這兩種情況都請按照以下步驟操作：

1. 開啟 [ADB](#enabling-adb)，用 USB 將 Portal 接到電腦。
2. 按照[面板無法更新時](/zh-hant/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)的說明，從 Home Assistant 啟動 USB 安裝程式。安裝程式會重新開啟網路偵錯，讓更新得以進行。
3. 再次啟動更新，然後確認 Portal 仍會將儀表板開啟為主畫面。

<a id="privacy"></a>

## 隱私權

Portal 仍會執行 Meta 的軟體。我們並未進行完整稽核。

- **Meta 的攝影機分析不會點亮綠燈。** Meta 的動作與在場偵測會透過獨立、資料量較少的攝影機串流持續觀察房間。
- **每當面板應用程式使用攝影機，綠燈就會亮起。** 面板應用程式無法開啟 Meta 的串流。
- **Meta 的應用程式會連線至 Meta。** 恢復原廠設定後約 25 分鐘內，這些應用程式共上傳了約 3 MB。我們未觀察到影片上傳，但測試時間太短，無法排除這種可能性。
- **Meta 會記錄活動，** 包括隱私滑桿的使用情形和攝影機指示燈的狀態。
- **隱私滑桿對面板應用程式有效。** 遮住攝影機時，應用程式收不到任何影像。滑桿移到關閉麥克風的位置時，語音助理沒有收到任何聲音。
- **從 1.0 版起，滑桿在該位置時，應用程式會回報麥克風已靜音。** 我們尚未在 Home Assistant 中確認這一點。
- **攝影機開啟時，可在你的區域網路上存取面板應用程式的攝影機串流。** 若已允許存取麥克風，串流也會包含室內聲音。

<a id="recovery-factory-reset"></a>

## 復原：恢復原廠設定

重設會清除所有內容，包括面板應用程式及其設定。即使沒有 Meta 的應用程式、可正常使用的螢幕或 ADB，也能重設。重新設定時需要登入 Meta，因此請勿重設運作正常的 Portal。

1. 拔掉電源，並**拔除連接電腦的所有 USB 線**。
2. **同時按住兩個音量鍵**，重新接上電源。保持按住，直到 Portal 顯示正在清除資料。
3. 重新完成 Meta 的設定流程，[啟用 ADB](#enabling-adb) 並[安裝 Panel Assistant](#installing-panel-assistant)。

如果電腦將 Portal 顯示為 Qualcomm USB 裝置，表示重設並未開始。所有內容都維持原狀。請從步驟 1 重新開始。

<a id="specifications"></a>

## 規格

其他販售名稱包括 Meta Portal、Facebook Portal、Portal（第 2 代）和 Portal 10"。Android 回報的型號為 `Portal`，裝置為 `omni`。

|          |                                                                |
| -------- | -------------------------------------------------------------- |
| SoC      | Qualcomm **QCS605**，8 核心                                    |
| RAM      | 約 **3 GB**                                                    |
| 儲存空間 | 6.7 GB 供應用程式和資料使用，設定後約剩 3.9 GB。沒有記憶卡插槽 |
| 螢幕     | **1280×800** 橫向，10.1 吋                                     |
| Android  | 10（API 29），arm64-v8a                                        |
| 感測器   | 加速度計與傾斜感測、環境光及色彩感測。**沒有接近感測器**       |
| 攝影機   | **1300 萬像素**。應用程式可取得 1280×720 畫面                  |
| 音訊     | 兩個麥克風、一個喇叭                                           |
| 隱私防護 | 三段式滑桿：全部開啟、遮住攝影機、遮住攝影機並關閉麥克風       |
| 按鈕     | 只有音量鍵。沒有電源按鈕                                       |
| 無線通訊 | Wi-Fi、藍牙（支援低功耗藍牙）                                  |
| Root     | 無。沒有已知的開機載入程式解鎖方式                             |

<a id="firmware"></a>

## 韌體

[韌體目錄](/zh-hant/hardware/firmware/builds/meta-portal-10-gen2/)列出各建置版本和下載連結。開機載入程式已鎖定，因此無法刷入映像檔。關於社群對此韌體的研究，請參閱 [CVE-2026-43499](/zh-hant/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。Panel Assistant 尚未測試這項研究成果。
