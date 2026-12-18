---
title: Shelly Wall Display XL
description: Shelly Wall Display XL 的硬體資訊。這款 10.1 吋面板採用 RK3566，執行 Android 11，代號為 Blake。
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10.1 吋
support: Untested
root: 此型號尚未確認
webview_ships_with: '回報者的韌體搭載 Google WebView 131.0.6778.105'
webview_can_reach: '尚未確認，已安裝版本的簽署者和更新途徑仍未驗證'
released: '2025-09（估計）'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[請維持韌體 2.8.5 或更早版本]
**在相容性驗證完成前，請勿將 Shelly Wall Display XL 升級至韌體 2.8.6 或 2.8.7。** 韌體 2.8.6 和 2.8.7 移除了允許個別型號略過裝置擁有者鎖定的檢查，並加入 `ACTION_PREFERRED_ACTIVITY_CHANGED` 監控機制。每當 Stargate 的主要 Activity 執行或 HOME 應用程式變更時，這個機制都會無條件將 Shelly 的 Stargate 啟動器重新設為永久偏好的 HOME 應用程式。韌體也移除了 **Uninstall all updates**（解除安裝所有更新）選項。請參閱[系列韌體公告](/zh-hant/hardware/panels/shelly/#current-firmware-and-compatibility)。
:::

:::note
**裝置擁有者已在 [XL 支援回報](https://github.com/panel-assistant/android/issues/165)中提供診斷資料及原始輸入事件紀錄。** 這些資料確立了下列硬體識別碼與輸入代碼。Panel Assistant 的按鈕處理、接近喚醒和繼電器切換仍需在 XL 上驗證。請參閱 [Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/)，了解整個系列共通的資料來源、韌體 OTA 機制、存取方式和安全性注意事項。
:::

Wall Display XL 的韌體代號為 **Blake**，是一款 10.1 吋面板，採用 Rockchip RK3566（Cortex-A55），搭載 Android 11。它是 [Shelly Wall Display 系列](/zh-hant/hardware/panels/shelly/)中最大、功能最強的型號。它與 [X1i](/zh-hant/hardware/panels/shelly/wall-display-x1i/)、[X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/)、Maverick 和 Dayna 同屬新版 **WallDisplayV2**（arm64-v8a）OTA 更新分支，可使用內建的 AppStore。

<a id="initial-debugging-access"></a>

## 初次取得偵錯存取權

**不用電腦、透過 TCP 連接埠 5555 使用網路 ADB：此型號尚未確認。** 初次使用 USB 偵錯和解鎖製造商選單的方式也尚未驗證。[X2i 的操作步驟](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)僅在 X2i 上確認過。共用韌體不足以證明此型號也適用。請向 Shelly 詢問適用於你的型號和韌體的步驟。確定 USB 偵錯已啟用且有 USB 資料連線後，再使用 [USB 安裝程式](/zh-hant/install/install-over-usb/)。支援 root 的建置版本本身並不會啟用偵錯。

<a id="also-sold-as"></a>

## 其他名稱

Shelly Wall Display XL，韌體代號 Blake。

|         |                                                                                                                                                                                                                                                      |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **RK3566**，Cortex-A55                                                                                                                                                                                                                      |
| 螢幕    | 10.1 吋                                                                                                                                                                                                                                              |
| Android | 11                                                                                                                                                                                                                                                   |
| ABI     | arm64-v8a                                                                                                                                                                                                                                            |
| 感測器  | 裝置擁有者的診斷資訊列出 Android 光線感測器與可喚醒裝置的接近感測器。透過 `gpio_keys` 傳遞的動作事件需在實機上驗證遠近                                                                                                                               |
| 繼電器  | 1 路輸出                                                                                                                                                                                                                                             |
| Root    | 此型號尚未確認。新版 OTA 未宣告建置類型。在原廠韌體 2.5.4 的 [Wall Display X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/) 上實測，可從設定應用程式解鎖開發人員選項與 USB 偵錯，接著即可連上 ADB，仍無 root 權限。此型號是否相同，尚未測試。 |
| 上市    | 約 2025 年 9 月（估計）。Shelly 約於 2025 年 9 月 10 日在歐洲推出 XL（[Notebookcheck 上市報導，2025 年 9 月](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html)）。                                    |

:::caution
XL 內建的 Home Assistant 瀏覽器在搭配 Home Assistant 前端 2025.12 與 2026.1 預發行版時，有畫面繪製與版面問題（見 [home-assistant/frontend#28755](https://github.com/home-assistant/frontend/issues/28755) 和 `#28746`，Core 相容性見 [home-assistant/core#162665](https://github.com/home-assistant/core/issues/162665)）。同一台裝置上，使用系統 WebView 的應用程式可以正常顯示，表示問題出在內建瀏覽器的 WebView，而非硬體。
:::

<a id="owner-reported-hardware"></a>

## 裝置擁有者回報的硬體資訊

[裝置擁有者提供的診斷資料與輸入事件紀錄](https://github.com/panel-assistant/android/issues/165)將 XL 識別為 **Shelly Blake**。回報的韌體搭載 Android 11 和 Google WebView 131.0.6778.105，螢幕為 1280×800。輸入裝置依名稱比對，`event` 編號可能因啟動次數或型號而異。

| 輸入裝置       | 回報的事件         | 已確認事項                                                              |
| -------------- | ------------------ | ----------------------------------------------------------------------- |
| `adc-keys`     | `KEY_F1`–`KEY_F4`  | 正面四個按鈕，順序由上而下                                              |
| `rk805 pwrkey` | `KEY_F10`          | 螢幕電源按鈕                                                            |
| `gpio_keys`    | `KEY_F5`、`KEY_F6` | 動作事件。從紀錄推測 F5 為近、F6 為遠，仍需在實機上標記近、遠動作以驗證 |

**面板應用程式從 1.0.1 起提供 XL 專用的按鈕與接近感測支援。** 它會比對上述輸入裝置名稱。面板應用程式也提供無需 root 的途徑，透過啟用的 Android 無障礙服務處理收到的事件。F5/F6 會另行處理為接近事件，不會當作儀表板上的按鈕操作。

原始 Linux 輸入事件不足以證明 Android 會將同樣的按鍵事件傳給 Panel Assistant 的無障礙服務。這條無 root 途徑須先在實機上擷取事件，才能確認按鈕動作或接近喚醒。[X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/) 沒有實體按鈕，無法用來驗證 XL 的控制功能。

Android 感測器服務列出無需權限的標準光線感測器，以及可喚醒裝置的接近感測器。裝置擁有者的紀錄顯示有即時光線讀值，但無法確認接近感測的校正讀值或喚醒行為。這台 XL 沒有 X2i 上的 `/sys/class/st_psensor/psensor_value` 原始感測器檔案。

匯出的診斷資訊也列出 `/sys/class/strelay/relay1`。在 Panel Assistant 1.1 中，XL 的設定檔透過此檔案提供單一繼電器控制，其極性反轉（寫入 `0` 時開啟）。只有面板應用程式不用 root 就能讀寫檔案時，才會顯示繼電器。面板使用 USB 供電時，繼電器接線端不會作用。此檔案能否切換繼電器，尚未在 XL 實機上確認。X2i 實測可用的無特權繼電器途徑，僅適用於當時測試的硬體和韌體。

裝置擁有者找到了最初所回報的 CPU 使用率偏高的原因。儀表板當時正在顯示四部攝影機。換成空白儀表板後，四核心合計的閒置率恢復到 **400% 中約 360%**。這份回報不足以證實 Panel Assistant 有 CPU 使用率問題。

新版 Shelly 的預設設定沿用 [X2i 的韌體實測結果](/zh-hant/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line)，包括無需 root 即可完全關閉螢幕，以及提供返回和主畫面功能，但無最近使用的應用程式功能。XL 自身的控制功能仍需獨立在實機上驗證。Panel Assistant 在此型號上能否在沒有 root 或特權輔助程式的情況下重新啟動面板，尚未確認。

關於存取方式的完整說明、OTA 更新端點（`WallDisplayV2` 分支）與韌體版本記錄，請參閱 [Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/)。

<a id="source"></a>

## 資料來源

[Shelly Wall Display XL 知識庫](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)。
