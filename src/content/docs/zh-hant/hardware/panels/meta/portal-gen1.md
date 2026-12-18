---
title: Meta Portal（第 1 代）與 Portal+（第 1 代）
description: 2018 年 Facebook Portal 與 Portal+ 的硬體資料：採用 Meta Android 9 平台的第一代 Portal，兩款的差異，以及目前對執行 Panel Assistant 的了解。
vendor: Meta
model: Portal（第 1 代）, Portal+（第 1 代）
soc: 未公開
android: '9'
screen: 10.1 吋，1280 × 800；Portal+ 為 15.6 吋，1920 × 1080
support: 尚未測試
root: 未有 root 紀錄；Meta 有記錄 ADB 開關，但安裝尚未測試
webview_ships_with: '此型號尚未確定'
webview_can_reach: '尚未確定：原廠僅限 Meta 提供者的限制，是在 Portal 10 吋（第 2 代）驗證，並非此型號'
released: '2018'
sold_as_note: '10.1 吋、1280×800 橫向螢幕；兩個全音域揚聲器'
covers:
  - name: 'Portal+（第 1 代）'
    note: '15.6 吋、1920×1080 螢幕，可在橫向與直向間旋轉；兩個高音單體與一個 4 吋低音單體'
evidence: [documented]
sidebar:
  label: Portal（第 1 代）
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**尚未測試。** 尚無第一代 Portal 執行 Panel Assistant 的測試。擁有者回報兩款型號皆識別為 `aloha`，即 Meta 的 Android 9 平台。在 Panel Assistant 1.1 中，兩款型號各有一個尚未經實機確認的專用設定檔。當 Android 回報硬體識別碼為 `ohana` 時，面板應用程式會選用 Portal（第 1 代）設定檔。裝置和硬體識別碼皆為 `aloha` 時，則會選用 Portal+（第 1 代）設定檔。若兩者都無法比對，第 1 代 Portal 會使用 Meta Portal 系列設定檔。這些型號的安裝與硬體控制仍須測試。[Portal 10 吋（第 2 代）](/zh-hant/hardware/panels/meta/portal-10-gen2/)使用不同平台。
:::

Facebook 於 2018 年 10 月同時發表 Portal 與 Portal+，作為首批視訊通話智慧螢幕。兩者於 11 月在美國上市，售價分別為 199 與 349 美元。它們共用相機、麥克風與隱私控制，並執行相同的 Android 基礎 Meta 軟體，但螢幕與音效不同。賣家常將各世代都簡稱為「Portal」，購買前請確認推出年份與螢幕。

<span id="how-the-two-differ"></span>

## 兩款有何不同

| 項目     | Portal（第 1 代）                            | Portal+（第 1 代）                                |
| -------- | -------------------------------------------- | ------------------------------------------------- |
| 螢幕     | 10.1 吋、1280×800、橫向                      | 15.6 吋、1920×1080（1080p），可在橫向與直向間旋轉 |
| 揚聲器   | 兩個全音域單體，10 W                         | 兩個高音單體與一個 4 吋低音單體                   |
| 相機     | 12 MP、140° 視野、自動取景與縮放             | 相同                                              |
| 麥克風   | 四個                                         | 相同                                              |
| 隱私     | 可切斷相機與麥克風連線的按鈕，以及夾式鏡頭蓋 | 相同                                              |
| 無線通訊 | Wi-Fi 與 Bluetooth                           | 相同                                              |
| Android  | 9                                            | 9                                                 |
| 處理器   | 未公開                                       | 未公開                                            |
| 上市價格 | 199 美元                                     | 349 美元                                          |

<span id="what-this-means-for-a-panel"></span>

## 作為面板使用的意義

- **ADB。** Meta 的開發者文件將第一代與後續型號一併列為提供 **<span lang="en">Settings › Debug › ADB Enabled</span>** 開關的裝置。這些型號有該開關的文件記載，但在其上安裝面板應用程式仍未測試。第二代實機量測的步驟，請參閱[啟用 ADB](/zh-hant/hardware/panels/meta/portal-10-gen2/#enabling-adb)。
- **Android 9** 高於 Panel Assistant 最低要求的 Android 8.0。
- **感測器。** 擁有者回報有環境光感測器，但沒有動作感測器，因此預期無法像第二代 Meta 軟體那樣透過動作喚醒。
- **Portal+ 支架。** Portal+ 螢幕可在固定底座上轉動，因此適合放在桌面或層架，而非壁掛。
- **Meta 帳號、重開機後的 ADB，以及恢復原廠設定。** [購買前須知](/zh-hant/hardware/panels/meta/portal-10-gen2/#before-you-buy)中的觀察來自 10 吋第二代。請在第一代實機上分別確認這些行為。

若您擁有其中一款，最有用的[回報資料](https://github.com/panel-assistant/android/issues)是面板應用程式診斷中回報的裝置代號與 Android 版本。

<span id="firmware"></span>

## 韌體

社群研究將兩款第一代型號列為 CVE-2026-43499 的受測目標，平台為 `aloha`、韌體 `1041515800015050`、核心 `4.4.153+`。可能的好處、限制與來源，請參閱[系列安全性與佈建說明](/zh-hant/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)；Panel Assistant 尚未獨立測試此漏洞利用。

各型號均有韌體目錄，提供已建立索引的組建、原始 Meta 下載網址與 Internet Archive 副本：

- [Portal（第 1 代）韌體](/zh-hant/hardware/firmware/builds/meta-portal-10-gen1/)。
- [Portal+（第 1 代）韌體](/zh-hant/hardware/firmware/builds/meta-portal-plus-gen1/)。

<span id="sources"></span>

## 資料來源

- [TechCrunch，2018 年 10 月](https://techcrunch.com/2018/10/08/facebook-portal/)：發表、價格、相機、麥克風、Portal+ 可旋轉螢幕與低音單體、隱私按鈕與鏡頭蓋，以及 Android 基礎平台。
- [GearBrain 評測](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)：螢幕尺寸與解析度、相機、揚聲器與 Bluetooth。
- [Meta for Developers：為 Android 應用程式設定 Portal](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)：ADB 程序與各型號的 Android 版本。
