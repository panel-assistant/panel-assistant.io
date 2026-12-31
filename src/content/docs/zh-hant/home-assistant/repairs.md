---
title: '修復'
description: '如何處理 Home Assistant 中的各項 Panel Assistant 修復通知。'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

在 Home Assistant 中開啟**設定 → 系統 → 修復**，然後選擇 Panel Assistant 的訊息。選擇**瞭解更多**會開啟下方對應的章節。若沒有對應章節，請按照修復通知中的指示操作。

若沒有任何修復通知說明問題原因，請參閱[疑難排解](/zh-hant/manage/troubleshooting/)。

<a id="remove-panel-assistant-from-panel"></a>

## 從 &lt;panel&gt; 移除 Panel Assistant

確認前，面板不會有任何變更。

- **若要保留應用程式：** 選擇**保留 Panel Assistant**。
- **若要移除應用程式：** 選擇**移除 Panel Assistant**，閱讀[移除的影響及重新安裝方式](/zh-hant/manage/removal-risks/)，然後選擇**傳送**。

移除成功後，面板也會從 Home Assistant 中刪除。若修復通知要求您在面板上授權 Home Assistant，請先授權，再次確認移除。

<a id="panel-app-too-old"></a>

## 面板應用程式版本過舊

在 Home Assistant 中開啟**設定 → 系統 → 更新**，安裝此面板的應用程式更新，然後等待面板重新連線。若沒有可用的更新，請按照[無法更新面板時的處理指南](/zh-hant/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)操作。請勿自行猜測版本並安裝舊版。

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## 面板仍在執行舊版應用程式

Panel Assistant 1.0 以上版本無法自動遷移舊版 ha-paneld 應用程式。更換應用程式後，面板會成為 Home Assistant 中的新裝置，歷史記錄也會重新累積。

1. 在舊版應用程式的網頁介面中，開啟**安裝**，然後選擇**匯出設定**。若版本早於 0.9.5，請改在**設定**頁面選擇**匯出套件**。

   移除應用程式前，請先儲存匯出的檔案。檔案預設不含密碼和權杖，請記下日後會再用到的密碼和權杖。

