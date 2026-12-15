---
title: 社群面板設定檔
description: 查閱面板應用程式未隨附的社群設定檔，瞭解如何安全匯入，以及如何啟用設定檔未宣告的攝影機。
sidebar:
  label: 概覽
  order: 0
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

這裡列出由社群提供、未隨 ha-paneld 發佈的設定檔。列入目錄不表示 ha-paneld 能在所列機型的零售原廠狀態下運作。設定檔可能限定某個刷機版本、修改過的韌體或單一回報案例，而非廠商原廠軟體。

社群設定檔不會納入面板應用程式隨附設定檔的自動比對。請下載各自的 YAML 檔，檢閱其來源、已測試韌體和限制，再依使用的版本遵循以下步驟。

儲存前，請確認檢查或預覽結果明確顯示，至少有一個完整比對群組，其中每個條件都符合面板不可變更的裝置資料。單靠名稱相符不足以判斷。本機啟用時會嚴格檢查識別資料，並拒絕不安全的觸控螢幕獨佔操作，但不會預先檢查每條實際的特權路徑。受控重新啟動後，各功能的驅動程式會在初始化或使用時探測介面與權限。無法使用的功能會維持無法使用，啟動健康狀態會決定是否保留候選版本或回復至先前版本。切勿因檢查、匯入或啟用成功，就認定每項宣告的功能都能運作。

<a id="trying-a-community-profile-safely"></a>

## 安全試用社群設定檔

**已發行的 1.0 版面板應用程式**

1. 在 Home Assistant 開啟面板的裝置頁面，選擇**造訪**，再開啟 <span lang="en">**Profile**</span>。匯出使用中的修訂版本，並建立面板的最新完整備份。如果直接連線，請使用面板回報的 HTTP 連接埠（使用預設連接埠時為 `http://<panel-ip>:8888/profiles`）。
2. 下載並檢閱 YAML，確認檔案預期的確切韌體和修改情況符合眼前這台面板。
3. 在 <span lang="en">**Profile**</span> 頁面使用 <span lang="en">**Import**</span> 與 <span lang="en">**Validate YAML**</span>。識別資料未完全相符、缺少必要的已編譯驅動程式，或回報有不安全的輸入對應時，請停止操作。驗證無法證明實際有權操作硬體。
4. 使用 <span lang="en">**Save revision**</span> 儲存本機非使用中的修訂版本。儲存不會變更目前使用中的設定檔。
5. 請依照[設定檔測試檢查清單](/zh-hant/reference/profiles/testing/)操作，只有當現場有人能看見並觸碰面板時才測試並使用 <span lang="en">**Activate**</span>。啟用會鎖定確切的設定檔 ID、修訂版本和內容雜湊值。
6. 重新啟動後，檢閱各項功能的實際探測結果，並確認使用中的修訂版本、預期的控制項與 Home Assistant 實體。無法使用的路徑必須維持無法使用，不能判作成功。在無人在場的情況下依賴這份設定檔前，先實際測試 <span lang="en">**Rollback**</span>。啟動健康檢查失敗時，面板可能會自動回復至上次可正常運作的修訂版本。

在獨立的 1.0 流程中，<span lang="en">**Use automatic**</span> 會使面板恢復使用隨附設定檔比對或 Generic。

**Panel Assistant 1.1 開發版搭配相容的面板應用程式**

1. 建立面板的最新完整備份，並保留使用中與候選版本各自的確切 YAML。在 Home Assistant 開啟**所有面板** → **設定檔**。在**檢查面板**下選擇目標面板，將已檢閱的 YAML 貼進編輯器，再選擇**檢查**。儲存前也須執行相同的識別資料、相容性與輸入檢查。
2. 選擇**儲存設定檔**，將獨立設定檔儲存在設定檔庫。如果編輯的是共用設定檔，儲存時可能會更新已指派至該設定檔的面板。
3. 安排人員在場，使用顯示測試面板名稱的**在 … 上試用**按鈕。應用程式恢復運作後，確認使用中的修訂版本、功能與實體。
4. 在**面板工具**下選擇面板，再開啟**復原**。中央指派或預設原則可能會覆蓋或阻止復原操作。請在仍有人在場時，確認復原路徑可用並完成測試，再考慮於無人在場的情況下使用設定檔。

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## 啟用設定檔未宣告的面板攝影機

有攝影機的面板都可提供攝影機功能，包括設定檔用 `hardware.camera` 宣告的攝影機，也包括設定檔未指定、但 Android 有列舉到的攝影機。因此，主板上的攝影機硬體若可正常運作，通常無須在設定檔另外加入項目，攝影機群組就會出現在**設定**中（1.0 版標示為 <span lang="en">**Configure**</span>）。

