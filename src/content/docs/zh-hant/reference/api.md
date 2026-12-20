---
title: 控制與 Home Assistant 參考
description: 用於面板自動化的 Home Assistant 實體與動作、面板本機頁面，以及 REST API 的淘汰狀態。
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Home Assistant 提供面板的自動化與監控功能。Panel Assistant 將每個面板發佈為裝置，提供自動化與儀表板所需的實體和動作。本頁列出這些實體、面板本機頁面與端點，以及 REST API 的目前狀態。

<a id="home-assistant-entities"></a>

## Home Assistant 實體

支援的實體會直接出現在 Home Assistant 中，無須編寫 YAML。下表是預設的實體 ID，其中 `<panel>` 是您設定的面板 ID。如果使用中的裝置設定檔標明硬體沒有某項功能，就不會發佈對應的實體。選用的設定與偵錯實體可以在設定頁面逐一顯示或隱藏。

| 實體                                                     | 行為                                                                                                                                                                                                                                                                                         |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                   | 使用 Home Assistant 的 JSON 燈光結構描述，以 `0` 至 `255` 的亮度值控制螢幕開關和亮度。關閉時依照使用中的設定檔執行：若面板提供實體背光開關，就關閉背光；若已驗證 `keyevent` 路徑，就讓 Android 進入休眠；否則安全地調暗亮度。面板若受到 PIN 碼、圖形或密碼保護，Android 休眠路徑會拒絕執行。 |
| `light.<panel>_led`                                      | 依可用的後端控制面板 LED 的 RGB 色彩或亮度。支援燈效的後端也會提供燈效控制。                                                                                                                                                                                                                 |
| `light.<panel>_buttons`                                  | 如果使用中的設定檔有所宣告，可控制按鈕背光的亮度。                                                                                                                                                                                                                                           |
| `light.<panel>_button_led1` 至 `button_led4`             | 如果使用中的設定檔有所宣告，可分別控制各按鈕的 LED。                                                                                                                                                                                                                                         |
| `switch.<panel>_relay1` 至 `relay4`                      | 使用中的設定檔所宣告的硬體繼電器。                                                                                                                                                                                                                                                           |
| `text.<panel>_navigate`                                  | 傳送儀表板路徑給使用中的繪製引擎。內建繪製引擎在行程內進行導覽，外部繪製引擎則接收深層連結。                                                                                                                                                                                                 |
| `text.<panel>_home_dashboard`                            | 設定返回主儀表板時使用的路徑。                                                                                                                                                                                                                                                               |
| `number.<panel>_volume`                                  | 只在沒有揚聲器的面板上提供，使用 Android 音樂串流，音量範圍為 `0` 至 `100`%。有揚聲器的面板改由媒體播放器設定音量。                                                                                                                                                                          |
| `event.<panel>_button`                                   | 硬體按鈕事件。已啟用 Android 無障礙事件擷取，或使用中的設定檔宣告了經驗證的按鈕事件路徑時，才會發佈。                                                                                                                                                                                        |
| `sensor.<panel>_illuminance`                             | 面板若有標準 Android 光線感測器，就會以 lux 回報環境照度。                                                                                                                                                                                                                                   |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity` | 使用中的設定檔有所宣告時，回報面板的溫濕度讀值。                                                                                                                                                                                                                                             |
| `binary_sensor.<panel>_proximity`                        | 經校準的近／遠佔用狀態。本機模型足以信賴後才可用。                                                                                                                                                                                                                                           |
| `sensor.<panel>_proximity_level`                         | 正規化的接近程度，`0` 代表校準後的遠端基準，`100` 代表校準後的近端參考值。                                                                                                                                                                                                                   |
| `sensor.<panel>_zigbee_gateway_health`                   | 支援 Zigbee 的面板會回報有限的閘道健康狀態和已遮蔽敏感資料的偵錯屬性。                                                                                                                                                                                                                       |
| `sensor.<panel>_storage_health`                          | 儲存空間與 SQLite 健康狀態偵錯資訊，包含可用空間、資料庫成長量與有限的完整性檢查。儲存空間達臨界狀態或資料庫故障時，安裝程式的驗證也會失敗。ha-paneld 不會自動清除資料來釋放空間。                                                                                                           |
| `camera.<panel>_camera`                                  | 透過面板攝影機的 RTSP 串流提供即時畫面和靜態影像，預設關閉。透過 Home Assistant 實體開啟時，須在面板上核准，關閉則無須核准。也需要 Android 攝影機權限和可正常運作的攝影機使用中指示。                                                                                                        |
| `button.<panel>_reload`                                  | 在行程內重新載入內建繪製引擎，或重新啟動選定的外部繪製引擎。                                                                                                                                                                                                                                 |
| `button.<panel>_reboot`                                  | 透過可用的特權路徑重新啟動面板。                                                                                                                                                                                                                                                             |
| `media_player.<panel>_media_player`                      | 面板的揚聲器，可播放網址或媒體來源、在播放期間播報、暫停、繼續、停止、設定音量或靜音。                                                                                                                                                                                                       |
| `sensor.<panel>_status`                                  | 表示面板是否 `online`、`connected`（維持工作階段，但儲存的位址沒有回應）、因 `update`、`settings`、`recovery` 或 `reboot` 正在重新啟動，或已登入另一個 Home Assistant。屬性包含 `reachable`、`connected`、`build`、`config_hash` 和 `home_assistant_state`。                                 |

面板有麥克風時，Home Assistant 還會有 `assist_satellite.<panel>` 實體，也就是面板的[語音助理](/zh-hant/manage/voice-assistant/)。語音助理關閉時，此實體無法使用。

由登錄機制管理的設定、效能和偵錯實體，只有在設定頁面選擇顯示後才會發佈。選用的偵錯感測器包括上次開機時間、CPU 使用率、記憶體使用量、SoC 溫度、IP 位址、Wi-Fi 網路、Wi-Fi 訊號強度和 24 小時內 Wi-Fi 斷線次數。

使用 Panel Assistant 1.1 和 1.1 版面板應用程式時，面板還可提供下列實體：

- **麥克風靜音**。配備麥克風的面板預設發佈這個開關。請參閱[語音助理](/zh-hant/manage/voice-assistant/#settings)。
- **室內噪音等級**。此感測器預設發佈，只在**室內噪音感測器**開關開啟時回報。另提供**自適應語音音量**開關及**安靜房間的自適應音量**數值實體。
- **電池電量**、**電池狀態**、**電池溫度**及**電池健康狀況**感測器，以及**外部電源已連接**二元感測器。只有實際配備電池的面板才會提供。即使 Android 回報了佔位用的電池資訊，未裝電池的壁掛面板也不會提供這些實體。
- **面板可用儲存空間**。此診斷感測器回報面板資料儲存區的可用空間，屬性中會列出各項使用量。
- **識別**。按下此按鈕後，螢幕會全螢幕顯示面板名稱和明暗交替的邊框，LED 也會閃爍，方便辨認面板。過一小段時間或有人觸碰面板時就會停止。
- **手勢**。此事件實體會回報由 Home Assistant 執行動作的手勢。請參閱[內建繪製引擎](/zh-hant/manage/built-in-renderer/)。
- **藍牙代理**開關。詳見下文。
- **隱藏 Android 系統列**開關，以及以秒為單位的**觸控閒置延遲**數值實體。兩者皆為預設停用的設定實體。

### 藍牙代理

使用 Panel Assistant 1.1 和 1.1 版面板應用程式時，可在面板的**設定**頁面開啟**藍牙代理**（預設關閉）。面板會將收到的藍牙廣播轉送給 Home Assistant 的藍牙整合，作為另一個藍牙掃描器。面板只會被動掃描，Home Assistant 無法透過它連線至藍牙裝置。關閉此功能或移除面板後，Home Assistant 就會移除該掃描器。

<a id="automating-a-panel-from-home-assistant"></a>

## 在 Home Assistant 中自動化控制面板

使用面板的實體與 Home Assistant 的標準動作，無須直接呼叫面板。

- **播放音訊或播報。** 對面板的「媒體播放器」實體呼叫 `media_player.play_media`，並提供網址或媒體來源。設定 `announce: true` 便可在播放期間播報。`media_player.media_pause`、`media_player.media_play`、`media_player.media_stop`、`media_player.volume_set` 和 `media_player.volume_mute` 的用法與其他媒體播放器相同。
- **設定音量。** 有揚聲器的面板使用「媒體播放器」實體的 `media_player.volume_set`。沒有揚聲器的面板則對「音量」數值實體使用 `number.set_value`。
- **控制螢幕與儀表板。** 使用「螢幕」燈光實體、「導覽」和「主儀表板」文字實體，以及「重新載入儀表板」按鈕。
- **監控面板。** 觀察「狀態」感測器及其屬性，以及上述偵錯感測器。它們可取代程式碼定期查詢健康狀態列，並由 Home Assistant 保留歷史記錄。

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

透過 HTTPS 取得音訊時，會使用 Android 平台的信任存放區，並驗證主機名稱。面板若未安裝對應的 CA，就會拒絕自簽憑證。受信任的區域網路來源仍可使用純 HTTP。

<a id="the-panels-own-pages-and-endpoints"></a>

## 面板本機頁面與端點

在 Home Assistant 的面板裝置頁面選擇**造訪**，即可開啟面板的本機頁面。每個面板都在自己的 HTTP 連接埠上提供少量固定路徑，預設為 `8888`（例如 `http://<panel>:8888/`）。只有下列路徑有文件與支援承諾。

