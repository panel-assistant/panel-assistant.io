---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: Shelly Wall Display（初代）
description: 初代 Shelly Wall Display 硬件资料：搭载 MT6580、运行 Android 7 的 4 英寸面板，代号 Stargate。
vendor: Shelly
model: Wall Display（初代）
soc: MT6580
android: '7.0'
screen: 4 英寸，480 × 480
support: 研究阶段
root: 尚未确认；基础构建为 userdebug，未经实机确认
webview_ships_with: '出厂版本尚未确认'
webview_can_reach: '通过 Shelly 官方 WebView ZIP 可升级至 Chromium 119.0.6045.194，119 是 Android 7 支持的最高主版本'
released: '2023-09 (est.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display（初代）
  order: 1
---

**此型号无法安装 Panel Assistant。** 它运行的 Android 7.0 低于最低要求的 Android 8.0。如果固件版本为 2.3.0 或更高，您仍可使用 Shelly [内置的 Home Assistant 浏览器](/zh-hans/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware)。

尚未测试过此型号的实机。有关固件和更新的信息，请参阅 [Wall Display 系列页面](/zh-hans/hardware/panels/shelly/)。

<a id="initial-debugging-access"></a>

## 首次启用调试访问

此型号开启 USB 调试的方法尚未确认。能否在不使用电脑的情况下通过 TCP 端口 5555 连接网络 ADB，也尚未确认。

[X2i 操作步骤](/zh-hans/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)仅在 X2i 上得到确认。共用固件不能证明这些步骤也适用于此型号。请向 Shelly 索取适合您的型号和固件的操作步骤。

<a id="specification"></a>

## 规格

|                       |                                                                                                                                                                                                    |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 型号                  | SAWD-0A1XX10EU1                                                                                                                                                                                    |
| 固件                  | 代号 **Stargate**，设备 ID 为 `k400_mt6580_32_n`，与 [X2](/zh-hans/hardware/panels/shelly/wall-display-x2/) 共用旧版 **WallDisplay** OTA 更新分支                                                  |
| SoC                   | MediaTek **MT6580**                                                                                                                                                                                |
| 屏幕                  | **480×480 正方形**，4 英寸                                                                                                                                                                         |
| Android               | 7.0                                                                                                                                                                                                |
| ABI                   | armeabi-v7a                                                                                                                                                                                        |
| 音频                  | 尚未确认是否配备**麦克风**或**扬声器**                                                                                                                                                             |
| 传感器                | 文档列有温度、湿度和环境光传感器；尚未验证能否通过 Android API 访问这些传感器                                                                                                                      |
| 继电器                | 1 路输出                                                                                                                                                                                           |
| WebView（浏览器引擎） | 标准 OTA 不包含 WebView；[Shelly 单独发布的 ZIP](/zh-hans/hardware/panels/shelly/#webview) 可安装 `com.google.android.webview` **119.0.6045.194**，这是 Android 7 支持的最新版本                   |
| Root（完全控制权限）  | 尚未确认能否获取 Root 权限。OTA 声明基础构建为 `userdebug`（`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`），因此**如果**能够建立 adb 连接，`adb root` 可能有效，但尚未经实机确认。 |
| 发布日期              | 2023 年 9 月（估计）；当月在柏林 IFA 首次亮相（[Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/)）           |

<a id="source"></a>

## 来源

[Shelly Wall Display 知识库](https://kb.shelly.cloud/knowledge-base/shelly-wall-display)。
