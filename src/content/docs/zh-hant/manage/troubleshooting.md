---
title: 疑難排解
description: 壁掛面板的常見問題，以及遇到問題時該從哪裡查起。
---

先開啟 Home Assistant 中的面板裝置頁面。這裡有狀態感應器，也可以下載診斷資料。在裝置頁面選擇 **造訪**（Visit），即可開啟面板自己的狀態頁面。面板的 `/diag` 報告可以解答下方大多數問題。

若要即時查看面板的運作情況，請在面板的狀態頁面開啟 **Logs**（日誌）分頁。這裡會即時顯示面板應用程式自己的日誌，並遮蔽權杖和密碼。在 Panel Assistant 1.1 中，若要在同一份清單查看所有已連線面板的日誌，請從 Panel Assistant 側邊欄開啟 **所有面板**，再選擇 **日誌**分頁。你可以依面板、來源（應用程式、系統或瀏覽器主控台）和最低日誌層級篩選。同一頁的 **設定**若將目的地設為「關閉」，只有在「日誌」分頁開啟期間才會即時顯示記錄。分頁只在記憶體中保留記錄，因此 Home Assistant 重新啟動後就會清除。你選擇的目的地可以保留自己的副本。

![面板網頁介面的日誌分頁即時顯示面板應用程式的日誌，並提供篩選欄位、跟隨最新日誌及暫停控制項。](/screenshots/ui-logs-dark.png)

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## 儀表板一片空白、只顯示一部分，或出現大量指令碼錯誤

先檢查系統 WebView。WebView 過舊是首次使用時最常見的問題，會出現上述症狀，看起來就像面板應用程式故障。請參閱[更新系統 WebView](/zh-hant/hardware/guides/update-the-webview/)，確認你的機型適用哪種更新方式。

