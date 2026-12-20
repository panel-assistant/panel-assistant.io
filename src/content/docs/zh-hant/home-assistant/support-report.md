---
title: 解讀支援報告
description: 查看 Panel Assistant 安裝或更新失敗的詳細資料，並在尋求協助時分享報告。
---

如果網路安裝或面板應用程式更新失敗，請在 Home Assistant 前往 **設定 → 系統 → 修復**（<span lang="en">**Settings → System → Repairs**</span>），開啟對應的項目，再選擇 **支援報告**（<span lang="en">**Support report**</span>）。報告是一段可以複製的文字，原樣列出欄位名稱和值。開頭是 `panel_assistant.version` 和 `panel_assistant.build`，接著是 `home_assistant.version`，以及 `repair.issue_id` 中的修復項目 ID。已儲存的事件會列在 `events[N]` 下，`N` 從 0 開始。Panel Assistant 1.0.7 的整合和面板應用程式會顯示括號中的英文標籤。使用 1.1 預發行版並選擇繁體中文時，會顯示繁體中文標籤。

從 Panel Assistant 1.0.7 起，報告會顯示在文字方塊中。請在方塊內點一下，依序使用「全選」和「複製」。複製的內容會詳細列出最新事件，並摘要列出較早事件的時間、類型和原因（如果有記錄）。摘要也可能列出目標版本，以及與最新事件不同的例外追蹤的最後一行。多個事件共用的值可能只在 `events[*]` 下列出一次，`events.count` 則表示事件總數。如果複製的報告仍太長，無法貼到單一 GitHub 問題回報中，系統可能會先省略最新事件中時間最早的面板日誌，再視需要截去該事件的例外追蹤開頭。`note:` 開頭的那一行會說明刪減了多少內容。

<a id="send-it-to-the-developer"></a>

## 傳送給開發者

