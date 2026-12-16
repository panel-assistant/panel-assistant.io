---
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
title: Sonoff NSPanel Pro Gen2 86
description: Sonoff NSPanel Pro Gen2 86 的硬件资料。这款配有两个继电器的 NSPanel Pro 与 86P 使用同一瑞芯微平台和固件版本系列。
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3.95 英寸，480 × 480
support: 仅有设备所有者报告
root: 有，带 su 的 userdebug 构建（设备所有者报告）
webview_ships_with: '两台设备安装的是 131.0.6778.200，尚未确认是否为出厂版本'
webview_can_reach: '本型号尚未确认'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86（双继电器）
    firmware:
      build: ns_relay_4.6.0 和 ns_relay_4.7.0（两台设备），产品标识 PX30_Android11，userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: 报告涵盖硬件与接近感应，未描述仪表盘。
      - behavior: proximity
        outcome: fails
        notes: 使用第一代 NSPanel Pro 配置文件时，Android 传感器以二值方式正常工作。升级到 1.0.6 后，两台设备均切换到 Gen2 配置文件，已保存的校准不再适用，也无法完成引导式设置。/sys/class/st_psensor/psensor_value 中的原始值会随距离变化。
    limitations:
      - Sonoff 自带的面板应用启动时会移除 Panel Assistant 的无障碍服务，因此设备所有者一直将 Sonoff 应用停用。
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
---

