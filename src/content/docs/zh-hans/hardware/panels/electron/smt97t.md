---
sourceCommit: 53c8966159b3e9eee8eec90c6d78d71c64701e29
title: SMT97T
description: Electron SMT97T 硬件资料。这款 9.7 英寸墙面板采用瑞芯微 rk3566，配有两个继电器和一个可由应用直接控制的 RGB LED，可通过 ZX-SMT97 构建字符串识别。
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9.7 英寸
support: 仅有机主报告
root: 尚未确认
webview_ships_with: '尚未确认'
webview_can_reach: '尚未确认'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
---

:::note
本页和面板应用的 `zx-smt97` 配置文件均来自[一位机主提供的硬件报告](https://github.com/panel-assistant/ha-integration/issues/37)。此配置文件随面板应用 1.0.5 提供。继电器支持基于机主对厂商继电器接口的描述，目前还没有在运行 Panel Assistant 的面板上得到验证。
:::

SMT97T 是 **Electron**（ELC）推出的 9.7 英寸 Android 13 墙面板。它报告的型号和设备标识与 [SMT156](/zh-hans/hardware/panels/electron/smt156/) 完全相同，均为 `rk3566_t`。因此，面板应用根据固件构建字符串 `ro.build.display.id` 区分这两款面板，SMT97T 的该字符串以 `ZX-SMT97` 开头。

## 首次启用调试访问

**尚未确认能否在不使用电脑的情况下通过 TCP 端口 5555 连接网络 ADB。** 机主报告未说明如何在新面板上首次启用调试。

**首次启用 USB 调试的步骤也尚未确认。** 请向供应商索取与你的固件版本对应的调试说明，并确认面板是否有 USB 数据端口。如果面板支持 USB 调试，请使用 [USB 安装程序](/zh-hans/install/install-over-usb/)。

检查 root 权限需要可用的 ADB 连接。能否获得 root 权限和如何首次启用调试是两回事。

## 机主报告的情况

|                |                                                                                                                                |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 配置文件指纹   | 型号和设备标识均为 `rk3566_t`。固件为 `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`。                                             |
| SoC            | 瑞芯微 rk3566                                                                                                                  |
| Android        | 13（API 33），`userdebug` 构建，SELinux 处于宽容模式                                                                           |
| 仪表盘         | 在竖屏模式下可用，包括显示实时画面的摄像头卡片。                                                                               |
| 亮度与休眠     | 均可通过 Home Assistant 控制。实体电源按钮的按键事件尚未上报给 Home Assistant。                                                |
| RGB LED        | 可用，包括颜色和灯效。                                                                                                         |
| 光线传感器     | 只能提供粗略的分档读数。                                                                                                       |
| 接近感应       | 没有读数，挥手无法唤醒面板。                                                                                                   |
| 扬声器和麦克风 | 均可用，包括在设备上识别唤醒词。                                                                                               |
| 继电器         | **两个**，分别对应厂商设备 `/dev/gpio_control` 的 GPIO 4 和 5，普通应用也能访问该设备。面板应用从 1.0.5 起可控制这两个继电器。 |

## 继电器

[NSPanel Pro Gen2](/zh-hans/hardware/panels/sonoff/nspanel-pro-gen2-86/) 通过 sysfs 类提供继电器接口。在 SMT97T 上，厂商的继电器应用对 `/dev/gpio_control` 发起 ioctl 调用，将 GPIO 编号作为参数。继电器 1 对应 GPIO 4，继电器 2 对应 GPIO 5。所有用户均可读写该设备节点，因此面板应用无需 root 权限或辅助程序，即可用自身的原生代码控制继电器。只有该节点存在时，继电器才会出现在 Home Assistant 中。SMT97 配置文件只能在对应的硬件上选用。

如果你有一台 SMT97T，欢迎提交 [错误报告或支持报告](https://github.com/panel-assistant/android/issues/new/choose)。如果报告能确认两个继电器都能切换并报告各自的状态，就更有帮助。
