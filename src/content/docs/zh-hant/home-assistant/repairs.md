---
title: 修復
description: 說明各個 Panel Assistant 修復項目的含義、出現原因及處理方式。
---

在 Home Assistant 開啟 **設定 → 系統 → 修復**，選擇 Panel Assistant 的訊息。第一個連結會開啟相關設定或復原步驟。選擇 **了解更多**可查看下方對應的說明。

在 Panel Assistant 1.1 中，如果你在修復項目中選擇**傳送**後頁面仍開啟並顯示錯誤，可以在同一頁選擇 **重試**、**傳送給開發者** 或 **支援報告**。

在排查安裝或更新失敗的原因時，請保留已儲存的支援報告。**清除錯誤**（Panel Assistant 1.0.7 顯示為 <span lang="en">**Clear error**</span>）會刪除該報告，面板本身不會變更。

請先檢查報告與面板，再使用現有修復項目中會先檢查狀態的 **重試**操作（1.0.7 版顯示為 <span lang="en">**Try again**</span>）。只要還無法確認目前的安裝狀態，就不要重新開始自動安裝、解除安裝或重設面板。請參閱[安裝中斷時的復原方式](/zh-hant/manage/troubleshooting/#a-network-install-stopped-partway)及[支援報告](/zh-hant/home-assistant/support-report/)。

<a id="find-your-repair"></a>

## 尋找對應的修復項目

- [從 &lt;面板&gt; 移除 Panel Assistant](#remove-panel-assistant-from-panel)
- [面板應用程式版本太舊](#panel-app-too-old)
- [面板仍在執行舊版應用程式](#old-app-needs-090)
- [面板權限](#panel-permissions)
- [完成設定](#finish-setting-up)
- [設定面板的近距離感測](#panel-proximity-setup)
- [儀表板正在顯示未篩選的實體](#dashboard-unfiltered)
- [語音助理的麥克風只有靜音](#voice-microphone-silent)
- [語音助理的麥克風未收到音訊](#voice-microphone-no-audio)
- [語音助理的麥克風未收到音訊，附錯誤詳細資料](#voice-microphone-no-audio-detail)
- [保留原有的喚醒詞](#wake-word-kept)
- [無法安裝喚醒詞](#wake-word-refused)
- [已移除獨立的音量數值實體](#volume-number-removed)
- [必須重新啟動](#restart-required)
- [面板使用者不符](#panel-user-mismatch)
- [面板無法接收更新](#no-update-route)
- [多台面板被視為同一台](#merged-panel-identity)
- [安裝或更新失敗](#installer-failure)
- [安裝失敗：未通過授權](#installer-failure-authorization-failed)
- [安裝失敗：未通過安裝前檢查](#installer-failure-preflight-rejected)
- [安裝失敗：版本檔案未獲接受](#installer-failure-artifact-rejected)
- [安裝失敗：傳輸或安裝通訊失敗](#installer-failure-transport-failed)
- [安裝失敗：Android 拒絕安裝](#installer-failure-install-failed)
- [安裝失敗：應用程式無法啟動](#installer-failure-launch-failed)
- [安裝失敗：未通過運作檢查](#installer-failure-health-check-failed)
- [安裝失敗：無法確定面板是否已變更](#installer-failure-ambiguous-mutation)
- [安裝失敗：必須先驗證面板](#installer-failure-verification-required)
- [安裝失敗：更新未完成](#installer-failure-update)
- [安裝失敗：已暫停重試](#installer-failure-retry-hold)
- [無法連到面板位址](#panel-address-unreachable)
- [無法驗證面板位址](#panel-address-unverified)
- [面板身分不符](#panel-identity-mismatch)
- [多個項目共用面板連結](#panel-link-shared)
- [確認面板身分](#panel-identity-confirmation)
- [安裝失敗：需要 ADB 授權](#installer-failure-adb-authorization)
- [授權使用 ADB 更新](#adb-update-authorization)
- [Home Assistant 憑證](#home-assistant-certificate)
- [另一個 Home Assistant](#another-home-assistant)

<a id="remove-panel-assistant-from-panel"></a>

## 從 &lt;面板&gt; 移除 Panel Assistant

**含義：** 有人在這台面板的裝置頁面按了 **從這台面板移除**（1.0.7 版顯示為 <span lang="en">**Remove from this panel**</span>）。此按鈕會建立待確認的要求，面板本身不會變更。

**原因：** Panel Assistant 會先請你確認，才開始交還主畫面並嘗試解除安裝 ha-paneld。成功移除後，Home Assistant 也會刪除這台面板。

**處理方式：** 若要撤回要求，請在修復選單中選擇 **保留 Panel Assistant**（1.0.7 版顯示為 <span lang="en">**Keep Panel Assistant**</span>）。若要繼續，請選擇 **移除 Panel Assistant**（1.0.7 版顯示為 <span lang="en">**Remove Panel Assistant**</span>），閱讀[移除過程與重新安裝方式](/zh-hant/manage/removal-risks/)，再選擇 **傳送**。如果修復項目要求你在面板上允許 Home Assistant，請依照畫面指示操作，並在確認表單再次出現時確認移除。

<a id="panel-app-too-old"></a>

## 面板應用程式版本太舊

**含義：** Home Assistant 無法透過目前的連線協定查看或控制面板。

**原因：** 面板應用程式未回報支援的連線協定，或它支援的協定版本範圍與這個 Panel Assistant 支援的範圍沒有重疊。

**處理方式：** 開啟 Home Assistant 的 **更新**頁面。如果有這台面板適用的應用程式更新，請安裝並等待面板重新連線。若沒有可用更新，請依照更新復原指南操作，避免貿然降級。

<a id="old-app-needs-090"></a>
<a id="panel-still-runs-the-old-app"></a>

## 面板仍在執行舊版應用程式

**含義：** 這台面板仍在執行舊版 ha-paneld。現行 Panel Assistant 無法自動遷移這台面板。

**原因：** Panel Assistant 1.0 移除了從舊版 ha-paneld 自動遷移的功能。

**處理方式：** 使用現行的 Panel Assistant 取代舊版應用程式。這會在 Home Assistant 建立新的裝置，並從頭記錄歷史資料。請檢查使用舊實體的自動化。

1. 在舊版應用程式的網頁介面開啟 <span lang="en">**Install**</span>，選擇 <span lang="en">**Export settings**</span>。請在移除應用程式前保存匯出的檔案。匯出預設不包含密碼和權杖，因此請留存稍後需要重新輸入的登入資料。
2. 如果曾用舊版應用程式限制廠商應用程式，請在移除前前往舊版的 <span lang="en">**Install**</span> 頁面，選擇 <span lang="en">**Restore the home screen**</span>。保持連接埠 **5555** 的網路 ADB 開啟，讓 Panel Assistant 能安裝新版應用程式。
3. 使用 ADB 連線至面板，只移除舊版應用程式：

   ```sh
   adb connect PANEL_IP:5555
   adb uninstall io.github.maxlyth.hapaneld
   ```

   將 `PANEL_IP` 換成你的面板位址。請勿重設面板。

4. 如果這台面板在 Home Assistant 的 Panel Assistant 中已有項目，請先移除該項目。安裝現行的 Panel Assistant 整合後，[新增面板](/zh-hant/install/installing-ha-paneld/)以安裝新版應用程式。開啟連結提供的面板設定頁面，完成名稱、Home Assistant 位址、登入及儀表板設定，再回到 Home Assistant 選擇 **傳送**。
5. 在新版應用程式的網頁介面開啟 **安裝**，選擇 **匯入設定…**，再選取匯出的檔案。套用前請檢查變更清單。MQTT 設定不會移轉。舊版儲存的預設值可能取代新版預設值，因此匯入後請到 **設定**檢查語音助理及實體篩選器。
6. 匯入後，開啟 **設定 → Home Assistant 連線**，選擇 **使用瀏覽器登入**旁的 **重新連線**，再次登入。匯入可能清除部分登入資料，導致下次更新權杖時出現 **內建繪製引擎：Home Assistant 拒絕登入**。請確認儀表板能載入、面板能連線至 Home Assistant，再檢查設定及自動化。

<a id="panel-permissions"></a>

## 面板權限

**含義：** Android 尚未授予部分功能所需的權限。儀表板仍可使用。

**原因：** 舊的安裝或 Android 權限變更可能導致必要權限缺失。啟用相機功能時需要相機權限，啟用相機或語音功能時需要麥克風權限。如果無法確認功能的啟用狀態，系統會保留警告，直到可以檢查為止。

**處理方式：** 直接在面板上開啟 **Android 設定 → 應用程式 → Panel Assistant**。若有列出相機、麥克風和通知權限，請允許使用。接著在「特殊應用程式存取權」中允許「修改系統設定」和「顯示在其他應用程式上層」，並在「無障礙設定」中啟用 Panel Assistant。若導覽模式設為 **滑動顯示**或 **一律顯示**，但缺少疊加顯示權限，請從儀表板底部向上滑，開啟「顯示在其他應用程式上層」的設定並允許，然後返回儀表板再向上滑一次。之後回到修復項目並選擇 **傳送**。Home Assistant 必須重新驗證所有相關權限。光是讀取失敗或更新應用程式，並不會關閉這個修復項目。

<a id="finish-setting-up"></a>

## 完成設定

**含義：** 安裝或更新後，最後一個設定步驟尚未完成。這個步驟會套用該面板機型的設定，並在收到相關要求時將 Panel Assistant 設為主畫面。這個步驟也可能授予面板應用程式裝置管理員權限，讓它能鎖定螢幕。

**原因：** Panel Assistant 需要從正確面板取得最新回應。面板須已完成自己的設定，並有可完成此步驟的連線。設定檢查通過，且面板確認主畫面切換要求已不再等待處理後，Panel Assistant 便會清除修復項目。如果設定過程中要求裝置管理員權限，Android 必須確認已授予該權限。如果送出後修復項目顯示 **檢查結果**，該處會說明是哪項檢查讓這次嘗試停止。

**處理方式：** 確定面板已開機並連線。如有需要，請先完成面板設定精靈，並等候該面板的安裝或更新作業結束。開啟修復項目，如果有 **立即完成設定**，請先選擇此項，再選擇 **傳送**。若面板詢問是否允許 Home Assistant，請在面板上核准。如果檢查仍未通過，請先處理回報的原因，再試一次。

如果修復項目提供 **不再詢問**，可以選擇它來清除修復項目，面板會維持原狀。下次你為這台面板開始安裝或更新時，系統會再次執行此設定步驟。Panel Assistant 1.0.4 會直接顯示 **傳送**，如果面板還沒準備好，只會顯示一般錯誤訊息。

<a id="panel-proximity-setup"></a>

## 設定面板的近距離感測

**含義：** 在設定好近距離感測器之前，面板無法透過揮手喚醒。近距離感測是選用功能，只有揮手喚醒需要它，觸碰螢幕仍可喚醒面板。

**原因：** 已開啟揮手喚醒，但面板回報沒有儲存近距離感測器的校正資料。校正需要量測這台面板實際安裝環境中的訊號，因此必須有人在螢幕前操作。

**處理方式：** 若要使用揮手喚醒，請開啟這台面板的 **設定**頁面，前往 **存在偵測與喚醒**，選擇 **在面板上設定近距離感測**，再依面板指示操作。過程約需一分鐘。也可以在面板儀表板上使用 **開啟接近偵測設定**開始。面板回報已儲存校正資料後，修復項目就會自行清除。若不想使用揮手喚醒，或無法在面板上完成設定，請關閉該面板的 **揮手喚醒**開關，或在修復項目中選擇 **忽略**。

<a id="dashboard-unfiltered"></a>

## 儀表板正在顯示未篩選的實體

**含義：** 面板的儀表板正在使用 Home Assistant 的所有實體，而非只有儀表板會用到的實體。

**原因：** 面板辨識儀表板需要哪些實體時，會顯示等待畫面，說明還在等待什麼。如果等候超過 90 秒，面板就會先顯示未篩選的儀表板，以便你繼續使用。短暫未篩選只會在 Home Assistant 日誌中留下警告。如果 30 分鐘後仍未篩選，就會出現修復項目。常見原因有 Home Assistant 未回應掃描、拒絕登入、儀表板規則需要你確認，或瀏覽器引擎太舊而不支援篩選。儀表板顯示後，面板仍會在背景繼續嘗試。

**處理方式：** 在 Panel Assistant 側邊欄開啟這台面板，再選擇 **實體**，查看目前在等待什麼。如果有標記的規則需要確認，請在該處處理。如果 Home Assistant 拒絕登入，請到 **設定**重新登入。若 Panel Assistant 提供較新的瀏覽器引擎，請安裝。篩選恢復後，面板會自行回到篩選後的儀表板，修復項目也會自行清除。

<a id="voice-microphone-silent"></a>

## 語音助理的麥克風只有靜音

**含義：** 麥克風收音檢查只錄到靜音，因此面板目前不會聆聽喚醒詞。

**原因：** 收音檢查只偵測到靜音或維持固定音量的底噪。

**處理方式：** 在 Panel Assistant 側邊欄開啟這台面板，前往 **設定 → 語音助理**。先關閉再開啟語音助理，重新檢查。如果還是失敗，請在同一張語音卡片上變更 **音訊來源**。使用直達連結會顯示這項進階設定。收音檢查通過後，修復項目會清除。關閉語音助理也會撤銷這個修復項目，因為面板不再需要聆聽。

<a id="voice-microphone-no-audio"></a>

## 語音助理的麥克風未收到音訊

**含義：** 麥克風收音檢查未收到任何音訊，因此面板目前不會聆聽喚醒詞。

**原因：** Android 未傳回任何收音資料，也沒有提供更具體的錯誤。

**處理方式：** 在 Panel Assistant 側邊欄開啟這台面板，前往 **設定 → 語音助理**。先關閉再開啟語音助理，重新檢查。如果還是失敗，請在同一張語音卡片上變更 **音訊來源**。使用直達連結會顯示這項進階設定。收音檢查通過後，修復項目會清除。關閉語音助理也會撤銷這個修復項目，因為面板不再需要聆聽。

<a id="voice-microphone-no-audio-detail"></a>

## 語音助理的麥克風未收到音訊，附錯誤詳細資料

**含義：** 麥克風收音檢查未收到任何音訊，因此面板目前不會聆聽喚醒詞。

**原因：** Android 未傳回任何收音資料。面板回報的詳細資訊說明了收音錯誤。

**處理方式：** 在 Panel Assistant 側邊欄開啟這台面板，前往 **設定 → 語音助理**。先關閉再開啟語音助理，重新檢查。如果還是失敗，請在同一張語音卡片上變更 **音訊來源**。使用直達連結會顯示這項進階設定。收音檢查通過後，修復項目會清除。關閉語音助理也會撤銷這個修復項目，因為面板不再需要聆聽。

<a id="wake-word-kept"></a>

## 保留原有的喚醒詞

**含義：** 這台面板在共用喚醒詞的識別碼下保留了自己的模型，因此沒有使用共用模型。

**原因：** 已安裝模型的 SHA-256 與共用模型不同，且不是舊的共用版本。Panel Assistant 會保留個別匯入的模型，不會覆寫。

**處理方式：** 在 Panel Assistant 開啟這台面板，前往 **設定 → 喚醒詞**。若要讓此面板使用共用模型，請在這台面板匯入對應的 `.json` 資訊清單及 `.tflite` 模型。如果你原本就想保留目前的模型，不必變更，自動共用不會取代它。從側邊欄匯入也會把匯入的模型設為共用版本。共用不會啟用喚醒詞。

從側邊欄匯入會取代共用版本，並可能更新其他面板。請參閱[自訂喚醒詞](/zh-hant/manage/custom-wake-words/)。

<a id="wake-word-refused"></a>

## 無法安裝喚醒詞

**含義：** 這台面板未安裝共用喚醒詞。已安裝的其他喚醒詞仍可使用。

**原因：** 面板拒絕匯入的模型，並回報原因。模型的資訊清單可能無效、模型可能超出限制、未通過喚醒詞引擎的檢查，或無法儲存。一台面板能接受的模型，另一台不一定能接受。

**處理方式：** 在 Panel Assistant 開啟這台面板，前往 **設定 → 喚醒詞**。依回報原因修正或重新訓練 microWakeWord 模型，再匯入配套的 `.json` 資訊清單及 `.tflite` 檔案。匯入時會顯示面板回應。如果匯入遭拒，面板會保留上一個可用的模型。共用不會啟用喚醒詞。如果想讓面板聆聽該喚醒詞，請選取它。不支援的舊版應用程式指令或連線逾時只會產生警告，不會出現這個修復項目。

從側邊欄匯入會取代共用版本，並可能更新其他面板。請參閱[自訂喚醒詞](/zh-hant/manage/custom-wake-words/)。

<a id="volume-number-removed"></a>

## 已移除獨立的音量數值實體

**含義：** 面板現在有媒體播放器，其舊的獨立音量數值實體已移除。仍使用舊實體的自動化或指令碼需要更新。

**原因：** 目前由面板的媒體播放器管理音量。Panel Assistant 會在 Home Assistant 啟動後，只移除該面板原有的音量數值實體，並列出仍使用它的自動化和指令碼。

**處理方式：** 開啟「自動化」或「腳本」，找到修復項目列出的項目。將以已移除數值實體為目標的 `number.set_value` 動作改為 `media_player.volume_set`，並將目標設為面板的媒體播放器。將 `volume_level` 設為 0 到 1，例如音量 50% 就設為 0.5。其他引用請依用途更新。儲存並確認自動化或指令碼正常運作，再忽略修復項目。Panel Assistant 不會自動改寫這些項目。

<a id="restart-required"></a>

## 必須重新啟動

**含義：** Home Assistant 仍在執行上一個 Panel Assistant 版本。

**原因：** 已安裝的整合版本或組建與 Home Assistant 已載入的程式碼不同。

**處理方式：** 開啟修復項目並確認已安裝及執行中的版本。準備好重新啟動 Home Assistant 並載入已安裝的版本後，請選擇 **傳送**。

<a id="panel-user-mismatch"></a>

## 面板使用者不符

**含義：** 面板的帳號要求正在等待你的確認。

**原因：** 某位已登入的 Home Assistant 使用者要求以這台面板的身分連線。初次繫結帳號，或變更已儲存的帳號，都需要你的核准。

**處理方式：** 開啟修復項目，核對其中的面板及使用者是否與你刻意設定的帳號相符。只有認得這項要求時才選擇 **傳送**。若面板已繫結其他帳號，確認變更後，系統便不再接受原帳號。任何已登入的使用者都能提出連線要求。如果沒有預期會收到這項要求，請關閉對話框並忽略修復項目。

<a id="no-update-route"></a>

## 面板無法接收更新

**含義：** Panel Assistant 無法安裝應用程式更新。面板會繼續使用現有版本，其他功能仍可運作。

**原因：** 面板不再提供可用的更新途徑。這可能發生在韌體變更或面板重設後。

**處理方式：** 依照[面板無法更新時的說明](/zh-hant/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)操作。復原方法取決於機型與韌體，請只在指南要求時恢復偵錯存取或透過 USB 重新連線。Home Assistant 有可用的更新途徑後，修復項目就會清除。

<a id="merged-panel-identity"></a>

## 多台面板被視為同一台

**含義：** 多個項目共用同一個身分，整合因此無法安全判斷哪台面板對應到哪個項目。

**原因：** 複製而來或舊版共用的識別碼讓系統無法判斷工作階段屬於哪台面板。整合不會自行選擇。

**處理方式：** 更新每台受影響實體面板上的應用程式，讓每台面板都回報自己的身分。然後在 Home Assistant 刪除合併後的裝置，讓各面板重新註冊。請檢查先前版本停用的實體，這些實體不會自動恢復。

<a id="installer-failure"></a>

## 安裝或更新失敗

**含義：** 安裝或更新未完成。

**原因：** 此問題不符合任何更具體的修復原因。

**處理方式：** 開啟此修復項目的 **支援報告**，查看當時發生了什麼事。解決回報的原因後，再選擇 **重試**。

<a id="installer-failure-authorization-failed"></a>

## 安裝失敗：未通過授權

**含義：** 安裝程式無法連線到面板的 Android 系統。

**原因：** 面板未接受 Home Assistant 的 ADB 連線。

**處理方式：** 依照「準備面板」的說明，檢查面板的偵錯設定和授權提示，再在修復項目中選擇 **重試**。

<a id="installer-failure-preflight-rejected"></a>

## 安裝失敗：未通過安裝前檢查

**含義：** 要求安裝的應用程式尚未安裝。

**原因：** 面板未通過安裝程式在安裝前執行的檢查。

**處理方式：** 開啟 **支援報告**，處理報告指出的檢查問題。若目標面板和選定的版本仍相符，請選擇 **重試**。

<a id="installer-failure-artifact-rejected"></a>

## 安裝失敗：版本檔案未獲接受

**含義：** 要求安裝的應用程式尚未安裝。

**原因：** 無法驗證發行版本的真實性，或未通過本機暫存檢查，例如暫存路徑不安全或已被占用。

**處理方式：** 開啟 **支援報告**，確認是哪個版本檔案未獲接受，或哪項暫存檢查未通過。解決問題後，再從修復項目重試。

<a id="installer-failure-transport-failed"></a>

## 安裝失敗：傳輸或安裝通訊失敗

**含義：** Home Assistant 無法完成應用程式的傳輸或安裝。

**原因：** 一項通訊操作失敗。可能是連線有問題，也可能是傳輸或安裝操作遭拒。

**處理方式：** 恢復面板連線，再在修復項目中選擇 **重試**，讓 Panel Assistant 檢查面板的目前狀態後再繼續。

<a id="installer-failure-install-failed"></a>

## 安裝失敗：Android 拒絕安裝

**含義：** Android 拒絕要求的安裝。

**原因：** 面板的套件安裝失敗，結果會列在支援報告中。

**處理方式：** 閱讀 **支援報告**並處理其中回報的 Android 錯誤，再在修復項目中選擇 **重試**。

<a id="installer-failure-launch-failed"></a>

## 安裝失敗：應用程式無法啟動

**含義：** 應用程式已安裝，但未啟動。

**原因：** 安裝程式無法在安裝後啟動 Panel Assistant。

**處理方式：** 從面板的應用程式清單開啟 Panel Assistant，再在修復項目中選擇 **重試**，檢查並完成這次安裝。如果無法開啟應用程式，請使用 **支援報告**尋求協助。

<a id="installer-failure-health-check-failed"></a>

## 安裝失敗：未通過運作檢查

**含義：** 應用程式已啟動，但尚未確認可以正常運作。

**原因：** 安裝程式沒有收到確認可正常運作所需的回應。

**處理方式：** 檢查面板上的應用程式，再在修復項目中選擇 **重試**，重新檢查其狀態。如果仍未通過檢查，請使用 **支援報告**尋求協助。

<a id="installer-failure-ambiguous-mutation"></a>

## 安裝失敗：無法確定面板是否已變更

**含義：** Panel Assistant 無法判斷失敗的安裝是否已變更面板。

**原因：** 從安裝結果無法確認面板上最終安裝了哪些套件。

**處理方式：** 直接檢查實體面板目前的狀態，並開啟修復項目的 **支援報告**。確認回報的狀態後，才使用會檢查狀態的 **重試**操作。請勿為了清除訊息而解除安裝、清除應用程式資料或重設面板。

<a id="installer-failure-verification-required"></a>

## 安裝失敗：必須先驗證面板

**含義：** 再次安裝已暫停，直到可以檢查面板。

**原因：** 上一次嘗試需要先經過驗證，才能進行任何後續安裝。

**處理方式：** 檢查面板及 **支援報告**，再在修復項目中選擇 **重試**，重新檢查面板的目前狀態。請勿為了清除訊息而解除安裝、清除應用程式資料或重設面板。

<a id="installer-failure-update"></a>

## 安裝失敗：更新未完成

**含義：** Home Assistant 無法確認更新是否完成。面板應用程式可能已安裝，只有瀏覽器引擎更新尚未完成。

**原因：** 應用程式或瀏覽器引擎的更新失敗，或無法確認更新是否完成。修復項目會保留整次嘗試的報告。

**處理方式：** 閱讀 **支援報告**，恢復報告所指的連線或安裝條件，再選擇 **重試**。如果只有瀏覽器引擎更新尚未完成，且 Panel Assistant 確認要求的應用程式版本已安裝，就會接續更新瀏覽器引擎，無須重新安裝應用程式。如果有 **允許更新**選項（1.0.7 版顯示為 <span lang="en">**Allow updates**</span>），請先用它在面板上核准 Home Assistant。若無法更新瀏覽器引擎，請參閱 [WebView 指南](/zh-hant/hardware/guides/update-the-webview/)。

<a id="installer-failure-retry-hold"></a>

## 安裝失敗：已暫停重試

**含義：** 重試已暫停，尚未獲准繼續。

**原因：** 安全檢查或重試時發生的非預期錯誤中止了這次嘗試。已儲存的報告記錄了觀察結果，暫停重試不代表已允許重新安裝。

**處理方式：** 閱讀回報的重試錯誤及 **支援報告**，確認目標面板和版本仍相符。解決問題後，再選擇 **重試**。清除錯誤只會刪除對應的修復項目及已儲存的報告。

<a id="panel-address-unreachable"></a>

## 無法連到面板位址

**含義：** 現有連線仍可控制面板，但 HTTP 操作缺少已驗證且可連線的位址。

**原因：** 已儲存的位址不再回應。自動復原找不到可用的候選位址，或無法驗證候選位址。

**處理方式：** 恢復面板的網路或 HTTP 連線，或使用目前的位址重新新增同一台面板。請勿略過身分檢查。

<a id="panel-address-unverified"></a>

## 無法驗證面板位址

**含義：** 現有連線仍可控制面板，但 HTTP 操作缺少已驗證且可連線的位址。

**原因：** 已儲存的位址不再回應。自動復原找不到可用的候選位址，或無法驗證候選位址。

**處理方式：** 恢復面板的網路或 HTTP 連線，或使用目前的位址重新新增同一台面板。請勿略過身分檢查。

<a id="panel-identity-mismatch"></a>

## 面板身分不符

**含義：** Home Assistant 會拒絕來自不同身分端點的面板狀態和控制操作。

**原因：** 該位址目前由另一個安裝項目回應，或無法安全確認現在的身分與已儲存的身分證據相符。

**處理方式：** 檢查實體面板和位址。如果你確認就是同一台面板，只是位址已變更，請重新新增。請勿僅因另一個身分使用舊位址就予以核准。

<a id="panel-link-shared"></a>

## 多個項目共用面板連結

**含義：** 重新安裝的面板無法安全指派給某一個現有設定。

**原因：** 多個項目儲存了相同的舊版裝置連結，問題並非出在位址無法連線。

**處理方式：** 保留仍在使用的其他面板。請只移除未使用的項目，或將重新安裝的面板另外新增。

<a id="panel-identity-confirmation"></a>

## 確認面板身分

**含義：** 面板回報新的裝置身分後，其現有設定會等待你確認。

**原因：** Panel Assistant 無法自動證明每台面板的新身分都與原有的設定相符。

**處理方式：** 逐一核對清單中所有面板名稱和位址。只有在確認列出的每台面板都與現有設定相符時，才選擇 **傳送**。單純開啟對話框不會變更任何項目。

<a id="installer-failure-adb-authorization"></a>

## 安裝失敗：需要 ADB 授權

**含義：** 在這台面板允許 Home Assistant 之前，失敗的更新無法繼續。

**原因：** 面板仍需要核准信任這條 ADB 連線。失敗更新的報告仍可查看。

**處理方式：** 在修復項目中選擇 **允許更新**，再選擇 **傳送**。接著在指定面板上勾選 **一律允許這部電腦**，並點選 **允許**。回到修復項目，對失敗的更新選擇 **重試**。

<a id="adb-update-authorization"></a>

## 授權使用 ADB 更新

**含義：** Home Assistant 必須先取得面板許可，才能透過 ADB 更新它。

**原因：** 此更新途徑需要在面板上明確核准信任。

**處理方式：** 開啟修復項目並選擇 **傳送**，接著在指定面板上勾選 **一律允許這部電腦**，再點選 **允許**。Android 可能將 Home Assistant 稱為電腦。核准後，流程會繼續。

<a id="home-assistant-certificate"></a>

## Home Assistant 憑證

> Panel Assistant 1.1 提供憑證復原和區域網路 HTTPS。以下步驟需要面板應用程式和 Home Assistant 整合都支援這些功能。

**含義：** 面板已登入，但無法驗證其 Home Assistant 位址提供的憑證。在面板重新連線前，儀表板和 Home Assistant 控制功能可能無法使用。

**復原方式：** Home Assistant 本身提供 HTTPS 時，Panel Assistant 可以透過已授權的 Android 偵錯橋接器（ADB）連線，將憑證傳送給面板。支援受管理網路 ADB 的面板，若持續發生憑證錯誤且五分鐘未連上 Panel Assistant，就可以重新開啟網路 ADB。面板重新連線後會再次關閉受管理的網路 ADB。

**處理方式：** 如果修復項目顯示正在復原，請稍候，讓面板重新連線。否則，請開啟面板的 **日誌**頁面檢查失敗的連線。確認面板設定的網址指向你的 Home Assistant，憑證仍在有效期內，且涵蓋該位址。如果憑證由反向代理提供，請為代理設定面板已信任的憑證，或改用有受信任憑證的 Home Assistant 位址。面板重新連線後，修復項目就會清除。

<a id="local-https-for-new-panels"></a>

### 為新面板啟用區域網路 HTTPS

若 Home Assistant 使用未加密的 HTTP，你可以選擇為面板另開一個 HTTPS 位址。在 Home Assistant 的 `configuration.yaml` 加入下列設定。如果已有 `panel_assistant` 區塊，請併入該區塊，再重新啟動 Home Assistant。

```yaml
panel_assistant:
  local_https: true
```

Panel Assistant 會使用偵測到的 Home Assistant 私有位址及 TCP 連接埠 8124。Home Assistant 會保留原有的 HTTP 連接埠，現有用戶端及已設定的面板也會保留原有網址。相容的新面板可在設定期間接收 HTTPS 位址和憑證。請在面板上完成登入，才能使用收到的憑證。

<a id="another-home-assistant"></a>

## 另一個 Home Assistant

**含義：** 將面板新增到這個 Home Assistant，不會變更面板已儲存的伺服器或帳號。

**原因：** 面板已儲存的 Home Assistant 位址指向另一個伺服器。

**處理方式：** 如果你想讓這台面板連到這個 Home Assistant，請透過修復項目的連結開啟 **設定**，輸入這個 Home Assistant 的位址並儲存。接著重新連線，並使用你希望面板使用的帳號登入。若面板應連到另一個伺服器，請保留原本的設定並忽略這個修復項目。如果側邊欄無法連到面板，請在面板所在的網路直接開啟它的 **設定**頁面。

<a id="entity-filter-not-converged"></a>

## 面板尚未接受所設定的實體篩選器

> Panel Assistant 1.1 提供由伺服器管理的實體篩選功能。

同一筆實體篩選器更新遭面板拒絕或更新失敗，且已持續至少 30 分鐘。儀表板仍會使用原本的實體集合。

從修復項目開啟 **實體**頁面，檢查面板的篩選器與連線狀態。如果頁面顯示操作指示，請依照指示執行。面板接受更新，或回報相符的篩選結果已套用或等待套用時，警告就會清除。

<a id="entity-filter-analysis-unavailable"></a>

## 無法分析儀表板

> Panel Assistant 1.1 提供由伺服器管理的實體篩選功能。

這是儀表板的分析狀態。Panel Assistant 無法讀取或分析儀表板時，可能會顯示此狀態。請確認該儀表板能在 Home Assistant 開啟。如果此狀態持續出現，請到 **設定 → 系統 → 日誌**查看 Panel Assistant 的錯誤。
