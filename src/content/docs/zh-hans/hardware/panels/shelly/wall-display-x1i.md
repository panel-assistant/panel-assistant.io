---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: Shelly Wall Display X1i
description: Shelly Wall Display X1i 硬件资料：搭载 RK3326-S、运行 Android 11 的 4 英寸面板，代号 Cally。
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 英寸，720 × 720
support: 未测试
root: 此型号尚未确认
webview_ships_with: '尚未确认'
webview_can_reach: '尚未确认——此型号尚无经验证的 WebView 提供程序更新途径'
released: '2026-07 (est.)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
---

:::danger[请将固件保持在 2.8.5 或更早版本]
**暂时请勿升级至固件 2.8.6 或更高版本。**

在 2.8.6 和 2.8.7 版本中，每当 Shelly 的启动器运行或主屏幕应用发生变更时，系统都会用 Shelly 的主屏幕取代 Panel Assistant。这两个版本还移除了**卸载所有更新**选项，因此无法从 Shelly 的设置中回退到旧版本。

请参阅[当前固件与兼容性](/zh-hans/hardware/panels/shelly/#current-firmware-and-compatibility)。
:::

**尚未测试过此型号的实机。**

<a id="initial-debugging-access"></a>

## 首次启用调试访问

X1i 启用 USB 调试的方法尚未验证。

1. 请向 Shelly 咨询如何在您的型号和固件版本上启用 USB 调试。[X2i 解锁方法](/zh-hans/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)仅在 X2i 上得到确认。
2. USB 调试和 USB 数据连接均可用后，请使用 [USB 安装程序](/zh-hans/install/install-over-usb/)。

**尚未确认能否在不使用电脑的情况下通过 TCP 端口 5555 使用网络 ADB。**

<a id="what-to-expect"></a>

## 预期功能

从面板应用 1.0.10 版起，X1i 有了基于 [X2i](/zh-hans/hardware/panels/shelly/wall-display-x2i/) 的专用配置文件。以下功能均未在 X1i 实机上得到确认：

- 无需 root 即可完全关闭屏幕。
- 返回和主屏幕按钮可用。没有最近任务按钮。
- 如果应用无需 root 即可读写继电器文件，则最多支持两个继电器（开关输出）。否则，请使用 [Home Assistant 的 Shelly 集成](/zh-hans/hardware/panels/shelly/#built-in-sensors-and-relay)。

<a id="hardware"></a>

## 硬件

|              |                                                                            |
| ------------ | -------------------------------------------------------------------------- |
| 固件代号     | **Cally**                                                                  |
| SoC          | Rockchip **RK3326-S**，Cortex-A35                                          |
| 屏幕         | **720×720 正方形**，4 英寸                                                 |
| Android      | 11                                                                         |
| ABI          | arm64-v8a                                                                  |
| 固件更新分支 | **WallDisplayV2**，内置 AppStore                                           |
| 音频         | 文档列有**麦克风**和 1 W **扬声器**，语音功能尚未测试                      |
| 传感器       | 文档列有环境光和接近传感器，应用能否读取其数据尚未验证。无温度或湿度传感器 |
| 继电器       | 可更换底座：标配 1 路输出，可选 2 路输出底座                               |
| Root         | 尚未确认                                                                   |

<a id="source"></a>

## 来源

[Shelly Wall Display X1i 知识库](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i)。
