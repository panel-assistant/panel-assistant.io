---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: Sonoff NSPanel Pro 86P
description: Sonoff NSPanel Pro 86P 硬件资料：搭载 Rockchip PX30、配备 480×480 正方形屏幕和内置 Zigbee 无线模块的面板。
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 英寸，480 × 480，仅竖屏
support: 完整支持
root: userdebug，无 adb 密码；关闭背光需要 su
webview_ships_with: '固件 1.5.0 和 3.5.1 自带 Chromium 107；4.0.12 自带 Chromium 131'
webview_can_reach: 'Chromium 138 — 已在开放的 userdebug 固件上验证可侧载；这是 Android 8/9 支持的最高主版本'
released: '2022-09 (est.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
---

<a id="turn-on-debugging"></a>

## 启用调试

如需连接电脑，请按照适用于当前固件的 [NSPanel Pro 调试步骤](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)操作。由于 USB 接口位于外壳内部，请先尝试通过网络连接。如果面板无法通过网络连接，请按 USB 连接步骤操作。

[NSPanel Pro 页面](/zh-hans/hardware/panels/sonoff/)还介绍了 WebView 更新、LED、传感器、Zigbee 和固件的特殊之处。

<a id="specifications"></a>

## 规格

|          |                                                                                                                                                                                  |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **PX30**                                                                                                                                                                |
| CPU      | 4× **Cortex-A35**，最高 **1.512 GHz**                                                                                                                                            |
| GPU      | **Mali-G31**                                                                                                                                                                     |
| 屏幕     | **480×480 正方形**（1:1），约 4 英寸，160 dpi（mdpi；物理像素密度约 170 ppi），60 Hz，**480×480 dp** 画布                                                                        |
| RAM      | **2 GB**（约 1960 MB 可用）                                                                                                                                                      |
| 存储     | eMMC；`/data` 约 3.5 GB                                                                                                                                                          |
| Android  | 8.1（API 27）                                                                                                                                                                    |
| ABI      | arm64-v8a                                                                                                                                                                        |
| 无线连接 | **Zigbee 3.0**（[Silicon Labs EFR32 协调器](/zh-hans/hardware/panels/sonoff/#zigbee-gateway)）、Wi-Fi、蓝牙。无 NFC、红外、以太网或蜂窝网络。                                    |
| 音频     | 内置**麦克风**和**扬声器**；麦克风可用于[语音助手](/zh-hans/manage/voice-assistant/)                                                                                             |
| 发布日期 | 原计划于 2022 年 9 月 20 日起发货（[CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)） |

在完整支持的面板中，NSPanel Pro 系列的性能属于入门级。参阅[性能比较](/zh-hans/hardware/#performance-comparison)。

<a id="check-which-model-you-have"></a>

## 确认面板型号

**86P** 是第一代 NSPanel Pro 的正方形型号，以欧式 86 mm 墙盒命名。[120P](/zh-hans/hardware/panels/sonoff/nspanel-pro-120p/) 是长竖屏型号。[NSPanel Pro Gen2 86](/zh-hans/hardware/panels/sonoff/nspanel-pro-gen2-86/) 也是正方形，但配有两个继电器，运行 Android 11。

- **通过软件区分 86P 和 120P：** 运行 `adb shell getprop ro.product.version`。86P 显示 `NSPanel86P_x.y.z`，部分固件显示 `s6_android_x.y.z`。请忽略 `ro.product.model` 和 `ro.product.device`，这两款面板的这两个属性均返回 `px30_evb`。
- **Sonoff 型号：** **NSPanel86PW** 为白色，**NSPanel86PB** 为暗灰色（[Sonoff 型号列表](https://sonoff.tech/en-us/pages/eu-data-act)）。
- **其他销售名称：** NSPanel Pro 86 和 NSPanel Pro Gen1。120P 也以 Gen1 的名称销售。
- **其他名称：** SN-RKPX30-NSP-01 和 nspanel-pro。86P 的商品信息有时会写成 NSPanel120P，请确认屏幕是否为正方形。

Tuya S6E 和 T6E 主板使用的是不同的硬件。一台疑似 S6E 的设备在更换固件后[也显示了 `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736)。

<a id="firmware"></a>

## 固件

索引收录了截至 **3.0.0** 的完整 ROM，以及 **4.0.12** 的完整 ROM。[固件页面](/zh-hans/hardware/firmware/nspanel-pro/)列出的其他版本为差分更新或仅更新应用的版本。

固件 **4.0.12** 恢复了 86P 的[接近传感器距离读数](/zh-hans/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct)。
