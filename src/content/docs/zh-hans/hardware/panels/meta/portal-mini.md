---
title: Meta Portal Mini
description: 了解如何在尚未经测试的 8 英寸 Meta Portal Mini 上设置 Panel Assistant，并查看硬件规格。
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 英寸，1280 × 800
support: 未经测试
root: 无需 root 权限，预计开启 Meta 提供的 ADB 开关即可
webview_ships_with: '尚未确认此机型搭载的 WebView 版本'
webview_can_reach: '尚未确认。固件只允许使用 Meta 提供的 WebView，因此只有 Meta 能升级 WebView。此结论来自固件分析，尚未在实机上验证。'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**未经测试。** 目前尚未在任何 Portal Mini 上运行过 Panel Assistant。

请按照 [Portal 10 英寸（第二代）](/zh-hans/hardware/panels/meta/portal-10-gen2/) 的步骤操作。预计这些步骤也适用于 Portal Mini。

<a id="set-it-up"></a>

## 设置

1. 阅读[购买前须知](/zh-hans/hardware/panels/meta/portal-10-gen2/#before-you-buy)。你的 Facebook 账户必须保持登录，否则可能无法重新启用 ADB。
2. [启用 ADB](/zh-hans/hardware/panels/meta/portal-10-gen2/#enabling-adb)（USB 调试）。默认情况下，重启后 ADB 会关闭。
3. [安装 Panel Assistant](/zh-hans/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant)。Portal Mini 上的**缩放 (%)** 初始值为 100，而非 85。仅在仪表盘显示异常时才需要调整。
4. 可选：在面板应用中启用**保持 USB ADB 开启**设置。重启后，此设置可以恢复 USB 调试，但无法恢复网络调试。

正常[更新](/zh-hans/hardware/panels/meta/portal-10-gen2/#updates)既不需要 USB 调试，也不需要网络调试。

接下来，请参阅[可用功能](/zh-hans/hardware/panels/meta/portal-10-gen2/#what-works)、[当前限制](/zh-hans/hardware/panels/meta/portal-10-gen2/#current-limitations)和[隐私](/zh-hans/hardware/panels/meta/portal-10-gen2/#privacy)。

只有在别无他法时才[恢复出厂设置](/zh-hans/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset)。此操作会清除所有内容，包括面板应用及其设置。重新设置时需要通过 Meta 登录。

一位机主报告说，Portal Mini 报告的设备代号为 `omni`，因此会获得 [Meta Portal 系列配置文件](/zh-hans/hardware/panels/meta/#how-to-tell-which-model-you-have)。如果你有一台 Portal Mini，请[提交设备代号](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md)。

<a id="hardware"></a>

## 硬件

|          | Portal Mini                                       |
| -------- | ------------------------------------------------- |
| 屏幕     | 8 英寸，1280×800                                  |
| SoC      | Qualcomm QCS605                                   |
| 内存     | 3 GB LPDDR4X                                      |
| 存储     | 8 GB                                              |
| Android  | 10                                                |
| 音频     | 扬声器；尚未确认是否配备麦克风                    |
| 连接     | Wi-Fi 5、Bluetooth 5.0、扬声器网罩后的 USB-C 接口 |
| 发布年份 | 2019 年                                           |

<a id="firmware"></a>

## 固件

在 [Portal Mini 固件目录](/zh-hans/hardware/firmware/builds/meta-portal-mini-8/)中查看固件版本。

据社区研究报告，固件 `3051355900018050` 是已测试过的目标固件，涉及漏洞 [CVE-2026-43499](/zh-hans/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。Panel Assistant 无需利用此漏洞，也未测试过此漏洞利用方法。

<a id="sources"></a>

## 资料来源

- [TechInsights，Facebook Portal Mini DT90GB 拆解](https://www.techinsights.com/products/ddt-2007-804)：QCS605 处理器。
- [维基百科，Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal)：屏幕、内存、存储、Android 版本、连接方式和发布年份。
