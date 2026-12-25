---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: Shelly Wall Display XL
description: Shelly Wall Display XL 硬件资料：搭载 RK3566、运行 Android 11 的 10.1 英寸面板，代号 Blake。
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10.1 英寸
support: 未测试
root: 此型号尚未确认
webview_ships_with: '用户报告的固件内置 Google WebView 131.0.6778.105'
webview_can_reach: '尚未确认，已安装版本的签名者和更新途径仍未验证'
released: '2025-09 (est.)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
---

:::danger[请保持固件版本为 2.8.5 或更早版本]
**暂时请勿升级至固件 2.8.6 或更高版本。** 在 2.8.6 和 2.8.7 版本中，每当 Shelly 的应用运行或主屏幕应用发生变更，系统都会将您选择的主屏幕替换为 Shelly 的主屏幕。

Shelly 的设置菜单已移除**卸载所有更新**选项，因此无法从该菜单撤销升级。请参阅[固件公告](/zh-hans/hardware/panels/shelly/#current-firmware-and-compatibility)。
:::

<a id="install-panel-assistant"></a>

## 安装 Panel Assistant

<a id="initial-debugging-access"></a>

### 首次启用调试访问

安装需要启用 USB 调试，但尚未确认如何在 XL 上启用。也尚未确认能否在不使用电脑的情况下通过 TCP 端口 5555 连接网络 ADB。

1. 请向 Shelly 咨询如何在您的型号和固件版本上启用 USB 调试。[X2i 的操作步骤](/zh-hans/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)仅在这款尺寸较小的 Shelly 面板上得到确认。
2. 确认通过 USB 数据连接可以正常调试后，请使用 [USB 安装程序](/zh-hans/install/install-over-usb/)。

<a id="what-to-expect"></a>

## 功能支持情况

目前还没有人确认 XL 上的按键操作、靠近唤醒或继电器开关功能是否可用。

- **按键和靠近唤醒：** 面板应用 1.0.1 及更高版本支持这些功能。它们需要[无障碍服务](/zh-hans/install/installing-ha-paneld/#on-the-panel)，应用会在启动时启用该服务。
- **继电器（内置开关）：** 需要面板应用 1.1。只有当应用无需 root 即可读写继电器文件时，才会显示继电器控制选项。面板通过 USB 供电时，继电器不起作用。
- **屏幕：** [X2i 测试结果](/zh-hans/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line)显示，无需 root 即可完全关闭屏幕，支持返回键和主屏幕键，但不支持最近任务键。这些功能尚未在 XL 上验证。
- **重启：** 尚未确认能否在没有 root 权限或特权辅助程序的情况下从 Panel Assistant 重启面板。
- **Shelly 内置的 Home Assistant 浏览器：** 在 Home Assistant 前端 2025.12 和一个 2026.1 预发布版上出现过[显示问题](https://github.com/home-assistant/frontend/issues/28755)。使用系统 WebView 的应用显示正常。

<a id="specifications"></a>

## 规格

[Shelly 知识库](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|          |                                                                                                                                      |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| SoC      | Rockchip **RK3566**，Cortex-A55                                                                                                      |
| 屏幕     | 10.1 英寸，1280×800                                                                                                                  |
| Android  | 11                                                                                                                                   |
| ABI      | arm64-v8a                                                                                                                            |
| WebView  | 用户报告的固件内置 Google WebView 131.0.6778.105                                                                                     |
| 固件分支 | **WallDisplayV2**，内置 AppStore                                                                                                     |
| 音频     | 文档列有**四个麦克风**和两个 2 W **扬声器**，暂无语音测试记录                                                                        |
| 传感器   | 光线传感器和用于唤醒的接近传感器                                                                                                     |
| 继电器   | 1 路输出                                                                                                                             |
| Root     | 尚未确认                                                                                                                             |
| 发布日期 | [约于 2025 年 9 月 10 日在欧洲推出](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## 用户报告的硬件信息

以下信息来自[用户提供的诊断数据和输入事件记录](https://github.com/panel-assistant/android/issues/165)。面板报告的设备名称为 **Shelly Blake**。

| 输入设备       | 报告的事件         | 已确认的信息                            |
| -------------- | ------------------ | --------------------------------------- |
| `adc-keys`     | `KEY_F1`–`KEY_F4`  | 正面四个按键，从上到下排列              |
| `rk805 pwrkey` | `KEY_F10`          | 屏幕电源键                              |
| `gpio_keys`    | `KEY_F5`, `KEY_F6` | 移动事件，推测 F5 表示靠近，F6 表示远离 |

- **光线传感器：** 无需权限即可获取读数。
- **接近传感器：** 已列出，无需权限。尚未确认校准后的读数和唤醒行为。
- **接近传感器原始数据文件：** 未找到 `/sys/class/st_psensor/psensor_value`。
- **继电器文件：** `/sys/class/strelay/relay1`，极性反转（写入 `0` 时开启）。
