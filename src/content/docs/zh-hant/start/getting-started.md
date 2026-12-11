---
title: 快速入門
description: 從一台尚未設定的 Android 壁掛面板開始，跟著 Home Assistant 的步驟，幾分鐘就能開啟你的儀表板。
---

如果你設定過壁掛面板或自助終端，應該還記得有多麻煩：得手動安裝應用程式、找能顯示儀表板的瀏覽器引擎、猜各項設定怎麼調，還得擔心下次重新啟動會不會出問題。用 Panel Assistant 設定面板會輕鬆許多，幾分鐘就能完成。即使面板已經掛上牆，你也可以坐著完成設定。好吧，可能還是得起身一次 ;-)

<span lang="en">The hard part of any panel is the first hour. Panel Assistant does that hour for you, from inside Home Assistant. If the panel is already on your network, give the integration its address and it does the rest. If it is still in the box, plug it into your laptop with a USB cable and install straight from your browser, before it ever goes on the wall. If the panel asks you to authorise debugging, accept the prompt on its screen, then watch the installation through.</span>

## 1. 安裝整合

如果使用 **Home Assistant 2026.11 以上版本**，請從 **設定**中的 **Marketplace** 安裝 Panel Assistant。如果使用仍受支援的 **2026.8.3 至 2026.10**，請透過 HACS 安裝，再重新啟動 Home Assistant。Marketplace 可能會讓你直接開始設定。如果畫面提示重新啟動，請先照做。只有整合需要手動安裝。兩種安裝方式和更新流程請見[安裝整合](/zh-hant/home-assistant/custom-integration/)。

## 2. 開啟面板的偵錯功能

先在面板上開啟開發人員選項。多數面板可以開啟 **設定**，進入 **關於**，再連點 **版本號碼**七下。使用實體連線時，請開啟 **USB 偵錯**。走區域網路時，請開啟使用 **TCP 連接埠 5555 的網路 ADB**。有些面板沒有網路 ADB 開關。[硬體頁面](/zh-hant/hardware/)會列出已知的連線方式，並標明尚未驗證初次連線的機型。若無法透過區域網路連線，請先確認你的機型支援 USB 偵錯，且有可傳輸資料的 USB 連接埠，再改用 USB。詳見[準備面板](/zh-hant/install/prepare-a-panel/)。

## 3. 新增面板

在 Home Assistant 依序選擇 **設定**、**裝置與服務**、**新增整合**，選取 **Panel Assistant**，再選擇面板的連線方式。

### 用 USB 接上電腦

全新的面板可以先設定好再掛上牆。用 USB 傳輸線將面板接到電腦，就可以直接從瀏覽器安裝。這個方式需要 Chrome 或 Edge。選擇 **在這部電腦上透過 USB 安裝**，再選 **開啟 USB 安裝程式**。保留建議版本，按 **繼續**，安裝程式就會在新視窗開啟。面板仍須連上 Wi-Fi 才能完成設定。安裝前後都可以在面板的「設定」應用程式中加入你的區域網路。

<div class="pa-steps" role="region" aria-label="逐步說明如何透過 USB 安裝" tabindex="0">
<figure>
<figcaption><span>1</span> 選擇「透過 USB 安裝」（Install using USB）</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Home Assistant 的「設定面板」步驟，有「新增區域網路上的面板」和「在這部電腦上透過 USB 安裝」兩個選項">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Home Assistant 的「設定面板」步驟，有「新增區域網路上的面板」和「在這部電腦上透過 USB 安裝」兩個選項">
</figure>
<figure>
<figcaption><span>2</span> 接上面板，按「尋找我的面板」（Find my panel），再從瀏覽器的清單中選取面板</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="USB 安裝程式提示接上面板，再按「尋找我的面板」">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="USB 安裝程式提示接上面板，再按「尋找我的面板」">
</figure>
<figure>
<figcaption><span>3</span> 面板若跳出提示，請允許偵錯</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="USB 安裝程式正在等待你在面板螢幕上點選「允許」">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="USB 安裝程式正在等待你在面板螢幕上點選「允許」">
</figure>
<figure>
<figcaption><span>4</span> 按「安裝」（Install）</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="USB 安裝程式已準備好，畫面上只有一個「安裝」按鈕">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="USB 安裝程式已準備好，畫面上只有一個「安裝」按鈕">
</figure>
<figure>
<figcaption><span>5</span> 等待安裝完成</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-progress-dark.png" width="520" height="309" alt="USB 安裝程式顯示應用程式的安裝進度條">
<img class="dark:sl-hidden" src="/screenshots/usb-progress-light.png" width="520" height="309" alt="USB 安裝程式顯示應用程式的安裝進度條">
</figure>
<figure>
<figcaption><span>6</span> 安裝完成</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="USB 安裝程式確認安裝完成，並開啟面板的設定精靈">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="USB 安裝程式確認安裝完成，並開啟面板的設定精靈">
</figure>
</div>

### 面板已連上區域網路

<span lang="en">If the panel is already on the wall, all Home Assistant needs is its address.</span>

