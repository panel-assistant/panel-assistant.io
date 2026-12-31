---
title: 快速入門
description: 從一台尚未設定的 Android 壁掛面板開始，跟著 Home Assistant 的步驟，幾分鐘就能開啟你的 Home Assistant 儀表板。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

你需要 Home Assistant 2026.8.3 以上版本，以及一台能開啟偵錯、執行 Android 8.0 以上版本的 ARM 壁掛面板。請先在[面板指南](/zh-hant/install/supported-panels/)中查看你的機型。

<a id="1-install-the-integration"></a>

## 1. 安裝整合

- **2026.11 以上版本：** 開啟 **設定**，進入 **市集**，安裝 Panel Assistant。如果畫面提示重新啟動，請照做。
- **2026.8.3 至 2026.10：**[透過 HACS 安裝](/zh-hant/home-assistant/custom-integration/)，再重新啟動 Home Assistant。

<a id="2-switch-on-debugging"></a>

## 2. 開啟偵錯功能

1. 在大多數面板上，請開啟 **設定**，進入 **關於**，再連點 **版本號碼** 七下。
2. 在 **設定** 中開啟 **開發人員選項**。
3. 使用 USB 時，請開啟 **USB 偵錯**。透過網路安裝時，請改為開啟 **使用 TCP 連接埠 5555 的網路 ADB**。
4. 如果是全新的 Sonoff NSPanel Pro，安裝前請先在面板上至少開啟一次內建的 eWeLink 應用程式。

並非所有面板都有網路 ADB 開關，請到你的機型所對應的[硬體頁面](/zh-hant/hardware/)查看其他方式。若無法透過網路連線，請先確認你的機型支援 USB 偵錯，且有可傳輸資料的 USB 連接埠，再改用 USB。詳見[準備面板](/zh-hant/install/prepare-a-panel/)。

<a id="3-add-the-panel"></a>

## 3. 新增面板

在 Home Assistant 依序選擇 **設定**、**裝置與服務**、**新增整合**，再選取 **Panel Assistant**。

<a id="over-usb"></a>

### 透過 USB 安裝

全新的面板可以先設定好再掛上牆。如果面板已接上市電，從牆上拆下面板前，請先關閉斷路器。面板連接電腦期間，請讓斷路器保持關閉。

請準備一台裝有 Chrome、Edge 或其他以 Chromium 為基礎的瀏覽器的電腦，以及一條 USB 傳輸線。Sonoff NSPanel Pro 120P 透過 USB 安裝時，可能會清除面板上的應用程式和設定，因此請[先試試透過網路安裝](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)。

請在安裝前或安裝後，透過面板的「設定」應用程式連上 Wi-Fi。如需協助，請參閱[透過 USB 安裝](/zh-hant/install/install-over-usb/)。

選擇 **在這部電腦上透過 USB 安裝**，再選 **開啟 USB 安裝程式**。保留建議版本，按 **繼續**。

<div class="pa-steps" role="region" aria-label="逐步說明如何透過 USB 安裝" tabindex="0">
<figure>
<figcaption><span>1</span> 選擇「透過 USB 安裝」</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Home Assistant 的「設定面板」步驟，有「新增區域網路上的面板」和「在這部電腦上透過 USB 安裝」兩個選項">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Home Assistant 的「設定面板」步驟，有「新增區域網路上的面板」和「在這部電腦上透過 USB 安裝」兩個選項">
</figure>
<figure>
<figcaption><span>2</span> 接上面板，按「尋找我的面板」，再從瀏覽器的清單中選取面板</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="USB 安裝程式提示接上面板，再按「尋找我的面板」">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="USB 安裝程式提示接上面板，再按「尋找我的面板」">
</figure>
<figure>
<figcaption><span>3</span> 面板若跳出提示，請允許偵錯</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="USB 安裝程式正在等待你在面板螢幕上點選「允許」">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="USB 安裝程式正在等待你在面板螢幕上點選「允許」">
</figure>
<figure>
<figcaption><span>4</span> 按「安裝」</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="USB 安裝程式已準備好，畫面上只有一個「安裝」按鈕">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="USB 安裝程式已準備好，畫面上只有一個「安裝」按鈕">
</figure>
<figure>
<figcaption><span>5</span> 安裝完成</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="USB 安裝程式確認安裝完成，並開啟面板的設定精靈">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="USB 安裝程式確認安裝完成，並開啟面板的設定精靈">
</figure>
</div>

