---
title: Smatek S6E
description: 'Smatek S6E 及 S6EPro-NZ、S6PE-NZ 变体的硬件规格。'
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as_note: 'Tuya Zigbee 网关及两个有线继电器'
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: 'Android 11、交流电供电、以太网、RS485 及两个继电器'
  - brand: Smatek
    name: S6PE-NZ
    note: 'Android 11，支持以太网供电'
evidence: [documented]
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Smatek 的资料显示，S6E 是一款 4 英寸 Android 8.1 面板，配备 2 GB 内存、8 GB 存储、Tuya Zigbee 网关及两个有线继电器。[Smatek S6E 产品页面](https://smatek.com/product/4-inch-smart-control-panel-s6e/)。

## 相关型号

S6EPro-NZ 是一款采用 PX30 的面板，运行 Android 11，使用市电供电，并配备以太网、RS485 和两个继电器。[Smatek S6EPro-NZ 产品页面](https://smatek.com/product/4-inch-android-panel-s6epro-nz/)。

Smatek 的产品资料显示，运行 Android 11 的 S6PE-NZ 适用于以太网供电的安装环境。[Smatek S6PE-NZ 产品页面](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/)。

## 用户报告

一位用户推测其面板采用 S6E 主板，并报告在刷入固件镜像后看到了 Android 标识符 `px30_evb` 和 `s6_android_1.0.2`。另一位 S6E 用户报告两路继电器线路分别位于 `gpio114` 和 `gpio115`。继电器控制和 Panel Assistant 安装仍未验证。参阅 [T6E 系列页面](/zh-hans/hardware/panels/tuya/t6e/#panel-assistant-%E9%85%8D%E7%BD%AE%E6%96%87%E4%BB%B6)，了解当前版本如何因共用 `px30_evb` 标识符而选用 Sonoff 配置文件、Panel Assistant 1.1 计划提供的 `smatek-t6e-s6e` 配置文件，以及关于外观相同的非 Android RK3308 Linux `TPP01-Z` 型号的提醒。[刷入镜像的报告](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)、[继电器报告](https://github.com/seaky/nspanel_pro_tools_apk/issues/95)。
