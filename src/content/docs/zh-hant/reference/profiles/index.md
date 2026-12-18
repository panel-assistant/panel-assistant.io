---
title: 執行階段面板設定檔
description: 面板設定檔如何描述 Android 壁掛面板機型，以及如何編寫、測試和啟用設定檔。
sidebar:
  label: 概覽
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

面板設定檔描述 Android 壁掛面板各機型的特性：ha-paneld 如何辨識它、可以使用哪些已編譯的硬體驅動程式、已知的顯示器和感測器特性，以及取決於韌體的變體。設定檔採用易於閱讀的 YAML 格式，無須重新建置 Android 應用程式，就能在執行中的 ha-paneld 環境檢視、匯出、編輯、匯入和啟用。

本文說明實際編寫方法。文件結構見[格式與相容性參考](/zh-hant/reference/profiles/format/)。啟用硬體控制前，請參閱[測試與疑難排解](/zh-hant/reference/profiles/testing/)；發佈設定檔前，請參閱[分享與貢獻指南](/zh-hant/reference/profiles/sharing/)。此外，另有獨立的[社群設定檔](/zh-hant/reference/profiles/community/)目錄，這些檔案須手動匯入，並未隨應用程式提供支援。

應用程式隨附的設定檔放在 ha-paneld 儲存庫的 [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) 目錄。

![1.0 版面板的 Profile 頁面，編輯器顯示隨附修訂版本的 YAML，並標示須檢閱的套件停用建議、Root 路徑和 WebView 安裝套件中繼資料。下方列出觀察到的裝置資料。](/screenshots/ui-profile-dark.png)

<a id="what-a-profile-can-do"></a>

## 設定檔可以做什麼

設定檔可以選用 ha-paneld 已提供的驅動程式與轉換方式，並提供符合指定型別的參數。它也可以描述硬體資料、比對規則、韌體變體、顯示建議、候選功能，以及面板上可能需要的 Android 權限層級。

設定檔無法加入可執行程式碼、shell 命令、輔助常駐程式的操作命令、核心 ioctl、原生程式庫或新的硬體通訊協定。如果面板需要設定檔編輯器或格式參考所未列出的機制，須先在 ha-paneld 本身實作並審查。這項限制讓交換的 YAML 檔案可直接檢閱，也防止設定檔成為可任意執行的 Root 指令碼。

