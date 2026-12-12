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

<a id="panel-assistant-profile"></a>

## Panel Assistant 設定檔

在僅憑共用 Android 識別字串就匹配 Sonoff NSPanel Pro 設定檔的版本中，如果型號或裝置名稱含有 `px30` 或 `rk3326`，或產品版本以 `s6_android_` 開頭，T6E 或 S6E 可能會套用 Sonoff 的名稱與設定。Sonoff 設定檔預期有 Sonoff Zigbee 閘道器目錄，且原生導覽列已隱藏。它能辨識 eWeLink 啟動器套件，並未對應 S6E 繼電器。[疑似 S6E 電路板刷入映像檔的回報](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)、[T6E 擁有者討論](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201)。

S6E 擁有者曾回報 Zigbee 無線模組接在 `ttyS5`、有一項測試需要建立 Sonoff 閘道器目錄，以及兩個繼電器接在 `gpio114` 和 `gpio115`。Tools 維護者還觀察到，T6E 和 Sonoff 86P 的系統元件相近，卻以不同方式處理非系統應用程式發送的廣播。這些變體尚未驗證能否安裝 Panel Assistant，也未驗證能否控制無線模組與繼電器。[Zigbee 序列埠回報](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147)、[閘道器目錄回報](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301)、[S6E 繼電器回報](https://github.com/seaky/nspanel_pro_tools_apk/issues/95)、[T6E 韌體比較](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918)。
