---
title: Meta Portal 系列
description: 哪些 Meta Portal 型號可執行 Panel Assistant、如何辨識各型號，以及購買二手 Portal 前的注意事項。
vendor: Meta
panelIndex: true
sidebar:
  label: 概覽
  order: 0
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

如果你打算購買，請找 **Portal 10"（第 2 代）**，型號為 **WD50JM**。這是我們唯一測試過的 Portal。你必須讓 Meta 帳號保持登入。請先閱讀[購買前須知](/zh-hant/hardware/panels/meta/portal-10-gen2/#before-you-buy)，因為在預設情況下，設定時使用的偵錯連線（ADB）無法在重新啟動後保留。

<a id="models-and-support"></a>

## 型號與支援狀態

| 型號                                                                       | 推出年份 | 螢幕                        | Android | 裝置代號                 | Panel Assistant 支援狀態                     |
| -------------------------------------------------------------------------- | -------- | --------------------------- | ------- | ------------------------ | -------------------------------------------- |
| **[Portal 10"（第 2 代）](/zh-hant/hardware/panels/meta/portal-10-gen2/)** | 2019     | 10.1 吋、1280×800           | 10      | `omni`（實測）           | **初步支援**：已測試一台                     |
| [Portal Mini](/zh-hant/hardware/panels/meta/portal-mini/)                  | 2019     | 8 吋、1280×800              | 10      | `omni`（一位使用者回報） | 未經測試。使用系列設定檔                     |
| [Portal+（第 2 代）](/zh-hant/hardware/panels/meta/portal-plus-gen2/)      | 2021     | 14 吋、2160×1440            | 10      | `cipher`（社群回報）     | 未經測試。使用系列設定檔                     |
| [Portal Go](/zh-hant/hardware/panels/meta/portal-go/)                      | 2021     | 10.1 吋、1280×800，內建電池 | 10      | `terry`（社群回報）      | 未經測試                                     |
| [Portal（第 1 代）](/zh-hant/hardware/panels/meta/portal-gen1/)            | 2018     | 10.1 吋、1280×800           | 9       | `aloha`（使用者回報）    | 未經測試。據回報有環境光感測器，無動作感測器 |
| [Portal+（第 1 代）](/zh-hant/hardware/panels/meta/portal-gen1/)           | 2018     | 15.6 吋、1920×1080、可旋轉  | 9       | `aloha`（使用者回報）    | 未經測試                                     |
| Portal TV                                                                  | 2019     | 無螢幕，需接電視            | 9       | `ripley`（使用者回報）   | **不支援**：裝置本身沒有螢幕或觸控輸入       |

Portal 設定檔需要面板應用程式 1.0 版或更新版本。1.1 版的設定檔尚未經實機確認。未經測試的型號資訊來自 Meta 與公開回報。

<a id="set-up-a-portal"></a>

## 設定 Portal

:::caution
**請讓 Meta 帳號保持登入，且不要停用 Meta 的設定應用程式。** 移除帳號並停用該應用程式後，實測的 Portal 上的 ADB 開關就消失了。只有[硬體重設](/zh-hant/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset)才能恢復開關，但這會清除所有資料。
:::

以下步驟已在 10"（第 2 代）上測試成功，其他型號尚未驗證。[Meta 的文件說明了各型號的 ADB 開關](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)。

在步驟 3 中，Panel Assistant 會嘗試關閉回報 `omni` 或 `aloha` 的 Portal 上的 Android 套件驗證功能。從 1.1.0-rc2 起，也會在 `cipher` 和 `terry` 上嘗試關閉此功能。在此之前，這些型號可能會拒絕安裝應用程式更新。關閉後，Android 在安裝應用程式及其更新時會略過 Meta 的簽章檢查。

選擇**從此面板移除**時，Panel Assistant 會嘗試透過網路 ADB 還原這項設定。即使還原失敗，仍可繼續移除。

1. 設定時請使用 Facebook 登入 Meta，因為我們實測無法透過 WhatsApp 登入。如果可以，請拒絕下載韌體，因為 Meta 未公布任何回復舊版的方法。
2. 開啟**設定 › 偵錯**，然後輕觸[**啟用 ADB**](/zh-hant/hardware/panels/meta/portal-10-gen2/#enabling-adb)。如果系統要求輸入 PIN，請輸入你在設定時為 Meta 帳號設定的 PIN。
3. 在 Home Assistant 中使用 [USB 安裝程式](/zh-hant/install/install-over-usb/)安裝面板應用程式。

<a id="how-to-tell-which-model-you-have"></a>

## 如何辨識型號

請查看 10"（第 2 代）的標籤上是否印有 **WD50JM**。賣家往往把每一代都標為「Portal」。較舊的 Portal（第 1 代）螢幕尺寸相同，但沒有三段式隱私滑桿。

其他型號請對照[上表](#models-and-support)中的螢幕規格。

安裝後，面板應用程式的[診斷資訊](/zh-hant/manage/troubleshooting/)會顯示所選的設定檔。裝置代號位於 `Device=` 那一行結尾的括號內。據使用者回報，兩款第 1 代型號都使用代號 `aloha`，因此應用程式也會檢查硬體名稱。

| Android 回報的資訊                                | 設定檔                                                                     |
| ------------------------------------------------- | -------------------------------------------------------------------------- |
| 型號為 **Portal**，裝置代號為 `omni`              | [Portal 10"（第 2 代）](/zh-hant/hardware/panels/meta/portal-10-gen2/)     |
| `terry`                                           | Portal Go，從 1.1 版起提供                                                 |
| 硬體名稱為 `ohana`                                | Portal（第 1 代），從 1.1 版起提供                                         |
| 裝置代號與硬體名稱皆為 `aloha`                    | Portal+（第 1 代），從 1.1 版起提供                                        |
| 其他 `omni`、`aloha` 或 `ohana` 組合，或 `cipher` | Meta Portal 系列                                                           |
| 其他情況，包括 `ripley`                           | [通用設定檔](/zh-hant/install/supported-panels/#every-other-android-panel) |

系列設定檔支援完全關閉螢幕。面板應用程式會自行檢查是否有攝影機、麥克風和環境光感測器。

如果你有尚未經過測試的型號，請[回報](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md)裝置代號及所選的設定檔。

<a id="limits-to-expect"></a>

## 使用限制

- **無需 root 權限。** 原廠 Portal 沒有 root 權限。[更新](/zh-hant/hardware/panels/meta/portal-10-gen2/#updates)面板應用程式時，如果 Android 的安裝提示一直停留在螢幕上，請輕觸**安裝**。
- **遠端檢視：** 從 1.1 版起，當面板顯示內建儀表板時，你可以從 Home Assistant 查看並點按儀表板。其他畫面需要 root 權限或 Android 11，實測的 Portal 兩者皆不具備。
- 在經過驗證的原廠韌體上，**只有 Meta 能更新 WebView**。實測的 Portal 出廠時搭載 Chromium **131**，Meta 於 2026 年 11 月將其更新至 **138**。
- **Chromium 138 已不再收到 Chromium 安全性修正。** 目前我們未發現因此導致的儀表板故障。其他型號的 WebView 版本尚未經過驗證。
- [Meta 在 2022 年停止販售 Portal](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)。預期會有更多 Meta 服務停止運作，登入功能也可能失效。面板應用程式不依賴這些服務。
- **只有 Meta 能掌控帳號**，而 ADB 開關需要用到這個帳號。恢復原廠設定後重新設定裝置也需要這個帳號。

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 與社群佈建方式

Panel Assistant 不需要也不使用這種方式。嘗試使用可能會讓裝置當機或重新啟動。

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) 是 Linux 核心漏洞，可能讓惡意應用程式控制裝置。此漏洞[評為高風險](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json)，CVSS 3.1 分數為 **7.8**。

[社群研究](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088)利用這個漏洞在 Portal 上暫時取得特權。截至 2026 年 10 月 29 日，研究作者[回報已測試以下建置版本](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models)：

| 型號                               | 韌體建置編號       |
| ---------------------------------- | ------------------ |
| Portal 和 Portal+（第 1 代）       | `1041515800015050` |
| Portal 10"（第 2 代）、Portal Mini | `3051355900018050` |
| Portal+（第 2 代）                 | `4051355900018050` |
| Portal Go                          | `5051355900018050` |

我們尚未測試這些建置版本。其他建置版本可能無法使用這種方式。

- **該研究建議的 `kiosk` 預設組態會取代 Panel Assistant。** 這個組態會安裝另一個應用程式，將其設為主畫面和裝置擁有者，並移除 Meta 帳號及停用服務。
- **這種方式並未修補漏洞。** 該研究尚未確認有可行的 WebView 升級方式。

<a id="firmware"></a>

## 韌體

以下提供建置版本、Meta 下載連結及 Internet Archive 的存檔。Meta 的連結可能到期失效。

- [Portal（第 1 代）](/zh-hant/hardware/firmware/builds/meta-portal-10-gen1/)。
- [Portal+（第 1 代）](/zh-hant/hardware/firmware/builds/meta-portal-plus-gen1/)。
- [Portal 10"（第 2 代）](/zh-hant/hardware/firmware/builds/meta-portal-10-gen2/)。
- [Portal Mini](/zh-hant/hardware/firmware/builds/meta-portal-mini-8/)。
- [Portal+（第 2 代）](/zh-hant/hardware/firmware/builds/meta-portal-plus-gen2/)。
- [Portal Go](/zh-hant/hardware/firmware/builds/meta-portal-go/)。
- [Portal TV](/zh-hant/hardware/firmware/builds/meta-portal-tv/)。

<a id="also-sold-as"></a>

## 其他銷售名稱

Facebook Portal、Portal Plus。