:::note
**作为新品销售，沿用同一硬件平台。** Gen2 86 是 [NSPanel Pro 系列](/zh-hans/hardware/panels/sonoff/)的双继电器型号。它与 [86P](/zh-hans/hardware/panels/sonoff/nspanel-pro-86p/) 使用同一固件版本系列，但运行的是 Android 11，而非 8.1。从面板应用 1.0.5 起，它使用专用的 NSPanel Pro Gen2 配置文件，该文件可识别 Gen2 的 `PX30_Android11` 产品标识并控制两个继电器。设备所有者 fxsml 在两台 Gen2 设备上安装了 Panel Assistant 1.0.6，并报告了下文所列情况，感谢 fxsml 的反馈。如果您的 Gen2 有所不同，欢迎提交[问题报告或支持报告](https://github.com/panel-assistant/android/issues/new/choose)。
:::

Sonoff 将 NSPanel Pro Gen2 86 作为适配欧式 86 mm 墙盒的新面板销售，有黑色（NSPanel86PB-Relay）和白色（NSPanel86PW-Relay）两款。和 86P 相比，基础平台相同，硬件改动包括两个继电器、更新的 Zigbee 无线模块及瑞芯微芯片的 RK3326-S 变体。有关 root、WebView 更新及 Zigbee 网关等共用资料，请先参阅[系列页面](/zh-hans/hardware/panels/sonoff/)。如果您发现 Gen2 存在差异，欢迎反馈。

## 首次启用调试访问

经检查的国际版固件（`4.8.0` 至 `4.9.6`）使用与[运行 4.x 固件的初代 86P 和 120P](/zh-hans/hardware/panels/sonoff/#获取-adb-和-root-访问权限)相同的 eWeLink 开发者模式启用流程。开启开发者模式会启用 **TCP 5555 端口上的网络 ADB** 和 USB 调试，将此开关的状态保存到 Rockchip 的 `vendor_storage`，并在每次重启时重新应用。

实机证据仍来自使用 `4.6.0` 和 `4.7.0` 的机主报告。`4.8.0` 至 `4.9.6` 的行为已通过检查固件验证，尚未经台架实测。面板卡住时，请参阅[恢复卡住的面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/)。

<a id="also-sold-as"></a>

## 其他销售名称

NSPanel Pro Gen2、NSPanel86PB-Relay、NSPanel86PW-Relay、NSPanel Pro Gen2 双通道继电器智能家居控制面板（86 型）。

|          |                                                                                                                             |
| -------- | --------------------------------------------------------------------------------------------------------------------------- |
| SoC      | 瑞芯微 **RK3326-S**，4 个最高 1.5 GHz 的 Cortex-A35 核心，Mali-G31（厂商标称）                                              |
| 显示屏   | 3.95 英寸、**480×480 正方形屏幕**（厂商标称）                                                                               |
| RAM      | 2 GB（厂商标称）                                                                                                            |
| 存储     | 32 GB eMMC（厂商标称）                                                                                                      |
| Android  | **11**（API 30），带 `su` 的 `userdebug` 构建，SELinux 为宽容模式（设备所有者报告）                                         |
| 继电器   | **两个**，每路 5 A，总阻性负载 10 A（厂商标称）。从面板应用 1.0.5 起，由 Gen2 配置文件控制                                  |
| 无线连接 | **Zigbee 3.0**（Silicon Labs EFR32**MG24**，86P 使用 MG21）、双频 Wi-Fi、低功耗蓝牙                                         |
| 传感器   | 光传感器、接近传感器、扬声器和麦克风（厂商标称）                                                                            |
| 来源     | [Sonoff 产品页面](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type) |

<a id="reported-by-an-owner"></a>

## 设备所有者报告

fxsml 在 [android #227](https://github.com/panel-assistant/android/issues/227) 中报告了两台带继电器的 Gen2 86 设备的情况。两台设备分别运行固件 `ns_relay_4.6.0` 和 `ns_relay_4.7.0`。下述情况在两台设备上相同，与[初代 NSPanel Pro](/zh-hans/hardware/panels/sonoff/)有多处差异。

|                | Gen2 86（两台设备）                                                                           |
| -------------- | --------------------------------------------------------------------------------------------- |
| 固件           | `ns_relay_4.6.0` 和 `ns_relay_4.7.0`                                                          |
| Android        | 11（API 30），`userdebug`，可使用 `su`，SELinux 为宽容模式                                    |
| 产品标识       | `PX30_Android11`                                                                              |
| 光照和接近感应 | `2-0048`，`ls_stk3acx` 和 `ps_stk3acx`（Sensortek）。初代面板使用 `2-0046` `stk3a5x`          |
| 触控           | `1-002e`，`chsc_cap_touch`                                                                    |
| 接近信号       | Android 传感器仅返回 0 或 1，`/sys/class/st_psensor/psensor_value` 中的原始值在一定范围内变化 |
| 系统 WebView   | 已安装 131.0.6778.200，尚未确认是出厂版本还是更新后的版本                                     |

与初代面板一样，两台设备的接近感应基线不同，因此只需关注相对于静止基线的变化。在运行 4.7.0 的设备上，无人站在面板前时原始值约为 5,780，有人站在正常操作距离时约为 7,950，手离面板约 10 cm 时为 28,000 至 36,000。

在 1.0.6 版本中，两台设备从第一代 NSPanel Pro 配置文件切换至 Gen2 配置文件后，均无法完成接近感应的引导式设置。面板应用 1.0.7 随附 Gen2 配置文件的 1.0.2 修订版，其中声明了麦克风、光传感器和接近传感器。应用还可以重用在旧配置文件下为同一传感器保存的兼容接近校准数据。这份关于两台设备的报告早于上述改动。

<a id="what-carries-over-from-the-86p"></a>

## 与 86P 共用的部分

Sonoff 为 Gen2 和初代面板提供同一固件版本系列，4.7.0 同时适用于两者。<span lang="en">Before panel app 1.0.5 the panel app's NSPanel Pro profile matched on the RK3326 board name, so installation, the dashboard, screen control and the shared NSPanel Pro behaviour work as on the 86P, and an owner has confirmed this on a Gen2.</span> 从 1.0.5 起，Gen2 使用专用配置文件，增加了对继电器的控制。Android 版本、传感器芯片和触控控制器与 86P 不同，具体见上表。
