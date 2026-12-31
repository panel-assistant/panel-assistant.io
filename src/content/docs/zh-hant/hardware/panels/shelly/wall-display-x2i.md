---
title: Shelly Wall Display X2i
description: 了解如何在 Shelly Wall Display X2i 上設定 Panel Assistant，以及這款 6.9 吋 Android 11 面板支援哪些功能。
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6.9 吋，1440 × 720
support: 完整支援
root: '不需要 root；設定需要 USB 偵錯，其解鎖方式依韌體而異'
webview_ships_with: '韌體 2.5.4 內建 Chromium 131.0.6778.200'
webview_can_reach: 'Chromium 131：實測在韌體 2.8.5 之前只能使用廠商提供的版本，當時沒有較新的 Shelly 簽署版本。2.8.5 加入了讓擁有者自行選擇 WebView 的功能，但尚未在這台 X2i 上驗證可選的提供者。Chromium 131 已不再接收上游 Chromium 安全性修正'
released: '2025-12（估計）'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[請維持韌體 2.8.5 或更早版本]
**目前請勿將 X2i 升級至韌體 2.8.6 或更新版本。** 2.8.6 和 2.8.7 會讓 Shelly 的啟動器（也就是 Shelly 自家的主畫面應用程式）取代 Panel Assistant 成為主畫面。您無法從「設定」將這兩個版本回復至舊版，X2i 也會拒絕降級。

