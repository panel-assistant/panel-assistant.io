---
title: 控制與 Home Assistant 參考
description: 用於面板自動化的 Home Assistant 實體與服務、面板本機頁面，以及 REST API 的棄用說明。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

使用面板的 Home Assistant 實體與服務來自動化控制及監控面板。[REST API 已棄用](#the-rest-api-is-deprecated)。

<a id="automating-a-panel-from-home-assistant"></a>

## 在 Home Assistant 中自動化控制面板

- **播放音訊或播報。** 對面板的「媒體播放器」實體呼叫 `media_player.play_media`，並提供網址或媒體來源。設定 `announce: true` 便可在目前播放的音訊上疊加播報。
- **控制播放。** 使用 `media_player.media_pause`、`media_player.media_play`、`media_player.media_stop` 和 `media_player.volume_mute`。
- **設定音量。** 有揚聲器的面板使用 `media_player.volume_set`。沒有揚聲器的面板則對「音量」數值實體使用 `number.set_value`。
- **控制螢幕與儀表板。** 使用「螢幕」燈光實體、「導覽」和「主儀表板」文字實體，以及「重新載入儀表板」按鈕。若要開啟儀表板，請對「導覽」呼叫 `text.set_value`，並提供儀表板路徑，例如 `/lovelace/cameras`。
- **監控面板。** 監看「狀態」感測器和[診斷感測器](#diagnostic-sensors)，無須透過指令碼定期查詢面板。

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

若要在多個面板上播放，請在 `entity_id` 下列出各面板的「媒體播放器」實體。

HTTPS 音訊網址需要與網址相符且受面板上 Android 信任的憑證。面板若未安裝對應的憑證授權單位（CA）憑證，就會拒絕自簽憑證。自家網路上受信任的來源可使用純 HTTP。

使用 Panel Assistant 1.1 和 1.1 版面板應用程式時，面板也會信任您自己的 Home Assistant 憑證。

<a id="home-assistant-entities"></a>

## Home Assistant 實體

裝置設定檔若標明面板缺少某項硬體，面板就不會有對應的實體。

大多數設定實體在建立時預設停用。請在 Home Assistant 的面板裝置頁面啟用所需的實體。您可以在面板的「設定」頁面分享或隱藏多種感測器讀值。

以下 ID 適用於英文版 Home Assistant，`<panel>` 是面板在其中的名稱。若面板屬於某個區域，區域名稱會排在最前面。先前新增的實體會保留原有的 ID，使用前請先確認。

| 實體                                                               | 功能                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | 使用 Home Assistant 的 JSON 燈光結構描述，控制螢幕開關和亮度（`0` 至 `255`）。關閉時，依設定檔而定，可能會關閉背光、讓 Android 進入休眠（例如 Meta Portal）或調暗螢幕。設有 PIN 碼、圖形或密碼的面板從休眠中喚醒後，可能需要解鎖。使用 `keyevent` 路徑的設定檔會改為調暗這類面板的螢幕。 |
| `light.<panel>_led`                                                | 控制面板 LED 的 RGB 色彩或僅控制亮度，部分面板也支援燈效。                                                                                                                                                                                                                               |
| `light.<panel>_button_backlight`                                   | 如果設定檔有所宣告，可控制按鈕背光的亮度。                                                                                                                                                                                                                                               |
| `light.<panel>_button_led_1` 至 `button_led_4`                     | 如果設定檔有所宣告，可控制各按鈕的 LED。                                                                                                                                                                                                                                                 |
| `switch.<panel>_relay_1` 至 `relay_4`                              | 如果設定檔有所宣告，可控制繼電器。                                                                                                                                                                                                                                                       |
| `text.<panel>_navigate`                                            | 將儀表板路徑傳送給使用中的繪製引擎，可能是內建繪製引擎，也可能是以深層連結接收路徑的獨立儀表板應用程式。                                                                                                                                                                                 |
| `text.<panel>_home_dashboard`                                      | 返回主儀表板的動作所使用的路徑。                                                                                                                                                                                                                                                         |
| `number.<panel>_volume`                                            | 只在沒有揚聲器的面板上提供，用於設定 Android 音樂串流的播報音量，範圍為 `0` 至 `100`%。                                                                                                                                                                                                  |
| `event.<panel>_button`                                             | 硬體按鈕事件。已啟用 Android 無障礙事件擷取，或設定檔宣告了經驗證的按鈕事件路徑時才可用。                                                                                                                                                                                                |
| `sensor.<panel>_illuminance`                                       | 標準 Android 光線感測器測得的環境照度，單位為 lux。                                                                                                                                                                                                                                      |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Android 提供的感測器所測得的溫濕度讀值。                                                                                                                                                                                                                                                 |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | 如果設定檔宣告了內建溫濕度感測器，這兩個實體會取代上面兩個實體。                                                                                                                                                                                                                         |
| `binary_sensor.<panel>_proximity`                                  | 依校準後的遠近判斷是否有人。面板的校準結果尚未可靠時，狀態為未知。                                                                                                                                                                                                                       |
| `sensor.<panel>_proximity_level`                                   | 接近程度，從 `0`（校準後的遠距離）到 `100`（校準後的近距離）。                                                                                                                                                                                                                           |
| `sensor.<panel>_zigbee_gateway_health`                             | 支援 Zigbee 的面板會回報閘道健康狀態和已遮蔽敏感資料的診斷屬性。                                                                                                                                                                                                                         |
| `sensor.<panel>_storage_health`                                    | 儲存空間與 SQLite 健康狀態，屬性包含可用空間、資料庫成長量和完整性。                                                                                                                                                                                                                     |
| `camera.<panel>_camera`                                            | 透過 RTSP 提供即時畫面和靜態影像，預設關閉。從 Home Assistant 開啟時，須在面板上核准，關閉則無須核准。也需要 Android 攝影機權限和可正常運作的攝影機使用中指示。                                                                                                                          |
| `button.<panel>_reload_dashboard`                                  | 重新載入內建繪製引擎，或重新啟動選定的儀表板應用程式。                                                                                                                                                                                                                                   |
| `button.<panel>_reboot`                                            | 應用程式有可用的特權路徑時，可重新啟動面板。面板若設有 PIN 碼、圖形或密碼，應用程式會拒絕重新啟動，因為必須有人解鎖後，應用程式才能再次啟動。                                                                                                                                            |
| `media_player.<panel>_media_player`                                | 面板的揚聲器，可播放、播報、暫停、繼續、停止、設定音量或靜音。                                                                                                                                                                                                                           |
| `sensor.<panel>_status`                                            | 面板狀態，可能的值如下。屬性包含 `reachable`、`connected`、`build`、`config_hash` 和 `home_assistant_state`。                                                                                                                                                                            |
| `assist_satellite.<panel>`                                         | 配備麥克風的面板上的[語音助理](/zh-hant/manage/voice-assistant/)。語音助理關閉時，此實體會停用。面板已連線時啟用此實體，就會開啟語音助理。若您手動停用此實體，它會保持停用，直到您再次啟用。                                                                                             |

<a id="status-values"></a>

### 狀態值

- `online`
- `connected`：工作階段仍在運作，但儲存的面板位址沒有回應。
- `restarting_update`、`restarting_settings`、`restarting_recovery`、`restarting_reboot`
- `another_home_assistant`：已登入另一個 Home Assistant。
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`：自 Panel Assistant 1.1 起，表示面板不信任 Home Assistant 的憑證。

<a id="diagnostic-sensors"></a>

### 診斷感測器

這些感測器在建立時預設停用。請先在 Home Assistant 的面板裝置頁面啟用所需的感測器，再到面板的「設定」頁面選取感測器旁的圖示，分享其讀值。

包括以下項目：

- 上次開機時間
- CPU 使用率、記憶體使用量和 SoC 溫度
- IP 位址、Wi-Fi 網路、Wi-Fi 訊號強度和 Wi-Fi 斷線次數（24 小時）

Panel Assistant 1.1 搭配 1.1 版面板應用程式時，會再新增兩項。在「設定」頁面顯示進階設定後，就能在**診斷**下看到這兩項的圖示。

- 每次面板應用程式啟動時，**應用程式啟動時間**都會變更。如果**上次開機時間**沒有變更，表示 Android 一直在執行。
- **應用程式上次結束的原因**需要 Android 11 或更新版本。可能顯示**當機**、**記憶體不足**或**沒有回應**，在 Android 14 或更新版本上還可能顯示**應用程式更新**。**未知**表示缺少記錄、記錄含義不明或找不到相符的原因。

<a id="added-in-panel-assistant-11"></a>

### Panel Assistant 1.1 新增的實體

這些實體也需要 1.1 版面板應用程式。

| 實體                                                       | 功能                                                                                                                                                                                                                                       |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **麥克風靜音**                                             | 配備麥克風的面板預設發佈這個開關。請參閱[語音助理](/zh-hant/manage/voice-assistant/#settings)。                                                                                                                                            |
| **室內噪音等級**                                           | 此感測器預設發佈，只在**室內噪音感測器**開啟時回報。                                                                                                                                                                                       |
| **室內噪音感測器**、**自適應語音音量**                     | 開關，建立時預設停用。                                                                                                                                                                                                                     |
| **安靜房間的自適應音量**                                   | 數值實體，建立時預設停用。                                                                                                                                                                                                                 |
| **電池電量**、**電池狀態**、**電池溫度**、**電池健康狀況** | 只有實際配備電池的面板才會提供這些感測器。                                                                                                                                                                                                 |
| **外部電源已連接**                                         | 只有實際配備電池的面板才會提供此二元感測器。                                                                                                                                                                                               |
| **面板可用儲存空間**                                       | 此診斷感測器回報面板資料儲存區的可用空間，屬性中會列出各項使用量。                                                                                                                                                                         |
| **每日儲存空間寫入量**                                     | 此診斷感測器會顯示面板過去一天寫入儲存空間的資料量，單位為 MiB。一天後才會顯示，且僅適用於能回報此資料的面板。請參閱[面板儲存空間寫入量](/zh-hant/home-assistant/repairs/#panel-storage-writes)。                                          |
| **識別**                                                   | 按下此按鈕後，面板會短暫以全螢幕顯示名稱，LED 也會閃爍。觸碰面板即可停止。                                                                                                                                                                 |
| **手勢**                                                   | 此事件實體會回報由 Home Assistant 執行動作的手勢。請參閱[內建繪製引擎](/zh-hant/manage/built-in-renderer/)。                                                                                                                               |
| **藍牙代理**                                               | 此開關在建立時預設停用且關閉，也可在「設定」頁面找到。面板會將收到的藍牙廣播轉送給 Home Assistant 的藍牙整合。從 1.1.0-rc2 起，Home Assistant 也能連線至面板附近的裝置，但必須先配對的裝置除外。關閉此功能或移除面板後，就會移除該掃描器。 |
| **隱藏 Android 系統列**                                    | 設定開關，建立時預設停用。                                                                                                                                                                                                                 |
| **觸控閒置延遲**                                           | 以秒為單位的設定數值實體，建立時預設停用。                                                                                                                                                                                                 |
| **螢幕截圖**、**目前頁面**                                 | 從 1.1.0-rc2 起，分別提供顯示面板螢幕畫面的攝影機，以及顯示目前開啟的儀表板頁面的感測器。建立時均為停用狀態。任何能查看「螢幕截圖」的人都能看到面板的螢幕畫面。                                                                            |
| **儀表板縮放比例**、**自動亮度上限**                       | 從 1.1.0-rc2 起，提供以百分比為單位的數值設定，建立時均為停用狀態。設定自動亮度上限需要光線感測器，供自動亮度功能依據感測值調整亮度。                                                                                                      |
| **重新啟動儀表板應用程式**                                 | 從 1.1.0-rc2 起提供此按鈕，建立時為停用狀態。請參閱[使用條件](/zh-hant/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app)。                                                                                       |

<a id="the-panels-own-pages-and-endpoints"></a>

## 面板本機頁面與端點

在 Home Assistant 的面板裝置頁面選擇**造訪**，即可在側邊欄開啟面板。若 Home Assistant 無法連線至面板，**造訪**會連結至面板本身的位址。

您也可以在瀏覽器中輸入面板位址，例如 `http://<panel>:8888/`。預設連接埠為 `8888`。

| 路徑                          | 用途                                                                                                                                                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | 面板狀態、功能、診斷資訊與儀表板預覽。只有在 Home Assistant 無法連線至面板時，裝置的 `configuration_url` 才會指向這裡。                                                                                       |
| `/setup`                      | 首次使用或重設時的引導流程，可設定識別資料、連線、繪製引擎、主儀表板和實體篩選器。                                                                                                                            |
| `/configure`                  | 繪製引擎與面板行為設定。                                                                                                                                                                                      |
| `/profiles`                   | 1.0 版面板應用程式在此提供裝置設定檔的選擇、檢視與 YAML 編寫功能。在 1.1 版面板應用程式中，直接送達此頁面的請求會收到 `404`。使用 Panel Assistant 1.1 時，請在 Home Assistant 選擇**所有面板** → **設定檔**。 |
| `/entities`                   | 內建繪製引擎的實體學習、原則和覆寫設定。由 Panel Assistant 1.1 管理篩選器時會回傳 `410`，請在 Home Assistant 選擇**所有面板** → **實體篩選器**。                                                              |
| `/install`                    | 軟體、備份、還原和維護操作。                                                                                                                                                                                  |
| `/logs`                       | 1.0 版面板應用程式在此提供已遮蔽敏感資料的即時應用程式記錄。使用 Panel Assistant 1.1 時，請在 Home Assistant 選擇**所有面板** → **記錄**。                                                                    |
| `/health` 和 `/api/v1/health` | 單行[健康狀態報告](#the-health-line)。                                                                                                                                                                        |
| `/diag` 和 `/api/v1/diag`     | 純文字診斷報告，請在分享前先檢閱。                                                                                                                                                                            |
| `/ui`                         | 面板本機頁面所使用的通訊端，並非指令碼介面，可能隨版本變更。                                                                                                                                                  |

請將面板的 HTTP 服務留在受信任的網路上，切勿直接暴露於網際網路。請參閱[安全性參考](/zh-hant/reference/security/)。

在瀏覽器的無痕視窗開啟「設定」頁面上的登入連結，即可免去在面板上輸入 Home Assistant 登入資料的步驟。登入流程必須在十分鐘內返回同一個面板位址。

<a id="the-health-line"></a>

### 健康狀態列

| 欄位                                 | 意義                                                                                                                                        |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`、`shutting_down`、`starting`、`back_online` 或 `connection_lost`。`connection_lost` 表示連線在未收到關閉通知的情況下中斷。         |
| `ha_reason=<reason>`                 | 一律隨 `ha` 傳送，值為 `restart`、`host_reboot`、`core_update` 或 `unknown`。                                                               |
| `ha_net=<verdict>`                   | 與 Home Assistant 的連線實測結果，分為正常、警告或嚴重。應用程式啟動後的前三分鐘只會回報 `ha_net=settling`。                                |
| `ha_resp=<healthy\|warning\|severe>` | Home Assistant 的回應速度。超過 5% 且至少兩次回覆耗時超過 250 ms 時列為警告，嚴重則以同樣規則套用 1,000 ms 門檻。此欄位絕不會觸發面板警告。 |
| `ha_net_p95=<ms>`                    | WebSocket 探測往返時間的第 95 百分位數，若沒有收到任何回覆則為 `-1`。                                                                       |
| `ha_net_n=<count>`                   | 該時間範圍內的探測次數。                                                                                                                    |
| `ha_net_miss=<count>`                | 未收到回覆的探測次數。                                                                                                                      |
| `ha_net_age=<ms>`                    | 距上一次收到探測回覆的時間，若從未收到回覆則為 `-1`。                                                                                       |

面板登入 Home Assistant 後，就會出現 `ha_net` 和 `ha_resp` 欄位，重新連線期間也會保留。面板上沒有任何功能需要此連線，或面板已放棄連線時，這些欄位就不會出現。

`ha_net` 採用最近六批 ICMP 回應（ping）探測的結果，包含延遲和封包遺失。若不支援 ping 或從未收到 ping 回覆，則改用五分鐘內的 WebSocket 探測結果：

- **警告：** 超過 5% 且至少兩次探測未收到回覆。
- **嚴重：** 連續兩次探測未收到回覆。

由 Home Assistant 本身造成的失敗，例如重新啟動或伺服器忙碌，不計為封包遺失。

<a id="network-lines-in-the-diagnostics-report"></a>

### 診斷報告中的網路資訊列

| 資訊列                                        | 意義                                                                                                                                       |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `[ha-network]`                                | `ha_net` 和 `ha_resp` 的判定結果，不含 Home Assistant 位址、網路名稱或個別樣本。                                                           |
| `[ha-path-probe]`                             | ping 探測結果。`state=unsupported` 表示 Android 不允許應用程式執行 ping。`state=unproven` 表示尚未收到任何 ping 回覆，此時不計為封包遺失。 |
| `family=ipv4`、`family=ipv6` 或 `family=none` | `[ha-path-probe]` 的一部分，表示連線至 Home Assistant 所用的位址族。`none` 表示未知。                                                      |

<a id="the-rest-api-is-deprecated"></a>

## REST API 已棄用

`/api/v1` 下的 REST API 已棄用。如果指令碼透過這些位址呼叫面板，請改用面板的 [Home Assistant 實體與服務](#automating-a-panel-from-home-assistant)。

| 回應  | JSON `error`   | 情況                      |
| ----- | -------------- | ------------------------- |
| `410` | `gone`         | 路徑已停用。              |
| `403` | `rest_api_off` | **REST API** 設定已關閉。 |

使用 1.1 版面板應用程式且面板由 Panel Assistant 1.1 接管後，**REST API** 預設關閉。健康狀態和診斷端點仍可用，但須通過各自的檢查。面板本身發出的請求和 Panel Assistant 獲准執行的讀取也同樣可用。

**REST API** 關閉時，從其他裝置開啟的內建頁面僅供讀取。請直接在面板上或 Panel Assistant 側邊欄中變更設定。

從備份還原時，如果還原未完成，面板會開啟 **REST API**。還原完成後，**REST API** 的設定維持不變。請參閱[如果還原未完成](/zh-hant/manage/updates-and-recovery/#if-a-restore-does-not-complete)。

<a id="pairing-and-discovery"></a>

## 配對與探索

面板會在您的網路上通告 `_ha-paneld._tcp.local.`，並附上版本、功能、路徑與便於辨識的名稱。如果通告消失且重試失敗，診斷報告會顯示警告。
