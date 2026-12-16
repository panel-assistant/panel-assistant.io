---
title: Tuya T6E
description: 4 吋 Android T6E 的硬體資訊、零售變體與 Panel Assistant 設定檔的限制。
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
---

Android 版 T6E 是一款 4 吋、480 × 480 的嵌牆式面板。Smatek 列出的規格包括 Rockchip PX30、Android 8.1、1 GB RAM、8 GB 儲存空間、2.4 GHz Wi-Fi、BLE 和 Tuya Zigbee 閘道器。[Smatek S6E](/zh-hant/hardware/panels/smatek/s6e/) 採用相關設計，具備兩個有線繼電器。[Tuya 面板比較](https://pages.tuya.com/iot/Touch-Control-Panel)、[Smatek T6E 產品頁面](https://smatek.com/product/4-inch-smart-control-panel-t6e/)。

<a id="also-sold-as"></a>

## 其他販售名稱

- Zemismart 列出 4 吋歐規 T6E，有 Tuya 和 Alexa 版本。[Zemismart T6E 商品頁面](https://www.zemismart.com/products/t6e)。
- 一份 Avatto T6E 手冊列出的規格為 PX30 與 Android 8.1。Avatto 也以 T6E 名稱銷售名為 Smart Control Panel S、採用 Linux/RK3308B-S 的版本。請查核該商品頁面所列的作業系統與處理器。[Android T6E 手冊（PDF）](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf)、[Linux T6E 產品頁面](https://avattoeg.com/product/smart-control-panel-s/)。
- 有零售商以 T6E 名稱販售 MOES 4 吋 Android 面板。[MOES T6E 零售頁面](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548)。

:::caution[留意外觀相同的非 Android RK3308 Linux 面板（TPP01-Z）]
一些零售商在同一商品頁面銷售外觀完全相同的 4 英吋 Tuya 面板，其中使用 Rockchip RK3308 的版本配有 256 MB 記憶體、256 MB SPI NAND 和 Linux 5.10，通常標為 `TPP01-Z` 或 Smatek `P6EL` Linux。這些 Linux 裝置無法執行 Android 應用或 Panel Assistant。僅搭載 Android 8.1 和 Rockchip PX30 的型號（`T6E`、`S6E`，以及 Sznaner `86M`、`FX` 和 `F7`，配有 1–2 GB 記憶體與 8 GB eMMC）相容。
:::

<a id="panel-assistant-profile"></a>

## Panel Assistant 設定檔

在目前僅憑共用 Android 識別碼匹配 Sonoff NSPanel Pro 設定檔的版本中，如果型號或裝置名稱包含 `px30` 或 `rk3326`，或產品版本以 `s6_android_` 開頭，T6E 或 S6E 就可能採用 Sonoff 的名稱和設定。Sonoff 設定檔預期裝置具有 Sonoff Zigbee 閘道器目錄，且系統原生導覽列已隱藏。它能識別 eWeLink 啟動器套件，但沒有 S6E 的繼電器映射。Panel Assistant 1.1 計畫提供專用的實驗性 `smatek-t6e-s6e`（Smatek T6E/S6E）和 `sznaner-px30`（Sznaner 86M 4 英吋、FX 6.8 英吋、F7 7 英吋）設定檔，在執行時區分共用 `px30_evb` 識別碼的裝置，尚未經實機驗證。[疑似 S6E 主機板的刷入映像檔報告](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)、[T6E 使用者討論](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201)。

對兩個系列的韌體分析表明，它們執行 Android 8.1（API 27，`arm64-v8a` 和 `armeabi-v7a`），僅支援 `com.android.webview`（最高 Chromium 138），並且有 `ISRG Root X1`，沒有 `ISRG Root X2`。在 API 27 面板上使用現代 Home Assistant 儀錶盤，需要升級 `com.android.webview`（最高 Chromium 138）或使用內建繪製引擎。採用 HTTPS 時需要使用憑證鏈可追溯至 X1 的憑證。S6E 韌體和持有者報告顯示，Zigbee 無線模塊接在 `/dev/ttyS5`（須先停止 `/oem/ember-host/bin/*` 與 `ty_launcher`），部分裝置有接在 `twi.1` 的 CHT8305 溫濕度感測器和接在 `gpio114`、`gpio115` 的繼電器線路。Sznaner `86M` / `FX` / `F7` 映像檔提供 `/proc/vendor/relay_{first..forth}` 繼電器介面以及 `/dev/ttyS3` 上的 Zigbee。尚未在這些變體的實機上驗證 Panel Assistant 安裝、繼電器或無線模塊控制。[Zigbee 序列埠報告](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147)、[閘道器目錄報告](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301)、[S6E 繼電器報告](https://github.com/seaky/nspanel_pro_tools_apk/issues/95)、[T6E 韌體比較](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918)。