| 路徑                          | 用途                                                                                                                                                                                                                                                      |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | 面板狀態、功能、偵錯資訊與目前儀表板的預覽。這是 Home Assistant 裝置的 `configuration_url`。                                                                                                                                                              |
| `/setup`                      | 首次使用或重設時的引導流程，可設定識別資料、連線、繪製引擎、主儀表板和實體篩選方式。                                                                                                                                                                      |
| `/configure`                  | 繪製引擎與面板行為設定。                                                                                                                                                                                                                                  |
| `/profiles`                   | 已發行的 1.0 版面板應用程式在此提供裝置設定檔的選擇、檢視與 YAML 編寫功能。1.1 版面板應用程式只會在舊版整合內嵌頁面顯示說明。直接送達頁面處理程式的請求會收到 `404`。使用 Panel Assistant 1.1 時，請在 Home Assistant 選擇**所有面板** → **硬體設定檔**。 |
| `/entities`                   | 內建繪製引擎的實體學習、原則和覆寫設定。                                                                                                                                                                                                                  |
| `/install`                    | 軟體、備份、還原和維護操作。                                                                                                                                                                                                                              |
| `/logs`                       | 已遮蔽敏感資料的即時應用程式記錄。                                                                                                                                                                                                                        |
| `/health` 和 `/api/v1/health` | 下文說明的單行健康狀態報告。                                                                                                                                                                                                                              |
| `/diag` 和 `/api/v1/diag`     | 純文字偵錯報告，請在分享前先檢閱。                                                                                                                                                                                                                        |
| `/ui`                         | 面板本機頁面所使用的通訊端，並非指令碼介面，可能隨版本變更。                                                                                                                                                                                              |

