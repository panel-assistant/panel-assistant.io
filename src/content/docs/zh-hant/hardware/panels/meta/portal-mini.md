---
title: Meta Portal Mini
description: 瞭解如何在尚未測試的 8 吋 Meta Portal Mini 上設定 Panel Assistant，並查看硬體資訊。
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 吋，1280 × 800
support: 未測試
root: 無需 root，預期使用 Meta 的 ADB 開關即可
webview_ships_with: '此型號尚未確認'
webview_can_reach: '尚未確認。韌體僅接受 Meta 提供的 WebView，因此只有 Meta 能提升其版本。這是從韌體得知的資訊，尚未在實機上驗證'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**未測試。** 尚未在 Portal Mini 上執行過 Panel Assistant。

請依照 [Portal 10 吋（第 2 代）](/zh-hant/hardware/panels/meta/portal-10-gen2/)的步驟操作。這些步驟預期也適用於此型號。

<a id="set-it-up"></a>

## 設定

1. 閱讀[購買前須知](/zh-hant/hardware/panels/meta/portal-10-gen2/#before-you-buy)。你的 Facebook 帳號必須保持登入，否則可能無法重新啟用 ADB。
2. [啟用 ADB](/zh-hant/hardware/panels/meta/portal-10-gen2/#enabling-adb)（USB 偵錯）。依預設，重新啟動後 ADB 不會保持啟用。
3. [安裝 Panel Assistant](/zh-hant/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant)。Portal Mini 的**縮放比例 (%)** 預設為 100，而非 85。只有在儀表板顯示異常時才需要調整。
4. 選用：在面板應用程式中開啟**保持 USB ADB 啟用**設定。重新啟動後，此設定可恢復 USB 偵錯，但無法恢復網路偵錯。

一般[更新](/zh-hant/hardware/panels/meta/portal-10-gen2/#updates)無需啟用 USB 偵錯或網路偵錯。

接著請參閱[可用功能](/zh-hant/hardware/panels/meta/portal-10-gen2/#what-works)、[目前的限制](/zh-hant/hardware/panels/meta/portal-10-gen2/#current-limitations)與[隱私權](/zh-hant/hardware/panels/meta/portal-10-gen2/#privacy)。

只有在別無選擇時才[恢復原廠設定](/zh-hant/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset)。這會清除所有內容，包括面板應用程式及其設定。重新設定時需要透過 Meta 登入。

一位裝置擁有者回報，Portal Mini 的裝置代號為 `omni`，因此會套用 [Meta Portal 系列設定檔](/zh-hant/hardware/panels/meta/#how-to-tell-which-model-you-have)。如果你有一台 Portal Mini，請[回報裝置代號](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md)。

<a id="hardware"></a>

## 硬體

|          | Portal Mini                                  |
| -------- | -------------------------------------------- |
| 螢幕     | 8 吋，1280×800                               |
| SoC      | Qualcomm QCS605                              |
| RAM      | 3 GB LPDDR4X                                 |
| 儲存空間 | 8 GB                                         |
| Android  | 10                                           |
| 音訊     | 喇叭，尚未確認是否配備麥克風                 |
| 連線方式 | Wi-Fi 5、藍牙 5.0、USB-C（位於喇叭網罩後方） |
| 上市     | 2019                                         |

<a id="firmware"></a>

## 韌體

請至 [Portal Mini 韌體目錄](/zh-hant/hardware/firmware/builds/meta-portal-mini-8/)查找建置版本。

據社群研究報告，研究人員已在韌體 `3051355900018050` 上測試過 [CVE-2026-43499](/zh-hant/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。Panel Assistant 無需利用此漏洞，也尚未測試此漏洞利用方式。

<a id="sources"></a>

## 資料來源

- [TechInsights 的 Facebook Portal Mini DT90GB 拆解報告](https://www.techinsights.com/products/ddt-2007-804)提供 QCS605 處理器資訊。
- [維基百科的 Meta Portal 條目](https://en.wikipedia.org/wiki/Meta_Portal)提供螢幕、記憶體、儲存空間、Android 版本、連線及上市資訊。