<a id="on-your-network"></a>

### 透過區域網路安裝

如果面板已經掛上牆，請使用這個方式。在面板的「設定」應用程式中連上你的區域網路。如果設定中有顯示面板的位址，就在那裡查看，或到路由器的已連線裝置清單中查詢。

<div class="pa-steps" role="region" aria-label="逐步說明如何新增區域網路上的面板" tabindex="0">
<figure>
<figcaption><span>1</span> 選擇「新增區域網路上的面板」</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Home Assistant 的「設定面板」步驟，有「新增區域網路上的面板」和「在這部電腦上透過 USB 安裝」兩個選項">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Home Assistant 的「設定面板」步驟，有「新增區域網路上的面板」和「在這部電腦上透過 USB 安裝」兩個選項">
</figure>
<figure>
<figcaption><span>2</span> 輸入面板的位址</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="「新增面板」步驟，已填入面板的 IP 位址">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="「新增面板」步驟，已填入面板的 IP 位址">
</figure>
<figure>
<figcaption><span>3</span> 若畫面提示，請選擇版本</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="「選擇版本」步驟，清單頂端列出最新版本">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="「選擇版本」步驟，清單頂端列出最新版本">
</figure>
<figure>
<figcaption><span>4</span> 面板若跳出提示，請允許偵錯</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant 正在等你在面板上勾選「一律允許這部電腦進行偵錯」並點選「允許」，之後就會自動繼續">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant 正在等你在面板上勾選「一律允許這部電腦進行偵錯」並點選「允許」，之後就會自動繼續">
</figure>
</div>

如果面板詢問是否允許偵錯，請勾選 **一律允許這部電腦進行偵錯**，再點選 **允許**。接著請確認安裝。

<a id="4-finish-the-setup-wizard"></a>

## 4. 在設定精靈中完成設定

透過區域網路安裝後，你可以直接在面板上完成設定，或開啟 Home Assistant 提供的設定連結。請在與面板連上同一個區域網路的裝置上，用瀏覽器開啟連結。如果 Home Assistant 要求再次檢查，請在設定完成後回到該畫面選取 **送出**。

透過 USB 安裝後，請依照安裝程式視窗中的指示操作。

面板會以你登入時使用的 Home Assistant 帳號連線。如果瀏覽器已登入你的帳號，面板也可能用你的帳號連線。如果希望面板使用自己的帳號，請改用面板專用帳號登入。

<div class="pa-steps pa-steps--panel" role="region" aria-label="逐步說明如何使用面板的設定精靈" tabindex="0">
<figure>
<figcaption><span>1</span> 為面板命名</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="662" alt="「為面板命名」步驟，顯示「面板 ID」和「顯示名稱」欄位，以及實體 ID 範例">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="662" alt="「為面板命名」步驟，顯示「面板 ID」和「顯示名稱」欄位，以及實體 ID 範例">
</figure>
<figure>
<figcaption><span>2</span> 登入 Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="精靈可讓你選擇在此瀏覽器或面板上登入，請使用面板連線時要用的 Home Assistant 帳號">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="精靈可讓你選擇在此瀏覽器或面板上登入，請使用面板連線時要用的 Home Assistant 帳號">
</figure>
<figure>
<figcaption><span>3</span> 選擇儀表板和區域</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="精靈中已為面板選定儀表板和 Home Assistant 區域">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="精靈中已為面板選定儀表板和 Home Assistant 區域">
</figure>
<figure>
<figcaption><span>4</span> 若精靈提示，請開啟實體篩選</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="精靈建議為這台面板開啟實體篩選，並顯示 Home Assistant 的實體數量">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="精靈建議為這台面板開啟實體篩選，並顯示 Home Assistant 的實體數量">
</figure>
<figure>
<figcaption><span>5</span> 設定完成</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="精靈確認面板已完成設定，並顯示儀表板">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="精靈確認面板已完成設定，並顯示儀表板">
</figure>
</div>

如果精靈顯示面板瀏覽器引擎的警告，請依照 [WebView 指南](/zh-hant/hardware/guides/update-the-webview/)操作。你仍可完成設定精靈，但 Home Assistant 會等到面板能顯示你的儀表板。
