---
title: 安裝安全
description: 了解 Panel Assistant 在變更面板前會檢查什麼、為何可以安全重試中斷的安裝，以及更新前會備份哪些內容。
---

Panel Assistant 透過 Home Assistant 安裝及更新面板。無論是一次完成安裝，或是在中斷後重新執行，結果都相同。本頁說明安裝時會檢查及保留哪些內容。

<a id="checked-before-anything-changes"></a>

## 變更前先檢查

兩種安裝程式都會在變更面板前先檢查面板。網路安裝程式會檢查面板上已有的內容，並要求你確認安裝。如果面板已在執行面板應用程式，便會直接納管，無須重新安裝。USB 安裝程式不會覆寫現有的其他組建。如果已安裝的組建與所選的完全相同，就會完成該組建的設定。如果已安裝其他組建，就會將該組建重新連到 Panel Assistant，無須安裝更新。

發行版本由你自己的 Home Assistant 提供。Home Assistant 會先驗證版本，再交給安裝程式。傳送到面板的內容都經過 Home Assistant 驗證。請參閱[透過 USB 安裝](/zh-hant/install/install-over-usb/)和[新增面板](/zh-hant/install/installing-ha-paneld/)，了解各種安裝方式。

<a id="safe-to-run-again"></a>

## 可以安全地重新執行

安裝中途停止時，可以重新執行。透過 USB 安裝時，安裝程式會將進度保留在瀏覽器中。繼續前會先檢查安裝是在哪一步中斷，再從該步繼續。透過網路安裝時，以相同位址重新新增面板後，Home Assistant 會在進行任何變更前再次檢查面板。如果面板應用程式已安裝，Home Assistant 會與其建立連線，無須安裝任何內容。

如果 Home Assistant 無法判斷安裝進度，就會停止並在訊息中說明。[疑難排解](/zh-hant/manage/troubleshooting/#a-network-install-stopped-partway)說明了各則訊息及後續處理方式。

<span id="backed-up-before-every-update"></span>
<a id="backed-up-before-app-updates"></a>

## 更新應用程式前先備份

從 Home Assistant 更新面板應用程式前，Panel Assistant 會驗證面板設定的備份。Panel Assistant 1.0.3 為每部面板保留最多五份備份。Panel Assistant 1.1 依備份的存放時間決定保留哪些備份，並為每部面板額外保留最多五份最新的更新前快照。應用程式更新後，Panel Assistant 會檢查面板是否已恢復正常運作。

如果不確定變更會有什麼影響，請先自行建立完整備份。移除應用程式或清除其資料前，也一律要備份。在面板的網頁介面開啟 **安裝** (**Install**)，然後在 **備份與還原** (**Backup & restore**) 中選擇 **下載備份** (**Download backup**)。請確認下載的備份檔不是空的。輸入密語會建立加密的 `.hpb` 檔案。如果明確選擇不加密的備份，就會取得 `.zip` 檔案。備份包含設定、面板的持久狀態及設定檔目錄。如果畫面顯示 **包含 Home Assistant 配套應用程式的登入資料** (**Include Home Assistant Companion login**) 選項，而且已勾選，就會一併備份該登入資料。兩種格式都可能含有登入憑證，請妥善保管。不會從備份還原已學習的實體目錄，以及接近感測與環境光的歷史資料，面板會重新學習並累積這些資料。若要還原備份，請在同一頁的 **安裝** (**Install**) 中使用 **還原** (**Restore**)。

<a id="what-panel-assistant-leaves-alone"></a>

## Panel Assistant 不會變更的內容

Panel Assistant 不會重新刷寫面板、不會為面板取得 root 權限，也不會變更面板韌體。部分已取得 root 權限的面板可以手動備份並還原韌體，做法另見[韌體備份與還原](/zh-hant/hardware/guides/firmware-backup-and-restore/)。[更新與復原](/zh-hant/manage/updates-and-recovery/)說明發生問題時可以復原哪些內容。
