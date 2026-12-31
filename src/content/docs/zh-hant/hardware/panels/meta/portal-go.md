---
title: Meta Portal Go
description: 在 Meta Portal Go 上執行 Panel Assistant 的預期表現。這是 2021 年推出的 10.1 吋電池供電型 Portal，尚未測試。
vendor: Meta
model: Portal Go
soc: 未公開
android: '10'
screen: 10.1 吋，1280 × 800
support: 未測試
root: 無 root，預期使用 Meta 的 ADB 開關即可
webview_ships_with: '此型號尚未確認'
webview_can_reach: '尚未確認。韌體僅接受 Meta 提供的 WebView，因此只有 Meta 能提高版本。這是從韌體得知的資訊，尚未在實機上確認'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**未測試：** 目前尚未有任何 Portal Go 執行過 Panel Assistant。以下連結指向我們測試過的 [Portal 10 吋（第 2 代）](/zh-hant/hardware/panels/meta/portal-10-gen2/) 操作說明。兩款裝置都在 Android 10 上執行相同的 Meta 軟體，因此大部分說明應該也適用於此型號。

Portal Go 可能有兩點不同：

- **在 1.1.0-rc2 之前，應用程式更新可能會遭拒。** 舊版 Panel Assistant 不會在代號為 `terry` 的裝置上關閉 Meta 的應用程式檢查、螢幕保護程式或上滑操作列。根據社群研究，這是此型號的裝置代號。
- **可能無法恢復原廠設定。** 恢復原廠設定的第一步是拔掉電源，但此型號配有電池。恢復原廠設定會清除所有資料，重新設定時必須登入 Meta 帳號。

<a id="setup"></a>

## 設定

1. 閱讀[購買前須知](/zh-hant/hardware/panels/meta/portal-10-gen2/#before-you-buy)。Meta 帳號必須保持登入，否則可能無法重新啟用 ADB。
2. [啟用 ADB](/zh-hant/hardware/panels/meta/portal-10-gen2/#enabling-adb)，讓電腦能透過 USB-C 傳輸線安裝應用程式。USB-C 連接埠位於橡膠蓋下方。
3. [安裝 Panel Assistant](/zh-hant/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant)。
4. 選用：在面板的**設定**頁面中，前往**系統**進階設定，開啟**保持 USB ADB 啟用**。重新啟動後，這項功能可以重新開啟 USB 偵錯，但無法重新開啟網路偵錯。

另請參閱[可用功能](/zh-hant/hardware/panels/meta/portal-10-gen2/#what-works)、[目前的限制](/zh-hant/hardware/panels/meta/portal-10-gen2/#current-limitations)、[更新](/zh-hant/hardware/panels/meta/portal-10-gen2/#updates)、[隱私權](/zh-hant/hardware/panels/meta/portal-10-gen2/#privacy)與[恢復原廠設定](/zh-hant/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset)。

<a id="camera-voice-and-battery"></a>

## 攝影機、語音與電池

以下功能均尚未在 Portal Go 上確認。

- **攝影機與語音助理：** 兩者預設都關閉。如果 Android 回報有攝影機和麥克風，就可以在**設定**中開啟這兩項功能。
- **電池：** Home Assistant 應該會取得電池電量、狀態、溫度和健康狀況感測器，以及**外部電源已連接**二元感測器。這需要 Panel Assistant 1.1，且面板回報的裝置代號必須是 `terry`。

如果你有 Portal Go，請[提交](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md)這台裝置[回報的代號](/zh-hant/hardware/panels/meta/#how-to-tell-which-model-you-have)。

<a id="hardware"></a>

## 硬體

|         | Portal Go                          |
| ------- | ---------------------------------- |
| 螢幕    | 10.1 吋，1280×800                  |
| SoC     | 未公開                             |
| 攝影機  | 12 MP 超廣角                       |
| 音訊    | 四個麥克風、兩個喇叭及一個低音喇叭 |
| 電源    | 44 Wh 電池、充電座                 |
| Android | 10                                 |
| 上市    | 2021                               |

<a id="firmware"></a>

## 韌體

[Portal Go 韌體建置版本與下載](/zh-hant/hardware/firmware/builds/meta-portal-go/)。

根據社群研究，裝置代號為 `terry`、韌體為 `5051355900018050`、核心為 `4.9.227-perf+` 的裝置已做過 CVE-2026-43499 測試。Panel Assistant 不需要也不會利用這個漏洞，且尚未測試過。請參閱[安全性說明](/zh-hant/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。

<a id="sources"></a>

## 資料來源

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) 和 [Meta 技術規格](https://www.meta.com/gb/portal/products/portal-go/tech-specs/)：螢幕、攝影機、音訊及電池。
- [Meta 開發人員文件](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)：Android 版本、ADB 及 USB-C 連接埠。
