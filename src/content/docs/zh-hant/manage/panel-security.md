---
title: 面板帳號與網路安全
description: 選擇面板使用的 Home Assistant 帳號，並規劃面板如何存取網路。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

若要讓面板使用儀表板，但無法存取 Home Assistant 的設定，請以非管理員帳號登入面板。如有需要，請[先建立該帳號](https://www.home-assistant.io/docs/configuration/user-configuration/)。隱藏側邊欄項目並不會限制存取該項目。

<a id="change-the-panels-sign-in"></a>

## 變更面板的登入帳號

1. 在 Home Assistant 中開啟 **Panel Assistant**，選擇面板後開啟**設定**分頁。
2. 在 **Home Assistant 連線**下選擇**重新連線**，再選擇**複製連結**。
3. 在瀏覽器的私密視窗中開啟連結。
4. 以你希望面板使用的現有 Home Assistant 帳號登入，然後讓瀏覽器返回面板。
5. 如果**設定 → 系統 → 修復**中顯示**確認 &lt;面板&gt; 的 Home Assistant 使用者**，請選擇**檢閱並確認**。只有在畫面列出的使用者是你選擇的帳號時，才提交確認。

如果瀏覽器無法連線至面板，請連上面板所在的網路。如果面板尚未連上 Home Assistant，請直接在面板螢幕上登入。依序開啟**設定**、**Home Assistant 連線**。

<a id="which-account-a-new-panel-uses"></a>

## 新面板使用哪個帳號

新面板通常會先使用電腦上已登入的 Home Assistant 帳號，並具有該帳號的權限。透過 USB 安裝的面板，以及使用 HTTP 的面板，會繼續以設定時使用的帳號登入。既有面板會保留目前的帳號，直到你變更為止。

如果符合以下所有條件，新面板就可以改用僅限本機網路使用的共用 Panel Assistant 非管理員帳號：

- 你使用 Panel Assistant 1.1 和相容的面板應用程式透過網路安裝；
- 你以 Home Assistant 管理員身分進行設定；
- 面板透過受信任的 HTTPS 連線至 Home Assistant。

<a id="give-the-panel-its-own-dashboard"></a>

## 為面板設定專屬儀表板

Home Assistant 會為每位使用者儲存預設儀表板和主題。如果面板有專屬帳號，你就可以變更這些設定，而不影響手機上的設定。

使用[內建繪製引擎](/zh-hant/manage/built-in-renderer/)時，你也可以在面板的**設定**分頁中為這台面板設定儀表板和主題：

- **首頁儀表板**：選取儀表板，或選擇**自動**以使用面板使用者的預設儀表板。
- **儀表板主題**：選擇**淺色**、**深色**或**跟隨 Home Assistant**。只提供一種模式的主題[仍會使用該模式](/zh-hant/manage/built-in-renderer/#theming)。

<a id="put-the-panel-on-a-separate-network"></a>

## 將面板放在獨立網路上

面板可以使用無法連上網際網路的 VLAN，前提是防火牆仍允許：

- 面板和 Home Assistant 互相連線；
- 你網路上的瀏覽器連線至面板以進行登入；
- Home Assistant 連線至更新來源。

安全性參考資料列出了[面板可以開啟的連接埠](/zh-hant/reference/security/#what-the-panel-opens)。

只要允許上述連線，Panel Assistant 就能傳送面板應用程式更新，也能將 WebView 更新傳送至支援的面板。

首次透過網路安裝時，或 Home Assistant [無法提供 WebView](/zh-hant/hardware/guides/update-the-webview/) 時，面板必須能連上網際網路才能下載 WebView。

使用獨立網路並不會降低面板帳號的權限。面板的網頁介面和日常操作功能以[受信任的區域網路](/zh-hant/reference/security/)為使用前提。
