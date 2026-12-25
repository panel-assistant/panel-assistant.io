---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: Shelly Wall Display X2
description: Shelly Wall Display X2 硬件资料：搭载 SC7731E、运行 Android 8.1 的 6.9 英寸面板，代号 Pegasus。
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6.9 英寸，1440 × 720
support: 未测试
root: 此型号尚未确认
webview_ships_with: '尚未确认'
webview_can_reach: '尚未确认，此型号暂无经过验证的 WebView 提供程序更新途径'
released: '2025-01 (est.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
---

**尚未测试过此型号的实机。** 请向 Shelly 咨询如何为您的设备型号和固件版本启用 USB 调试。启用后，请使用 USB 数据线和 [USB 安装程序](/zh-hans/install/install-over-usb/)进行安装。

<a id="initial-debugging-access"></a>

## 首次获取调试权限

[X2i 解锁步骤](/zh-hans/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)仅在 X2i 上得到确认。尚未确认 X2 能否在不使用电脑的情况下通过网络 ADB（TCP 端口 5555）进行安装。

<a id="panel-profile"></a>

## 面板配置文件

从面板应用 1.0.10 版起，X2 有了专用配置文件。该配置文件基于 Shelly 固件编写，尚未在实机上验证。应用会根据下方的代号或型号选择此配置文件。如果面板仅报告主板名称 `e500_7731e`，应用会使用Shelly 共用的旧版配置文件。

<a id="specifications"></a>

## 规格

|          |                                                                                         |
| -------- | --------------------------------------------------------------------------------------- |
| 型号     | SAWD-2A1XX10EU1                                                                         |
| 代号     | Pegasus                                                                                 |
| 设备 ID  | e500_7731e_32u_o                                                                        |
| SoC      | Spreadtrum/UNISOC **SC7731E**，Cortex-A7                                                |
| 屏幕     | **1440×720**，6.9 英寸                                                                  |
| Android  | 8.1                                                                                     |
| ABI      | armeabi-v7a                                                                             |
| 音频     | 文档列有**麦克风**和 0.8 W **扬声器**，语音功能尚未测试                                 |
| 传感器   | 文档列有温度、湿度、环境光和接近传感器，尚未验证应用能否读取这些传感器的数据            |
| 继电器   | 1 路输出，参阅[继电器控制](/zh-hans/hardware/panels/shelly/#built-in-sensors-and-relay) |
| Root     | 尚未确认                                                                                |
| 固件分支 | **WallDisplay**（旧版）                                                                 |
| 发布日期 | 2025 年 1 月（估计）                                                                    |

有关固件更新和访问方式，请参阅 [Wall Display 系列页面](/zh-hans/hardware/panels/shelly/)。

<a id="source"></a>

## 来源

- [Shelly X2 知识库](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Shelly 官方 CES 2025 新闻页面](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
