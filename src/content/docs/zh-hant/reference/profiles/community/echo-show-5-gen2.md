---
title: Echo Show 5 第 2 代（LineageOS 使用回報）
description: 一位持有者回報 2021 年款 Echo Show 5 搭配 LineageOS 18.1 的使用情況。本頁列出尚未驗證的項目，以及可考慮用於 Home Assistant 的面板。
sourceCommit: 2da74a1bb558f8bdc5bec7b83197ad54ac99a143
---

:::caution
一位貢獻者回報，ha-paneld 在其使用社群版 LineageOS 18.1 映像檔的 2021 年款 Echo Show 5（第 2 代，`cronos`）上運作良好。Panel Assistant 尚未在實機上確認。原廠 Fire OS 不受支援。如果你想購買裝置來顯示 Home Assistant 儀表板，我們建議選擇其他面板。[貢獻者回報](https://github.com/panel-assistant/android/issues/28)。
:::

<a id="if-you-already-own-one"></a>

## 如果你已經有這款裝置

這份回報只涵蓋一台已執行 LineageOS 18.1（Android 11）的裝置。2026 年 7 月的回報顯示，ha-paneld 能以 Generic 設定檔執行，後來隨附的初版設定檔也成功辨識了這台裝置。Home Assistant 連線、儀表板與觸控、調光、休眠與喚醒、環境光讀值，以及目前的設定檔草案都尚未驗證。其他 Echo Show 型號及兒童版（Kids 版）也未獲確認。[首次回報](https://github.com/panel-assistant/android/issues/28)、[後續診斷資料](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919)、[原始觀察資料](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989)。

如果面板已執行 LineageOS 18.1，可以按[手動匯入流程](/zh-hant/reference/profiles/community/)試用適用於 `cronos` 的 [YAML 草稿](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml)。連結指向的 1.0 `cronos` 草稿已使用 `brightness-zero` 關閉螢幕，當時尚未引入 1.1.0 的 LineageOS 識別資訊驗證和無 root 執行方式。適用於 1.1.0 及更新版本的三份設定檔草稿僅供匯入，涵蓋 MT8163 系列：`community-cronos-lineageos18.yaml`（設定檔修訂版 `1.2.0`，為 `cronos` 的 960×480 顯示區域新增 `setting_defaults.dashboard_zoom: 85`）、`community-amazon-echo-show-lineageos18.yaml`（修訂版 `1.1.0`，適用於使用 Solteam `JSA1214` 的 Echo Show 5/8 `checkers`、`cronos` 和 `crown`），以及 `community-amazon-echo-spot-lineageos18.yaml`（修訂版 `1.0.0`，適用於初代 Echo Spot `rook`，配有 2.5 英吋 480×480 圓形顯示器，無攝影機遮蓋開關服務，搭載僅感測環境光的 TI `OPT3001`，設為 `sensors.proximity: false`）。三個設定檔均須同時匹配 `ro.product.system.device` 和 LineageOS 建置識別資訊（`ro.build.display.id` 或 `ro.lineage.device`），因此不會匹配原廠 Fire OS。這三份設定檔都以無 root 方式執行（`platform.su_form: none`、`platform.app_can_su: false`），透過 Android `AccessibilityService` 提供遠端點擊、截圖和導覽列控制，無須應用級 `su`。預設用 `brightness-zero` 關閉螢幕，直到在測試台上實測確認 `accessibility-lock` 能透過觸控喚醒還是必須按實體音量按鍵。Show 5/8 的實體攝影機隱私遮蓋開關嚴格唯讀。代號 `rook` 指初代 Echo Spot，並非第 2 代 Echo Show 8。重新啟動後，請檢查目前使用中的設定檔、Home Assistant 連線以及需要的每項顯示功能，再依賴它無人在場執行。

回報中的背光節點與數值無法證明有受支援的亮度驅動程式，也無法確定硬體的安全範圍。

如果裝置使用原廠 Fire OS，請將它當成 Echo 使用，或另選面板使用 Home Assistant。專案沒有支援從原廠 Fire OS 改裝為 LineageOS 的方式。社群 ROM 的維護和裝置復原也不在專案支援範圍內。

<a id="amazons-platform"></a>

## Amazon 的平台

<a id="verified-facts"></a>

### 已確認的事實

Amazon 列出 2021 年款 Echo Show 5 的安全性更新至少提供至 2029 年 12 月 31 日，並將此型號列為支援 Matter 智慧家庭控制。如果要規劃資訊密集的儀表板，可把回報裝置的 5.5 吋螢幕及 1 GB RAM 納入考量。[Amazon 安全性更新清單](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ)、[Amazon Matter 相容性](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support)、[裝置回報](https://github.com/panel-assistant/android/issues/28)。

Amazon 販售 Echo Show 主畫面上的贊助廣告版位。其說明頁指出，持有者可關閉廣告個人化，但仍可能看到贊助廣告。[Amazon Ads 公告](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen)、[Amazon 廣告設定](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8)。

<a id="community-views"></a>

### 社群看法

部分 Echo 持有者反對已購買的裝置仍顯示付費廣告版位，認為這是在持續從裝置上獲利。有些玩家也把限制 Echo 硬體改作他用視為廠商綁定。[Echo 持有者討論](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/)、[玩家討論](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/)。

<a id="panel-assistants-view"></a>

### Panel Assistant 的看法

我們偏好有明確文件說明、讓持有者能自行安裝和執行軟體的裝置。我們認為，購買後由廠商單方面變更條款，以及廣泛蒐集居家資料，都是逾越界線的做法。若要用於 Home Assistant 儀表板，我們更看重有文件可循的安裝方式，以及實際可用韌體上已確認的運作情況。

<a id="better-options-for-a-home-assistant-dashboard"></a>

## 更適合用作 Home Assistant 儀表板的選擇

請參閱[面板指南](/zh-hant/install/supported-panels/)，比較各機型有哪些測試結果或使用紀錄可供參考。購買前請確認確切的型號和韌體版本。Echo 是桌上型顯示裝置。壁掛面板可能需要合適的壁盒、市電配線與安裝人員。比較時請把這些費用算進去。

下列英國商品頁的價格查詢日期為 2026 年 11 月 22 日。一台狀況良好的 2021 年款二手 Echo Show 5 為 **£44.98，含運費**。一台**全新**的 Echo Show 5 第 3 代為 **£69.99**，標準配送依郵遞區號而定。第 3 代商品頁只供比價，與第 2 代的相容性無關。下表中有標出價格的兩款全新壁掛面板，都比二手 Echo 貴。[二手第 2 代商品頁](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681)、[全新第 3 代商品頁](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html)。

| 面板                                                                                                                                           | 適合哪些情況                                                                                                                           | 查到的價格                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/zh-hant/hardware/panels/sonoff/nspanel-pro-86p/)                                                                     | 適合只需要少量控制項的精巧壁掛面板。請確認韌體是否提供偵錯方式，並考量較小的螢幕。此款為初代 86P。                                     | **全新 £75**，商品頁所列價格含標準配送。[SONOFF 商店](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/) |
| [Shelly Wall Display X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/)                                                                   | 較大的壁掛面板，特定韌體已有經測試且無須 root 的安裝方式。請確認到貨時的韌體建置如何首次開啟偵錯。X2i 有其專屬的 Shelly 系列驗證資料。 | **全新 £159.99**，含增值稅，依賣家條款可享免費英國境內標準配送。[Shelly Store](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/)  |
| [Tuya TPA10](/zh-hant/hardware/panels/tuya/tpa10/)                                                                                             | 10.1 吋壁掛面板，適合較大的儀表板。下單前請確認已取得 root 權限的韌體和 WebView 的要求。                                               | 未能核實有現貨且包含英國境內運費的商品報價。                                                                                                      |
| [Sonoff NSPanel Pro 120P](/zh-hant/hardware/panels/sonoff/nspanel-pro-120p/) 與 [Electron WF1589T](/zh-hant/hardware/panels/electron/wf1589t/) | 專案另外測試過的兩款機型。請分別查看硬體頁面，比較外型規格及各韌體適用的安裝方式。                                                     | 未列價格。                                                                                                                                        |