2. 變更主畫面前，請先閱讀[移除應用程式可能對面板造成的影響](/zh-hant/manage/removal-risks/)。請保持網路 ADB 在連接埠 **5555** 上啟用，以便 Panel Assistant 安裝新版應用程式。

   移除舊版應用程式後，在安裝新版應用程式前，請勿重新啟動面板。部分主畫面無法開啟 Android 設定，包括 Shelly Wall Display 和韌體版本低於 4.0.0 的 Sonoff NSPanel Pro 面板所使用的主畫面。

   若面板未加入 Panel Assistant，或舊版應用程式的版本早於 0.9.8，您就需要使用 Android 設定。請立即確認能否[從舊版應用程式開啟 Android 設定](/zh-hant/manage/removal-risks/#opening-android-settings-from-ha-paneld)。若無法開啟，請在此停止操作，繼續使用舊版應用程式。

   若您曾使用舊版應用程式停用原廠應用程式，請開啟舊版應用程式的**安裝**頁面，然後選擇**還原主畫面**。若版本早於 0.9.8，請改在**原廠套件**下方，逐一選擇各應用程式旁的**重新啟用**（若版本早於 0.9.5，請在**設定**頁面操作）。

3. 移除舊版應用程式。若面板已加入 Panel Assistant，且舊版應用程式的版本為 0.9.8 以上，請在 Home Assistant 中開啟該面板的**設定**選單。

   選擇**從這台面板移除**，然後選擇**傳送**。這會解除安裝舊版應用程式，並從 Home Assistant 中刪除面板。

   若不符合上述條件，或移除作業因您無法排除的錯誤而中止，請從舊版應用程式開啟 Android 設定。在「應用程式」下，先將另一個主畫面應用程式設為預設。然後開啟 ha-paneld，選擇**解除安裝**。

   若無法開啟 Android 設定，或沒有其他主畫面應用程式可選，請勿解除安裝。請繼續使用舊版應用程式。請勿重設面板。

4. 若 Panel Assistant 中仍有此面板的項目，請全部移除。然後使用目前版本的 Panel Assistant [新增面板](/zh-hant/install/installing-ha-paneld/)。系統提示你選擇版本時，請選擇最新的 1.0 版本。應用程式 1.1.0-rc2 及更新版本無法匯入舊版應用程式的設定。

   在連結指向的面板設定頁面完成設定，然後返回 Home Assistant，選擇**傳送**。

5. 在新版應用程式的網頁介面中，開啟**安裝**，選擇**匯入設定…**，然後選取先前匯出的檔案。套用前請先檢閱變更。

   MQTT 設定不會一併匯入。舊版應用程式的預設值可能會覆寫新版的預設值，請在**設定**頁面檢查語音助理和實體篩選器。

6. 開啟**設定 → Home Assistant 連線**，然後選擇**瀏覽器登入**旁的**重新連線**。匯入作業可能會清除部分登入資訊。

   確認儀表板能正常載入，且面板在 Home Assistant 中顯示為已連線。然後更新使用舊實體的自動化。

<a id="panel-permissions"></a>

## 面板權限

部分面板功能必須取得 Android 授權才能運作。儀表板仍可正常使用。

1. 在面板上開啟 Android 設定 → 應用程式 → Panel Assistant。請授予其中列出的相機、麥克風和通知權限。
2. 在「特殊應用程式存取權」下，允許「修改系統設定」和「顯示在其他應用程式上層」。
3. 在「無障礙設定」下啟用 Panel Assistant。
4. 返回修復通知，選擇**傳送**。

啟用相機時需要相機權限。啟用相機或語音功能時需要麥克風權限。

<a id="finish-setting-up"></a>

## 完成設定

1. 確認面板已開機並連線。如有需要，請依照面板設定精靈的指示完成設定。
2. 等待該面板上的所有安裝或更新作業完成。
3. 開啟修復通知。若有**立即完成設定**選項，請選擇該選項。最後選擇**傳送**。
4. 若面板要求您授權 Home Assistant，請同意。若 Android 要求授予裝置管理員權限，請確認授權，讓應用程式能鎖定螢幕。

若仍失敗，請先排除修復通知中**檢查結果**列出的問題，再試一次。

若要讓面板維持現狀，且有**不再詢問**選項，請選擇該選項。下次您為該面板啟動安裝或更新作業時，系統會再次執行設定步驟。

<a id="panel-proximity-setup"></a>

## 面板近接感應設定

設定近接感應器後，才能揮手喚醒面板。支援觸控喚醒的面板仍可透過觸控喚醒。

1. 開啟此面板的**設定**頁面，前往**在場偵測與喚醒**，然後選擇**在面板上設定近接感應**。
2. 站在面板前，按照面板上的指示操作。

若您不想使用這項功能，或無法完成設定，請關閉**揮手喚醒**，或選擇**忽略**此修復通知。

當**在場偵測**設為**自動**、**手動**或**混合**時，自動休眠功能也可能需要相同的設定。感應器校正完成前，自動休眠功能會暫停運作。部分面板在**自動**和**混合**模式下可從您的觸控操作中學習。

<a id="dashboard-unfiltered"></a>

## 儀表板未篩選實體

面板正在載入 Home Assistant 的所有實體，而非僅載入儀表板使用的實體。

1. 在 Panel Assistant 側邊欄中開啟此面板，然後選擇**實體**，查看面板正在等待哪些條件達成。
2. 若有標記的規則需要您做決定，請在該頁面逐一處理。
3. 若 Home Assistant 拒絕登入，請從**設定**頁面重新登入。
4. 若 Panel Assistant 提供適用於此面板的新版瀏覽器引擎，請安裝。

面板隨後會恢復載入已篩選實體的儀表板，修復通知也會自動消失。

<a id="voice-microphone-silent"></a>

## 語音助理麥克風未偵測到有效聲音

麥克風檢查時只錄到靜音或持續不變的背景噪音，因此面板目前未在監聽喚醒詞。

1. 在 Panel Assistant 側邊欄中開啟此面板，然後選擇**設定 → 語音助理**。
2. 關閉語音助理後再重新開啟，即可再次執行檢查。
3. 若檢查仍失敗，請變更同一張卡片中的進階設定**音訊來源**。

檢查通過後，修復通知就會消失。關閉語音功能也會清除此通知。

<a id="voice-microphone-no-audio"></a>

## 語音助理麥克風無音訊輸入

麥克風檢查未收到任何音訊，因此面板目前未在監聽喚醒詞。請按照[語音助理麥克風未偵測到有效聲音](#voice-microphone-silent)中的步驟操作。

<a id="voice-microphone-no-audio-detail"></a>

## 語音助理麥克風無音訊輸入的詳細資訊

麥克風檢查未收到任何音訊，修復通知中會顯示面板回報的錯誤。請按照[語音助理麥克風未偵測到有效聲音](#voice-microphone-silent)中的步驟操作。

<a id="wake-word-kept"></a>

## 已保留喚醒詞

此面板在相同的喚醒詞 ID 下有自己的模型，因此未使用共用模型。若這是您刻意設定的，請維持現狀。

若要使用共用模型，請在 Panel Assistant 中開啟面板，依序選擇**設定**、**喚醒詞**。在 1.1 中，請先顯示**語音**卡片的進階設定。

在此匯入共用模型對應的 .json 資訊清單和 .tflite 檔案。這會取代共用副本，也可能更新其他面板。

如果面板顯示的是**在所有面板上變更**，請依照[取代共用喚醒詞](/zh-hant/manage/custom-wake-words/#replacing-a-shared-wake-word)的步驟操作。你需要備妥這兩個檔案，並為它們取一個新名稱。若沒有這些檔案，請維持現狀。

<a id="wake-word-refused"></a>

## 喚醒詞遭拒

此面板拒絕了共用喚醒詞。其他喚醒詞仍可正常使用。

1. 請根據修復項目中列出的原因，修正或重新訓練 microWakeWord 模型。
2. 在 Panel Assistant 中開啟此面板，依序選擇**設定**、**喚醒詞**。
3. 在 1.1 中，請先顯示**語音**卡片的進階設定。匯入相互對應的 .json 資訊清單和 .tflite 檔案。這會取代共用副本，也可能更新其他面板。
4. 若要讓面板偵聽此喚醒詞，請選取該喚醒詞。

如果面板顯示的是**在所有面板上變更**，請使用修正後的檔案，依照[取代共用喚醒詞](/zh-hant/manage/custom-wake-words/#replacing-a-shared-wake-word)的步驟操作。請保留舊喚醒詞，直到新喚醒詞能正常運作，因為一旦移除舊喚醒詞，所有面板都會失去這個喚醒詞。

<a id="volume-number-removed"></a>

## 音量數值實體已移除

面板的音量現由其媒體播放器控制，獨立的音量數值實體已移除。

1. 開啟「自動化」或「腳本」，找出修復項目中列出的自動化或腳本。
2. 將用於已移除數值實體的 number.set_value 動作，改為用於面板媒體播放器的 media_player.volume_set 動作。
3. 將 volume_level 設為 0 到 1 之間的數值，例如 0.5 代表 50%。
4. 更新其他所有參照舊數值實體的地方，儲存後逐一確認是否正常運作。然後忽略此修復項目。

<a id="restart-required"></a>

## 需要重新啟動

Home Assistant 仍在執行舊版 Panel Assistant。準備好重新啟動 Home Assistant 時，請開啟修復項目並選擇**傳送**。

<a id="panel-user-mismatch"></a>

## 面板使用者不符

一名已登入的 Home Assistant 使用者要求以此面板的身分連線。只有在你曾為此面板設定修復項目中列出的使用者時，才可選擇**傳送**。如果你未預期會收到這項要求，請關閉對話方塊並忽略此修復項目。

如果面板已有其他帳號，確認後就不再接受該帳號。

<a id="no-update-route"></a>

## 沒有可用的更新途徑

請依照[無法更新面板時的處理指南](/zh-hant/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)操作。只有在指南指示時，才恢復偵錯存取權或透過 USB 重新連線。

面板會繼續使用目前的應用程式版本運作。

<a id="merged-panel-identity"></a>

## 面板身分已合併

多個面板回報相同的身分，因此 Home Assistant 無法區分它們。

1. 請更新所有受影響面板上的應用程式，讓每個面板都能回報各自的身分。
2. 在 Home Assistant 中刪除合併後的裝置。這也會刪除其控制項、感測器、儲存空間歷程記錄和喚醒錄音，但不會刪除面板上的應用程式或其設定。
3. 逐一重新新增面板。
4. 檢查先前版本停用的所有實體。這些實體不會自動還原。

<a id="installer-failure"></a>

## 安裝程式發生錯誤

開啟修復項目中的[支援報告](/zh-hant/home-assistant/support-report/#copy-the-report-instead)，排除報告指出的問題，然後選擇**再試一次**。

在確認已安裝哪些項目之前，請勿啟動新的自動安裝、解除安裝或重設。請參閱[安裝復原](/zh-hant/manage/troubleshooting/#a-network-install-stopped-partway)。

**清除錯誤**會刪除報告，不會變更面板。

<a id="installer-failure-authorization-failed"></a>

## 安裝程式發生錯誤：授權失敗

安裝已停止，面板尚未發生任何變更。請使用相同的位址重新新增面板，並在面板提示時授權 Home Assistant。如果仍然失敗，請傳送[支援報告](/zh-hant/home-assistant/support-report/)。

<a id="installer-failure-preflight-rejected"></a>

## 安裝程式發生錯誤：未通過安裝前檢查

面板未通過檢查，因此未安裝應用程式。請排除[支援報告](/zh-hant/home-assistant/support-report/#copy-the-report-instead)指出的問題。確認所選的面板和發行版本仍符合你的需求，然後選擇**再試一次**。

<a id="installer-failure-artifact-rejected"></a>

## 安裝程式發生錯誤：發行檔案遭拒

無法驗證發行版本或完成安裝準備，因此未安裝應用程式。請排除[支援報告](/zh-hant/home-assistant/support-report/#copy-the-report-instead)指出的問題，然後從修復項目重試。

<a id="installer-failure-transport-failed"></a>

## 安裝程式發生錯誤：傳輸失敗

Home Assistant 無法完成應用程式的傳輸或安裝。請恢復面板連線，然後選擇**再試一次**。Panel Assistant 會先檢查面板再繼續。

<a id="installer-failure-install-failed"></a>

## 安裝程式發生錯誤：安裝失敗

Android 拒絕了這次安裝。請排除[支援報告](/zh-hant/home-assistant/support-report/#copy-the-report-instead)中的 Android 錯誤，然後選擇**再試一次**。

<a id="installer-failure-launch-failed"></a>

## 安裝程式發生錯誤：啟動失敗

應用程式已安裝，但未啟動。請從面板的應用程式清單開啟 Panel Assistant，然後選擇**再試一次**。如果無法開啟，請閱讀[支援報告](/zh-hant/home-assistant/support-report/#copy-the-report-instead)。

<a id="installer-failure-health-check-failed"></a>

## 安裝程式發生錯誤：健康狀態檢查失敗

Home Assistant 未透過 TCP 連接埠 8888 收到應用程式的回應。

1. 確認面板已開機並連上平常使用的網路，然後在面板上開啟 Panel Assistant。
2. 在路由器中確認面板的位址是否與你在 Home Assistant 中輸入的位址相同。
3. 如果位址相同，請在防火牆或網路規則中允許 Home Assistant 透過 TCP 連接埠 8888 連線至面板。
4. 使用面板目前的位址重新新增面板。
5. 如果之後仍顯示此修復項目，請選擇**清除錯誤**。

<a id="installer-failure-ambiguous-mutation"></a>

## 安裝程式發生錯誤：無法確定面板是否已變更

Panel Assistant 無法判斷這次安裝失敗前是否已對面板做出變更。請勿為了清除此訊息而解除安裝、清除應用程式資料或重設面板。

閱讀修復項目中的[支援報告](/zh-hant/home-assistant/support-report/#copy-the-report-instead)。

如果面板上已安裝 Panel Assistant 且能正常開啟，請選擇**再試一次**。否則，請先[尋求協助](/zh-hant/manage/troubleshooting/#the-install-may-have-changed-the-panel)再重試。

<a id="installer-failure-verification-required"></a>

## 安裝程式發生錯誤：需要驗證

Panel Assistant 必須先檢查面板，才能安裝其他項目。

請勿為了清除此訊息而解除安裝、清除應用程式資料或重設面板。請閱讀[支援報告](/zh-hant/home-assistant/support-report/#copy-the-report-instead)。

如果面板上已安裝 Panel Assistant 且能正常開啟，請選擇**再試一次**。否則，請先[尋求協助](/zh-hant/manage/troubleshooting/#the-install-may-have-changed-the-panel)再重試。

<a id="installer-failure-update"></a>

## 安裝程式發生錯誤：更新

Home Assistant 無法確認更新是否完成。應用程式可能已更新，但瀏覽器引擎（WebView）可能尚未更新。在確認狀況之前，請勿解除安裝或重設面板。

1. 如果修復項目提供**允許更新**選項，請使用該選項在面板上授權 Home Assistant。
2. 閱讀[支援報告](/zh-hant/home-assistant/support-report/#copy-the-report-instead)，排除報告指出的連線或安裝問題。
3. 選擇**再試一次**。如果只剩瀏覽器引擎需要更新，且已確認應用程式版本，就不會重新安裝應用程式。

如果無法更新瀏覽器引擎，請參閱 [WebView 指南](/zh-hant/hardware/guides/update-the-webview/)。

<a id="installer-failure-retry-hold"></a>

## 安裝程式發生錯誤：已暫停重試

由於安全檢查或未預期的錯誤，重試已暫停。在確認已安裝哪些項目之前，請勿重新安裝、解除安裝或重設。

排除[支援報告](/zh-hant/home-assistant/support-report/#copy-the-report-instead)指出的問題。確認所選的面板和發行版本仍符合你的需求，然後選擇**再試一次**。

<a id="panel-address-unreachable"></a>

## 無法連線至面板位址

Home Assistant 仍可控制面板，但先前儲存的面板位址已停止回應。請將面板重新連上網路，或使用目前的位址[重新新增同一台面板](/zh-hant/install/installing-ha-paneld/)。請勿核准使用該位址的其他面板。

<a id="panel-address-unverified"></a>

## 面板位址未驗證

Home Assistant 仍可控制面板，但無法驗證面板的位址。請將面板重新連上網路，或使用目前的位址[重新新增同一台面板](/zh-hant/install/installing-ha-paneld/)。請勿核准使用該位址的其他面板。

<a id="panel-identity-mismatch"></a>

## 面板身分不符

在此面板的位址上回應的可能是另一台面板或另一個安裝執行個體，因此系統拒絕接收其狀態，也不允許對其進行控制。

請檢查面板及其位址。如果面板的位址已變更，請使用目前的位址重新新增。切勿僅因面板使用原有位址，就核准與原先不符的身分。

<a id="panel-link-shared"></a>

## 面板連結由多個項目共用

Panel Assistant 無法判斷重新安裝的面板對應哪個現有項目。請保留仍在使用的面板項目。僅移除不再使用的項目，或另外新增重新安裝的面板。

<a id="panel-identity-confirmation"></a>

## 確認面板身分

Panel Assistant 無法將身分已變更的面板與其現有設定配對。請逐一檢查清單中的面板名稱和位址。確認清單中的每台面板都對應原有設定後，才能選取**傳送**。

<a id="installer-failure-adb-authorization"></a>

## 安裝程式失敗：無法取得 ADB 授權

1. 在修復項目中選擇**允許更新**，然後選取**傳送**。
2. 在指定的面板上，勾選**一律允許透過這部電腦進行偵錯**，然後輕觸**允許**。
3. 返回修復項目，選擇**再試一次**。

<a id="adb-update-authorization"></a>

## ADB 更新授權

在面板授權前，Home Assistant 無法更新此面板。請開啟修復項目，選取**傳送**。在指定的面板上，勾選**一律允許透過這部電腦進行偵錯**，然後輕觸**允許**。

<a id="home-assistant-certificate"></a>

## Home Assistant 憑證

面板已登入，但無法驗證其 Home Assistant 位址的憑證。復原憑證需要 Panel Assistant 1.1 和支援此功能的面板應用程式。

1. 如果修復項目顯示正在復原，請稍候，讓面板重新連線。
2. 否則，請檢查面板上的位址是否指向你的 Home Assistant。
3. 請確認憑證仍在有效期限內，且涵蓋該位址。
4. 如果憑證由反向代理伺服器提供，請為該伺服器設定面板已信任的憑證。你也可以使用具備受信任憑證的 Home Assistant 位址。

部分面板在中斷連線五分鐘後，可重新開啟受管理的網路 ADB 以復原憑證。面板重新連線後，會再次將其關閉。

<a id="local-https-for-new-panels"></a>

### 新面板的本機 HTTPS

如果 Home Assistant 使用未加密的 HTTP，你可以為新面板另外新增 HTTPS 位址。這需要 Panel Assistant 1.1.0-rc2 或更新版本，以及支援此功能的面板應用程式。

1. 在 Home Assistant 中開啟**設定 → 裝置與服務 → Panel Assistant**，然後在任一面板上選擇**設定**。
2. 選擇**本機 HTTPS**，開啟**為新面板啟用本機 HTTPS**，然後選擇**提交**。

此位址使用偵測到的 Home Assistant 私有位址和 TCP 連接埠 8124。目前的 HTTP 連接埠、現有用戶端和已設定的面板均維持不變。

在新面板上完成登入，讓面板能使用此位址和憑證。

<a id="panel-storage-low"></a>

## 面板儲存空間不足

面板仍可正常運作，但剩餘空間可能不足以安裝下一次應用程式更新。

1. 重新啟動面板，如有提示請解鎖。
2. 十分鐘後若修復提示仍在，請在面板的 Android 設定中移除不使用的應用程式。

請保留面板上的 Panel Assistant 及其資料。清除應用程式資料會刪除設定和配對資訊。

<a id="another-home-assistant"></a>

## 另一個 Home Assistant

此面板已設定為連線至另一個 Home Assistant。在這裡新增面板不會變更面板已儲存的伺服器或帳號。

如果面板應連線至另一台伺服器，請保留原有設定並忽略此修復項目。若要改為連線至這裡，請依照下列步驟操作：

1. 在面板本身的螢幕上開啟**設定**，然後選擇 **Home Assistant 連線**。
2. 輸入此 Home Assistant 的位址並儲存。
3. 重新連線，並以你希望面板使用的帳號登入。

<a id="entity-filter-not-converged"></a>

## 實體篩選條件尚未同步

面板遲遲未接受同一項實體篩選條件更新，至今已至少 30 分鐘。面板的儀表板仍使用先前的那組實體。Panel Assistant 1.1 起提供此修復項目。

如果儀表板上有內容遺漏或未更新，請重新啟動面板。如果系統提示解鎖，請將面板解鎖。面板接受更新後，此修復項目就會清除。

<a id="entity-filter-analysis-unavailable"></a>

## 無法分析實體篩選條件

Panel Assistant 無法讀取或分析某個儀表板。請確認該儀表板能在 Home Assistant 中開啟。如果此狀態持續，請前往**設定 → 系統 → 日誌**，查看是否有 Panel Assistant 錯誤。

Panel Assistant 1.1 起提供此狀態。

<a id="panel-storage-writes"></a>

## 面板儲存裝置寫入量

面板仍可正常運作。最近面板對儲存裝置的寫入量過大，可能導致儲存裝置提早耗損。修復項目會顯示每日寫入量及此面板的寫入上限。

1. 如果 Home Assistant 提供此面板的應用程式更新，請安裝。新版應用程式的寫入量較少。
2. 在面板的 Android 設定中移除不使用的應用程式。請在面板上保留 Panel Assistant 及其資料。
3. 如果一週後仍顯示此修復項目，請將其開啟，選擇**詢問開發者**，保留**自動**選項，然後選取**傳送**。

單日寫入量偏高（例如更新應用程式時）通常不會觸發此修復項目。只有連續三至七天的平均寫入量偏高才會觸發，平均值下降後就會自動清除。這可能需要幾天時間。

若想早點知道變更是否有效，請查看面板裝置頁面上的**每日儲存空間寫入量**。此數值涵蓋過去一天。

Panel Assistant 1.1 起提供此修復項目。

<a id="home-screen-kept"></a>

## 已保留原有主畫面

此面板上的 Android 保留了自己的啟動器作為主畫面。Panel Assistant 仍在執行，設定也已完成。請選擇**忽略**。

<a id="root-access-lost"></a>

## 已失去 root 權限

重新啟動面板即可恢復 root 權限。如果面板未設定螢幕鎖定，Home Assistant 可透過修復項目重新啟動面板。否則，請手動重新啟動面板並解鎖。