請參閱[韌體公告](/zh-hant/hardware/panels/shelly/#current-firmware-and-compatibility)。
:::

<a id="install-panel-assistant"></a>

## 安裝 Panel Assistant

1. [解鎖開發者模式](#unlocking-developer-mode)並開啟 USB 偵錯。在桌上設定時，可用步驟 2 的 USB 線為面板供電，不必接上市電。
2. 使用可傳輸資料的 **USB-A 對 USB-C** 線將面板連接至電腦。USB-C 對 USB-C 線無法使用。
3. 從 Home Assistant 執行 [USB 安裝程式](/zh-hant/install/install-over-usb/)。如果面板提示您接受電腦的金鑰，請接受。
4. 安裝程式在面板上開啟 Wi-Fi 設定時，請連接 Wi-Fi。如果安裝程式未開啟設定，或你略過此步驟，請稍後使用面板上的**網路設定**連接。
5. 如果面板要求您選擇主畫面應用程式，請依照畫面上的指示操作。
6. 依照設定程序的指示移動手部，讓面板學會偵測是否有人靠近。

如果安裝程式找不到面板，請[換一條線試試](/zh-hant/hardware/panels/shelly/#connecting-a-panel-to-a-computer)。

自 1.0 版起，Panel Assistant 會設定顯示大小與文字大小，也會關閉浮在每個應用程式上方的小型 Shelly 控制項。

若要開啟 Shelly 自家的應用程式，請顯示導覽列，並將**設定**頁面上的**啟動器應用程式**維持為自動選擇。接著開啟**啟動器**，如果清單中有 Shelly 的應用程式，請選取它。

<a id="unlocking-developer-mode"></a>

## 解鎖開發者模式

這個隱藏的解鎖方式在較早的韌體版本（包括 2.5.4）上可用。[有使用者回報，在 2.8.4 上已無法使用](https://github.com/RapierXbox/ShellyElevate/issues/125)。

1. 開啟**設定 → 一般 → 關於裝置**。
2. 依下列順序點按這兩列右側的**值**。請保持穩定的點按節奏，因為幾秒未點按，畫面就會返回主畫面。

   > **韌體版本：**、**硬體修訂版本：**、**韌體版本：**、**韌體版本：**、**硬體修訂版本：**、**韌體版本：**、**硬體修訂版本：**、**硬體修訂版本：**

   ![X2i 的「關於裝置」畫面。「硬體資訊」卡片列出序號、裝置 ID、數字裝置 ID 與硬體修訂版本，此截圖已遮去前三項的值。下方的「軟體資訊」卡片列出韌體版本、韌體日期、WebView 與 WebView 版本。上方卡片的硬體修訂版本列及下方卡片的韌體版本列，右側的值以實線框標示，左側的標籤以虛線框標示。卡片下方有當機回報開關與檢查更新按鈕。](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. 如果沒有開啟任何畫面，請依相同順序點按虛線框中的兩個**標籤**。
4. 此時「設定」中會出現**開發人員選項**，請在其中開啟 USB 偵錯。

如果無法解鎖，請向 Shelly 詢問適用於您確切型號與韌體版本的開發者模式啟用程序。目前我們不知道有任何方法能在不使用電腦的情況下開啟網路 ADB，因此首次安裝需要使用 USB。

<a id="screen-off-and-waking"></a>

## 關閉螢幕與喚醒

自 Panel Assistant 1.0 起，面板應用程式不需要 root 就能完全關閉背光。可用以下方式喚醒螢幕：

- **觸控：** 觸碰螢幕一次。
- **靠近：** 揮手或走近面板。這需要先完成設定程序中的手部動作。
- **Home Assistant：** 手動或透過自動化開啟螢幕。

從 1.1.0-rc2 起，如果啟用了 Shelly 的密碼保護，面板會改用 Android 的螢幕逾時或螢幕鎖定功能。如果兩者都無法運作，面板就只能調暗螢幕。

設定 Shelly 密碼後，模擬點按未能喚醒我們的面板。我們尚未測試實際觸控。移除密碼後，Home Assistant 成功重新開啟螢幕。

<a id="relays"></a>

## 繼電器

自面板應用程式 1.0.1 起，Panel Assistant 不需要 root 就能切換電源底座的繼電器。我們測試的 X2i 可以正常切換。當面板的設定檔與韌體支援時，Home Assistant 就會顯示繼電器控制項。

- **面板以 USB 供電時，繼電器不會動作。** 繼電器需要透過電源底座連接市電。
- Shelly 韌體更新可能會阻擋繼電器控制。
- 從 1.1.0-rc2 起，即使沒有 Home Assistant，接在 SW 端子的按鈕開關也能開啟或關閉繼電器 1。使用 Shelly 韌體 2.8.6 或更新版本時，此功能僅在螢幕亮起時有效。你無法停用此功能。

<a id="what-this-panel-does-not-have"></a>

## 此面板不具備的功能

- **最近使用的應用程式：** 韌體沒有工作切換器。
- **硬體：** 沒有相機、溫度或濕度感測器，也沒有實體按鍵。
- **Root：** 原廠韌體沒有官方支援的方式可取得 root 權限。從面板應用程式重新開機需要 root。

透過無障礙服務，不需要 root 也能使用截圖與遠端點按功能。能否遠端點按也取決於您的安全性設定。

社群提供的 root 方法會修改開機分割區，而我們沒有經過驗證、可用來還原該分割區的映像檔。絕對不要寫入來自其他裝置的 `security` 或 `trust` 分割區。複製任何分割區前，請先閱讀 [Shelly 韌體備份注意事項](/zh-hant/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。

<a id="firmware-and-why-the-shipped-version-matters"></a>

## 韌體，以及出廠版本為何重要

以下結果來自一台出廠韌體為 2.5.4 的 X2i。

| 韌體             | 這台面板的測試結果                                                                                                                 |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.4            | 沒有裝置擁有者或裝置管理員                                                                                                         |
| 2.7.4            | Shelly 的啟動器取得 Android 的「裝置擁有者」角色，無法再停用。它沒有對其他應用程式施加限制。Panel Assistant 仍是主畫面，並持續執行 |
| 2.8.2            | 透過 Home Assistant 更新應用程式後，設定與主畫面均保留                                                                             |
| 2.8.3            | 透過網路完成全新安裝。尚未在此版本測試透過 Home Assistant 更新應用程式                                                             |
| 2.8.2 和 2.8.3   | 設定還原、重新開機後的亮度與關閉螢幕（未設定 Shelly 密碼時）均正常。還原時會略過「關閉開機音效」和「網路 ADB」這兩項設定           |
| 2.8.4 和 2.8.5   | 已完成部分測試，請參閱[系列頁面](/zh-hant/hardware/panels/shelly/#current-firmware-and-compatibility)                              |
| 2.8.5 安全性套件 | 安裝這個另行下載的套件後，面板會要求在螢幕上接受電腦的金鑰。此套件與標準 2.8.5 更新不同                                            |

在 2.8.2 和 2.8.3 上，我們尚未測試以手指實際觸碰來喚醒螢幕，也尚未量測接近與光線感測器。

韌體 2.8.0 至 2.8.5 提供**解除安裝所有更新**選項，可將 Shelly 的應用程式還原至出廠版本。**如果面板的出廠韌體早於 2.6.2，這項操作也會將面板重設為原廠預設值。** 我們尚未驗證這項操作是否會保留 Panel Assistant。

請先分別備份 Panel Assistant 與 Shelly 的設定。兩份備份都不是完整的 Android 備份。接著請閱讀[復原注意事項](/zh-hant/hardware/panels/shelly/#returning-to-the-shipped-version)。

<a id="specifications"></a>

## 規格

韌體代號為 **Jenna**，使用 **WallDisplayV2** 更新分支。可使用 Shelly 內建的 AppStore。

|          |                                                                                                                                                                                                                                        |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | 依 Shelly 規格為 RK3326-S，晶片回報為 RK3326 系列，配備四個 Cortex-A35 核心                                                                                                                                                            |
| 螢幕     | **1440×720**、6.9 吋、240 dpi                                                                                                                                                                                                          |
| Android  | 11（API 30）、arm64-v8a、`user` 組建                                                                                                                                                                                                   |
| WebView  | 出廠韌體 2.5.4 內建 Chromium **131.0.6778.200**，高於 Panel Assistant 的最低要求。2.8.5 之前只能使用廠商提供的版本。韌體 2.8.5 加入了可自行選擇 WebView 的功能，尚未在這台 X2i 上驗證。Chromium 131 已不再接收上游 Chromium 安全性修正 |
| 感測器   | 接近與環境光（Sensortek STK3A5x），兩者皆不需權限                                                                                                                                                                                      |
| 麥克風   | 已內建。靠近面板時可使用語音功能，但在房間另一端收音較弱                                                                                                                                                                               |
| 喇叭     | 已內建                                                                                                                                                                                                                                 |
| 繼電器   | 可更換底座，標準底座有 1 個輸出，另可選配 2 個輸出的底座                                                                                                                                                                               |
| 推出時間 | 約於 2025 年 12 月 22 日在歐洲推出（推估，見 [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html)）                                                                |

資料來源：[Shelly Wall Display X2i 知識庫](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i)。