這些頁面所需的指令碼、樣式和圖示也由面板提供。

<a id="the-health-line"></a>

### 健康狀態列

健康狀態列可能包含 `ha=<state>`，狀態值為 `normal`、`shutting_down`、`starting`、`back_online` 或 `connection_lost`。Panel Assistant 會直接發送生命週期通知。`connection_lost` 代表連線在未收到關閉通知的情況下中斷，與刻意關閉不同。

`ha_src=native` 表示透過 Panel Assistant 觀察到的生命週期狀態。本機推斷的狀態可以省略此欄位。生命週期狀態不使用 MQTT 來源。

只要面板因任何原因（例如 Home Assistant 的環境光或存在感應實體來源，或監看登錄資料）維持已驗證身分的 Home Assistant 通訊端，健康狀態列也會回報與 Home Assistant 的連線實測結果。一旦 ICMP 回應探測收到回覆，`ha_net` 和面板警告就採用最近六批探測的判定，其中包含路徑延遲和封包遺失。若探測不受支援或從未收到回覆，判定會改用五分鐘內的 WebSocket 探測。超過 5% 且至少兩次沒有回覆時發出警告，連續兩次沒有回覆則列為嚴重。WebSocket 往返延遲另外以 `ha_resp` 表示，絕不會觸發面板警告。WebSocket 回應效能分為 `ha_resp=<healthy|warning|severe>`。在該時間範圍內，超過 5% 且至少兩次回覆耗時超過 250 ms 時列為警告，嚴重則以同樣規則套用 1,000 ms 門檻。這只反映效能觀察結果。

`ha_net_p95=<ms>` 是應用程式自身 WebSocket ping 探測的往返時間，以最鄰近排名法取第 95 百分位數（尚未收到任何回覆時為 `-1`）。`ha_net_n=<count>` 是該時間範圍內的探測次數，`ha_net_miss=<count>` 是未收到回覆的次數。`ha_net_age=<ms>` 是距上一次收到探測回覆的時間（從未收到回覆時為 `-1`），可區分剛建立連線的通訊端和已停止探測的串流。應用程式啟動後的前三分鐘只會回報 `ha_net=settling`，不會作出判定，因為啟動負載會讓往返時間反映面板本身的狀況。單次 WebSocket 探測沒有回覆或回應時間突然增加，都不會引發警告。由 Home Assistant 本身造成的失敗，例如重新啟動期間關閉或拒絕連線，或拒絕登入，會分開計數，不計為封包遺失。探測沒有回覆但仍有任何其他訊框送達時，包括先前探測的遲到回覆，表示伺服器忙碌，會計為伺服器故障而非路徑遺失，共用通訊端也會保持連線。

