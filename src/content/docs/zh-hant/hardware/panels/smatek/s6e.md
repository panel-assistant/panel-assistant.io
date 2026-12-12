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
    note: Android 11、市電、乙太網路、RS485 和兩個繼電器
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 和乙太網路供電
evidence: [documented]
---

Smatek 列出的 S6E 是一款 4 吋 Android 8.1 面板，配備 2 GB RAM、8 GB 儲存空間、Tuya Zigbee 閘道器和兩個有線繼電器。[Smatek S6E 產品頁面](https://smatek.com/product/4-inch-smart-control-panel-s6e/)。

<a id="related-models"></a>

## 相關型號

S6EPro-NZ 是採用 PX30 和 Android 11 的面板，使用市電，具備乙太網路、RS485 和兩個繼電器。[Smatek S6EPro-NZ 產品頁面](https://smatek.com/product/4-inch-android-panel-s6epro-nz/)。

Smatek 將搭載 Android 11 的 S6PE-NZ 列為適用於透過乙太網路供電的安裝環境。[Smatek S6PE-NZ 產品頁面](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/)。

<a id="owner-reports"></a>

## 擁有者回報

一位擁有者懷疑自己的面板採用 S6E 電路板，並回報在刷入韌體映像檔後，Android 識別字串為 `px30_evb` 和 `s6_android_1.0.2`。另一位 S6E 擁有者回報兩個繼電器接在 `gpio114` 和 `gpio115`。是否能安裝 Panel Assistant，以及能否用它控制繼電器，都尚未驗證。關於這些 Android 識別字串如何可能匹配到 Sonoff 設定檔，請參閱 [T6E 系列頁面](/zh-hant/hardware/panels/tuya/t6e/#panel-assistant-profile)。[刷入映像檔的回報](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)、[繼電器回報](https://github.com/seaky/nspanel_pro_tools_apk/issues/95)。