<div class="pa-steps" role="region" aria-label="逐步說明如何新增區域網路上的面板" tabindex="0">
<figure>
<figcaption><span>1</span> 選擇「新增區域網路上的面板」（Add a panel on your network）</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Home Assistant 的「設定面板」步驟，有「新增區域網路上的面板」和「在這部電腦上透過 USB 安裝」兩個選項">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Home Assistant 的「設定面板」步驟，有「新增區域網路上的面板」和「在這部電腦上透過 USB 安裝」兩個選項">
</figure>
<figure>
<figcaption><span>2</span> 輸入面板的位址</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="「新增面板」步驟，已填入面板的 IP 位址">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="「新增面板」步驟，已填入面板的 IP 位址">
</figure>
<figure>
<figcaption><span>3</span> 如果有多個版本可用，請選擇一個</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="「選擇版本」步驟，清單頂端列出建議版本">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="「選擇版本」步驟，清單頂端列出建議版本">
</figure>
<figure>
<figcaption><span>4</span> 面板若跳出提示，請允許偵錯</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant 正在等你在面板上勾選「一律允許這部電腦進行偵錯」並點選「允許」，之後就會自動繼續">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant 正在等你在面板上勾選「一律允許這部電腦進行偵錯」並點選「允許」，之後就會自動繼續">
</figure>
</div>

如果面板詢問是否允許偵錯，請在面板上勾選 **一律允許這部電腦進行偵錯**（Always allow from this computer），再點選 **允許**（Allow）。Home Assistant 會自動繼續，接著請確認安裝。

兩種安裝程式都會先檢查面板上已有的內容。全新安裝時，安裝程式會安裝選定的發行版本，啟動應用程式並檢查是否有回應。透過區域網路安裝時，可以直接連線到已在執行此應用程式的面板，無須重新安裝。應用程式辨識出機型後，就能載入相符的硬體設定檔。詳見[新增面板](/zh-hant/install/installing-ha-paneld/)。

## 4. 在面板的設定精靈中完成設定

如果面板尚未設定完成，你可以直接在面板螢幕上完成，或使用與面板位於同一個區域網路的瀏覽器開啟設定頁面。透過區域網路安裝後，Home Assistant 會提供設定連結，通常會在收到面板的設定完成通知後自動繼續。如果 Home Assistant 要求再次檢查，請在設定完成後回到該畫面選取 **傳送**（Submit）。透過 USB 安裝後，請依照安裝程式視窗中的設定指示操作。

精靈會請你為面板命名、登入 Home Assistant，並選擇要顯示的儀表板和面板所在的區域。面板會以你登入時使用的 Home Assistant 帳號連線。如果瀏覽器已登入你的帳號，面板也可能用你的帳號連線。如果希望面板使用自己的帳號，請用面板專用帳號登入。開啟實體篩選後，面板只會載入該儀表板用到的實體，因此能維持流暢。詳見[連線面板](/zh-hant/home-assistant/connect-a-panel/)。

即使面板的瀏覽器引擎太舊，無法用內建繪製引擎顯示目前的 Home Assistant 儀表板，仍然可以完成設定。遇到這種情況，精靈會顯示警告。設定完成並不代表儀表板一定能載入。請先依照 [WebView 指南](/zh-hant/hardware/guides/update-the-webview/)處理，再使用儀表板。

<div class="pa-steps pa-steps--panel" role="region" aria-label="逐步說明如何使用面板的設定精靈" tabindex="0">
<figure>
<figcaption><span>1</span> 為面板命名</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="702" alt="「為面板命名」步驟，顯示「面板 ID」和「顯示名稱」欄位，以及實體 ID 範例">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="702" alt="「為面板命名」步驟，顯示「面板 ID」和「顯示名稱」欄位，以及實體 ID 範例">
</figure>
<figure>
<figcaption><span>2</span> 登入 Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="精靈提供從這個瀏覽器或在面板上登入的選項，請使用要讓面板連線的 Home Assistant 帳號">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="精靈提供從這個瀏覽器或在面板上登入的選項，請使用要讓面板連線的 Home Assistant 帳號">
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
<figcaption><span>5</span> 快完成了</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-almost-there-dark.png" width="524" height="339" alt="精靈正在等待面板建立篩選後的實體清單並載入儀表板">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-almost-there-light.png" width="524" height="339" alt="精靈正在等待面板建立篩選後的實體清單並載入儀表板">
</figure>
<figure>
<figcaption><span>6</span> 設定完成</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="精靈確認面板已完成設定，並顯示儀表板">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="精靈確認面板已完成設定，並顯示儀表板">
</figure>
</div>

## 準備事項

- Home Assistant 2026.8.3 以上版本。2026.11 以上版本可使用內建的 Marketplace，較早但仍受支援的版本則使用 HACS。
- 能開啟偵錯、執行 Android 8.0 以上版本的 ARM 壁掛面板。[面板指南](/zh-hant/install/supported-panels/)會列出各機型的韌體需求與目前的驗證情況。
- 若透過 USB 安裝，需要使用以 Chromium 為基礎的瀏覽器，例如 Chrome 或 Edge。

## 延伸閱讀

**日常維護**下的頁面詳細介紹面板應用程式的各項功能。「參考資料」收錄 [API](/zh-hant/reference/api/)、[硬體設定檔](/zh-hant/reference/profiles/)與[安全性模型](/zh-hant/reference/security/)的說明，[硬體頁面](/zh-hant/hardware/)則介紹各款受支援的面板。
