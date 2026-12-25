---
title: Echo Show 5 第 2 代（LineageOS 持有者回報）
description: 一位持有者回報 2021 年款 Echo Show 5 搭配 LineageOS 18.1 的使用情況，以及尚未驗證的項目。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

如果你想購買裝置來顯示 Home Assistant 儀表板，請從[面板指南](/zh-hant/install/supported-panels/)選擇其他面板。購買前請確認確切的型號和韌體版本。壁掛面板可能還需要壁盒、市電配線與安裝人員。

以下為 2026 年 11 月 22 日查到的英國價格：

- 二手 2021 年款 Echo Show 5：[£44.98](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681)，含運費，狀況良好。
- 全新 [Sonoff NSPanel Pro 86P](/zh-hant/hardware/panels/sonoff/nspanel-pro-86p/)，適合只需要少量控制項的精巧壁掛面板：[£75](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)，含標準配送費用。
- 全新 [Shelly Wall Display X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/)，較大的壁掛面板：[£159.99](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/)，依賣家條款可享免費標準配送。

如果你已經有 2021 年款 Echo Show 5（第 2 代，`cronos`），請確認裝置執行的系統：

- **Fire OS（Amazon 自家的軟體）：** 不受支援，請將裝置當成 Echo 使用。本專案不支援安裝 LineageOS、維護社群 ROM 或復原裝置。
- **LineageOS 18.1（Android 11 的社群版本）：** 可以試用設定檔草稿，也就是一份設定檔案。一位持有者回報，面板應用程式（ha-paneld）運作良好。本專案尚未在實機上確認。

<a id="try-the-draft-profile"></a>

## 試用設定檔草稿

1. 依照面板應用程式版本下載 `cronos` 設定檔草稿：
   - **1.1.0-rc1 或更新版本：** 這份[連結指向的檔案](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml)是 1.1 草稿。面板應用程式 1.0 會拒絕匯入。
   - **1.0：** 較舊的 [1.0 草稿](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml)也使用 `brightness-zero` 關閉螢幕。它不會檢查系統是否為 LineageOS，且需要應用程式可使用的 root 權限。只有當 Android 回報的型號為 `AMZN Echo Show 5 (2nd Generation)`（包括 `AMZN`）時，才會符合此設定檔。
2. 按照[手動匯入步驟](/zh-hant/reference/profiles/community/#trying-a-community-profile-safely)操作。
3. 面板應用程式重新啟動後，請檢查目前使用中的設定檔和 Home Assistant 連線。讓面板在無人看管的情況下運作前，請先測試需要的每項顯示功能。

<a id="what-is-unverified"></a>

## 尚未驗證的項目

2026 年 7 月的回報只涵蓋一台裝置。應用程式能以 Generic 設定檔執行，後來內建的初版設定檔也成功辨識了這台裝置。以下項目仍未驗證：

- Home Assistant 連線、儀表板與觸控
- 調光、休眠與喚醒
- 環境光讀值
- 目前的設定檔草稿
- 其他 Echo Show 型號及兒童版（Kids 版）

回報中的背光數值無法證明有受支援的亮度驅動程式，也無法確定硬體的安全範圍。回報的裝置配有 5.5 英吋螢幕及 1 GB RAM。

請參閱持有者的[首次回報](https://github.com/panel-assistant/android/issues/28)、[後續診斷資料](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919)和[原始觀察資料](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989)。

<a id="profiles-in-panel-assistant-11"></a>

## Panel Assistant 1.1 的設定檔

MT8163 系列有三份僅供匯入的設定檔。請從[設定檔資料夾](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)下載後兩份，再按照相同的匯入步驟操作：

| 設定檔                                        | 修訂版  | 型號                                                                                     | 備註                                                                             |
| --------------------------------------------- | ------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `community-cronos-lineageos18.yaml`           | `1.2.0` | `cronos`                                                                                 | 針對 960×480 螢幕設定 `setting_defaults.dashboard_zoom: 85`                      |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0` | Echo Show 5：`checkers`（第 1 代）、`cronos`（第 2 代）；Echo Show 8：`crown`（第 1 代） | Solteam `JSA1214` 感測器                                                         |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0` | 第 1 代 Echo Spot `rook`，2.5 英吋 480×480 圓形螢幕                                      | 僅感測環境光的 TI `OPT3001` 感測器，`sensors.proximity: false`，無攝影機遮罩服務 |

`rook` 並非 Echo Show 8（第 2 代）。三份設定檔都遵循以下規則：

- **比對：**`ro.product.system.device` 和 LineageOS 建置識別資訊（`ro.build.display.id` 或 `ro.lineage.device`）必須同時符合。原廠 Fire OS 一律不符合。
- **控制：** 無須 root 權限即可執行，稱為零 root 模式（`platform.su_form: none`、`platform.app_can_su: false`）。Android `AccessibilityService` 負責遠端點擊、截圖和導覽列控制。
- **關閉螢幕：** 預設使用 `brightness-zero`。使用 `accessibility-lock` 時，能否透過觸控喚醒，或必須按音量鍵，尚未測試。
- **攝影機遮罩：** 應用程式可以讀取 Show 5/8 的實體隱私開關狀態，但絕不會變更它。
