---
title: 更新與復原
description: 讓面板應用程式維持最新版本，並了解發生問題時可以復原哪些內容。
---

## 更新面板

**從 Home Assistant 更新。** 每部面板都有更新實體。新版發布後，該實體會提供更新，按下按鈕即可安裝。Panel Assistant 會安裝更新，並確認面板恢復正常運作。請透過這個方式更新。[版本資訊](/zh-hant/release-notes/)列出各版本的變更。

只有你或 Panel Assistant 明確提出更新要求後，才會開始更新。面板應用程式不會依排程安裝更新。請透過 Home Assistant 安裝面板應用程式的更新。面板的 **Install**（安裝）分頁已移除獨立的應用程式版本選擇功能。

從 Home Assistant 啟動面板應用程式更新時，受支援的面板也能順便安裝經驗證相容的 System WebView。若瀏覽器引擎的更新步驟尚未完成，請在該更新的修復項目中選擇 **Try again**（再試一次）。系統會先檢查已完成的工作，再提出重試要求。它不會排程重試。其他面板仍須透過 Play 商店、製造商韌體，或依照[更新系統 WebView](/zh-hant/hardware/guides/update-the-webview/)的說明手動更新。

從面板應用程式 1.0.5 起，受支援且已取得 Root 權限的面板會沿用韌體設定的網路 ADB 狀態。面板擁有者可在面板自己的設定頁面開啟 **Keep ADB off**（保持 ADB 關閉），讓網路 ADB 維持關閉。無論這項設定是否開啟，Panel Assistant 都會透過已驗證身分的應用程式連線管理面板。應用程式更新和受支援的維護作業使用該連線和面板上具有提升權限的安裝程式。如果應用程式連線不再續期，或復原作業需要網路 ADB，本機復原服務可以重新開啟網路 ADB。

### 需要 ADB 的面板

從 Home Assistant 安裝更新時，如果面板無法自行安裝更新，Panel Assistant 會自動使用 ADB。如果面板不需要你在螢幕上點選就能接受連線，你原先同意安裝 Panel Assistant 的授權也涵蓋建立並儲存 ADB 金鑰，供日後更新使用。如果面板需要你在螢幕上核准，Home Assistant 會建立一項列出面板名稱的修復項目並啟動授權流程。請依照修復指示，在該面板上核准提示。

<a id="a-panel-that-cannot-be-updated"></a>

### 無法更新的面板

部分面板無法自行安裝應用程式，只能透過 ADB 更新。這些面板的整個更新流程都依賴 ADB。一旦 ADB 無法運作，面板仍會正常執行，但會在沒有通知的情況下停留在原有版本。此時 Home Assistant 會顯示列出面板名稱的修復項目。

常見原因是面板本身做過變更，通常和 Home Assistant 的設定無關。製造商的韌體更新、恢復原廠設定，或製造商提供的原廠軟體還原功能，都可能關閉 Android 的開發人員選項，連帶讓 ADB 停用。由於面板本身仍可正常使用，當時不會顯示警告。

大多數面板重新開啟開發人員選項和 USB 偵錯後，就能恢復更新。步驟和第一次[準備面板](/zh-hant/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)時相同。各面板進入這些設定的方式不一，有些製造商需要你在「關於」畫面連續點選數次，才會顯示這些選項。

<span lang="en">If the Repair stays, or the panel switches network debugging off by itself, such as a Meta Portal after a restart or a Shelly Wall Display after a reset, plug the panel into your computer by USB and start the USB installer from Home Assistant, as in [install over USB](/zh-hant/install/install-over-usb/#it-starts-inside-home-assistant). Nothing has to be removed first: on a panel that already has the app the installer installs nothing. If the panel asks, tick **Always allow from this computer** and tap **Allow**; the installer then turns network debugging back on and says Panel Assistant can reach the panel again. Home Assistant offers the panel's update from there, and the update keeps its settings and history.</span>

如果 Home Assistant 也為該面板顯示 **Allow updates on …**（允許在 … 上更新），表示目前已能連線至該面板，但面板尚未核准這個 Home Assistant 的存取要求。請開啟該修復項目，或依序進入 **設定** → **裝置與服務** → **Panel Assistant**，為該面板選取 **設定**，再選擇 **Allow updates**（允許更新）。面板顯示提示時，在面板上點選 **Allow**（允許）。

## 更新會保護哪些內容

Panel Assistant 會在進行任何變更前檢查面板。從 Home Assistant 更新面板應用程式前，Panel Assistant 會驗證面板設定的備份。Panel Assistant 1.0.3 為每部面板保留最多五份備份。Panel Assistant 1.1 依備份的存放時間決定保留哪些備份，並為每部面板額外保留最多五份最新的更新前快照。

如果不確定變更會有什麼影響，請先自行備份。在面板的網頁介面開啟 **安裝** (**Install**)，然後在 **備份與還原** (**Backup & restore**) 中選擇 **下載備份** (**Download backup**)，並保留下載的檔案。輸入密語會建立加密的 `.hpb` 檔案。如果明確選擇不加密的備份，就會取得 `.zip` 檔案。

在 Panel Assistant 1.1 中，如果還原未完成，面板會開啟 **REST API**。這樣你在查看還原結果並重試時，仍可透過網路存取面板。還原失敗或只還原部分備份內容時都會開啟這項設定。如果還原中斷，面板應用程式會在下次啟動時開啟這項設定。若要再次關閉，請開啟面板的設定頁面，在 **設定** → **系統** 下關閉 **REST API**。成功還原後，REST API 的目前設定維持不變。如果面板無法儲存變更，還原結果會指出這個問題，面板應用程式會在下次啟動時再次嘗試儲存。

## 復原

如果更新後儀表板無法載入，通常是系統 WebView 或儀表板本身的問題。面板有自己的[啟動與復原](/zh-hant/manage/built-in-renderer/#startup-and-recovery)機制。[疑難排解](/zh-hant/manage/troubleshooting/)說明常見原因。

如果沒有復原組合鍵的壁掛面板出現黑畫面、啟動器卡住或不斷重新開機，請先參閱[復原卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)，其中說明安全檢查、不清除資料的復原方式，以及各面板的原廠復原方式。

底層系統的復原和應用程式復原是不同的作業。Panel Assistant 不會變更面板韌體。部分已取得 Root 權限的面板可以手動備份和還原韌體分割區，詳見[韌體備份與還原](/zh-hant/hardware/guides/firmware-backup-and-restore/)。

:::danger
韌體還原仍屬實驗性功能，尚未在已無法使用的裝置上測試。操作面板的韌體分割區可能導致面板無法使用。開始前請完整閱讀該份文件。
:::
