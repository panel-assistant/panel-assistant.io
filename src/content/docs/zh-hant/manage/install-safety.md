---
title: 安裝安全
description: 了解如何備份面板、更新前會備份哪些內容，以及安裝中途停止時該怎麼做。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## 更新應用程式前先備份

移除應用程式或清除其資料前，務必先建立完整備份。更新應用程式前也請先建立完整備份，因為自動備份可能會失敗。

1. 在 Home Assistant 中，從 Panel Assistant 側邊欄選擇面板。
2. 開啟 **安裝**。在 **備份與還原** 下，選擇 **下載備份**。
3. 設定密語即可取得加密的 `.hpb` 檔案。密語遺失後無法找回。未加密的備份是 `.zip` 檔案。
4. 請確認下載的檔案不是空的，並妥善保管。兩種格式都可能含有登入憑證。

若要還原備份，請開啟 **安裝**，然後選擇 **還原**。還原結果會顯示在同一張卡片中。

在 Panel Assistant 1.1 中，你也可以從側邊欄的 **所有面板 → 備份** 還原自動備份。

備份包含設定、已儲存的面板狀態及設定檔目錄。如果畫面顯示 **包含 Home Assistant Companion 的登入資料** 選項，而且已勾選，就會一併備份該登入資料。還原後，面板會重新學習實體目錄，並重新累積接近感測與環境光的歷史資料。

每次從 Home Assistant 更新應用程式前，Panel Assistant 都會嘗試備份設定。如果備份失敗：

- **Panel Assistant 1.0** 會停止更新。每部面板最多保留五份備份。
- **Panel Assistant 1.1** 會在面板持續忙碌時停止更新。在大多數其他情況下，即使沒有新備份也會繼續更新，並顯示 **更新前備份失敗** 通知。此版本依備份的存放時間決定保留哪些備份，並為每部面板額外保留最多五份最新的更新前快照。

<a id="if-an-install-stops-part-way"></a>

## 如果安裝中途停止

你可以重新執行安裝，但請先查看是否有訊息。

- **透過網路：** 如果 Home Assistant 顯示訊息，請[在疑難排解中找到該訊息](/zh-hant/manage/troubleshooting/#a-network-install-stopped-partway)，並依照說明操作。否則，請以相同位址重新新增面板。Home Assistant 會在進行任何變更前先檢查面板。
- **透過 USB：** 請依照安裝程式顯示的指示操作。如果已關閉安裝程式，請在同一個瀏覽器中從 Home Assistant 重新開啟。安裝程式會先檢查中斷的步驟，再繼續安裝。

<a id="if-the-panel-app-is-already-installed"></a>

## 如果已安裝面板應用程式

- **透過網路：** Home Assistant 會與面板建立連線，不會安裝任何內容。
- **透過 USB：** 如果面板上的版本與你選擇的版本完全相同，安裝程式就會完成設定。如果是其他版本，安裝程式會重新建立連線，不會[更新該版本](/zh-hant/manage/updates-and-recovery/)。

<a id="what-panel-assistant-leaves-alone"></a>

## Panel Assistant 不會變更的內容

安裝時會將應用程式設為面板的主畫面，並變更部分 Android 設定。開始前，請先閱讀[安裝時會變更哪些設定](/zh-hant/install/installing-ha-paneld/#on-the-panel)。

Panel Assistant 絕不會為面板取得 root 權限，也不會變更面板韌體。部分已取得 root 權限的面板可讓你[自行備份韌體](/zh-hant/hardware/guides/firmware-backup-and-restore/)。
