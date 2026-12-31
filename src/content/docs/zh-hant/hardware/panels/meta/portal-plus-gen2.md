---
title: Meta Portal+（第 2 代）
description: Meta Portal+（第 2 代）的硬體資訊與設定連結。這款 14 吋 Portal 於 2021 年推出，尚未搭配 Panel Assistant 測試。
vendor: Meta
model: Portal+（第 2 代）
soc: 未公開
android: '10'
screen: 14 吋，2160 × 1440
support: 未測試
root: 無須取得 root 權限，預期使用 Meta 的 ADB 開關即可
webview_ships_with: '此型號尚未確認'
webview_can_reach: '尚未確認。韌體僅接受 Meta 提供的 WebView，因此只有 Meta 能升級 WebView。此資訊來自韌體，尚未在實機上驗證'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+（第 2 代）
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**尚未搭配 Panel Assistant 測試。**

請依照已測試的 [Portal 10 吋（第 2 代）](/zh-hant/hardware/panels/meta/portal-10-gen2/) 的步驟操作。兩款裝置都在 Android 10 上執行相同的 Meta 軟體，因此這些步驟預期也適用於此型號。

<a id="setup-and-use"></a>

## 設定與使用

1. 閱讀[購買前須知](/zh-hant/hardware/panels/meta/portal-10-gen2/#before-you-buy)。Meta 帳號須保持登入，且在預設設定下，重新啟動後 ADB 會停用。
2. [啟用 ADB](/zh-hant/hardware/panels/meta/portal-10-gen2/#enabling-adb)。
3. [安裝 Panel Assistant](/zh-hant/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant)。
4. 選用步驟：若使用 Meta Portal 系列設定檔，請在**設定**頁面的進階**系統**設定中，開啟**保持 USB ADB 啟用**。重新啟動後，這項功能可重新啟用 USB 偵錯，但無法重新啟用網路偵錯。
5. 請[提交你的 Portal 回報的裝置代號](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md)。我們尚未親眼確認此型號回報的代號。

應用程式會[自動選擇設定檔](/zh-hant/hardware/panels/meta/#how-to-tell-which-model-you-have)。如果你的 Portal+ 回報 `cipher` 或 `omni`，就會使用 Meta Portal 系列設定檔，否則會使用通用設定檔。

根據社群研究，此型號的裝置代號為 `cipher`。在 1.1.0-rc2 之前，Panel Assistant 不會在 `cipher` 上停用 Meta 的應用程式檢查，因此應用程式更新可能會遭拒。

若其他方法都無效，預期也可使用 10 吋型號的[恢復原廠設定](/zh-hant/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset)步驟。這會清除所有資料，重新設定時須登入 Meta 帳號。

<a id="hardware"></a>

## 硬體

|          | Portal+（第 2 代）                     |
| -------- | -------------------------------------- |
| 螢幕     | 14 吋，2160×1440，橫向，可傾斜支架     |
| SoC      | 未公開                                 |
| 攝影機   | 12 MP，131° 視角                       |
| 音訊     | 四支麥克風、兩個喇叭和一個重低音喇叭   |
| 隱私防護 | 攝影機與麥克風關閉按鈕、內建攝影機遮罩 |
| 網路     | 雙頻 Wi-Fi、藍牙 5.1                   |

如需比較，請參閱 [10 吋型號的規格](/zh-hant/hardware/panels/meta/portal-10-gen2/#specifications)。螢幕可旋轉的 15.6 吋型號是 [Portal+（第 1 代）](/zh-hant/hardware/panels/meta/portal-gen1/)。

<a id="firmware"></a>

## 韌體

[韌體目錄](/zh-hant/hardware/firmware/builds/meta-portal-plus-gen2/)列出建置版本與下載連結。

社群研究將韌體 `4051355900018050`、核心 `4.9.227-perf+` 列為 CVE-2026-43499 的已測試目標。Panel Assistant 不需要利用這個漏洞，我們也尚未測試過這種做法。請參閱[相關限制與資料來源](/zh-hant/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。

<a id="sources"></a>

## 資料來源

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review)和 [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics)提供螢幕、攝影機、隱私控制與無線通訊資訊。
- [Meta for Developers：為 Android 應用程式設定 Portal](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)提供 Android 版本及 ADB 操作步驟。
