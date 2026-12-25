---
title: Smatek S6E
description: Smatek S6E 及 S6EPro-NZ、S6PE-NZ 變體的硬體資訊。
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 吋，480 × 480
support: 未測試
sold_as_note: Tuya Zigbee 閘道器和兩個有線繼電器
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11、交流電、乙太網路、RS485 和兩個繼電器
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 和乙太網路供電
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

目前尚無人確認能在這款面板上安裝 Panel Assistant，或用它控制繼電器的開關。

購買前，請先[確認是否為外觀相似的其他型號](/zh-hant/hardware/panels/tuya/t6e/)。`TPP01-Z` 面板（RK3308）執行 Linux，無法執行 Panel Assistant。S6EPro-NZ 和 S6PE-NZ 執行 Android 11，請略過該頁面的 Android 8.1 檢查。

[Smatek 列出的 S6E 規格](https://smatek.com/product/4-inch-smart-control-panel-s6e/)如下：

- 4 吋螢幕、Android 8.1、2 GB RAM 和 8 GB 儲存空間
- Tuya Zigbee 閘道器和兩個有線繼電器
- 兩個**麥克風**和一個 1 W **揚聲器**，語音功能尚未測試

<a id="related-models"></a>

## 相關型號

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/)：PX30、Android 11、市電供電、乙太網路、RS485 和兩個繼電器。
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/)：Android 11，透過乙太網路供電。

<a id="panel-assistant-profile"></a>

## Panel Assistant 設定檔

Panel Assistant 1.1 為 S6E 新增了 `smatek-t6e-s6e` 設定檔。此設定檔不會控制繼電器。

1.0 版可能會[將 `px30_evb` 面板誤判為 Sonoff 面板](/zh-hant/hardware/panels/tuya/t6e/#panel-assistant-profile)。如果面板的產品版本以 `s6_android_` 開頭，1.1 版仍會誤判。

<a id="owner-reports"></a>

## 擁有者回報

- 一位擁有者推測自己的面板採用 S6E 主機板，並[回報刷入韌體映像檔後看到了 `px30_evb` 和 `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)。
- 一位 S6E 擁有者[回報繼電器線路](https://github.com/seaky/nspanel_pro_tools_apk/issues/95)分別位於 `gpio114` 和 `gpio115`。
