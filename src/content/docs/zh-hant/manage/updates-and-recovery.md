---
title: 更新與復原
description: 讓面板應用程式維持最新版本，並了解發生問題時可以復原哪些內容。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## 更新面板

1. 為確保有備份，請先[建立備份](#make-a-backup)。
2. 在 Home Assistant 中，開啟 **設定 → 系統 → 更新**，找到面板的更新實體。
3. 如果有較新版本，請安裝。Panel Assistant 會確認面板恢復正常運作。

在支援的面板上，更新時也能安裝相容的 System WebView，負責顯示儀表板。如果這個步驟一直未完成，請在面板更新的[修復項目](/zh-hant/home-assistant/repairs/)中選擇 **再試一次**。其他面板請參閱[更新系統 WebView](/zh-hant/hardware/guides/update-the-webview/)。

<a id="automatic-updates"></a>

### 自動更新

Panel Assistant 1.0 只會在你要求時更新面板。在 Panel Assistant 1.1 中，開啟 **所有面板 → 設定**，在 **系統** 下找到 **自動更新面板**。

- **開啟：** 更新 Panel Assistant 時，也會逐一在所有面板上安裝對應版本的面板應用程式。已關機的面板會在重新開機後安裝更新。
- **關閉：** 只有在你要求時才會開始更新。

全新安裝時預設開啟。如果你在 1.1 版之前就已加入面板，則預設關閉。

<a id="panels-that-need-adb"></a>

### 需要 ADB 的面板

部分面板無法自行安裝應用程式更新。Panel Assistant 會透過 Android 的偵錯連線 ADB 更新這些面板。

如果面板需要授權，Home Assistant 會顯示列出面板名稱的修復項目。請依照修復項目的指示，在該面板出現提示時允許偵錯。

你可以稍後[撤銷授權](/zh-hant/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)。

<a id="a-panel-that-cannot-be-updated"></a>

### 無法更新的面板

如果需要 ADB 的面板無法再使用 ADB，面板會繼續執行目前的版本。Home Assistant 偵測到這個問題時，會顯示列出面板名稱的修復項目。在 Panel Assistant 1.1 中，如果面板已連線，通常會在更新失敗後才偵測到問題。

製造商的韌體更新、恢復原廠設定，或製造商提供的原廠軟體還原功能，都可能關閉 ADB。大多數面板重新開啟開發人員選項和 USB 偵錯後，就能恢復更新。請參閱[準備面板](/zh-hant/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)。

如果修復項目仍然顯示，或面板自行關閉網路偵錯，請使用 USB 傳輸線。例如，Meta Portal 重新啟動後或 Shelly Wall Display 重設後，都可能發生這種情況。

在 Sonoff NSPanel Pro 120P 上，使用 USB 可能會清除面板的應用程式和設定，因此請[先嘗試透過網路連線](/zh-hant/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging)。

1. 如果面板直接接上市電，從牆上拆下面板前，請先關閉斷路器。面板連接電腦期間，請保持斷路器關閉。
2. 用 USB 傳輸線將面板連接到電腦。
3. 依照[透過 USB 安裝](/zh-hant/install/install-over-usb/#it-starts-inside-home-assistant)的說明，從 Home Assistant 啟動 USB 安裝程式。不必先移除應用程式。
4. 如果面板顯示提示，請勾選 **一律允許這部電腦進行偵錯**，再點選 **允許**。等到安裝程式顯示 Panel Assistant 已能再次連線至面板。
5. 從 Home Assistant 安裝面板更新。更新會保留面板的設定和歷程記錄。

如果 Home Assistant 也顯示 **允許在 … 上更新**，表示面板尚未授權這個 Home Assistant：

1. 開啟該修復項目。或依序進入 **設定**、**裝置與服務**、**Panel Assistant**，為該面板選取 **設定**，再選擇 **允許更新**。
2. 面板顯示提示時，請勾選 **一律允許這部電腦進行偵錯**，再點選 **允許**。

<a id="what-an-update-protects"></a>

## 更新會保護哪些內容

從 Home Assistant 更新面板應用程式前，Panel Assistant 會嘗試備份面板設定並驗證備份。如果備份失敗：

- **Panel Assistant 1.0** 會停止更新。
- **Panel Assistant 1.1** 會在面板持續忙碌時停止更新。其他大多數情況下，即使沒有新的備份，也會繼續更新，並顯示 **更新前備份失敗** 通知。

請參閱[備份包含哪些內容及如何還原](/zh-hant/manage/install-safety/#backed-up-before-app-updates)。

<a id="make-a-backup"></a>

### 建立備份

如果不確定變更會有什麼影響，請先備份。

1. 在 Panel Assistant 側邊欄選擇面板，然後開啟 **安裝**。
2. 在 **備份與還原** 下選擇 **下載備份**。輸入密語以取得加密的 `.hpb` 檔案，或選擇未加密的 `.zip` 檔案，並保留下載的檔案。

若要在另一部面板上使用備份，請參閱[更換故障的面板](/zh-hant/manage/replace-a-panel/)。

<a id="if-a-restore-does-not-complete"></a>

### 如果還原未完成

在 Panel Assistant 1.1 中，如果還原失敗、只還原部分內容或還原中斷，面板會開啟 **REST API** 設定。這樣你仍可透過網路連線至面板，再試一次。

如果還原中斷，應用程式會在下次啟動時開啟這項設定。如果面板無法儲存變更，還原結果會指出這個問題。應用程式會在下次啟動時再次嘗試儲存。

若要關閉這項設定，請在面板上或 Panel Assistant 側邊欄中的面板頁面開啟 **設定**。**REST API** 位於 **系統** 下的進階設定中。如果你在其他裝置上透過面板位址開啟頁面，就無法在該頁面變更這項設定。

<a id="recovery"></a>

## 復原

- **更新後儀表板無法載入：** 請參閱[疑難排解](/zh-hant/manage/troubleshooting/)。
- **沒有按鈕的壁掛面板出現黑畫面、啟動器卡住或不斷重新開機：** 請參閱[復原卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)。
- **韌體：** Panel Assistant 絕不會變更韌體。部分已取得 Root 權限的面板可以手動[備份和還原韌體](/zh-hant/hardware/guides/firmware-backup-and-restore/)。

:::danger
韌體還原仍屬實驗性功能，尚未在變磚的裝置上測試。任何分割區層級的操作都可能導致面板無法使用。開始前請完整閱讀該指南。
:::
