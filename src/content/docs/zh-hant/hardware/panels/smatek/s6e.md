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

一位使用者推測其面板採用 S6E 主機板，並報告在刷入韌體映像檔後看到了 Android 識別碼 `px30_evb` 和 `s6_android_1.0.2`。另一位 S6E 使用者報告兩路繼電器線路分別位於 `gpio114` 和 `gpio115`。繼電器控制和 Panel Assistant 安裝仍未驗證。參閱 [T6E 系列頁面](/zh-hant/hardware/panels/tuya/t6e/#panel-assistant-profile)，瞭解目前版本如何因共用 `px30_evb` 識別碼而選用 Sonoff 設定檔、Panel Assistant 1.1 計畫提供的 `smatek-t6e-s6e` 設定檔，以及關於外觀相同的非 Android RK3308 Linux `TPP01-Z` 型號的提醒。[刷入映像檔的報告](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)、[繼電器報告](https://github.com/seaky/nspanel_pro_tools_apk/issues/95)。
