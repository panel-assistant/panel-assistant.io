---
title: 透過 USB 安裝
description: 將面板掛上牆前，先用 USB 傳輸線從瀏覽器安裝面板應用程式。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

用 USB 傳輸線從瀏覽器安裝面板應用程式。你不需要在面板上開啟網路偵錯（ADB）。

如果面板直接接上市電，請先關閉該迴路的斷路器，再從牆上取下面板。面板連接電腦期間，務必讓斷路器保持關閉。

在 Sonoff NSPanel Pro 120P 上，使用 USB 可能會清除面板的應用程式和設定，因此請[先試試透過網路安裝](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)。

<a id="what-you-need"></a>

## 準備事項

- [Panel Assistant 整合](/zh-hant/home-assistant/custom-integration/)和 Home Assistant 管理員帳號。
- Chrome、Edge 或其他以 Chromium 為基礎的瀏覽器。Firefox 和 Safari 不適用。
- 一條可傳輸資料的 USB 傳輸線。有些線只能供電。
- 在面板的開發人員選項中[開啟 **USB 偵錯**](/zh-hant/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)。
- 確認能接觸到 USB 連接埠。連接埠可能位於外殼內。請查看你所用型號的[硬體頁面](/zh-hant/hardware/)，或詢問賣家。如果頁面標明尚未確認能否使用 USB 連接埠，請在安裝前向供應商詢問操作方式。

<a id="it-starts-inside-home-assistant"></a>

## 從 Home Assistant 啟動安裝程式

1. 如果面板直接接上市電，請確認斷路器已關閉。將面板接到執行瀏覽器的電腦，請勿接到 Home Assistant 伺服器。
2. 在 Home Assistant 中，依序開啟 **設定**、**裝置與服務**、**新增整合**，選擇 **Panel Assistant**。
3. 選擇 **在這部電腦上透過 USB 安裝**，再選擇 **開啟 USB 安裝程式**。
4. 保留建議版本並按 **繼續**。
5. 新視窗會隨即開啟。請讓視窗保持開啟、傳輸線保持連接，並確保能連上 Home Assistant，直到視窗顯示安裝完成。
6. 按 **尋找我的面板**，從清單中選取面板。
7. 如果面板詢問是否允許 USB 偵錯，請勾選 **一律允許這部電腦進行偵錯**，再允許偵錯。
8. 出現提示時，請確認安裝。
9. 如果面板尚未連上 Wi-Fi，請在安裝程式中選擇你的網路。如果安裝程式開啟了面板的 Wi-Fi 設定，請在那裡連上網路。你可以略過這一步，稍後再連線，但設定時需要 Wi-Fi 連線。

當電腦和面板位於同一個網路時，安裝程式會自動開啟面板的設定精靈。如果安裝程式停下來，或顯示面板已登入另一個 Home Assistant，請依畫面上的指示操作。如果安裝程式要求你在面板螢幕上完成設定，請照做。

<a id="if-something-goes-wrong"></a>

## 遇到問題時

- **清單中沒有面板：** 請確認已開啟 USB 偵錯，然後換一條線試試。再按一次 **尋找我的面板**。
  - 在 Windows 上，缺少 USB 驅動程式也可能導致清單中沒有面板。Mac 和 Linux 電腦通常不需要另外安裝驅動程式。
- **傳輸線脫落：** 請重新插上並等待面板啟動。如果畫面提示你重試，請按 **再試一次**，再按 **尋找我的面板**。
- **安裝程式視窗已關閉：** 請在原本的瀏覽器中從 Home Assistant 重新開啟安裝程式，再選擇原本的版本。若檢查通過，安裝程式就會接續已儲存的進度。

<a id="afterwards"></a>

## 安裝完成後

如果你略過了 Wi-Fi 設定，請在面板螢幕上開啟 **網路設定**，或開啟面板本身的「設定」應用程式，在裡面連上你的網路。

如果完成設定後，面板仍未出現在 Home Assistant，請再次選擇 **新增整合** 和 **Panel Assistant**。接著選擇 **新增區域網路上的面板**，再輸入[面板位址](/zh-hant/install/installing-ha-paneld/#over-the-network)。

即使面板已安裝應用程式，你仍可再次執行 USB 安裝程式，但這不會更新應用程式。如要更新，請參閱[更新與復原](/zh-hant/manage/updates-and-recovery/)。
