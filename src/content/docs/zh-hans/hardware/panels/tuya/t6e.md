---
title: Tuya T6E
description: '4 英寸 Android T6E 的硬件规格、零售版本及 Panel Assistant 配置文件的限制。'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 英寸，480 × 480
support: 未测试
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
    note: '4 英寸 Android 版'
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

购买前，请确认商品页面标明了 **Rockchip PX30** 和 **Android 8.1**。Panel Assistant 尚未在任何 T6E 上通过验证。

有些 4 英寸 Tuya 面板外观完全相同，但运行 Linux，无法运行 Panel Assistant。零售商会在同一商品页面销售这两种版本。Linux 版通常标为 `TPP01-Z` 或 Smatek `P6EL`，搭载 Rockchip RK3308，配有 256 MB 内存。

<a id="hardware"></a>

## 硬件

以下是 Smatek 列出的硬件配置，其他品牌可能有所不同。

- 4 英寸嵌墙式屏幕，分辨率为 480 × 480
- 1 GB 内存和 8 GB 存储空间
- 2.4 GHz Wi-Fi、低功耗蓝牙（BLE）和 Tuya Zigbee 网关
- 两个**麦克风**和一个 1 W **扬声器**，语音功能尚未测试

来源：[Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/)、[Tuya](https://pages.tuya.com/iot/Touch-Control-Panel)。

<a id="also-sold-as"></a>

## 其他销售版本

- [Zemismart](https://www.zemismart.com/products/t6e)：4 英寸欧版面板，有 Tuya 版和 Alexa 版。
- Avatto：一款 T6E 搭载 [PX30 和 Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf)。另一款 T6E 名为 [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/)，搭载 RK3308B-S，运行 Linux。
- MOES：据[零售商商品页面](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548)介绍，有一款 4 英寸 Android 版 T6E。

<a id="panel-assistant-profile"></a>

## Panel Assistant 配置文件

请使用 Panel Assistant 1.1 或更高版本。它能识别这些面板，并应用以下两个实验性配置文件之一。两者均未经实机验证：

- `smatek-t6e-s6e`：Smatek T6E 和相关型号 [S6E](/zh-hans/hardware/panels/smatek/s6e/)
- `sznaner-px30`：Sznaner 86M 4 英寸、FX 6.8 英寸和 F7 7 英寸

这两个配置文件都无法控制继电器或 Zigbee 无线模块。

**配置文件匹配错误：** 1.1 之前的版本可能会给 T6E 或 S6E 套用 Sonoff NSPanel Pro 的名称和设置。如果产品版本以 `s6_android_` 开头，或已安装 eWeLink 软件，1.1 版仍会出现此问题。相关报告：[更换过固件的面板，可能是 S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)、[T6E 用户报告](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201)。

**WebView：** 当前的 Home Assistant 仪表盘需要比面板预装版本更新的 `com.android.webview`。该面板最高支持 Chromium 138。尚未确认能否在此面板上[更新 WebView](/zh-hans/hardware/guides/update-the-webview/)。

**HTTPS：** 由于固件缺少 `ISRG Root X2`，Let's Encrypt 证书的证书链必须可追溯至 `ISRG Root X1`。[修复证书错误](/zh-hans/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors)。

<a id="reported-wiring"></a>

## 已报告的接线情况

| 部件            | S6E                             | Sznaner 86M、FX 和 F7               |
| --------------- | ------------------------------- | ----------------------------------- |
| Zigbee 无线模块 | `/dev/ttyS5`                    | `/dev/ttyS3`                        |
| 继电器          | `gpio114` 和 `gpio115`（可选）  | `/proc/vendor/relay_{first..forth}` |
| 温湿度传感器    | 接在 `twi.1` 的 CHT8305（可选） | 无记录                              |

在 S6E 上，必须先停止 `/oem/ember-host/bin/*` 和 `ty_launcher`，其他软件才能使用 Zigbee 无线模块。

资料来自固件分析和机主报告：[Zigbee 串口](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147)、[网关目录](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301)、[S6E 继电器](https://github.com/seaky/nspanel_pro_tools_apk/issues/95)、[T6E 固件比较](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918)。