只有已驗證身分的通訊端可供量測。面板確實建立連線並登入後才會出現這些欄位，一旦停止連線（例如缺少憑證、沒有功能需要該通訊端，或已放棄建立連線），欄位就會消失。先前已連線的通訊端在重建連線期間會保留這些欄位，以便在中斷當下指出路徑出了問題。因此健康的判定也會明確記載。`/diag` 報告會在同一個 `[ha-network]` 列中提供兩種判定，永遠不會包含 Home Assistant 位址、網路名稱或個別樣本。

同一條路徑的另一項獨立量測會並列在旁。面板向 Home Assistant 通訊端實際連線的位址送出一小批 ICMP 回應請求，並在 `/diag` 的一個 `[ha-path-probe]` 列中記載結果。探測會定期執行，中間有間隔。當路徑持續正常，間隔會拉長，一有異常跡象便立即恢復到最短間隔。平台不允許應用程式使用 ICMP 通訊端時，會回報 `state=unsupported`；尚未實際收到回應時則回報 `state=unproven`。此前沒有回覆不算遺失，以免將反向代理後方或所在主機會篩除 ICMP 的 Home Assistant，在連線完全正常時判為網路故障。兩個偵錯列在所有狀態下（包含 `unsupported`）都會標明**通訊端實際連線所用的位址族**（`family=ipv4` 或 `family=ipv6`）。缺乏其他網路層證據時，這項資訊尤其重要。這個值不包含位址、主機名稱或網路名稱。

設定頁面可以啟動 Home Assistant 一般的瀏覽器登入流程。傳回的連結可以開啟，也可以複製到無痕瀏覽器視窗，省去在面板上輸入憑證的步驟。Home Assistant 會重新導向面板本機的回呼端點。ha-paneld 會自行交換一次性授權碼，絕不將存取權杖或更新權杖傳回瀏覽器。回呼端點和面板其他 HTTP 服務使用同樣的受信任區域網路與 Host 檢查，並繫結至發起登入的面板位址。回呼在十分鐘後失效，回應會帶有 `no-store`／`no-referrer`。

這項服務採用受信任區域網路模型，不提供通用身分驗證。它會拒絕區域網路外的用戶端及不允許的 Host 標頭。對於會變更狀態的請求，優先使用非空白的 Origin；若 Origin 缺少或為空白，則改用非空白的 Referer。用於檢查的來源，其主機及連接埠（若有）必須與 Host 標頭相符。具有副作用的讀取路徑另有來源檢查。一般 GET 請求會略過來源檢查。請將面板的 HTTP 服務留在受信任的網路上，切勿直接暴露於網際網路。[安全性參考](/zh-hant/reference/security/)有完整說明。

<a id="the-rest-api-is-deprecated"></a>

## REST API 已淘汰

`/api/v1` 下的 REST API 已淘汰，不再發佈 OpenAPI 參考文件。通過請求防護檢查後，已停用的路徑會回傳 `410`，JSON 中的 `error` 值是 `gone`。在 1.0.8 版面板應用程式中，如果整合協商後關閉了舊版路徑，這些路徑也會回傳相同結果。

使用 1.1 版面板應用程式且面板由 Panel Assistant 1.1 接管後，**REST API** 預設關閉。這會限制直接遠端存取。因該設定遭拒的 HTTP 請求會回傳 `403`，JSON 中的 `error` 值是 `rest_api_off`。面板本機迴路連線、內建頁面、健康狀態和偵錯端點仍可用，各自的檢查也仍然適用。Panel Assistant 仍可從記錄中的位址執行允許的讀取，或透過已驗證身分的復原讀取路徑取得資訊。從備份還原時，如果還原未完成，面板會開啟 **REST API**。成功還原後，目前設定維持不變。請參閱[更新會保護哪些內容](/zh-hant/manage/updates-and-recovery/#更新會保護哪些內容)。請使用 Home Assistant 進行自動化與監控。

<a id="pairing-and-discovery"></a>

## 配對與探索

ha-paneld 通告 `_ha-paneld._tcp.local.`，並附上版本、功能、路徑與便於辨識的名稱等中繼資料。每個回應程式都使用不透明的探測權杖，讓面板確認自己目前的通告在區域網路上仍可被發現。多次探測無回應後，面板會在有限的重試次數內重建回應程式。如果復原重試已用盡，偵錯報告會顯示警告。
