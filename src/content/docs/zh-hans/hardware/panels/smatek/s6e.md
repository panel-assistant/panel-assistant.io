---
title: Smatek S6E
description: Smatek S6E 及 S6EPro-NZ、S6PE-NZ 变体的硬件规格。
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 英寸，480 × 480
support: 未测试
sold_as_note: Tuya Zigbee 网关及两个有线继电器
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11、交流电供电、以太网、RS485 及两个继电器
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11，支持以太网供电
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

尚无人确认能在这款面板上安装 Panel Assistant，或用它控制继电器的开关。

购买前，请[注意区分外观相似的型号](/zh-hans/hardware/panels/tuya/t6e/)。`TPP01-Z` 面板（RK3308）运行 Linux，无法运行 Panel Assistant。S6EPro-NZ 和 S6PE-NZ 运行 Android 11，无需按该页面的说明检查是否为 Android 8.1。

[Smatek 列出的 S6E 规格](https://smatek.com/product/4-inch-smart-control-panel-s6e/)如下：

- 4 英寸屏幕、Android 8.1、2 GB 内存和 8 GB 存储空间
- Tuya Zigbee 网关及两个有线继电器
- 两个**麦克风**和一个 1 W **扬声器**，语音功能尚未测试

<a id="related-models"></a>

## 相关型号

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/)：PX30、Android 11、市电供电、以太网、RS485 和两个继电器。
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/)：Android 11，以太网供电。

<a id="panel-assistant-profile"></a>

## Panel Assistant 配置文件

Panel Assistant 1.1 为 S6E 新增了 `smatek-t6e-s6e` 配置文件。此配置文件不控制继电器。

1.0 版可能会[将 `px30_evb` 面板误识别为 Sonoff](/zh-hans/hardware/panels/tuya/t6e/#panel-assistant-profile)。如果面板的产品版本号以 `s6_android_` 开头，1.1 版仍会出现这种误识别。

<a id="owner-reports"></a>

## 用户报告

- 一位用户推测其面板采用 S6E 主板，并报告在刷入固件镜像后[看到了 `px30_evb` 和 `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)。
- 一位 S6E 用户[报告两路继电器线路](https://github.com/seaky/nspanel_pro_tools_apk/issues/95)分别位于 `gpio114` 和 `gpio115`。
