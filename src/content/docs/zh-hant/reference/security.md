---
title: 安全性設計
description: 如何限制面板的存取權、面板應用程式在網路上開放哪些服務，以及各項服務有哪些防護措施。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

請將面板放在受信任的網路上，並透過路由器或防火牆[限制哪些裝置可以連上面板](/zh-hant/manage/panel-security/#put-the-panel-on-a-separate-network)。

面板的網頁服務使用未加密的 HTTP。網路上的裝置無須登入即可存取。

接著請檢查下列設定：

- **[舊版 REST API](/zh-hant/reference/api/#the-rest-api-is-deprecated)**：使用 1.1 版面板應用程式且由 Panel Assistant 1.1 管理面板時，預設關閉。
- **允許在此面板上安裝 APK**：預設開啟。取消勾選即可停用**安裝 APK**。
- **網路 ADB**：此設定預設關閉，但透過 USB 全新安裝時，會嘗試在連接埠 5555 開啟 ADB。面板韌體自行開啟的 ADB 會保持開啟。
- **[語音助理](/zh-hant/manage/voice-assistant/#turn-it-on)**：許多配備麥克風的面板預設會開啟語音助理，並聆聽喚醒詞。
- **保持 ADB 關閉**：適用於支援此功能且已取得 Root 權限的面板，預設關閉。啟用後，面板連上 Home Assistant 時會關閉 ADB。若連線中斷，ADB 可能會重新開啟。

<a id="who-the-panel-trusts"></a>

## 面板信任哪些對象

- **Panel Assistant**：請求透過面板已驗證身分的 Home Assistant 連線傳送，且需要 Home Assistant 管理員權限。
- **您的區域網路**：網頁服務沒有 API 權杖，也沒有裝置允許清單。Home Assistant 的 IP 允許清單和 `ip_ban` 不適用於這項服務。
- **面板上的軟體**：面板信任已安裝的應用程式。防護範圍不涵蓋擁有 Root 權限或檔案存取權的攻擊者，也不包括加密已儲存的憑證。

<a id="what-the-panel-opens"></a>

## 面板開放哪些介面

| 介面                                                               | 開放範圍                                                            | 限制                                                                                                                                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **網頁服務**（預設 `:8888`）                                       | 所有介面（`::`、IPv4 和 IPv6），不驗證身分，使用未加密的 HTTP       | 請參閱[瀏覽器請求檢查](#browser-checks)。                                                                                                                                   |
| **WebView 遠端偵錯**（DevTools 轉送、CDP）`:9222`                  | 從面板頁面啟動前保持關閉，啟動後繫結 `0.0.0.0`，不驗證身分          | 執行期間可完整存取儀表板工作階段。                                                                                                                                          |
| **攝影機 RTSP** `:8554`                                            | 預設關閉，啟用時繫結所有介面且不驗證身分                            | 提供 H.264 影像，有麥克風權限時也可選擇傳送室內聲音。擷取時必須顯示攝影機使用中的指示。啟用 Home Assistant 攝影機實體時，面板會要求您核准。您也可以透過**設定**啟用攝影機。 |
| **網路 ADB** `5555`                                                | 設定預設關閉，但透過 USB 全新安裝時會嘗試開啟。開啟時向區域網路開放 | Android 也可能在動態 TLS 連接埠上開啟已配對的無線偵錯。                                                                                                                     |
| **Root 輔助程式**（抽象命名空間的 UNIX 通訊端 `@hapaneld-helper`） | 僅限 ha-paneld 應用程式和 Root                                      | 請參閱 [Root 輔助程式](#root-helper)。                                                                                                                                      |
| **無障礙服務**                                                     | 應用程式每次啟動時都會開啟                                          | 讀取視窗內容、擷取按鍵並送出輕觸事件。在 Android 11 以上版本可擷取畫面。處理範圍受限的 HOME 選擇及應用程式本身的更新確認。                                                  |
| **`su` 呼叫**                                                      | 應用程式內部                                                        | 依指定模式檢查 CPU 調節策略，依允許清單檢查 Zigbee 角色。                                                                                                                   |

<a id="what-the-web-service-can-do"></a>

## 網頁服務能做什麼

**REST API** 關閉時，從其他裝置開啟的網頁僅供讀取。

- **變更 Home Assistant 位址**：除非在同一次儲存時提供新憑證，否則會清除已儲存的憑證。變更位址可能會中斷連線。
- **播放媒體**：可播放任何 HTTP 或 HTTPS 網址的內容。HTTPS 使用平台的信任存放區和標準主機名稱驗證。使用 Panel Assistant 1.1 和 1.1 版面板應用程式時，面板也會信任您自己的 Home Assistant 憑證。
- **變更設定檔**：儲存、啟用或回復設定檔後，硬體驅動程式和功能可能會在服務重新啟動後變更。
- **回報診斷資訊**：`GET /diag` 傳回裝置和功能資訊。
- **查看及控制螢幕**：透過 Root 權限、輔助程式或無障礙服務操作。透過無障礙服務擷取畫面需要 Android 11 以上版本。
- **安裝元件**：安裝鎖定簽署者的 ha-paneld 或精簡版 Home Assistant 行動應用程式。
- **安裝 APK**：透過上傳的檔案或 `https` 連結安裝其他應用程式。需要 Root 權限或輔助程式。這些應用程式未鎖定簽署者，請在安裝前確認畫面上顯示的簽署者。
- **備份與還原**：完整備份可能包含設定中的機密資訊。有 Root 權限或輔助程式時，若您勾選此項目，備份也可包含 Home Assistant 行動應用程式的登入資料。請使用加密的 `.hpb` 格式。

<a id="browser-checks"></a>

## 瀏覽器請求檢查

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) 可防範跨站請求偽造（CSRF）和 DNS 重新繫結。

- **變更操作**（`POST`、`PUT`、`PATCH`、`DELETE`）：非空白的 `Origin` 或備用的 `Referer` 必須與請求的 `Host` 相符。若請求帶有其中任一標頭，但缺少 `Host` 或無法讀取來源，就會遭到拒絕。未帶這兩個標頭的請求可通過檢查，例如 curl 和 Home Assistant 的 `rest_command`。
- **Host 檢查**：適用於所有 HTTP 方法。未帶 `Host` 標頭的請求和使用下列名稱的請求都可通過檢查。其他名稱會遭到拒絕，請改用面板的 IP 位址。
  - IP 位址、`localhost` 和 `*.local`（mDNS）。
  - 面板本身的主機名稱和裝置名稱，可單獨使用，也可加上您網路的搜尋網域。
  - `http_allowed_hosts` 中列出的名稱。
- **會觸發操作的 `GET` 請求**（擷取、啟動子行程、取樣或重新整理網路）：若 `Sec-Fetch-Site` 為 `cross-site` 或 `same-site`，就會拒絕請求。
  - 其他情況下，若提供 `Origin` 或 `Referer`，就必須與 Host 相符。
  - 具有瀏覽器請求特徵卻未帶上述任何標頭的請求會遭到拒絕。未帶標頭的自動化請求可通過檢查。
- **一般的 `GET` 請求**：僅適用 Host 檢查。

<a id="root-helper"></a>

## Root 輔助程式

- **呼叫端**：雙方都會檢查對方的使用者 ID（`SO_PEERCRED`）。伺服端必須是 Root，用戶端必須是 ha-paneld 或 Root。一般 ADB shell 會遭到拒絕。
- **命令**：一般命令須列在允許清單中，並經過字元過濾。另有一個僅限上述呼叫端使用的管理命令，可在時間和輸出量限制內，以 Root 權限執行任何程式。
- **Home Assistant 行動應用程式登入資料**：備份與還原僅限允許清單中的套件和固定的檔案。

<a id="downloads"></a>

## 下載

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) 只透過 HTTPS 下載 APK，每次重新導向也都必須使用 HTTPS。除了使用**安裝 APK** 功能時，下載後都會檢查簽署者和套件，阻止安裝遭替換的 APK。

WebView 更新的 HTTPS 網址、版本、檢查碼和簽署者雜湊值都已編譯進應用程式。只有在已安裝的提供者、簽署者、Android 版本、ABI 與安裝途徑均相容時，才會執行您啟動的更新。

<a id="profiles"></a>

## 設定檔

設定檔視為不受信任的資料。設定檔只能選用已編譯進 ha-paneld 的驅動程式，無法授予權限，也不能包含 shell 命令、輔助程式操作命令、原生程式碼或指令碼。

- **Panel Assistant 1.1**：**檢查**會驗證檔案，但不會針對有風險的設定發出警告。請在儲存前[檢查這些設定](/zh-hant/reference/profiles/architecture/#before-you-save-or-activate)，因為儲存時可能會更新所有套用此設定檔並隨之更新的面板。
- **1.0 版設定檔頁面**：預覽會標示有風險的宣告。儲存的 YAML 必須與預覽內容完全相同，並會儲存為不可變更的修訂版本。接著，您啟用的必須是該修訂版本及其對應的雜湊值。
- **啟動時**：應用程式會回復至上次確認可正常運作的修訂版本。
- **硬體**：各驅動程式會自行驗證與安全性有關的參數。設定檔宣告絕不能取代對 Root 權限、輔助程式或硬體的即時檢查。

請參閱[設定檔架構](/zh-hant/reference/profiles/architecture/)。