同一個修復項目也提供 **傳送給開發者**。這項功能會透過僅 Panel Assistant 開發者能讀取的私人管道，送出包含每個事件及其所有欄位的完整報告，並顯示參考編號，例如 `PA-482913`。請在 [GitHub 新問題回報](https://panel-assistant.io/go/report-issue)或 Discord 中提供參考編號，並說明當時正在做什麼，以及面板上發生了什麼事。在公開留言中，請以參考編號代替報告內容。你可以自行決定是否傳送。開發者需要你提供參考編號，才能用它查找報告。

從 Panel Assistant 1.0.7 開始，針對安裝和更新以外的故障，部分修復項目也提供**傳送給開發者**（<span lang="en">**Send to the developer**</span>）選項。如果該修復項目沒有傳送選項，或沒有任何修復項目描述這個問題，請在 Home Assistant 前往 **設定 → 裝置與服務**，開啟 Panel Assistant，在該面板的項目選擇 **設定**，再選擇**傳送此面板的回報**（<span lang="en">**Send a report about this panel**</span>）。確認傳送後，Panel Assistant 會附上能取得的面板診斷資料與近期日誌。

使用 Panel Assistant 1.0.7 時，面板自己的狀態頁面也能傳送報告。請在 Home Assistant 的面板裝置頁面選擇 **造訪**（<span lang="en">**Visit**</span>），在 **支援的功能**（<span lang="en">**Capabilities**</span>）卡片上選擇 **傳送給開發人員**（<span lang="en">**Send to the developer**</span>），再選擇 **傳送**（<span lang="en">**Send**</span>）。如果面板能把報告交給 Panel Assistant，報告就會由整合傳送，面板本身無須連上網際網路。否則，面板會嘗試直接傳送報告，因此需要連上網際網路。如果無法傳送，請從同一張卡片下載診斷資料，並附在問題回報中。

在 Panel Assistant 1.1 中，如果你在修復項目中選擇**傳送**後頁面仍開啟並顯示錯誤，可以在同一頁選擇 **重試**、**傳送給開發者** 或 **支援報告**。

如果 [USB 安裝](/zh-hant/install/install-over-usb/)失敗，請開啟 USB 安裝程式中的支援資訊。

公開貼出複製的報告前，請先閱讀內容。報告可能包含面板位址、裝置識別碼、版本資料和例外追蹤。請刪除不願在公開問題回報中分享的內容。請盡量保留失敗原因和相關資訊，以便釐清發生了什麼事。

如果你不想傳送報告給開發者，可以[針對 Home Assistant 整合建立問題回報](https://panel-assistant.io/go/report-issue)，把複製的報告貼到內文。請說明你當時做了什麼、預期的結果，以及面板上實際發生了什麼事。如果還能連到面板，可以[下載診斷資料](/zh-hant/manage/troubleshooting/)，提供更多資訊。

<a id="how-to-read-the-fields"></a>

## 如何解讀各欄位

- `events[N]` 從 `events[0]` 開始，依序列出已儲存的事件。較晚的事件可能記錄的是暫緩重試的情況，最初的失敗可能記錄在較早的事件中。
- `kind` 表示事件屬於安裝（`install`）、更新（`update`），還是暫緩重試（`retry_hold`）。如果有 `at`，該欄位會顯示記錄的時間。
- `panel` 是面板的顯示名稱或位址。 `address` 是 Home Assistant 使用的目標網路位址。 `entry_id` 用來識別 Home Assistant 的整合項目，`job_id` 則用來識別一次安裝嘗試。
- `reason` 是儲存的結果或錯誤訊息。安裝事件的 `receipt.result_code` 表示整體結果，`receipt.failure_stage` 則指出失敗時正在進行的步驟。如果有 `receipt.result_subcode`，可用它進一步判斷原因。這個值可能隨版本變動。
- `target_version` 和 `artifact.*` 說明選來更新的版本。 `receipt.*` 包含安裝結果的記錄，包括目標和步驟的詳細資料。 `exception` 是技術性的例外追蹤，最後幾行通常會指出直接的失敗原因。

安裝結果為 `authorization_failed` 表示 Home Assistant 無法取得操作面板的權限。 `preflight_rejected` 表示面板未通過安裝前的檢查。 `artifact_rejected` 表示所選的應用程式檔案未獲接受。 `transport_failed` 表示與面板通訊失敗。 `install_failed` 和 `launch_failed` 分別指安裝和啟動應用程式的步驟。 `health_check_failed` 表示應用程式未通過安裝後的檢查。 `ambiguous_mutation` 或 `verification_required` 表示 Home Assistant 無法確認面板的狀態。在再次嘗試之前，請先檢查面板。更新或重試事件也可能直接在 `reason` 中顯示錯誤說明。

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## 請 AI 助理協助解讀

請複製下方的提示詞，再把你已檢查過的報告貼在後面。助理可以說明報告中的證據並建議檢查事項。單憑報告無法確認面板目前的狀態。

```text
我需要協助解讀 Home Assistant「修復」中的一份 Panel Assistant 支援報告。Panel Assistant 是一項 Home Assistant 整合，可以在 Android 壁掛面板上安裝或更新應用程式。報告是一段文字，原樣列出以點分隔的欄位名稱和值。開頭是 panel_assistant.version 和 panel_assistant.build，接著是 home_assistant.version 和 repair.issue_id 中的修復項目 ID。已儲存的安裝、更新或暫緩重試事件會列在 events[N] 下，從 events[0] 開始。精簡版報告中的 events.count 表示事件總數，最新事件會詳細列出。較早的事件會以摘要呈現，可能列出目標版本，以及與最新事件不同的例外追蹤的最後一行。多個事件共用的值可能只在 events[*] 下列出一次。如果精簡版報告仍太長，最新事件的日誌或例外追蹤可能已刪減。

請用淺白的語言，按時間順序說明發生了什麼事。指出失敗原因、失敗時的安裝步驟（如果有 receipt.failure_stage），以及報告中最有力的證據。請把 receipt.result_subcode 當作診斷細節，這個值未必是固定的公開錯誤代碼。請區分實際觀察到的事實與推測。請建議我可以在 Home Assistant 或面板上安全執行的檢查。如果還無法確認面板上已安裝的內容，請等我確認狀態後再建議重新安裝、清除資料或重試。請告訴我還缺哪些資訊，以及 GitHub 問題回報中應包含什麼內容。回答時請勿重述私人位址或識別碼。

支援報告：
```
