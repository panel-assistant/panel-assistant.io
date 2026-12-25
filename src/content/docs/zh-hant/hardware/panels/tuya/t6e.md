---
title: Tuya T6E
description: 4 吋 Android T6E 的硬體資訊、零售版本與 Panel Assistant 設定檔的限制。
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 吋，480 × 480
support: 未測試
sold_as:
  - brand: Smatek
    name: T6E
    note: Android 8.1，支援 Tuya Zigbee
  - brand: Zemismart
    name: T6E
    note: 4 吋歐規面板
  - brand: Avatto
    name: T6E
    note: PX30 Android 版
  - brand: MOES
    name: T6E
    note: 4 吋 Android 版
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

購買前，請確認商品頁面標示 **Rockchip PX30** 和 **Android 8.1**。Panel Assistant 尚未在任何 T6E 上通過驗證。

部分 4 吋 Tuya 面板外觀完全相同，卻搭載 Linux，無法執行 Panel Assistant。零售商會在同一商品頁面販售這兩種版本。Linux 版通常標為 `TPP01-Z` 或 Smatek `P6EL`，配備 Rockchip RK3308 和 256 MB RAM。

<a id="hardware"></a>

## 硬體

以下是 Smatek 列出的硬體規格，其他品牌可能有所不同。

- 4 吋、480 × 480 嵌牆式螢幕
- 1 GB RAM 和 8 GB 儲存空間
- 2.4 GHz Wi-Fi、低功耗藍牙（BLE）和 Tuya Zigbee 閘道器
- 兩支**麥克風**和一個 1 W **喇叭**，語音功能尚未測試

資料來源：[Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/)、[Tuya](https://pages.tuya.com/iot/Touch-Control-Panel)。

<a id="also-sold-as"></a>

## 其他販售名稱

- [Zemismart](https://www.zemismart.com/products/t6e)：4 吋歐規面板，有 Tuya 和 Alexa 兩種版本。
- Avatto：一款 T6E 採用 [PX30 和 Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf)。另一款 T6E [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/) 則採用 RK3308B-S，執行 Linux。
- MOES：據[零售商商品頁面](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548)所列，為 4 吋 Android 版 T6E。

<a id="panel-assistant-profile"></a>

## Panel Assistant 設定檔

請使用 Panel Assistant 1.1 或更新版本。它會辨識這些面板，並套用以下兩個實驗性設定檔之一。兩者都尚未經實機驗證：

- `smatek-t6e-s6e`：Smatek T6E 和相關機型 [S6E](/zh-hant/hardware/panels/smatek/s6e/)
- `sznaner-px30`：Sznaner 86M 4 吋、FX 6.8 吋和 F7 7 吋

這兩個設定檔都不會控制繼電器或 Zigbee 無線模組。

**設定檔錯誤：** 1.1 之前的版本可能會將 Sonoff NSPanel Pro 的名稱和設定套用到 T6E 或 S6E。如果產品版本以 `s6_android_` 開頭，或已安裝 eWeLink 軟體，1.1 版仍會發生這個問題。相關回報：[更換過韌體的面板，可能是 S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)、[T6E 使用者](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201)。

**WebView：** 目前的 Home Assistant 儀表板需要比面板出廠版本更新的 `com.android.webview`。面板最高支援 Chromium 138。尚未確認能否在這款面板上[更新 WebView](/zh-hant/hardware/guides/update-the-webview/)。

**HTTPS：** 由於韌體缺少 `ISRG Root X2`，Let's Encrypt 憑證的憑證鏈必須可追溯至 `ISRG Root X1`。[修正憑證錯誤](/zh-hant/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors)。

<a id="reported-wiring"></a>

## 回報的接線方式

| 元件            | S6E                             | Sznaner 86M、FX 和 F7               |
| --------------- | ------------------------------- | ----------------------------------- |
| Zigbee 無線模組 | `/dev/ttyS5`                    | `/dev/ttyS3`                        |
| 繼電器          | `gpio114` 和 `gpio115`（選配）  | `/proc/vendor/relay_{first..forth}` |
| 溫濕度感測器    | 接在 `twi.1` 的 CHT8305（選配） | 無紀錄                              |

在 S6E 上，必須先停止 `/oem/ember-host/bin/*` 和 `ty_launcher`，其他軟體才能使用 Zigbee 無線模組。

資料來自韌體分析與使用者回報：[Zigbee 序列埠](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147)、[閘道器目錄](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301)、[S6E 繼電器](https://github.com/seaky/nspanel_pro_tools_apk/issues/95)、[T6E 韌體比較](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918)。
