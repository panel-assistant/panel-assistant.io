---
title: 疑難排解
description: 壁掛面板的常見問題，以及遇到問題時該從哪裡查起。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

如果下方各節都不符合你遇到的問題，請開啟面板本身的報告：

1. 在 Home Assistant 中開啟 **設定 → 裝置與服務 → Panel Assistant**。開啟面板的裝置頁面，查看狀態感應器。
2. 選擇 **造訪**。
3. 在 **功能** 卡片上開啟 **診斷資料傾印**（`/diag`）。

如果 Home Assistant 無法連上面板，請檢查面板的電源和網路。接著在瀏覽器中開啟 `http://<panel-address>:8888/diag`。

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## 儀表板一片空白、只顯示一部分，或出現大量指令碼錯誤

1. 檢查負責繪製儀表板的系統 WebView。WebView 過舊是最常見的原因。請參閱[更新系統 WebView](/zh-hant/hardware/guides/update-the-webview/)，確認你的面板適用哪種更新方式。
2. 在面板的裝置頁面按下 **重新載入儀表板**。
3. 在 Panel Assistant 1.1 中，如果內建儀表板一直卡住，請[啟用並按下**重新啟動儀表板應用程式**](/zh-hant/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app)。只有支援此功能的面板才有這個按鈕。

