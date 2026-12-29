---
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
title: Sonoff NSPanel Pro Gen2 86
description: Sonoff NSPanel Pro Gen2 86 的硬件资料。这款配有两个继电器的 NSPanel Pro 与 86P 使用相同的 Rockchip 平台和固件系列。
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3.95 英寸，480 × 480
support: 仅有设备所有者报告
root: 有，带 su 的 userdebug 构建（设备所有者报告）
webview_ships_with: '固件 4.10.0 上的版本为 131.0.6778.200（一位设备用户反馈）'
webview_can_reach: '使用 adb install 安装后的版本为 155.0.8059.39（一位设备用户反馈）'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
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

<a id="initial-debugging-access"></a>

## 首次启用调试访问

1. 在手机上的 eWeLink 应用中开启 **eWeLink 开发者模式**，不要在面板上操作。由于尚无 Gen2 USB 端口位置的记录，请按[固件 1.3.2 及更高版本的步骤](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)操作。
2. 这会启用 **TCP 5555 端口上的网络 ADB** 和 USB 调试。每次重启后，两者都会重新启用。
3. [通过网络安装](/zh-hans/install/installing-ha-paneld/#over-the-network)。

上述调试流程已通过检查国际版固件 `4.8.0` 至 `4.9.6` 确认，尚未经面板实测。仅有使用 `4.6.0` 和 `4.7.0` 的设备所有者报告已在实机上验证该调试流程。如果面板卡住，请参阅[恢复卡住的面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/)。

<a id="what-works"></a>

## 功能支持情况

- **安装：** 一位设备所有者报告，面板应用 1.0.5 之前的版本安装顺利，运行正常。也有设备所有者在两台面板上安装了 1.0.6。
- **继电器：** Panel Assistant 面板应用 1.0.5 及更高版本可识别 Gen2 并控制两个继电器的开关。它们显示为 `switch.<panel>_relay_1` 和 `_relay_2`。
- **Zigbee：** 面板应用无法在 Gen2 上控制 Zigbee。86P 上用于扩展 Zigbee 网络的 [Zigbee 路由器开关](/zh-hans/hardware/panels/sonoff/#zigbee-gateway)在 Gen2 上不可用。
- **接近感应（靠近时唤醒）：** 请使用面板应用 1.0.7 或更高版本，然后运行[引导式设置](/zh-hans/manage/adaptive-proximity/#guided-setup)。1.0.7 为 Gen2 配置文件添加了光传感器和接近传感器，还可重用已保存的兼容校准数据。
- **1.0.6 的接近感应：** 一位设备所有者的两台面板从第一代配置文件切换到 Gen2 配置文件后，均无法完成设置。这里的设备所有者报告均未涉及 1.0.7。

如果您的 Gen2 表现有所不同，请提交[问题报告或支持报告](https://github.com/panel-assistant/android/issues/new/choose)。

<a id="specifications"></a>

## 规格

这款面板以 NSPanel Pro Gen2 的名称销售，适配欧式 86 mm 墙盒，有黑色（NSPanel86PB-Relay）和白色（NSPanel86PW-Relay）两款。较早的 86P 运行 Android 8.1。

|          |                                                                                                                                         |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**，4 个最高 1.5 GHz 的 Cortex-A35 核心，Mali-G31（厂商标称）                                                        |
| 显示屏   | 3.95 英寸、**480×480 正方形屏幕**（厂商标称）                                                                                           |
| RAM      | 2 GB（厂商标称）                                                                                                                        |
| 存储     | 32 GB eMMC（厂商标称）                                                                                                                  |
| Android  | **11**（API 30），带 `su` 的 `userdebug` 构建，SELinux 为宽容模式（设备所有者报告）                                                     |
| 继电器   | **两个**，每路 5 A，总阻性负载 10 A（厂商标称）                                                                                         |
| 无线连接 | **Zigbee 3.0**（Silicon Labs EFR32**MG24**，[86P](/zh-hans/hardware/panels/sonoff/nspanel-pro-86p/) 使用 MG21）、双频 Wi-Fi、低功耗蓝牙 |
| 音频     | **麦克风**和**扬声器**（厂商标称）。一位设备所有者的两台设备的麦克风均通过了语音检测                                                    |
| 传感器   | 光传感器和接近传感器（厂商标称）                                                                                                        |
| 来源     | [Sonoff 产品页面](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)             |

<a id="reported-by-an-owner"></a>

## 设备所有者报告

fxsml 在 [android #227](https://github.com/panel-assistant/android/issues/227) 中报告了两台设备的以下情况。

|                                                                | Gen2 86（两台设备）                                                                           |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 固件                                                           | 一台为 `ns_relay_4.6.0`，另一台为 `ns_relay_4.7.0`                                            |
| 产品标识                                                       | `PX30_Android11`                                                                              |
| 光照和接近感应                                                 | `2-0048`：`ls_stk3acx` 和 `ps_stk3acx`（Sensortek）                                           |
| 触控                                                           | `1-002e`：`chsc_cap_touch`                                                                    |
| 接近信号                                                       | Android 传感器仅返回 0 或 1，`/sys/class/st_psensor/psensor_value` 中的原始值在一定范围内变化 |
| [System WebView](/zh-hans/hardware/guides/update-the-webview/) | 已安装 131.0.6778.200                                                                         |

两台设备的接近感应静止基线不同，因此只需关注相对于静止基线的变化。

另一位设备用户 pete1 [在 eWeLink 论坛上反馈](https://forum.ewelink.cc/t/209666)，固件 `4.10.0` 自带 WebView 131.0.6778.200。使用 `adb install` 将其替换为 155.0.8059.39 后，Home Assistant 应用不再崩溃。
