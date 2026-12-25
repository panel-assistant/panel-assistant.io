---
title: Meta Portal（第 1 代）與 Portal+（第 1 代）
description: 介紹 2018 年推出、執行 Android 9 的 Facebook Portal 與 Portal+ 的差異，以及如何試用 Panel Assistant。
vendor: Meta
model: Portal（第 1 代）, Portal+（第 1 代）
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10.1 吋，1280 × 800；Portal+ 為 15.6 吋，1920 × 1080
support: 尚未測試
root: 尚無取得 root 權限的紀錄；Meta 的文件有說明 ADB 開關，安裝尚未測試
webview_ships_with: '此型號尚未確定'
webview_can_reach: '僅限原廠版本：韌體只接受 Meta 的 WebView。這項資訊來自韌體分析，尚未經實機確認。Meta 為此型號提供的最新版本尚未確定'
released: '2018'
sold_as_note: '10.1 吋、1280×800 橫向螢幕；兩個全音域揚聲器'
covers:
  - name: 'Portal+ (1st gen)'
    note: '15.6 吋、1920×1080 螢幕，可在橫向與直向間旋轉；兩個高音單體與一個 4 吋低音單體'
evidence: [documented]
sidebar:
  label: Portal（第 1 代）
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**尚未測試。** 目前還沒有人在第 1 代（2018 年）Portal 或 Portal+ 上執行過 Panel Assistant。安裝與硬體控制仍須測試。

<a id="if-you-want-to-try-one"></a>

## 如果您想試用其中一款

1. 購買前，請確認[推出年份與螢幕](/zh-hant/hardware/panels/meta/#models-and-support)。10 吋（第 2 代）的螢幕尺寸相同，但有 **WD50JM** 標籤和三段式隱私滑桿。
2. 請閱讀[購買前須知](/zh-hant/hardware/panels/meta/portal-10-gen2/#before-you-buy)，了解 Meta 帳號與重新啟動後的 ADB，並參閱[恢復原廠設定](/zh-hant/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset)的步驟。這些說明適用於硬體不同的 10 吋（第 2 代），請在您的裝置上逐一確認。
3. 若要讓電腦安裝應用程式，請開啟 **設定 › 偵錯 › 啟用 ADB**。Meta 的文件指出兩款都有此開關。請按照已在第 2 代實機上確認的 [ADB 步驟](/zh-hant/hardware/panels/meta/portal-10-gen2/#enabling-adb)操作。
4. 試試[透過 USB 安裝](/zh-hant/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant)，此方式尚未在這兩款型號上測試。
5. [提交硬體報告](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md)，附上面板應用程式診斷資訊中的裝置代號與 Android 版本。

<a id="how-the-two-differ"></a>

## 兩款有何不同

|          | Portal（第 1 代）                            | Portal+（第 1 代）                       |
| -------- | -------------------------------------------- | ---------------------------------------- |
| 螢幕     | 10.1 吋、1280×800、橫向                      | 15.6 吋、1920×1080，可在橫向與直向間旋轉 |
| 揚聲器   | 兩個全音域單體，10 W                         | 兩個高音單體與一個 4 吋低音單體          |
| 相機     | 12 MP、140° 視野                             | 相同                                     |
| 麥克風   | 四個                                         | 相同                                     |
| 隱私     | 可切斷相機與麥克風連線的按鈕，以及夾式鏡頭蓋 | 相同                                     |
| 無線通訊 | Wi-Fi 與 Bluetooth                           | 相同                                     |
| 處理器   | Qualcomm Snapdragon 835 (MSM8998)            | 相同                                     |

Portal+ 採用固定底座，適合放在桌面或層架上，不適合壁掛。

<a id="what-to-expect"></a>

## 使用前須知

- **Android。** 兩款都執行 Android 9，高於 Panel Assistant 最低要求的 8.0。
- **感測器。** 擁有者回報有環境光感測器，但沒有動作感測器，因此別指望裝置會在偵測到動作時喚醒。
- **設定檔。** Panel Assistant 1.1 為兩款型號各提供一個設定檔，尚未經實機確認。擁有者回報兩款型號皆識別為 `aloha`，因此面板應用程式也會檢查硬體名稱：

| Android 回報的資訊                | 設定檔             |
| --------------------------------- | ------------------ |
| 硬體為 `ohana`                    | Portal（第 1 代）  |
| 裝置與硬體皆為 `aloha`            | Portal+（第 1 代） |
| 第 1 代 Portal 不符合上述任一條件 | Meta Portal 系列   |

<a id="firmware"></a>

## 韌體

各型號的韌體組建與下載連結：

- [Portal（第 1 代）](/zh-hant/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+（第 1 代）](/zh-hant/hardware/firmware/builds/meta-portal-plus-gen1/)

據社群研究報告，研究人員已在兩款搭載韌體 `1041515800015050` 的裝置上測試過 CVE-2026-43499 漏洞利用方法。Panel Assistant 不需要也不會使用此方法，且尚未測試過。請參閱[韌體組建、風險與來源](/zh-hant/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。

<a id="sources"></a>

## 資料來源

- [TechCrunch，2018 年 10 月](https://techcrunch.com/2018/10/08/facebook-portal/)
- [GearBrain 評測](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta：為 Android 應用程式設定 Portal](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
