---
title: 面板帳號與網路安全
description: 選擇面板使用的 Home Assistant 帳號，並規劃面板如何存取網路。
---

<a id="which-home-assistant-account-does-the-panel-use"></a>

## 面板使用哪個 Home Assistant 帳號？

從 Panel Assistant 新增面板時，通常會先使用電腦上已登入的 Home Assistant 帳號進行瀏覽器登入。該帳號可以依自身權限載入儀表板並與 Home Assistant 通訊。

使用 Panel Assistant 1.1 和相容的面板應用程式首次透過網路安裝時，如果你以 Home Assistant 管理員身分進行設定，且面板透過受信任的 HTTPS 連線至 Home Assistant，面板就可以改用僅限本機網路使用的共用 Panel Assistant 帳號。Panel Assistant 會視需要建立這個非管理員使用者帳號。透過 USB 安裝的面板，以及使用 HTTP 的面板，會保留設定時使用的登入身分。既有面板會保留目前的登入身分，直到你選擇變更為止。如果希望面板可以使用儀表板，但無法存取 Home Assistant 的設定，你可以選擇另一個現有的非管理員帳號。

Home Assistant 也會為每位使用者儲存預設儀表板和主題。面板使用者可以有專供牆上面板使用的儀表板與外觀，手機或電腦上的選擇則維持原樣。**首頁儀表板** (**Home dashboard**) 設為**自動** (**Auto**)時，內建繪製引擎會使用該使用者的預設儀表板。如果在面板設定中指定了儀表板，就會優先使用指定的儀表板。你可以為此面板的 **儀表板主題** (**Dashboard theme**) 選擇 **跟隨 Home Assistant** (**Follow Home Assistant**)、**淺色** (**Light**)或**深色** (**Dark**)，而不會變更 Home Assistant 個人資料已儲存的淺色或深色模式。有名稱的 Home Assistant 主題如果只提供一種模式，仍會使用該主題本身的模式。

在 **Home Assistant → 使用者個人資料 → 一般**，你可以為面板使用者設定側邊欄的項目與順序、語言、時區，以及數字、日期和時間格式。顯示側邊欄時才會用到側邊欄偏好設定。內建繪製引擎第一次執行時會隱藏固定在側邊的側邊欄。隱藏側邊欄項目並不會限制存取該項目。關於這些帳號設定，請參閱 [Home Assistant 的使用者個人資料指南](https://www.home-assistant.io/docs/configuration/user-configuration/)。

<a id="change-the-panels-sign-in"></a>

### 變更面板的登入帳號

在 Home Assistant 中開啟 **Panel Assistant**，選擇面板後開啟 **設定** (**Configure**)分頁。在 **使用瀏覽器登入** (**Browser sign-in**)區塊選擇 **重新連線** (**Reconnect**)，再選擇 **複製連結** (**Copy link**)。在瀏覽器的私密視窗中開啟連結，以你希望面板使用的現有帳號登入 Home Assistant，然後讓瀏覽器返回面板。如果平常使用的瀏覽器已用管理員帳號登入，開啟私密視窗會比較方便。你也可以直接在面板上開啟 **設定** (**Configure**)，從那裡啟動瀏覽器登入流程。如果 Home Assistant 接著在 **設定 → 修復**中回報面板使用者不符，請確認畫面列出的新使用者就是你選擇的帳號。

若要完成登入，瀏覽器必須能連線至 Home Assistant 和面板的本機位址，面板也必須能連線至 Home Assistant。如果你是透過 Home Assistant 遠端開啟 **設定** (**Configure**)，但瀏覽器無法連線至面板的本機位址，請在連上面板所在的網路後完成登入，或直接在面板上完成。

<a id="put-the-panel-on-a-separate-network"></a>

## 將面板放在獨立網路上

面板可以使用無法連上網際網路的 VLAN，前提是防火牆仍允許面板和 Home Assistant 互相連線，而且有人需要登入時，你網路上的瀏覽器能連線至面板。面板使用 Home Assistant 的本機位址登入並載入儀表板。Home Assistant 也需要連線至面板才能管理及更新它。

Panel Assistant 可以在執行 Home Assistant 的主機上下載經過驗證的面板應用程式更新，再透過區域網路傳送給面板。Home Assistant 仍須能連線至更新來源。若面板支援，Panel Assistant 也能下載經過驗證的 WebView 更新，再透過面板已驗證身分的連線傳送，可以在更新面板應用程式時一併傳送。這種方式無須讓面板本身連上網際網路。如果 Home Assistant 無法提供 WebView 檔案，面板會嘗試直接下載。首次透過網路安裝時，受管理的 WebView 步驟也會直接在面板上下載。這兩種直接下載的情況都需要面板能連上網際網路。規劃時也請考量面板支援的 [WebView 更新方式](/zh-hant/hardware/guides/update-the-webview/)。

網路隔離可以限制哪些裝置能存取面板的網頁介面和 API，但不會降低面板上已登入的 Home Assistant 帳號權限。如果面板使用管理員帳號，即使身處隔離的 VLAN，登入後仍具有管理員權限。請依你信任牆上面板及區域網路可以使用的權限，選擇適當的帳號和防火牆規則。

面板的網頁介面和日常操作功能以受信任的區域網路為使用前提。關於網路存取和面板的信任模型，請參閱[安全性參考資料](/zh-hant/reference/security/)。
