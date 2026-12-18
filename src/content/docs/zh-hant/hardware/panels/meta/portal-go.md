---
title: Meta Portal Go
description: Meta Portal Go 的硬體資訊。這是 2021 年推出的 10.1 吋電池供電型號。Panel Assistant 的預期表現以 Portal 10 吋（第 2 代）的實機量測為依據。
vendor: Meta
model: Portal Go
soc: 未公開
android: '10'
screen: 10.1 吋，1280 × 800
support: Untested
root: 無 root，預期使用 Meta 的 ADB 開關即可
webview_ships_with: '此型號尚未確認'
webview_can_reach: '尚未確認，原廠韌體僅接受 Meta 提供的 WebView，這項限制已於 Portal 10 吋（第 2 代）驗證，此型號尚未驗證'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**未測試。** 專案尚未在 Portal Go 上執行 Panel Assistant，也尚未在實機上看到它回報的 Android 裝置代號。在 Panel Assistant 1.1 中，若裝置回報社群研究指出的型號代號 `terry`，面板應用程式會選用 Portal Go 的專用設定檔。這個設定檔尚未經實機確認，在此型號的攝影機和麥克風通過檢查前會保持關閉。由於設定檔宣告配有電池，面板會在 Home Assistant 中提供**電池電量**、**電池狀態**、**電池溫度**、**電池健康狀況**感測器和**外部電源已連接**二元感測器。
:::

Portal Go 是 2021 年推出的可攜式 Portal。它配備與 10 吋（第 2 代）相同的 10.1 吋 1280×800 螢幕，另有 44 Wh 電池與充電座。作為壁掛面板使用時，通常會放在充電座上。長時間開著當面板，電池便會一直保持滿電，這是使用電池時主要需要考量的事。Meta 的 ADB 文件涵蓋此型號，USB-C 連接埠位於橡膠蓋下方。

|         | Portal Go                          | Portal 10 吋（第 2 代），實測 |
| ------- | ---------------------------------- | ----------------------------- |
| 螢幕    | 10.1 吋，1280×800                  | 10.1 吋，1280×800             |
| SoC     | 未公開                             | Qualcomm QCS605               |
| 攝影機  | 1200 萬像素超廣角                  | 1300 萬像素感測器             |
| 音訊    | 四個麥克風、兩個喇叭及一個低音喇叭 | 兩個麥克風、一個喇叭          |
| 電源    | 44 Wh 電池、充電座                 | 電源變壓器                    |
| Android | 10                                 | 10                            |
| 上市    | 2021                               | 2019                          |

<a id="setup-and-use"></a>

## 設定與使用

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/zh-hant/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> 以下事項尚未在此型號上確認。請參閱該頁面的各個章節：

- [購買前須知](/zh-hant/hardware/panels/meta/portal-10-gen2/#before-you-buy)：須保持 Meta 帳號登入，重新啟動後 ADB 不會保持啟用。
- [啟用 ADB](/zh-hant/hardware/panels/meta/portal-10-gen2/#enabling-adb)與[安裝 Panel Assistant](/zh-hant/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant)。
- [可用功能](/zh-hant/hardware/panels/meta/portal-10-gen2/#what-works)與[目前的限制](/zh-hant/hardware/panels/meta/portal-10-gen2/#current-limitations)。
- [更新](/zh-hant/hardware/panels/meta/portal-10-gen2/#updates)、[隱私權](/zh-hant/hardware/panels/meta/portal-10-gen2/#privacy)與[恢復原廠設定](/zh-hant/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset)。

第一次啟動時，面板應用程式會根據 Portal 回報的裝置資訊選擇設定檔。請參閱[面板應用程式如何辨識 Portal](/zh-hant/hardware/panels/meta/#how-to-tell-which-model-you-have)。此型號回報的裝置代號，是裝置擁有者最能協助提供的[回報資訊](https://github.com/panel-assistant/android/issues)。

<a id="firmware"></a>

## 韌體

社群研究回報，裝置代號為 `terry`、韌體為 `5051355900018050`、核心為 `4.9.227-perf+` 的 Portal Go 是 CVE-2026-43499 的已測試目標。可能的用途、限制和資料來源請參閱[系列頁面的安全性及佈建說明](/zh-hant/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。Panel Assistant 尚未獨立測試此漏洞利用方式。

請參閱 [Portal Go 韌體目錄](/zh-hant/hardware/firmware/builds/meta-portal-go/)，其中收錄已編入目錄的建置版本、Meta 的原始下載網址與 Internet Archive 副本。

<a id="sources"></a>

## 資料來源

- [Tech Advisor 的 Portal Go 報導](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html)和 [Meta 的 Portal Go 技術規格](https://www.meta.com/gb/portal/products/portal-go/tech-specs/)提供螢幕、攝影機、音訊及電池資訊。
- [Meta 開發人員文件的 Portal Android 應用程式設定說明](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)提供 Android 版本、ADB 操作步驟及 USB-C 連接埠資訊。
