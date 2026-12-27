---
title: '詢問開發者'
description: '向開發者詢問問題或提出想法，並瞭解報告包含哪些內容。'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

從 1.1.0-rc2 起，**詢問開發者**可將問題、想法或謝意直接傳達給 Panel Assistant 的開發者。你可以在 Panel Assistant 側邊欄、修復項目、面板的**設定**選單及面板本身的頁面找到此功能。

<a id="ask-from-the-sidebar"></a>

## 從側邊欄提問

1. 在 Home Assistant 側邊欄開啟 **Panel Assistant**，然後選擇你想詢問的面板。如要詢問其他事項，請停留在**所有面板**。
2. 選取**詢問開發者**。在手機上，此選項位於 **⋮** 選單中。
3. 輸入訊息，保留**自動**選項，然後選取**提交**。
4. 記下參考編號，例如 `PA-482913`。如果希望收到回覆，請在 [GitHub](https://panel-assistant.io/go/report-issue) 或 [Discord](https://panel-assistant.io/go/discord) 上提供此編號。由於訊息是匿名提交的，開發者需憑此編號找到你的訊息。

只有側邊欄提供訊息輸入框，且你必須是 Home Assistant 管理員才能使用。其他使用者會看到前往 GitHub 的連結。

<a id="what-is-in-the-report"></a>

## 報告包含哪些內容

| 提問來源       | 報告內容                                                                 |
| -------------- | ------------------------------------------------------------------------ |
| 可開啟的面板   | 面板的診斷資訊，包括硬體、軟體版本、目前狀態，以及近期的日誌記錄（如有） |
| 無法開啟的面板 | Home Assistant 最後掌握的面板連線資訊                                    |
| **所有面板**   | Panel Assistant 和 Home Assistant 的版本                                 |
| 修復項目       | 該次失敗的完整記錄，包括所有已儲存的事件                                 |

<a id="ask-about-a-failed-installation-or-update"></a>

## 詢問安裝或更新失敗的問題

1. 在 Home Assistant 中，開啟**設定 → 系統 → 修復**，然後選取失敗的項目。
2. 選擇**詢問開發者**，保留**自動**選項，然後選取**傳送**。如果版本早於 1.1.0-rc2，請改選**傳送給開發者**。如果版本早於 1.0.7，請[複製報告](#copy-the-report-instead)。
3. 在[新問題](https://panel-assistant.io/go/report-issue)或 [Discord](https://panel-assistant.io/go/discord) 上引用參考編號。請說明當時您在做什麼，以及面板上發生了什麼事。

如果 [USB 安裝](/zh-hant/install/install-over-usb/)失敗，請改為開啟安裝程式的支援詳細資料。

<a id="ask-from-configure-or-the-panels-page"></a>

## 從「設定」或面板頁面提問

在 Home Assistant 中，開啟**設定 → 裝置與服務**，選取 Panel Assistant，在面板項目上選擇**設定**，再選擇**詢問開發者**。在 1.1.0-rc2 之前的版本中，請改選**傳送此面板的報告**。

在面板本身的頁面上，**詢問開發者**位於**功能**卡片上。在 1.1.0-rc2 之前的版本中，請按**傳送給開發者**，再按**傳送**。如果傳送失敗，請選取**手動**，將面板的診斷資訊複製到問題中。

<a id="copy-the-report-instead"></a>

## 改為複製報告

1. 選擇**詢問開發者**，選取**手動**，再選取**傳送**。在 1.1.0-rc2 之前的版本中，請改為開啟該修復項目並選擇**支援報告**。
2. 複製文字。從 Panel Assistant 1.0.7 起，請在文字方塊內按一下，選擇「全選」，再選擇「複製」。
3. [建立問題](https://panel-assistant.io/go/report-issue)並貼上報告。補充說明當時您在做什麼，以及發生了什麼事。

<a id="how-to-read-the-fields"></a>

## 欄位解讀方式

| 欄位                                                                         | 含義                                                                           |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | 軟體版本                                                                       |
| `repair.issue_id`                                                            | 修復項目 ID                                                                    |
| `events[N]`                                                                  | 依時間順序列出的已儲存事件。較晚的事件可能是重試暫停的紀錄，而非首次失敗的紀錄 |
| `events[*]`                                                                  | 各事件共用的值                                                                 |
| `events.count`                                                               | 事件數量                                                                       |
| `kind`                                                                       | `install`、`update` 或 `retry_hold`                                            |
| `at`                                                                         | 記錄時間（如有）                                                               |
| `panel`                                                                      | 面板名稱或位址                                                                 |
| `address`                                                                    | Home Assistant 連線至面板時使用的位址                                          |
| `entry_id`                                                                   | 整合項目                                                                       |
| `job_id`                                                                     | 安裝嘗試                                                                       |
| `reason`                                                                     | 已儲存的結果或錯誤訊息                                                         |
| `target_version`, `artifact.*`                                               | 更新時選定的目標版本                                                           |
| `receipt.*`                                                                  | 安裝目標及步驟詳細資料                                                         |
| `receipt.result_code`                                                        | 整體結果                                                                       |
| `receipt.failure_stage`                                                      | 失敗時正在執行的步驟                                                           |
| `receipt.result_subcode`                                                     | 更具體的診斷結果。欄位值可能隨版本變更                                         |
| `exception`                                                                  | 錯誤的技術細節。最後幾行通常會顯示哪個環節直接出錯                             |
| `note:`                                                                      | 為符合單一 GitHub 問題的長度限制而刪減的內容量                                 |

<a id="installation-results"></a>

### 安裝結果

請在下方找出與您報告中的 `receipt.result_code` 相符的結果。更新或重試時，報告可能會改在 `reason` 中顯示訊息。

| 結果                                          | 含義                                |
| --------------------------------------------- | ----------------------------------- |
| `authorization_failed`                        | Home Assistant 未取得操作面板的權限 |
| `preflight_rejected`                          | 安裝前檢查失敗                      |
| `artifact_rejected`                           | 應用程式檔案未獲接受                |
| `transport_failed`                            | 與面板通訊失敗                      |
| `install_failed`                              | 安裝步驟失敗                        |
| `launch_failed`                               | 啟動應用程式的步驟失敗              |
| `health_check_failed`                         | 安裝後檢查失敗                      |
| `ambiguous_mutation`, `verification_required` | Home Assistant 無法確認面板的狀態   |

如果結果為 `ambiguous_mutation` 或 `verification_required`，請先[檢查面板](/zh-hant/manage/troubleshooting/#the-install-may-have-changed-the-panel)，再試一次。若為其他結果，請參閱[修復](/zh-hant/home-assistant/repairs/#installer-failure)，瞭解需要修正哪些問題以及何時可以重試。

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## 請 AI 助理協助解讀報告

複製這段提示詞，再將您已檢閱的報告貼在後面。報告不會顯示面板目前的狀態。

```text
我需要協助解讀來自 Home Assistant「修復」的 Panel Assistant 支援報告。Panel Assistant 是一項 Home Assistant 整合，可在 Android 壁掛式面板上安裝或更新應用程式。報告是一段文字，其中列出以點號分隔的確切欄位名稱及其值。已儲存的安裝、更新或暫停重試事件列在 events[N] 下，從 events[0] 開始。精簡版報告只會詳列最新事件，較早的事件則以摘要呈現，共用值可能只在 events[*] 下列出一次。最新事件的日誌或堆疊回溯可能經過刪減。

請用淺顯的語言，依時間順序說明發生了什麼事。請指出失敗原因、失敗時的安裝步驟（如有 receipt.failure_stage）以及報告中最有力的證據。請將 receipt.result_subcode 視為診斷細節，不要假定它一定是公開的錯誤代碼。請區分觀察到的事實與推測。請建議我可以在 Home Assistant 或面板上安全執行哪些檢查。如果面板上的安裝狀態不明，在確認該狀態之前，請勿建議重新安裝、清除資料或重試。請告訴我還缺少哪些資訊，以及在 GitHub 問題中應提供哪些內容。請勿在回答中重述私人位址或識別碼。

支援報告：
```
