---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: Sonoff NSPanel Pro 120P
description: Sonoff NSPanel Pro 120P 硬件资料：搭载Rockchip RK3326-S、配备 750×1334 竖屏和内置 Zigbee 无线模块的面板。
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4.7 英寸，750 × 1334，竖屏，也支持横屏
support: 完整支持
root: userdebug，无 adb 密码；关闭背光需要 su
webview_ships_with: '固件 4.0.12 自带 Chromium 129.0.6668.70；其他固件自带的版本尚未确认'
webview_can_reach: 'Chromium 138 — 已在开放的 userdebug 固件上验证可侧载；这是 Android 8/9 支持的最高主版本'
released: '2024-08 (est.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
---

**120P** 是 [Sonoff NSPanel Pro](/zh-hans/hardware/panels/sonoff/) 系列的长屏型号，以欧式 120 mm 墙盒命名。该型号已获完整支持。

[NSPanel Pro 页面](/zh-hans/hardware/panels/sonoff/)介绍了如何获取 root 权限、更新 WebView 以及使用 Zigbee。要在两种尺寸之间做选择，请[对比 120P 和方形的 86P](/zh-hans/hardware/panels/sonoff/#variants-86p-and-120p)。

<a id="turn-on-debugging"></a>

## 启用调试

要从电脑安装应用，请按照 [NSPanel Pro 的 adb 步骤](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)操作。先尝试通过网络连接。能否通过网络使用 adb（TCP 端口 5555）取决于已安装的固件。

:::caution
有一台 120P 通过 USB 端口供电后启动了出厂更新，导致应用和设置被清除。仅当无法通过网络访问且你已准备好重新设置面板时，才使用 USB。端口隐藏在外壳内。
:::

<a id="specification"></a>

## 规格

|          |                                                                                                                                                                 |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**（`ro.board.platform=rk3326`，设备树为 `rockchip,px30`）                                                                                   |
| CPU      | 4× **Cortex-A35**，最高 **1.512 GHz**（空闲时 408 MHz）                                                                                                         |
| GPU      | **Mali-G31**                                                                                                                                                    |
| 屏幕     | **750×1334** 竖屏，**240 dpi**（覆盖值 250）；也支持横屏；比 [86P](/zh-hans/hardware/panels/sonoff/nspanel-pro-86p/) 约窄 1 cm、长 1 cm                         |
| RAM      | **2 GB**（约 1960 MB 可用）                                                                                                                                     |
| 存储     | eMMC；`/data` 约 3.5 GB                                                                                                                                         |
| Android  | 8.1 (API 27)                                                                                                                                                    |
| ABI      | arm64-v8a                                                                                                                                                       |
| 无线连接 | **Zigbee 3.0**（Silicon Labs EFR32 协调器，参阅 [Zigbee 网关](/zh-hans/hardware/panels/sonoff/#zigbee-gateway)）、Wi-Fi、蓝牙。无 NFC、红外、以太网或蜂窝网络。 |
| 音频     | 内置**麦克风**和**扬声器**；麦克风可配合[语音助手](/zh-hans/manage/voice-assistant/)使用                                                                        |
| 发布日期 | 约 2024 年 8 月 14 日（估计，见 [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site)）                                |

在完整支持的面板中，NSPanel Pro 系列的性能属于**入门级**。请参阅[仪表盘的预期表现](/zh-hans/hardware/panels/sonoff/#performance-expectations)和[性能比较](/zh-hans/hardware/#performance-comparison)。

<a id="check-which-model-you-have"></a>

## 确认面板型号

运行 `adb shell getprop ro.product.version`。如果是 120P，返回值会以 `NSPanel120P_` 开头。请忽略 `ro.product.model` 和 `ro.product.device`，因为 86P 的这两项也都返回 `px30_evb`。

<a id="firmware-differences"></a>

## 固件差异

- **接近感应：** 在 4.x 固件上仅报告远或近。参阅[传感器](/zh-hans/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct)。
- **完整 ROM：** [固件页面](/zh-hans/hardware/firmware/nspanel-pro/)仅列出 **4.0.12** 的完整 ROM。该页面上的其他版本均为部分更新（差分更新）或仅更新应用。

<a id="also-sold-as"></a>

## 其他销售名称

NSPanel Pro 120、NSPanel Pro 120P、NSPanel120P、NSPanel Pro Gen1、SN_3326S、nspanel-pro-ver120。86P 也以 Gen1 的名称销售。[NSPanel Pro Gen2](/zh-hans/hardware/panels/sonoff/nspanel-pro-gen2-86/) 以及 Tuya S6E 和 T6E 主板是不同的硬件。
