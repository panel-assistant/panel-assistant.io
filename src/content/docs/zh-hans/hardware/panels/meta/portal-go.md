---
title: Meta Portal Go
description: 在 Meta Portal Go 上运行 Panel Assistant 时的预期表现。这款 2021 年推出的 10.1 英寸 Portal 由电池供电，目前尚未测试。
vendor: Meta
model: Portal Go
soc: 未公开
android: '10'
screen: 10.1 英寸，1280 × 800
support: 未经测试
root: 无需 root 权限，预计开启 Meta 提供的 ADB 开关即可
webview_ships_with: '尚未确认此机型搭载的 WebView'
webview_can_reach: '尚未确认。固件只允许使用 Meta 提供的 WebView，因此只有 Meta 能升级 WebView。此结论来自对固件的分析，尚未在实机上验证。'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**未经测试：** 目前尚未在任何一台 Portal Go 上运行过 Panel Assistant。以下链接指向我们实测过的 [Portal 10 英寸（第二代）](/zh-hans/hardware/panels/meta/portal-10-gen2/) 的使用说明。两款机型都在 Android 10 上运行相同的 Meta 软件，因此大部分说明应该也适用于 Portal Go。

Portal Go 可能有两点不同：

- **使用 1.1.0-rc2 之前的版本时，系统可能会拒绝应用更新。** 对于代号为 `terry` 的设备，早期版本不会关闭 Meta 的应用检查、屏幕保护程序或上滑栏。据社区研究，这款机型使用的就是这个代号。
- **恢复出厂设置可能无效。** 第一步是拔掉电源，但这款机型有电池。恢复出厂设置会清除所有内容，重新设置时需要登录 Meta 账号。

<a id="setup"></a>

## 设置

1. 阅读[购买前须知](/zh-hans/hardware/panels/meta/portal-10-gen2/#before-you-buy)。Meta 账号必须保持登录，否则你可能无法重新开启 ADB。
2. [开启 ADB](/zh-hans/hardware/panels/meta/portal-10-gen2/#enabling-adb)，这样就能用电脑通过 USB-C 数据线安装应用。USB-C 接口藏在橡胶盖下。
3. [安装 Panel Assistant](/zh-hans/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant)。
4. 可选：在面板的**配置**页面，找到**系统**高级设置，启用**保持 USB ADB 开启**。重启后，此功能可以重新开启 USB 调试，但无法重新开启网络调试。

另请参阅[可用功能](/zh-hans/hardware/panels/meta/portal-10-gen2/#what-works)、[当前限制](/zh-hans/hardware/panels/meta/portal-10-gen2/#current-limitations)、[更新](/zh-hans/hardware/panels/meta/portal-10-gen2/#updates)、[隐私](/zh-hans/hardware/panels/meta/portal-10-gen2/#privacy)和[恢复出厂设置](/zh-hans/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset)。

<a id="camera-voice-and-battery"></a>

## 摄像头、语音和电池

以下内容均未在 Portal Go 上验证。

- **摄像头和语音助手：** 两者默认关闭。如果 Android 报告设备有摄像头和麦克风，你可以在**配置**中开启它们。
- **电池：** Home Assistant 应能获取电池电量、状态、温度和健康状况传感器，以及**外部电源已连接**二元传感器。这需要使用 Panel Assistant 1.1，且面板报告的设备代号必须是 `terry`。

如果你有一台 Portal Go，请[提交](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md)它[报告的设备代号](/zh-hans/hardware/panels/meta/#how-to-tell-which-model-you-have)。

<a id="hardware"></a>

## 硬件

|          | Portal Go                              |
| -------- | -------------------------------------- |
| 屏幕     | 10.1 英寸，1280×800                    |
| SoC      | 未公开                                 |
| 摄像头   | 12 MP 超广角                           |
| 音频     | 四个麦克风、两个扬声器和一个低音扬声器 |
| 电源     | 44 Wh 电池、充电底座                   |
| Android  | 10                                     |
| 发布年份 | 2021 年                                |

<a id="firmware"></a>

## 固件

[Portal Go 固件版本和下载](/zh-hans/hardware/firmware/builds/meta-portal-go/)。

据社区研究，已在代号为 `terry`、固件版本为 `5051355900018050`、内核版本为 `4.9.227-perf+` 的设备上测试过 CVE-2026-43499。Panel Assistant 无需也不会利用此漏洞，且尚未对其进行测试。请参阅[安全说明](/zh-hans/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。

<a id="sources"></a>

## 资料来源

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) 和 [Meta 技术规格](https://www.meta.com/gb/portal/products/portal-go/tech-specs/)：屏幕、摄像头、音频和电池。
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)：Android 版本、ADB 和 USB-C 接口。
