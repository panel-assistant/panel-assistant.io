---
title: 運作原理
description: 了解 Panel Assistant 在面板上安裝什麼，以及哪些功能留在 Home Assistant。
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant 由兩部分組成，分別是 Home Assistant 裡的整合和每部面板上的應用程式。整合會幫你安裝應用程式。請先按照[入門指南](/zh-hant/start/getting-started/)操作。

<a id="in-home-assistant-the-integration"></a>

## Home Assistant 裡的整合

如果你使用 Home Assistant 2026.11 或更新版本，請從 Marketplace 安裝整合。如果使用 2026.8.3 到 2026.10 版，請[使用 HACS](/zh-hant/home-assistant/custom-integration/)。

向整合提供新面板的網路位址，或把面板接到筆電。整合會檢查面板，安裝並啟動應用程式，最後建立裝置。

如果面板已在執行應用程式，整合會直接新增面板，不會重新安裝應用程式。

每部面板都會顯示為一個裝置，提供各自的狀態和診斷資訊。管理員也可以從側邊欄的 Panel Assistant 開啟面板自己的網頁介面。

<a id="on-the-panel-the-app"></a>

## 面板上的應用程式

- **顯示你現有的 Home Assistant 儀表板。** 設定時可能會提供實體篩選選項。啟用後，應用程式只會要求取得儀表板使用的實體。在平價面板上，操作是否流暢主要取決於這一點。
- **控制面板硬體。** 你的機型配備的螢幕、LED、按鈕、繼電器和感測器都會在 Home Assistant 中顯示為實體。缺少的功能不會列出，或會顯示為無法使用並說明原因。
- **管理主畫面。** 應用程式會取代原廠主畫面，[移除時](/zh-hant/manage/removal-risks/#what-removal-does)會嘗試還原原廠主畫面。它會為沒有按鈕的面板加入螢幕導覽功能，並在你的網路上提供狀態頁面。
- 發生問題時會**自行復原**。

有些機型有專屬的[硬體設定檔](/zh-hant/reference/profiles/)。這是純文字檔，你可以在瀏覽器中編輯。

沒有專屬設定檔的[相容面板](/zh-hant/install/supported-panels/#what-a-panel-needs)會先使用 Generic（通用）設定檔。這份設定檔支援儀表板、亮度、音訊、導覽和標準 Android 感測器，例如光線和近距離感測器。LED、按鈕和繼電器需要機型專屬的設定檔，你可以[提出需求或自行撰寫](/zh-hant/install/supported-panels/#every-other-android-panel)。

本站有些頁面把這個應用程式稱為 ha-paneld。兩者是同一個應用程式，無須額外安裝任何東西。

<a id="where-the-pieces-live"></a>

## 各部分可在哪裡找到

[整合](https://github.com/panel-assistant/ha-integration)和[應用程式](https://github.com/panel-assistant/android)都免費提供並開放原始碼，不含廠商程式碼。

<a id="what-it-is-not"></a>

## 適用範圍與限制

Panel Assistant 是為接上市電的專用壁掛面板設計的。平板電腦和手機也能執行，但 Panel Assistant 並非為這些裝置設計。它會顯示你已有的儀表板，不會建立新的儀表板。

Panel Assistant 仍在開發中，硬體支援程度因機型而異。請到[我的面板有支援嗎？](/zh-hant/install/supported-panels/)查看你的機型。
