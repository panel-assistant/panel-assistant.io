---
title: Meta Portal Mini
description: Meta Portal Mini 的硬體資訊與 Panel Assistant 的預期表現。這款 8 吋第 2 代 Portal 與實測的 Portal 10 吋（第 2 代）使用相同的 Qualcomm QCS605 平台。
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 吋，1280 × 800
support: Untested
root: 無 root，預期使用 Meta 的 ADB 開關即可
webview_ships_with: '此型號尚未確認'
webview_can_reach: '尚未確認，原廠韌體僅接受 Meta 提供的 WebView，這項限制已於 Portal 10 吋（第 2 代）驗證，此型號尚未驗證'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**未測試。** 尚未在 Portal Mini 上執行 Panel Assistant。一位裝置擁有者回報，其裝置代號為 `omni`，與 [Portal 10 吋（第 2 代）](/zh-hant/hardware/panels/meta/portal-10-gen2/)屬於同一 Android 平台，因此會選用 Meta Portal 系列設定檔。
:::

Portal Mini 是第 2 代 Portal 中最小的一款，配備 8 吋螢幕。公開的拆解報告顯示，它使用與實測 10 吋（第 2 代）相同的 Qualcomm **QCS605** 處理器與相同容量的記憶體，因此除了螢幕之外，預期運作方式與該型號相同。

|          | Portal Mini                                  | Portal 10 吋（第 2 代），實測 |
| -------- | -------------------------------------------- | ----------------------------- |
| 螢幕     | 8 吋，1280×800                               | 10.1 吋，1280×800             |
| SoC      | Qualcomm QCS605（TechInsights 拆解報告）     | Qualcomm QCS605               |
| RAM      | 3 GB LPDDR4X                                 | 約 3 GB                       |
| 儲存空間 | 8 GB                                         | 6.7 GB 可供應用程式及資料使用 |
| Android  | 10                                           | 10                            |
| 連線方式 | Wi-Fi 5、藍牙 5.0、USB-C（位於喇叭網罩後方） | Wi-Fi、低功耗藍牙、USB-C      |
| 上市     | 2019                                         | 2019                          |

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

社群研究回報，裝置代號為 `omni`、韌體為 `3051355900018050`、核心為 `4.9.227-perf+` 的 Portal Mini 是 CVE-2026-43499 的已測試目標。可能的用途、限制和資料來源請參閱[系列頁面的安全性及佈建說明](/zh-hant/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。Panel Assistant 尚未獨立測試此漏洞利用方式。

請參閱 [Portal Mini 韌體目錄](/zh-hant/hardware/firmware/builds/meta-portal-mini-8/)，其中收錄已編入目錄的建置版本、Meta 的原始下載網址與 Internet Archive 副本。

<a id="sources"></a>

## 資料來源

- [TechInsights 的 Facebook Portal Mini DT90GB 拆解報告](https://www.techinsights.com/products/ddt-2007-804)提供 QCS605 處理器資訊。
- [維基百科的 Meta Portal 條目](https://en.wikipedia.org/wiki/Meta_Portal)提供螢幕、記憶體、儲存空間、Android 版本、連線及上市資訊。
