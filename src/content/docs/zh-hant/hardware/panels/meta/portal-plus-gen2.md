---
title: Meta Portal+（第 2 代）
description: Meta Portal+（第 2 代）的硬體資訊。這是 2021 年推出的 14 吋 Portal。Panel Assistant 的預期表現以 Portal 10 吋（第 2 代）的實機量測為依據。
vendor: Meta
model: Portal+（第 2 代）
soc: 未公開
android: '10'
screen: 14 吋，2160 × 1440
support: Untested
root: 無 root，預期使用 Meta 的 ADB 開關即可
webview_ships_with: '此型號尚未確認'
webview_can_reach: '尚未確認，原廠韌體僅接受 Meta 提供的 WebView，這項限制已於 Portal 10 吋（第 2 代）驗證，此型號尚未驗證'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+（第 2 代）
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**未測試。** 尚未在 Portal+（第 2 代） 上執行 Panel Assistant。<span lang="en">and the Android codename it reports has not been seen.</span> 只有在裝置回報 `omni` 或 `aloha` 時，面板應用程式才會選用 Meta Portal 系列設定檔，否則會使用通用設定檔。
:::

Portal+（第 2 代）是 2021 年推出的大螢幕 Portal。14 吋橫向螢幕搭配可傾斜的支架，取代了可旋轉螢幕的 15.6 吋 [Portal+（第 1 代）](/zh-hant/hardware/panels/meta/portal-gen1/)。Meta 未公開處理器型號，但它與 10 吋（第 2 代）執行相同的 Android 10 Portal 軟體。作為面板使用時，主要差異在於更大、更清晰的螢幕，以及攝影機。

|          | Portal+（第 2 代）                     | Portal 10 吋（第 2 代），實測 |
| -------- | -------------------------------------- | ----------------------------- |
| 螢幕     | 14 吋，2160×1440，橫向，可傾斜支架     | 10.1 吋，1280×800             |
| SoC      | 未公開                                 | Qualcomm QCS605               |
| 攝影機   | 1200 萬像素，131° 視野                 | 1300 萬像素感測器             |
| 隱私防護 | 攝影機與麥克風關閉按鈕、內建攝影機遮蓋 | 三段式滑桿                    |
| 網路     | 雙頻 Wi-Fi、藍牙 5.1                   | Wi-Fi、低功耗藍牙             |
| Android  | 10                                     | 10                            |
| 上市     | 2021                                   | 2019                          |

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

社群研究回報，裝置代號為 `cipher`、韌體為 `4051355900018050`、核心為 `4.9.227-perf+` 的 Portal+（第 2 代） 是 CVE-2026-43499 的已測試目標。可能的用途、限制和資料來源請參閱[系列頁面的安全性及佈建說明](/zh-hant/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。Panel Assistant 尚未獨立測試此漏洞利用方式。

請參閱 [Portal+（第 2 代） 韌體目錄](/zh-hant/hardware/firmware/builds/meta-portal-plus-gen2/)，其中收錄已編入目錄的建置版本、Meta 的原始下載網址與 Internet Archive 副本。

<a id="sources"></a>

## 資料來源

- [Reviewed 的實機評測](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review)和 [Stuff 的評測](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics)提供螢幕、攝影機、隱私控制與無線通訊資訊。
- [Meta 開發人員文件的 Portal Android 應用程式設定說明](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)提供 Android 版本及 ADB 操作步驟。
