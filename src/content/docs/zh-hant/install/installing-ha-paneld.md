---
title: 新增面板
description: 從 Home Assistant 透過網路或 USB 傳輸線新增面板。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

要更換故障的面板嗎？請先閱讀[更換故障的面板](/zh-hant/manage/replace-a-panel/)。

請先[準備面板](/zh-hant/install/prepare-a-panel/)。如果是全新的 Sonoff NSPanel Pro，還要在面板上開啟內建的 eWeLink 應用程式至少一次。

如果面板還在包裝盒裡，或因廠商軟體而難以透過網路連線，請[透過 USB 安裝](/zh-hant/install/install-over-usb/)。

<a id="over-the-network"></a>

## 透過網路

1. 在 Home Assistant 中，依序開啟 **設定**、**裝置與服務**，新增 **Panel Assistant**。
2. 輸入面板的位址。你可以在路由器的已連線裝置清單中找到這個位址。
3. 如果面板詢問是否允許偵錯，請勾選 **一律允許透過這台電腦進行偵錯**，再輕觸 **允許**。
4. 在 Home Assistant 中確認安裝。
5. 在面板螢幕上完成設定精靈，或掃描面板上的 QR Code，從手機完成設定。你會在這個步驟為面板命名並選擇儀表板。

接著，Home Assistant 會將面板新增為裝置。