以下三種情況仍可能讓攝影機無法使用。**設定**中的攝影機卡片會顯示目前的原因：

- **設定檔停用了攝影機。** `hardware.camera: false` 是明確指定的第三種狀態，與省略欄位不同，代表列舉到的裝置無法作為室內攝影機，例如 HDMI 擷取輸入。若要提供攝影機功能，請移除這一行，或將它設為 `true`。
- **Android 未列舉到攝影機。** 如果面板確實有攝影機，請在設定檔宣告 `hardware.camera: true`。明確宣告的優先順序高於空的列舉結果，因此攝影機服務存在但列舉不可靠時，也可使用此做法。
- **列舉尚未收到回應。** 此時尚無法判斷硬體狀態。請等幾秒再重新載入設定頁面，無須編輯設定檔。

即使主板沒有提供可存取的攝影機，宣告也不會危及面板。執行階段會以輕量的探測讀取 Android 的攝影機識別碼清單，用於回報功能。已宣告的攝影機仍會顯示。如果主板沒有可用攝影機，開啟時會以 `no_camera_id` 錯誤拒絕，建議操作會指出設定檔有誤。面板仍可穩定運作。

此旗標不能略過一項必要條件：面板必須能向室內的人顯示攝影機使用中，否則會拒絕使用攝影機。螢幕關閉時，須另有不依賴螢幕的方法。若要在關閉螢幕時擷取畫面，必須提供可正常運作的 LED 指示路徑。螢幕亮起時，可以只用畫面上的指示。請設定 `hardware.camera_lens_offset_px`，讓指示出現在鏡頭正下方。

此旗標不會改變其餘攝影機行為：攝影機在啟用前維持關閉，開關永遠不會列為建議預設值，從 Home Assistant 攝影機實體開啟時仍須到面板螢幕上核准。**設定**中的攝影機選項是供擁有者使用的另一條設定路徑。

<a id="catalogue"></a>

## 目錄

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) （以及 1.1.0+ 上適用於 `checkers`、`cronos`、`crown` 和 `rook` 的 `community-amazon-echo-show-lineageos18.yaml`）：適用於持有者已安裝 LineageOS 18.1 的 MT8163 Echo Show 5 / 8 和 Echo Spot 的草案。不支援原廠 Fire OS。連結指向的 1.0 `cronos` 草案使用 `brightness-zero` 關閉螢幕，早於 1.1.0 的 LineageOS 檢查條件；1.1.0+ 中的兩份草案均要求 `ro.product.system.device` 加 LineageOS 建置識別（因此原廠 Fire OS 永遠不會符合），由於 MediaTek LED 類別背光沒有 `bl_power` 而改用 `KEYCODE_SLEEP` 關閉螢幕，並保持攝影機隱私遮罩開關唯讀。解鎖、刷機和 ROM 維護均不在專案範圍內。請參閱[該設定檔的證據說明](/zh-hant/reference/profiles/community/echo-show-5-gen2/)。
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml)：適用於持有者已在 Lenovo ThinkSmart View 上安裝 LineageOS 15.1（Android 8.1）的草案。連結指向的 `0.3.0` 草案比對 `lenovo starview` / `starfire`，由於亮度為零時螢幕仍明顯亮著，選用透過 `KEYCODE_SLEEP` 使 Android 休眠；設定檔修訂版 `0.4.0`（適用於面板應用程式 1.1.0+）加入 `ro.lineage.device=starfire` 檢查條件，因此 Lenovo 原廠韌體永遠不會符合。草案記錄了觸碰不會喚醒面板、音量按鈕可以喚醒，以及貢獻者確認 Home Assistant 能調暗、完全關閉並再次喚醒面板。請參閱[該設定檔的證據說明](/zh-hant/reference/profiles/community/lenovo-thinksmart-view/)。
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml)：針對一位貢獻者使用 Portworld P76S01 主板的 5.5 吋 Sunworld YC-SM55P 所建的草稿。設定檔記載有韌體資料支持的 RK3576S 識別與保守的 Android 控制路徑；選用感測器和攝影機硬體在實機測試前維持停用。通用的 Rockchip 建置識別不能安全用於自動選擇。請參閱[該設定檔的證據說明](/zh-hant/reference/profiles/community/sunworld-yc-sm55p/)。

如需瞭解設定檔格式、信任邊界與貢獻要求，請參閱[執行階段面板設定檔指南](/zh-hant/reference/profiles/)、[格式參考](/zh-hant/reference/profiles/format/)、[測試檢查清單](/zh-hant/reference/profiles/testing/)和[分享指南](/zh-hant/reference/profiles/sharing/)。
