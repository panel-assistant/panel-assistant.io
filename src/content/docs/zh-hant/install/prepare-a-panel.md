---
title: 準備面板
description: 新增面板前，請先開啟偵錯功能，並確認面板的 WebView 能顯示儀表板。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

請先查看面板的[硬體頁面](/zh-hant/hardware/)。操作步驟因機型和韌體而異。

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. 開啟開發人員選項與偵錯功能

1. 在大多數面板上，開啟 **設定**，再前往 **關於**。連點 **版本號碼** 七下，直到面板提示你已成為開發人員。
2. 在設定中開啟 **開發人員選項**。
3. 若要使用傳輸線安裝（[USB 安裝](/zh-hant/install/install-over-usb/)），請開啟 **USB 偵錯**。若要透過網路安裝，請開啟 **使用 TCP 連接埠 5555 的網路 ADB**。
4. 如果面板自己的螢幕詢問是否授權連線，請勾選 **一律允許透過這部電腦進行偵錯**，再輕觸 **允許**。這樣 Home Assistant 就能安裝及更新面板應用程式。

有些廠商會隱藏這些設定或使用別的名稱。部分 Sonoff NSPanel Pro 韌體需要先使用 [eWeLink 手機應用程式或裝有 adb 的電腦](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)。

各機型的硬體頁面會說明是否有網路 ADB 開關。如果無法透過網路連線，請改用 USB 安裝。若頁面標明 USB 連線也尚未驗證，請先向供應商詢問操作方式，再進行安裝。

在 Sonoff NSPanel Pro 120P 上，使用 USB 可能會清除面板的應用程式和設定，因此請[先試試網路連線](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)。

Android 需要配對的「無線偵錯」採用不同的連線方式，此安裝程式不支援。

安裝時不需要 Root 權限，也不需要固定位址。面板位址變更時，Panel Assistant 會追蹤新的位址。

<a id="withdraw-the-approval"></a>

### 撤銷授權

即使你移除了應用程式，面板仍會保留授權。如果連續七天未使用這項授權，較新版的 Android 可能會取消授權。如果 Home Assistant 再次需要授權，會向你提出要求。

在大多數面板上，若要撤銷授權，請開啟 **開發人員選項**，選取 **撤銷 USB 偵錯授權**。這會撤銷所有電腦的授權。

<a id="2-the-system-webview-is-current"></a>

## 2. 確認系統 WebView 為最新版本

面板會用系統 WebView 顯示儀表板。版本太舊可能會讓儀表板空白，或只能顯示一部分。如果版本太舊，設定精靈會顯示警告。

在支援的面板上，網路和 USB 安裝程式都能請求已驗證相容的更新。如果更新未完成，你仍可完成面板的設定精靈。Home Assistant 接著會等到面板能顯示你的儀表板。若要重試，請在 Home Assistant 中依序前往 **設定**、**系統**、**修復**，開啟該面板的更新修復項目，再選擇 **再試一次**。

如果無法安裝更新，請依照[更新系統 WebView](/zh-hant/hardware/guides/update-the-webview/)的說明操作。

<a id="before-you-root-or-reflash-a-panel"></a>

## 取得面板的 Root 權限或重新刷寫韌體前

Panel Assistant 不會取得面板的 Root 權限，也不會重新刷寫韌體。如果你手動進行這些操作，有些變更將無法復原。請先閱讀[韌體備份與還原](/zh-hant/hardware/guides/firmware-backup-and-restore/)和[哪些內容可以備份](/zh-hant/manage/updates-and-recovery/)。