如果 Panel Assistant 提示面板仍在執行舊版應用程式，請[先更換舊版應用程式](/zh-hant/home-assistant/repairs/#old-app-needs-090)。如果安裝中途停止，請參閱[疑難排解](/zh-hant/manage/troubleshooting/#a-network-install-stopped-partway)。

接著請[連線至面板](/zh-hant/home-assistant/connect-a-panel/)，以便在 Home Assistant 中使用面板的硬體。

<a id="what-setup-changes"></a>

## 設定會變更哪些內容

<a id="on-the-panel"></a>

### 面板上的變更

Panel Assistant 只會在安裝或更新時，或在你確認執行修復以完成安裝或更新時，進行這些變更。從 1.1 版起，可以[自動更新](/zh-hant/manage/updates-and-recovery/#automatic-updates)。

你改回的設定會保持原樣，直到下次更新。例外是下文所述的無障礙服務，以及已取得 Root 權限的面板上的網路偵錯。

- **主畫面。** 每次安裝或更新時，都會將這個應用程式設為面板的主畫面，除非你選擇了其他儀表板應用程式。
- **權限。** 你關閉的權限會保持關閉。應用程式會取得下列權限：
  - 使用面板配備的攝影機與麥克風；[攝影機串流](/zh-hant/reference/security/#what-the-panel-opens)預設關閉
  - 在 Android 13 以上版本傳送通知
  - 修改系統設定、顯示在其他應用程式上層、安裝自身更新和修改安全設定
- **語音助理。** 在許多配備麥克風的面板上，語音助理預設開啟，會聆聽喚醒詞。若要停用，請在面板的 **設定** 頁面上，找到 **語音** 卡片，關閉[**語音助理**](/zh-hant/manage/voice-assistant/#turn-it-on)。
- **網路偵錯。** Panel Assistant 透過 ADB 連接埠 5555 更新應用程式。透過 USB 進行全新安裝時，安裝程式會嘗試開啟網路偵錯。部分面板重新啟動後，網路偵錯不會保持開啟。
  - 從面板應用程式 1.0.5 起，已取得 Root 權限的面板會沿用韌體的網路偵錯設定。
  - 在支援此功能且已取得 Root 權限的面板上，你可以在面板本身的設定中開啟 **保持 ADB 關閉**。面板連上 Home Assistant 期間，這項功能會關閉該連接埠。Panel Assistant 會改用應用程式自己的連線運作。
- **裝置管理員。** 如果面板能使用 Android 的螢幕鎖定功能關閉螢幕，應用程式可能會取得鎖定螢幕的權限。
- **無障礙服務。** 應用程式每次啟動時都會開啟這項服務。即使你將它關閉，通常也會在幾秒內重新開啟。應用程式透過這項服務執行以下操作：
  - 將實體按鍵的按下事件回報給 Home Assistant
  - 在沒有導覽鍵的面板上顯示「返回」和「最近使用的應用程式」
  - 在未取得 Root 權限的面板上，依面板頁面的指令擷取螢幕畫面（Android 11 以上版本）及模擬點按
  - Android 詢問要使用哪個應用程式作為主畫面時，選擇自己
  - Android 要求確認應用程式自身的更新時，點選「安裝」
  - 在 Meta Portal 上關閉 Meta 啟動時顯示的「顯示在其他應用程式上層」請求畫面，並設定裝置名稱
- **瀏覽器引擎。** 在支援且需要更新的面板上，系統可能會更新 Android 的 WebView，也就是顯示儀表板的瀏覽器引擎。即使更新失敗，你[仍可完成設定](/zh-hant/install/prepare-a-panel/#2-the-system-webview-is-current)。
- **顯示大小和文字大小。** 只在有需要的機型上設定一次。
- **螢幕逾時。** 首次啟動時會設為最長。若要停用這項功能，請在應用程式的設定中關閉 **防止閒置時調暗螢幕**。
- **開機提示音。** 在已取得 Root 權限的面板上，應用程式首次啟動時會將鈴聲與通知設為靜音。若要停用這項功能，請關閉 **將開機提示音設為靜音**。
- **Meta Portal。**
  - 會關閉 Meta 的螢幕保護程式。
  - Meta 控制中心會停止在其他應用程式上層顯示上滑操作列。
  - Panel Assistant 會嘗試停用 Android 的套件驗證功能，讓應用程式可以自行更新。如果成功，Portal 在安裝新應用程式前，就不再檢查它是否經 Meta 簽署。
- **Shelly Wall Display。** Shelly 的啟動器會停止在其他應用程式上層顯示角落的浮動介面。

Home Assistant 也會自動執行以下操作：

- 已取得 Root 權限的面板重新啟動後，如果應用程式的 Root 輔助程式已停止，Home Assistant 會重新啟動它。
- 如果 Shelly 韌體停止了 Wall Display X2i 上的應用程式，Home Assistant 會透過網路偵錯按下主畫面鍵，重新開啟應用程式。

撤銷設定前，請先閱讀[移除 ha-paneld 前的注意事項](/zh-hant/manage/removal-risks/)。移除時會刪除應用程式及其設定。部分面板在移除後將無法再開啟 Android 設定。

接著，在 Home Assistant 中開啟面板的 **設定** 選單，選擇 **從這台面板移除**。Panel Assistant 會嘗試還原原先的主畫面、顯示與文字大小，以及它變更過的廠商設定。

移除時不會關閉網路偵錯。從 1.1.0-rc2 起，移除時也會復原透過 1.1.0-rc2 或更新版本的面板應用程式安裝的瀏覽器引擎更新。其他更新都會保留。

<a id="on-your-network-and-online"></a>

### 區域網路與網際網路上的行為

- **主動宣告的裝置。** 任何在網路上宣告網路偵錯服務的 Android 裝置，都會列為可新增的面板。任何主動宣告的 Shelly Wall Display 也一樣。
- **其他應用程式已知的面板。** 開啟「新增面板」時，會尋找 Fully Kiosk、Shelly、ESPHome 或 Companion 應用程式已知的面板，並短暫檢查其網路偵錯連接埠和應用程式連接埠。
- **背景檢查。** 從 1.1 版起，除非 Home Assistant 持續忙碌，否則也會在 Home Assistant 啟動至少 15 分鐘後執行相同的檢查。找到的面板會列在「已探索」下。
  - 若要停止檢查，請在側邊欄依序開啟 **所有面板**、**設定**。在 _其他應用程式已知的面板_ 下，關閉 _在 Home Assistant 啟動後尋找這些面板_。
- **網際網路。**
  - USB 安裝程式頁面從 install.panel-assistant.io 載入。
  - Home Assistant 每六小時會到 panel-assistant.io 檢查是否有新版應用程式。如果檢查失敗，則會改查 GitHub。
  - WebView 更新會從 panel-assistant.io 下載。