如果 WebView 已是最新版本，請參閱[啟動與復原](/zh-hant/manage/built-in-renderer/#startup-and-recovery)。

<a id="the-dashboard-is-slow"></a>

## 儀表板反應緩慢

請參閱[效能](/zh-hant/manage/performance/)，瞭解該測量哪些項目，以及哪些做法通常有幫助。

<a id="the-installer-cannot-reach-the-panel"></a>

## 安裝程式無法連上面板

透過網路安裝時：

1. 在路由器的裝置清單中確認面板位址。
2. 在面板的設定中確認網路偵錯（使用 TCP 連接埠 5555 的網路 ADB）仍開啟。有些面板重新啟動後會關閉這項功能。
3. 如果面板要求授權連線，請接受。

透過 USB 安裝時：

1. 在接上 USB 傳輸線的電腦上使用 Chrome、Edge 或其他以 Chromium 為基礎的瀏覽器。
2. 確認已開啟 USB 偵錯，再換一條傳輸線試試。

[準備面板](/zh-hant/install/prepare-a-panel/)和[硬體頁面](/zh-hant/hardware/)說明如何開啟偵錯。如果面板無法接受網路連線，請改用 [USB 安裝](/zh-hant/install/install-over-usb/)。

<a id="a-network-install-stopped-partway"></a>

## 網路安裝中途停止

請勿解除安裝 Panel Assistant、清除其資料或重設面板。

請在下方找到對應的訊息，依照步驟操作。

若面板已新增，且訊息是在 **設定** 或「修復」中允許更新時出現，請回到原處重試。即使下方的步驟提到要重新新增整合，也請勿重新新增。

<a id="no-apk-was-installed"></a>

### 沒有安裝 APK

訊息表示未安裝任何項目、未安裝應用程式或 APK（應用程式的安裝檔），或未對面板做任何變更。

1. 確認面板已開機、已連上你的網路，且位址不變。
2. 重新新增 Panel Assistant 整合，並輸入該位址。
3. 如果安裝再次停在同一步，且面板上已有 Panel Assistant，請依照下一節操作。若面板上沒有 Panel Assistant，請[尋求協助](#the-install-may-have-changed-the-panel)。

<a id="installed-but-not-started-or-checked"></a>

### 已安裝，但未啟動或未完成檢查

訊息表示已安裝 Panel Assistant，但 Home Assistant 無法啟動它、連上它或完成檢查。

1. 從面板的應用程式清單開啟 Panel Assistant，等待設定畫面或儀表板出現。如果兩者都沒出現，請勿重試自動安裝，請[尋求協助](#the-install-may-have-changed-the-panel)。
2. 以相同位址重新新增 Panel Assistant 整合。只要應用程式有回應，Home Assistant 就不會安裝任何項目。
3. 如果看到「完成此面板的設定」，請選擇 **開啟設定精靈** 並完成設定。
4. 如果看到「已安裝 Panel Assistant，尚未連線」，請選擇 **連線至 Home Assistant**。

Home Assistant 可能會顯示面板上已有不同的建置版本。若是如此，請在面板上開啟應用程式，關閉對話方塊，再重新新增面板。

<a id="the-install-may-have-changed-the-panel"></a>

### 安裝可能已變更面板

訊息表示安裝中途停止、可能尚未完成，或無法確認是否已完成。在舊版中，訊息會表示安裝程式「已停止並回報無法辨識的結果」，或安裝程式無法確認是否能安全繼續。

請先不要重試自動安裝。務必先檢查面板和[支援報告](/zh-hant/home-assistant/support-report/)，再於修復項目中選擇**再試一次**。請查看面板：

- **畫面正顯示 Panel Assistant，或可從應用程式清單開啟：** 請依照[上一節](#installed-but-not-started-or-checked)的說明連線。
- **面板上沒有 Panel Assistant：** 請到[整合的問題追蹤區](https://github.com/panel-assistant/ha-integration/issues)尋求協助。請提供面板機型、你選擇的版本、完整訊息，以及 Home Assistant 日誌中含有 `panel_assistant` 的各行記錄。

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Home Assistant 中找不到面板的硬體

[硬體頁面](/zh-hant/hardware/)列出各面板提供的硬體功能。

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## 面板一直黑屏，或應用程式沒有回應

請依照[復原卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)操作。請先閱讀其中的用電安全建議。如果無法復原面板，請參閱[更換故障的面板](/zh-hant/manage/replace-a-panel/)。

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS 與 Let's Encrypt 憑證錯誤

如果只有面板顯示憑證不受信任，請檢查反向代理是否提供僅使用 ECDSA 的 `ISRG Root X2` 憑證鏈，且缺少 `ISRG Root X1` 的交叉簽章。若是如此，請將反向代理或 ACME 客戶端設定為提供以 `ISRG Root X1` 為信任根的預設憑證。

已歸檔完整 ROM 的壁掛面板包含下列根憑證：

- **ISRG Root X1（`6187b673.0`）：** 所有這些面板均包含此根憑證。
- **ISRG Root X2（`8794b4e3.0`）：** Android 14 面板（如 Sunworld P76S01 和 ZHICAI SMT1019）包含此根憑證。使用 2.8.5 或更新韌體的 Shelly Wall Display 也包含此根憑證。其他已歸檔的 Android 8.1、9、10 和 11 面板均不包含它。

在 Panel Assistant 1.1 中，面板 `/diag` 報告的 `[tls-trust]` 一行會顯示面板信任其中哪些根憑證。

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## 面板時鐘或時區不正確

使用 Panel Assistant 1.1 和 1.1 版面板應用程式時，請確認已開啟 **使用 Home Assistant 的時間和時區**。面板每五分鐘會檢查一次 Home Assistant 的時間。

若時鐘偏差過大，導致面板無法建立安全連線，可能需要手動校正。

<a id="see-the-panels-live-log"></a>

## 查看面板的即時日誌

- **Panel Assistant 1.1：** 從 Panel Assistant 側邊欄開啟 **所有面板**，再選擇 **日誌**。
- **Panel Assistant 1.0：** 使用面板專屬頁面上的 **日誌** 分頁。

在 1.1 版中，請保持分頁開啟。除非你已設定日誌目的地，否則只會顯示分頁開啟期間的記錄。Home Assistant 重新啟動後就會清除這些記錄。

<a id="something-else"></a>

## 其他問題

請到[整合的問題追蹤區](https://github.com/panel-assistant/ha-integration/issues)尋求協助。若問題出在面板應用程式，請到 [ha-paneld 的問題追蹤區](https://github.com/panel-assistant/android/issues)。請附上面板機型、面板裝置頁面上顯示的版本，以及從該頁面下載的診斷資料。

公開張貼前，請先閱讀診斷資料，並刪除任何可能識別你的面板、網路或 Home Assistant 設定的內容。
