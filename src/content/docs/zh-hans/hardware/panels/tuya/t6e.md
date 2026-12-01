---
title: Tuya T6E
description: '4 英寸 Android T6E 的硬件规格、零售版本及 Panel Assistant 配置文件的限制。'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as:
  - brand: Smatek
    name: T6E
    note: 'Android 8.1，支持 Tuya Zigbee'
  - brand: Zemismart
    name: T6E
    note: '4 英寸欧版面板'
  - brand: Avatto
    name: T6E
    note: '搭载 PX30 的 Android 版'
  - brand: MOES
    name: T6E
    note: '4 英寸 Android 版本'
evidence: [documented]
sourceCommit: 1eade83613e2dddb8cd4b94f16689f0b8a18b9be
---

Android 版 T6E 是一款 4 英寸嵌墙式面板，分辨率为 480 × 480。Smatek 的规格包括 Rockchip PX30、Android 8.1、1 GB 内存、8 GB 存储、2.4 GHz Wi-Fi、BLE 和 Tuya Zigbee 网关。[Smatek S6E](/zh-hans/hardware/panels/smatek/s6e/) 采用相关设计，配有两个有线继电器。[Tuya 面板对比](https://pages.tuya.com/iot/Touch-Control-Panel)、[Smatek T6E 产品页面](https://smatek.com/product/4-inch-smart-control-panel-t6e/)。

## 其他销售版本

- Zemismart 的商品页面列出了 4 英寸欧版 T6E 的 Tuya 和 Alexa 两个版本。[Zemismart T6E 商品页面](https://www.zemismart.com/products/t6e)。
- 其中一款 Avatto T6E 的说明书列出了 PX30 和 Android 8.1。Avatto 也用 T6E 指代一款名为 Smart Control Panel S 的 Linux 版本，该版本使用 RK3308B-S。请以具体商品页面列出的操作系统和处理器为准。[Android 版 T6E 说明书（PDF）](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf)、[Linux 版 T6E 产品页面](https://avattoeg.com/product/smart-control-panel-s/)。
- 有零售商将一款 4 英寸 MOES Android 面板标为 T6E。[MOES T6E 零售页面](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548)。

## Panel Assistant 配置文件

有些版本仅凭共用的 Android 标识符匹配 Sonoff NSPanel Pro 配置文件。在这些版本中，如果型号名称或设备名称包含 `px30` 或 `rk3326`，或产品版本以 `s6_android_` 开头，T6E 或 S6E 就可能采用 Sonoff 的名称和设置。Sonoff 配置文件预期设备具有 Sonoff Zigbee 网关目录，且系统原生导航栏已隐藏。该配置文件能识别 eWeLink 启动器软件包，但没有 S6E 的继电器映射。[疑似 S6E 主板的刷入镜像报告](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)、[T6E 用户讨论](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201)。

S6E 用户报告提到 `ttyS5` 上的 Zigbee 无线模块、一次需要创建 Sonoff 网关目录的测试，以及 `gpio114` 和 `gpio115` 上的继电器线路。Tools 的维护者还发现，T6E 和 Sonoff 86P 的系统组件相似，但处理非系统应用发出的广播的方式不同。这些变体的 Panel Assistant 安装、无线模块控制和继电器控制仍未验证。[Zigbee 串口报告](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147)、[网关目录报告](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301)、[S6E 继电器报告](https://github.com/seaky/nspanel_pro_tools_apk/issues/95)、[T6E 固件比较](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918)。
