---
title: 運作原理
description: 了解 Panel Assistant 在面板上安裝什麼、哪些功能留在 Home Assistant，以及為什麼整套軟體可以開放原始碼。
---

Panel Assistant 由兩部分組成。你平常看到和使用的部分在 Home Assistant 裡運作。另一部分在每部面板上運作，讓面板快速回應。

<a id="in-home-assistant-the-integration"></a>

## Home Assistant 裡的整合

你可以從Marketplace安裝這項整合，再透過它新增面板。每部面板都會顯示為一個裝置，提供各自的狀態和診斷資訊。管理員可以從側邊欄的 Panel Assistant 選擇面板，直接在 Home Assistant 內使用該面板自己的網頁介面。

這項整合也負責安裝。提供新面板的位址，或把新面板接到筆電。安裝程式會先檢查面板上已有的內容，再安裝並啟動面板應用程式，最後才建立裝置。 <span lang="en">If a panel is already running the app, it adopts it instead.</span>

<a id="on-the-panel-the-app"></a>

## 面板上的應用程式

壁掛面板是一台小型 Android 電腦。大多數面板之所以顯得慢，是因為出廠時搭載的軟體。Panel Assistant 用自己的應用程式取代原廠軟體中影響使用體驗的部分，負責以下三件事。

- **顯示你的儀表板。** 應用程式會自行載入你現有的 Home Assistant 儀表板。啟用實體篩選後，它會找出儀表板使用的實體，只向 Home Assistant 要求這些實體。即使在平價面板上，能否擺脫操作延遲也主要取決於這一點。
- **控制面板硬體。** 應用程式直接控制螢幕及其亮度和休眠功能、LED、按鈕、繼電器、近距離與光線感測器，以及機型具備的其他硬體。這些功能會在 Home Assistant 中顯示為該面板裝置的實體。每種機型都有一份純文字硬體設定檔，可在瀏覽器中直接讀取、編輯和驗證面板上的設定檔，無須開發工具。專案尚未接觸過的相容 ARM Android 面板，會先使用保守的 Generic（通用）設定檔，提供標準 Android 可提供的儀表板顯示、感測器、亮度、音訊及導覽功能。隨著設定檔逐步補齊，再加入其他功能。面板在使用設定檔宣告的功能前，會逐項檢查。缺少的功能會顯示為鎖定，並說明原因。如果設定檔導致啟動失敗，面板會還原成上次可用的設定檔。
- **像家電一樣運作。** 應用程式取代原廠啟動器，讓沒有按鈕的面板也能透過螢幕上的控制項導覽，並在你的網路上提供自己的狀態頁面，而且 <span lang="en">recovers on its own when something goes wrong, so a panel can be fitted once and left alone.</span>

這個應用程式叫作 ha-paneld。它最初是供其他儀表板軟體使用的背景輔助程式，因此有了這個名字。後來它逐步成為整套產品在面板上運作的部分。你會在參考文件與面板自己的狀態頁面看到這個名稱。知道它指的是什麼就好，使用 Panel Assistant 時無須輸入或特別記住這個名字。

<a id="why-it-can-be-open-source"></a>

## 為什麼可以開放原始碼

大多數面板廠商以閉源程式庫支援硬體，且只允許原廠應用程式使用。ha-paneld 不使用這些程式庫，而是透過自行撰寫的機型設定檔直接控制面板硬體。這些設定檔花了許多功夫，也是專案能提供硬體支援的原因。整套軟體不含廠商程式碼，因此可以依寬鬆授權條款免費提供並開放原始碼，也不受面板品牌限制。

也因為如此，硬體支援是專案最需要大家幫忙的地方。每份面板回報，不論成功或失敗，都有助於改進下一份設定檔。請參閱[選擇面板](/zh-hant/install/supported-panels/)以了解目前的支援狀況。

<a id="where-the-pieces-live"></a>

## 各部分可在哪裡找到

| 組成部分        | 用途                                                                                    | 位置                                                                                |
| --------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Panel Assistant | Home Assistant 整合，包含安裝程式、裝置 <span lang="en">and the all-panels page.</span> | [panel-assistant/ha-integration](https://github.com/panel-assistant/ha-integration) |
| ha-paneld       | 面板上的應用程式，負責儀表板、硬體、啟動器和狀態頁面。                                  | [panel-assistant/android](https://github.com/panel-assistant/android)               |
| 硬體設定檔      | 各機型的描述，讓應用程式知道面板有哪些硬體，以及如何控制。                              | [硬體參考資料](/zh-hant/hardware/)                                                  |
| 參考文件        | 詳細說明 API、硬體設定檔和安全模型。                                                    | [參考資料](/zh-hant/reference/api/)                                                 |

<a id="what-it-is-not"></a>

## 適用範圍與限制

Panel Assistant 是為專用壁掛面板設計的。平板電腦或手機也能執行，但有電池的裝置仍需要接電源線。Panel Assistant 的設計以接上市電、設定一次即可持續使用的面板為主。它會顯示你已有的儀表板，不提供建立儀表板的工具。專案仍在開發中，目標是支援各種硬體，讓每部面板都能自動管理。