如果 WebView 已更新，請參閱[啟動與復原](/zh-hant/manage/built-in-renderer/#startup-and-recovery)，瞭解儀表板載入失敗時面板會怎麼處理，以及如何找出原因。

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS 與 Let's Encrypt 憑證錯誤

如果桌面瀏覽器能透過 HTTPS 載入 Home Assistant，壁掛面板卻顯示憑證不受信任，請檢查反向代理提供的 Let's Encrypt 根憑證鏈，並與下列根憑證比對。在 Panel Assistant 1.1 中，面板 `/diag` 報告的 `[tls-trust]` 一行會顯示面板信任其中哪些根憑證。

- **ISRG Root X1（`6187b673.0`）：** 所有已歸檔完整 ROM 的壁掛面板均在 Android 系統 CA 信任庫中包含此根憑證。標準的 Let's Encrypt RSA 憑證鏈和預設連結至 X1 的 ECDSA 憑證在這些面板上開箱即可透過驗證。
- **ISRG Root X2（`8794b4e3.0`）：** 在已歸檔完整 ROM 的壁掛面板中，只有 Android 14 面板（如 Sunworld P76S01 和 ZHICAI SMT1019）以及使用 2.8.5 或更新韌體的 Shelly Wall Display 的系統信任庫包含此根憑證。其他已歸檔的 Android 8.1、9、10 和 11 面板均不包含它。

若缺少 `ISRG Root X2` 的面板無法驗證使用 Let's Encrypt 憑證的反向代理，而桌面瀏覽器可以，請檢查代理是否只提供連結至 `ISRG Root X2` 的 ECDSA 憑證鏈，且缺少 `ISRG Root X1` 的交叉簽章。請將反向代理或 ACME 客戶端設定為提供預設連結至 `ISRG Root X1` 的憑證，這樣所有面板都能驗證憑證鏈，無須降低 TLS 驗證要求。

<a id="the-dashboard-is-slow"></a>

## 儀表板反應緩慢

面板和儀表板都會影響速度。[效能](/zh-hant/manage/performance/)說明面板的狀態頁面可以測量哪些項目，以及哪些做法通常有幫助。[硬體參考資料](/zh-hant/hardware/)依效能排列了受支援的面板，方便你判斷目前的儀表板是否超出面板硬體的負荷。

<a id="the-installer-cannot-reach-the-panel"></a>

## 安裝程式無法連上面板

若透過網路安裝，請確認面板位址，並在面板本身的設定中確認網路偵錯（使用 TCP 連接埠 5555 的網路 ADB）仍開啟。有些面板重新啟動後會關閉這項功能。如果面板顯示授權提示，請直接在面板螢幕上接受。若透過 USB 安裝，請使用以 Chromium 為基礎的瀏覽器，將 USB 傳輸線接到執行瀏覽器的電腦，並確認面板已開啟 USB 偵錯。各機型開啟開發人員選項和偵錯的方式不同。請參閱[準備面板](/zh-hant/install/prepare-a-panel/)和[硬體頁面](/zh-hant/hardware/)。如果面板無法接受網路連線，請改用 [USB 安裝](/zh-hant/install/install-over-usb/)。這種方式無須在面板上開啟網路 ADB，瀏覽器仍會連線至 Home Assistant 以取得經驗證的版本。

<a id="a-network-install-stopped-partway"></a>

## 網路安裝中途停止

Home Assistant 停止網路安裝時，訊息會說明安裝進行到哪個步驟。請在下方找出和你看到的訊息相符的句子。請保留面板目前的狀態，以便判斷安裝停在哪一步。請勿解除安裝 Panel Assistant、清除其資料或重設面板。

若面板已新增，且訊息是在「設定」或「修復」中允許更新時出現，請回到原處重試。即使下方的步驟提到要重新新增整合，也請沿用面板現有的整合項目。

<a id="no-apk-was-installed"></a>

### 沒有安裝 APK

<span lang="en">If the message says that no APK was installed or that no panel change was made, the install stopped before it changed anything. Check that the panel is switched on and on your network at the same address, then add the Panel Assistant integration again and enter the same address.</span> Home Assistant 會再檢查面板，才會進行變更。如果安裝再次停在同一步，請查看面板。若面板已有 Panel Assistant，請依照下一節操作。

<a id="installed-but-not-started-or-checked"></a>

### 已安裝 APK，但應用程式未啟動或未通過檢查

如果訊息表示 APK 已安裝，但 Panel Assistant 未啟動或未通過檢查，代表應用程式已在面板上，只剩最後一步還沒完成。請從面板的應用程式清單開啟 Panel Assistant，等待設定畫面出現。接著以相同位址重新新增 Panel Assistant 整合。應用程式回應後，Home Assistant 會顯示「已安裝 Panel Assistant，尚未連線」，讓你連線至現有的應用程式。這時不會再安裝。 <span lang="en">If Home Assistant says the installed app is not the release you chose, choose the version that is installed, which the panel's Android Settings show under Apps › Panel Assistant.</span> 若無法開啟 Panel Assistant 或一直未出現設定畫面，請依下一節的說明尋求協助，暫時不要重試自動安裝。

<a id="the-install-may-have-changed-the-panel"></a>

### 安裝可能已變更面板

如果訊息表示安裝程式已停止並回報無法辨識的結果、安裝可能已變更面板，或 Home Assistant 無法驗證結果或確認可以安全繼續，表示 Home Assistant 無法判斷面板上的安裝進行到哪一步，因此停止安裝。請先不要重試自動安裝。先查看面板。如果畫面正顯示 Panel Assistant 的設定畫面或儀表板，或你能從應用程式清單開啟 Panel Assistant，請依上一節的說明連線。如果面板上沒有 Panel Assistant，請到[整合的問題追蹤區](https://github.com/panel-assistant/ha-integration/issues)尋求協助，並提供面板機型、你選擇的版本、完整訊息，以及安裝當時 Home Assistant 的相關日誌。請在日誌中搜尋 `panel_assistant`。

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Home Assistant 缺少面板的硬體實體

如果有些實體看得到、有些看不到，通常和該機型的硬體設定檔有關。[硬體頁面](/zh-hant/hardware/)列出各面板會提供哪些實體。

## 面板卡在黑畫面或無回應的應用程式

多數壁掛面板沒有實體音量鍵或電源鍵，因此一般 Android 復原建議並不適用。[復原卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)先說明用電安全和不清除資料的修復方式，再列出各面板的原廠復原方式。

## 面板時鐘或時區不正確

使用 Panel Assistant 1.1 和 1.1 版面板應用程式時，**使用 Home Assistant 的時間和時區**預設開啟。面板每五分鐘會透過現有連線檢查 Home Assistant 的時間，並在面板允許的情況下更新時鐘和時區。若時鐘偏差過大或時區不一致且面板無法修正，就會顯示警告。Android 的自動時間設定和你指定的 NTP 伺服器都會保留。關閉這項設定即可交由 Android 管理時間。如果時鐘偏差導致面板無法建立安全連線，可能需要手動校正。

<a id="something-else"></a>

## 其他問題

如果在本站及連結的參考資料中找不到答案，請到[整合的問題追蹤區](https://github.com/panel-assistant/ha-integration/issues)尋求協助。若問題出在面板應用程式，請到 [ha-paneld 的問題追蹤區](https://github.com/panel-assistant/android/issues)。請附上面板機型、面板裝置頁面上顯示的版本，以及下載的診斷資料。這三項資訊是排查問題的起點。診斷資料已遮蔽敏感內容。公開張貼前仍請逐一檢查，並刪除任何可能識別你的面板、網路或 Home Assistant 設定的內容。
