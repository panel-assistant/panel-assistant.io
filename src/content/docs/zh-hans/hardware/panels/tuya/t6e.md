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
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Android 版 T6E 是一款 4 英寸嵌墙式面板，分辨率为 480 × 480。Smatek 的规格包括 Rockchip PX30、Android 8.1、1 GB 内存、8 GB 存储、2.4 GHz Wi-Fi、BLE 和 Tuya Zigbee 网关。[Smatek S6E](/zh-hans/hardware/panels/smatek/s6e/) 采用相关设计，配有两个有线继电器。[Tuya 面板对比](https://pages.tuya.com/iot/Touch-Control-Panel)、[Smatek T6E 产品页面](https://smatek.com/product/4-inch-smart-control-panel-t6e/)。

## 其他销售版本

- Zemismart 的商品页面列出了 4 英寸欧版 T6E 的 Tuya 和 Alexa 两个版本。[Zemismart T6E 商品页面](https://www.zemismart.com/products/t6e)。
- 其中一款 Avatto T6E 的说明书列出了 PX30 和 Android 8.1。Avatto 也用 T6E 指代一款名为 Smart Control Panel S 的 Linux 版本，该版本使用 RK3308B-S。请以具体商品页面列出的操作系统和处理器为准。[Android 版 T6E 说明书（PDF）](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf)、[Linux 版 T6E 产品页面](https://avattoeg.com/product/smart-control-panel-s/)。
- 有零售商将一款 4 英寸 MOES Android 面板标为 T6E。[MOES T6E 零售页面](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548)。

:::caution[留意外观相同的非 Android RK3308 Linux 面板（TPP01-Z）]
一些零售商在同一商品页面销售外观完全相同的 4 英寸 Tuya 面板，其中使用 Rockchip RK3308 的版本配有 256 MB 内存、256 MB SPI NAND 和 Linux 5.10，通常标为 `TPP01-Z` 或 Smatek `P6EL` Linux。这些 Linux 设备无法运行 Android 应用或 Panel Assistant。仅搭载 Android 8.1 和 Rockchip PX30 的型号（`T6E`、`S6E`，以及 Sznaner `86M`、`FX` 和 `F7`，配有 1–2 GB 内存与 8 GB eMMC）兼容。
:::

## Panel Assistant 配置文件

在当前仅凭共用 Android 标识符匹配 Sonoff NSPanel Pro 配置文件的版本中，如果型号或设备名称包含 `px30` 或 `rk3326`，或产品版本以 `s6_android_` 开头，T6E 或 S6E 就可能采用 Sonoff 的名称和设置。Sonoff 配置文件预期设备具有 Sonoff Zigbee 网关目录，且系统原生导航栏已隐藏。它能识别 eWeLink 启动器软件包，但没有 S6E 的继电器映射。Panel Assistant 1.1 计划提供专用的实验性 `smatek-t6e-s6e`（Smatek T6E/S6E）和 `sznaner-px30`（Sznaner 86M 4 英寸、FX 6.8 英寸、F7 7 英寸）配置文件，在运行时区分共用 `px30_evb` 标识符的设备，尚未经实机验证。[疑似 S6E 主板的刷入镜像报告](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)、[T6E 用户讨论](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201)。

对两个系列的固件分析表明，它们运行 Android 8.1（API 27，`arm64-v8a` 和 `armeabi-v7a`），仅支持 `com.android.webview`（最高 Chromium 138），并且有 `ISRG Root X1`，没有 `ISRG Root X2`。在 API 27 面板上使用现代 Home Assistant 仪表盘，需要升级 `com.android.webview`（最高 Chromium 138）或使用内置渲染器。采用 HTTPS 时需要使用证书链可追溯至 X1 的证书。S6E 固件和机主报告显示，Zigbee 无线模块接在 `/dev/ttyS5`（须先停止 `/oem/ember-host/bin/*` 与 `ty_launcher`），部分设备有接在 `twi.1` 的 CHT8305 温湿度传感器和接在 `gpio114`、`gpio115` 的继电器线路。Sznaner `86M` / `FX` / `F7` 镜像提供 `/proc/vendor/relay_{first..forth}` 继电器接口以及 `/dev/ttyS3` 上的 Zigbee。尚未在这些变体的实机上验证 Panel Assistant 安装、继电器或无线模块控制。[Zigbee 串口报告](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147)、[网关目录报告](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301)、[S6E 继电器报告](https://github.com/seaky/nspanel_pro_tools_apk/issues/95)、[T6E 固件比较](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918)。
