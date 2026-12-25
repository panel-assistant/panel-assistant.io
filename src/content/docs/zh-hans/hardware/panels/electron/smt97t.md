---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: SMT97T
description: Electron SMT97T 硬件资料。这款 9.7 英寸墙面板采用Rockchip rk3566，配有两个继电器和一个可由应用直接控制的 RGB LED，可通过 ZX-SMT97 构建字符串识别。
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

请向供应商询问如何在你的具体固件版本上启用 USB 调试，并请他们确认面板是否有 USB 数据端口。充电端口不一定能传输数据。

如果面板支持 USB 调试，请使用电脑和 USB 数据线，通过 [USB 安装程序](/zh-hans/install/install-over-usb/) 安装。

此面板需要面板应用 1.0.5 或更高版本。1.0.5 版新增了此面板的 `zx-smt97` 配置文件。

这款 9.7 英寸 **Electron**（ELC）面板的硬件资料来自[一位机主提供的硬件报告](https://github.com/panel-assistant/ha-integration/issues/37)。

<a id="initial-debugging-access"></a>

## 首次连接调试

- **不使用电脑，通过 TCP 端口 5555 连接网络 ADB：** 尚未确认，目前没有已知方法。
- **首次启用 USB 调试的步骤：** 尚未确认，请咨询供应商。
- **Root 权限：** 尚未确认。检查 root 权限需要已有可用的 ADB 连接。

<a id="what-the-owner-reported"></a>

## 机主报告的情况

|                |                                                                                       |
| -------------- | ------------------------------------------------------------------------------------- |
| 配置文件指纹   | 型号和设备标识均为 `rk3566_t`。固件为 `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`。    |
| SoC            | Rockchip rk3566                                                                       |
| Android        | 13（API 33），`userdebug` 构建，SELinux 处于宽容模式                                  |
| 仪表盘         | 在竖屏模式下可用，包括显示实时画面的摄像头卡片。                                      |
| 亮度与休眠     | 均可通过 Home Assistant 控制。电源按钮尚未上报给 Home Assistant。                     |
| RGB LED        | 可用，包括颜色和灯效。                                                                |
| 光线传感器     | 只能提供粗略的分档读数。                                                              |
| 接近感应       | 没有读数，挥手无法唤醒面板。                                                          |
| 扬声器和麦克风 | 均可用，包括在设备上识别唤醒词。                                                      |
| 继电器         | **两个**，分别对应 `/dev/gpio_control` 上的 GPIO 4（继电器 1）和 GPIO 5（继电器 2）。 |

[SMT156](/zh-hans/hardware/panels/electron/smt156/) 报告的型号和设备标识与此面板相同。SMT97T 的固件名称（`ro.build.display.id`）以 `ZX-SMT97` 开头。

<a id="relays"></a>

## 继电器

面板应用从 1.0.5 版起可控制两个继电器的开关，无需 root 权限或辅助程序。目前还没有人确认这一功能在运行 Panel Assistant 的 SMT97T 上可用。只有当厂商的继电器接口 `/dev/gpio_control` 存在时，继电器才会出现在 Home Assistant 中。

请[告诉我们](https://github.com/panel-assistant/android/issues/new/choose)两个继电器是否都能切换开关并上报各自的状态。