設定檔也不會授予權限。特權驅動程式只有在所需路徑實際可用時才能使用。請參閱[權限：標準 Android 與特權路徑](#authority-standard-android-and-privileged-routes)。

<a id="quick-start-without-a-development-environment"></a>

## 無須開發環境的快速入門

您只需要支援設定檔的 ha-paneld 安裝環境與網頁瀏覽器，不需要 Android Studio、Gradle、Android SDK 或下載原始碼儲存庫。

**已發行的 1.0 版面板應用程式：**使用面板獨立的 <span lang="en">**Profile**</span> 頁面。

1. 在 Home Assistant 開啟面板裝置頁面，選擇**造訪**，再開啟 <span lang="en">**Profile**</span>。如果直接連線，請使用面板回報的 HTTP 連接埠（使用預設連接埠時為 `http://<panel-ip>:8888/profiles`）。
2. 如果 ha-paneld 已辨識出面板，請使用 <span lang="en">**Export**</span> 匯出確切的使用中設定檔修訂版本。隨附的設定檔不可變更，使用 <span lang="en">**Fork**</span> 可建立一份完整的本機副本供編輯。
3. 如果面板使用 <span lang="en">**Generic**</span>，請選擇 <span lang="en">**Generate device draft**</span>。草稿包含面板指紋，並明確標示未知值或待辦事項。此操作不會猜測須使用特權的硬體功能，也不會執行主動探測。
4. 為設定檔指定固定的小寫 ID 和版本，補齊來源及相容性中繼資料，並先使用精確的比對規則。請參閱[下方的範例](#examples)和[格式參考](/zh-hant/reference/profiles/format/)。
5. 使用 <span lang="en">**Import**</span> 和 <span lang="en">**Validate YAML**</span> 預覽候選設定檔。檢查指紋、驅動程式和硬體路徑、Home Assistant 實體的變更，以及所需權限。
6. 選擇 <span lang="en">**Save revision**</span>，將修訂版本儲存在本機。此版本不可變更，也尚未啟用。
7. 依照[測試檢查清單](/zh-hant/reference/profiles/testing/)操作。變更螢幕、輸入、LED、繼電器、套件或其他須使用特權的行為時，請安排人員在場。<span lang="en">**Activate**</span> 會要求確認確切的修訂版本，然後重新啟動面板應用程式。
8. 重新啟動後，確認使用中的修訂版本、功能與 Home Assistant 實體如預期，並測試 <span lang="en">**Rollback**</span>。如果啟用失敗，面板可以回復至上次可正常運作的修訂版本。

**Panel Assistant 1.1 搭配 1.1 版面板應用程式：**在 Home Assistant 開啟**所有面板** → **硬體設定檔**。相容的 1.1 面板應用程式會引導舊版整合查閱內嵌頁面中的說明。

1. 將 YAML 貼進編輯器。在**檢查面板**下選擇目標面板，再選擇**檢查**。儲存前先檢閱面板的驗證與比對結果。這項檢查不會變更設定檔庫，也不會變更執行中的面板。
2. 選擇**儲存設定檔**，將修訂版本儲存在 Home Assistant。新的獨立設定檔須先指派給面板，面板才會使用。儲存共用設定檔的更新時，已指派的面板可能會自動更新，當時離線的面板也可能在重新連線時更新。
3. 安排人員在場，並使用顯示所選面板名稱的**在〔面板名稱〕上試用**按鈕測試獨立設定檔。應用程式恢復運作後，檢查其使用中的修訂版本及功能。接著在**面板工具**選擇面板，開啟**復原**查看可用的操作。中央指派或預設原則可能會覆蓋或阻止復原操作。

請保留匯出的 YAML 作為可交換的來源檔，並保存出處資料及各階段的硬體測試結果。

<a id="examples"></a>

## 範例

[`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) 範例採用公開的設定檔結構描述。這是教學材料，其中的硬體為虛構。範例從保守的標準 Android 功能開始，沒有啟用廠商協定、Root／輔助程式路徑、繼電器、evdev 輸入、更新套件、套件目標狀態或佈建配方。

在實際面板上檢查前，請先更改 ID、來源資料、精確指紋、已測試韌體與限制。若要測試，可在 1.0 的 <span lang="en">**Profile**</span> 頁面儲存為非使用中的修訂版本，或在 Panel Assistant 1.1 的**硬體設定檔**編輯器儲存為獨立設定檔。比對成功本身不會指派社群設定檔。

若要查看完整的實用範例，可從執行中的面板匯出一份不可變更的隨附設定檔，或閱讀[隨附的 YAML 檔案](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles)。這些設定檔使用相同的結構描述，但可能會選用特權驅動程式與核心程式管理的安裝套件。在沒有硬體證據的情況下，請勿直接照抄。

<a id="the-profile-lifecycle"></a>

## 設定檔的生命週期

ha-paneld 將設定檔內容視為不可變更的修訂版本。下列生命週期說明面板的本機設定檔目錄與啟動狀態，包含已發行的 1.0 獨立流程。

- **隨附**：ha-paneld 隨附且不可變更的版本。可以匯出，或複製成可編輯的獨立設定檔。
- **本機非使用中的修訂版本**：在這個面板匯入或建立，已驗證和儲存，執行中的控制器尚未使用。
- **待啟用**：已接受啟用指定的確切修訂版本，服務正在重新啟動。
- **使用中**：用於建立目前的感測器、硬體控制器、介面功能模型與 Home Assistant 探索介面的修訂版本。
- **上次可正常運作的版本**：新版本完成啟動後，保留前次已驗證的選擇，供復原與手動回復使用。
- **已自動回復**：候選版本啟用失敗，已自動換回上次可正常運作的修訂版本。

儲存時，會將不可變更的修訂版本與驗證預覽中的確切 YAML 綁定。啟用與刪除也會檢查目錄的世代編號。若其他瀏覽器或管理員已變更目錄，系統就會拒絕根據過時目錄提出的操作。請重新整理並再比對一次，然後依最新狀態操作。

刪除本機非使用中的修訂版本不會變更運作中的面板。使用中或上次可正常運作的修訂版本，在有其他有效的復原路徑前，一律不得移除。

<span lang="en">**Use automatic**</span> 會讓鎖定至特定修訂版本的面板，在下次受控重新啟動時，恢復使用隨附設定檔的指紋比對。匯入的修訂版本與社群修訂版本都不會納入自動選擇，只能明確啟用並鎖定。

<a id="starting-from-generic"></a>

## 從 Generic 開始

`Generic` 是無法辨識面板時採用的保守備用設定檔。它會執行一般的 Android 功能檢查和安全的執行階段探測，不會自行推斷廠商硬體、evdev 按鈕、繼電器、無線電模組、溫濕度晶片、更新套件或套件操作。

因此，編寫社群設定檔時適合從 Generic 開始：

1. 在已發行的 1.0 版 <span lang="en">**Profile**</span> 頁面使用 <span lang="en">**Generate device draft**</span>，擷取 ha-paneld 可讀到的確切建置機型、建置裝置和產品版本證據，以及選定的被動觀察資料。分享證據前，先檢閱另行產生、範圍受限且已處理敏感資料的被動報告。
2. 分享前先遮蔽敏感資料並檢閱內容。產生的報告供支援使用，作者仍須負責移除面板名稱、位址、Home Assistant 詳細資料、憑證和儀表板內容。
3. 先加入識別與來源資料。使用包含作者或組織前綴的固定小寫 ID，例如 `org.example.wallpanel-x1`，並提供初始設定檔版本、作者、來源、授權資訊、成熟度、已測試韌體範圍與已知限制。
4. 加入範圍窄且精確的指紋規則。廠商機型或產品版本前綴，通常比 `px30`、`rk3326`、`rk3566` 或 `rk3576` 等廣泛的 SoC 別名安全，因為不相關的面板也可能共用這些別名。
5. 省略未知的功能區段，或明確標示為未知。檔名、零售商品頁或韌體中包含的核心驅動程式，無法證明實際硬體存在，也無法證明 Android 應用程式可以存取。
6. 每次加入一項有證據支持的功能，完成驗證、比對與測試後，再繼續加入下一項。

草稿設計為唯讀，僅使用被動觀察。請勿將探索性的 shell 命令或一次性的 Root 實驗寫進設定檔欄位。如果確實需要新的主動探測或驅動程式，請提出範圍明確的 ha-paneld 實作，並提供對應的驗證與測試。

<a id="matching-a-panel-safely"></a>

## 安全地比對面板

比對也涉及安全性。錯誤的比對可能選到不適合的驅動程式，或誤將共用同一參考主板的其他產品所具備的功能套用到目前產品。

請依下列順序優先確認產品的確切識別：

1. 產品獨有的廠商機型或裝置代號。
2. 確切的產品版本格式，或以明確邊界限定的前綴。
3. 多個獨立建置欄位的組合。
4. 只有在刻意提供備用相容路徑時，才用廣泛的 SoC 或參考平台別名。

將每個精確比對群組的分支優先順序設得比範圍較廣的備用規則高。ha-paneld 先比較符合的群組優先順序，再比較設定檔層級的優先順序。隨附設定檔完全同分時，會安全地退回 Generic。優先順序可以反映刻意安排的分支次序，但不能取代範圍窄的指紋。

即使確切符合，社群修訂版本和已匯入的修訂版本也不會加入面板的本機自動比對。比對結果可協助管理員判斷檔案是否適合。在獨立流程中，只有明確啟用才會鎖定確切的本機修訂版本與雜湊值。受管理面板則使用已指派的設定檔庫設定檔，或適用的共用預設。

若同一硬體系列存在支援的差異，例如產品標籤或密度規則，請使用核心程式定義的具名策略欄位。此格式沒有通用運算式語言，也不支援任意修補變體。接近感測的尺度、極性、二元或連續數值行為，刻意不列為設定檔策略。設定檔可以在 `sensors.proximity_calibration` 內提供實測的校準資料，但仍須通過執行階段的實際來源檢查。既有具名策略若無法表達資料擷取、驅動程式、特權邊界或復原的實際差異，請使用不同的設定檔。

<a id="authority-standard-android-and-privileged-routes"></a>

## 權限：標準 Android 與特權路徑

設定檔描述可考慮採用的機制，實際探測則決定目前運作中的面板能否使用。

<a id="standard-android"></a>

### 標準 Android

請先從這裡開始。儀表板繪製、Panel Assistant 配對，以及一般 Android 感測器、亮度、音訊、導覽和本機網頁介面都不需要 Root 權限。新設定檔應先驗證識別資料與標準 Android 行為，再加入特權驅動程式。

<a id="vendor-root-or-the-ha-paneld-helper"></a>

### 廠商 Root 或 ha-paneld 輔助程式

已編譯的驅動程式可能需要可正常運作的廠商 `su` 路徑，或另外安裝的 ha-paneld Root 輔助程式。宣告此需求不會建立路徑、安裝輔助程式或擴大其允許清單。輔助程式只接受已編譯且範圍受限的命令，並驗證連線對端身分。設定檔只能提供經過驗證的參數，不能提供命令文字。

若裝置出廠時沒有 Root 權限，請勿只是為了符合設定檔而建議取得 Root 權限。請如實記載此時可用的功能。硬體端的說明見 [Root 存取權](/zh-hant/hardware/guides/root-access/)。

<a id="updating-an-installed-profile"></a>

## 更新已安裝的設定檔

設定檔內容版本與文件結構描述版本有不同用途。對硬體的認識或行為變更時，請遞增設定檔版本。只有 ha-paneld 變更文件語言時，才會更新結構描述版本。

儲存更新前，請與使用中的修訂版本比對並閱讀相容性報告。若在 Panel Assistant 1.1 編輯器變更共用設定檔，請先檢查再儲存，因為已指派的面板可能會自動跟進新版本。ha-paneld 更新後會先重新驗證已安裝的設定檔，再決定是否使用。若檔案需要較新的核心程式、無法使用的驅動程式或未支援的未來結構描述版本，就無法啟用。

即使 YAML 的差異很小，也請將比對、特權驅動程式、路徑、韌體變體、套件目標狀態、配方選擇或核心程式管理的更新套件的變更視為會影響行為。請重做相關階段的測試，並遞增設定檔版本。

<a id="next-steps"></a>

## 後續步驟

- [設定檔格式與相容性](/zh-hant/reference/profiles/format/)
- [測試與疑難排解](/zh-hant/reference/profiles/testing/)
- [分享與貢獻設定檔](/zh-hant/reference/profiles/sharing/)
- [裝置設定檔架構](/zh-hant/reference/profiles/architecture/)
- [安全性設計](/zh-hant/reference/security/)
- [面板硬體](/zh-hant/hardware/)
