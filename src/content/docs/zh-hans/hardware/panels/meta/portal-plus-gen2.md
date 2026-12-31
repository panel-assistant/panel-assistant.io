---
title: Meta Portal+（第二代）
description: Meta Portal+（第二代）的硬件信息和设置指南链接。这款 2021 年推出的 14 英寸 Portal 尚未经过 Panel Assistant 测试。
vendor: Meta
model: Portal+（第2代）
soc: 未公开
android: '10'
screen: 14 英寸，2160 × 1440
support: 未经测试
root: 无需 root 权限，预计开启 Meta 提供的 ADB 开关即可
webview_ships_with: '尚未确认此机型预装的 WebView 版本'
webview_can_reach: '尚未确认。固件只允许使用 Meta 提供的 WebView，因此只有 Meta 能升级 WebView。此结论来自对固件的分析，尚未在实机上验证'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+（第二代）
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**尚未在此机型上测试 Panel Assistant。**

请按照已实测的 [Portal 10 英寸（第二代）](/zh-hans/hardware/panels/meta/portal-10-gen2/) 的步骤操作。两款设备都在 Android 10 上运行相同的 Meta 软件，因此这些步骤预计也适用于此机型。

<a id="setup-and-use"></a>

## 设置和使用

1. 阅读[购买前须知](/zh-hans/hardware/panels/meta/portal-10-gen2/#before-you-buy)。Meta 账号必须保持登录状态，默认情况下重启后 ADB 会关闭。
2. [启用 ADB](/zh-hans/hardware/panels/meta/portal-10-gen2/#enabling-adb)。
3. [安装 Panel Assistant](/zh-hans/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant)。
4. 可选：如果使用 Meta Portal 系列配置文件，请在**配置**页面的**系统**高级设置中启用**保持 USB ADB 开启**。重启后，此功能可以重新开启 USB 调试，但无法重新开启网络调试。
5. [提交你的 Portal 报告的设备代号](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md)。我们尚未亲自看到过这款机型报告的设备代号。

应用会自动[选择配置文件](/zh-hans/hardware/panels/meta/#how-to-tell-which-model-you-have)。如果你的 Portal+ 报告 `cipher` 或 `omni`，应用会使用 Meta Portal 系列配置文件。否则会使用通用配置文件。

据社区研究，此机型的设备代号为 `cipher`。在 1.1.0-rc2 之前的版本中，Panel Assistant 不会在 `cipher` 上关闭 Meta 的应用检查，因此应用更新可能会被拒绝。

如果其他方法都无效，可以尝试 10 英寸机型的[恢复出厂设置](/zh-hans/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset)方法，预计也适用于此机型。此操作会清除所有数据，重新设置时需要登录 Meta 账号。

<a id="hardware"></a>

## 硬件

|        | Portal+（第二代）                        |
| ------ | ---------------------------------------- |
| 屏幕   | 14 英寸，2160×1440，横向，可调倾角支架   |
| SoC    | 未公开                                   |
| 摄像头 | 12 MP，131° 视场角                       |
| 音频   | 四个麦克风、两个扬声器和一个低音炮       |
| 隐私   | 摄像头和麦克风关闭按钮、内置摄像头遮挡盖 |
| 网络   | 双频 Wi-Fi、Bluetooth 5.1                |

如需对比，请参阅 [10 英寸机型的规格](/zh-hans/hardware/panels/meta/portal-10-gen2/#specifications)。配备 15.6 英寸旋转屏幕的是 [Portal+（第一代）](/zh-hans/hardware/panels/meta/portal-gen1/)。

<a id="firmware"></a>

## 固件

[固件目录](/zh-hans/hardware/firmware/builds/meta-portal-plus-gen2/)列出了各个固件版本和下载链接。

社区研究将固件 `4051355900018050`（内核 `4.9.227-perf+`）列为 CVE-2026-43499 的已测试目标。Panel Assistant 无需利用此漏洞，我们也未测试过该漏洞的利用方法。请参阅[相关限制和来源](/zh-hans/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。

<a id="sources"></a>

## 来源

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) 和 [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics)：屏幕、摄像头、隐私控制和无线通信功能。
- [Meta for Developers：为 Android 应用设置 Portal](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)：Android 版本和 ADB 操作步骤。
