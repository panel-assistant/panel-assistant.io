---
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
title: Meta Portal 10 英寸（第二代）
description: Meta Portal 10 英寸（第二代）WD50JM 的硬件资料与购买建议。这款智能显示器搭载高通 QCS605，运行 Android 10，数据来自在未获取 root 权限的实机上运行 Panel Assistant 的测试。
vendor: Meta
model: 'Portal 10 英寸（第二代），WD50JM'
soc: Qualcomm QCS605
android: '10'
screen: 10.1 英寸，1280 × 800
support: 初步支持
root: 无需 root，使用 Meta 的 ADB 开关即可完成设置
webview_ships_with: '固件 3051355900018050 上的 Meta WebView，Chromium 131.0.6778.39'
webview_can_reach: 'Chromium 138。仅限厂商更新：Meta 于 2026 年 11 月将 WebView 更新至 16.0.1。系统不接受其他提供程序。此 Chromium 主版本已不再获得安全修复。'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10 英寸（第二代）
  order: 1
---

Portal 10 英寸（第二代），型号 **WD50JM**，无需 root 即可用作 Home Assistant 面板。先用 Facebook 登录，再[启用 ADB](#enabling-adb)，让电脑可以安装应用。然后[通过 USB 安装](#installing-panel-assistant)。

Portal 需要 1.0 或更高版本的面板应用。

:::caution
**请保持 Meta 账户登录，不要停用 Meta 的初始设置应用（`com.facebook.alohaapps.devicesetup`）。** 测试中，退出账户并停用该应用后，Portal 的 ADB 开关和 Meta 提供的屏幕恢复出厂设置选项都消失了。只有[硬件重置](#recovery-factory-reset)才能恢复设备，但这会清除所有内容。
:::

<a id="enabling-adb"></a>

## 启用 ADB

您需要一台装有 Chrome、Edge 或其他基于 Chromium 的浏览器的电脑，以及一根 USB-C 数据线。

1. 在 Meta 初始设置过程中，用 Facebook 登录。尽可能拒绝下载固件。Meta 未公布回退方法。
2. 在 Portal 上打开**设置 › 调试**。
3. 点击一次**启用 ADB**。出现提示时，输入您登录的 Meta 账户的 PIN。
4. 通过 USB-C 将 Portal 连接到电脑。
5. 首次连接时，在 Portal 上点击**允许**。如果使用 USB 安装程序，点击**查找我的面板**后才会出现提示。

**“启用 ADB”在开启和关闭时外观完全相同，每次点击都会切换状态。** 要检查状态，请启动 [USB 安装程序](/zh-hans/install/install-over-usb/)，点击**查找我的面板**。如果列表中没有 Portal，请再点击一次**启用 ADB**，然后重新检查。

如果已安装面板应用，请用以下操作替代第 2 步和第 3 步。在应用导航栏中点击**启动器**，打开**开发者选项**，开启 **USB 调试**。

目前尚无经过验证的方法可以在不使用电脑的情况下开启网络调试（通过网络使用 ADB）。

<a id="installing-panel-assistant"></a>

## 安装 Panel Assistant

1. 从 Home Assistant 启动 [USB 安装程序](/zh-hans/install/install-over-usb/)。
2. Portal 显示仪表盘设置界面后，在 Panel Assistant 中[添加面板](/zh-hans/install/installing-ha-paneld/)。

安装程序会将面板应用设为主屏幕，授予麦克风和摄像头权限，并关闭 Meta 的屏幕保护程序和上滑栏。

安装程序还会尝试关闭 Android 的软件包验证程序。如果成功，Portal 将不再检查新应用是否由 Meta 签名。

如果仪表盘显示大小不合适，请在[内置渲染器](/zh-hans/manage/built-in-renderer/)设置中调整**缩放（%）**。

<a id="before-you-buy"></a>

## 购买前

- **需要 Facebook 账户。** 可以为面板新建账户。我们测试时无法用 WhatsApp 登录。
- **账户必须保持登录。** 退出登录后，我们没有找到重新开启 ADB 的方法。
- **ADB 不会保持开启。** 据报告，ADB 每次重启都会关闭。我们测试时，每次重启后网络调试也都会失效。正常[更新](#updates)无需开启这两项功能。
- **Meta 正在逐步停止对 Portal 的支持。** 其服务可能会停止运行，登录方式也可能失效。

如果希望每次重启后自动恢复 USB 调试，请在面板的**配置**页面中，找到高级设置下的**系统**，开启**保持 USB ADB 开启**。

<a id="what-works"></a>

## 可用功能

我们测试了一台未获取 root 权限的零售版 Portal，固件为 `QKQ1.210213.001.3051355900018050`（安全补丁日期 2020-08-05）。该设备之后已更新到固件 `3051392000021050`，应用仍可正常使用。

- **仪表盘：** 运行流畅。
- **摄像头：** 默认关闭。可在配置页面的**摄像头**卡片中开启。
- **语音：** [语音助手](/zh-hans/manage/voice-assistant/)可正常使用麦克风、唤醒词和语音回复。
- **环境光：** 可检测亮度和颜色。
- **关闭屏幕：** 背光完全熄灭。
- **唤醒：** 双击屏幕即可唤醒。附近有移动时也会唤醒。

<a id="current-limitations"></a>

## 当前限制

- **自动休眠默认关闭，请保持关闭。** 即使您就在面板前，屏幕也可能反复熄灭、唤醒。
- **首次语音回复可能没有声音。** 媒体音量初始值可能为零。请在 Home Assistant 中通过面板的**媒体播放器**实体调整音量。
- **Meta 的设置应用隐藏了 Android 的设置应用。** 要打开 Android 设置，请在面板应用导航栏中点击**启动器**，再点击**设置**。
- **在面板应用 1.1.0-rc2 之前的版本中，无法关闭应用在屏幕上显示的摄像头指示器。**

<a id="updates"></a>

## 更新

从 Home Assistant 启动更新。如果 Android 安装提示一直停留在 Portal 屏幕上，请点击**安装**。从 1.0 版起，重启后也能正常更新，无需 root 或网络调试。

如果面板应用没有安装更新的权限，Portal 重启后，Home Assistant 会显示修复提示。从 1.1.0-rc2 起，如果 Android 的软件包验证程序拒绝更新，也会显示修复提示。两种情况下，请按以下步骤操作：

1. 启用 [ADB](#enabling-adb)，通过 USB 将 Portal 连接到电脑。
2. 按照[无法更新的面板](/zh-hans/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)中的说明，从 Home Assistant 启动 USB 安装程序。安装程序会重新开启网络调试，以便执行更新。
3. 再次启动更新，然后检查 Portal 是否仍将仪表盘作为主屏幕打开。

<a id="privacy"></a>

## 隐私

Portal 仍在运行 Meta 的软件。我们没有进行全面审计。

- **Meta 的摄像头分析功能运行时不会点亮绿灯。** 其移动和人员存在检测功能通过单独的精简视频流持续监测房间。
- **面板应用使用摄像头时，绿灯始终亮起。** 面板应用无法打开 Meta 的视频流。
- **Meta 的应用会连接 Meta 的服务器。** 恢复出厂设置后，这些应用在约 25 分钟内上传了约 3 MB 数据。我们没有观察到视频上传，但测试时间太短，无法排除这种可能。
- **Meta 会记录活动**，包括隐私滑块的使用情况和摄像头指示灯的状态。
- **隐私滑块对面板应用有效。** 遮住摄像头后，应用无法获取图像。滑块处于麦克风关闭档位时，语音助手听不到任何声音。
- **从 1.0 版起，滑块处于该档位时，应用会报告麦克风已静音。** 我们尚未在 Home Assistant 中验证这一点。
- **摄像头开启时，局域网内可以访问面板应用的摄像头视频流。** 如果允许访问麦克风，视频流还会包含房间内的声音。

<a id="recovery-factory-reset"></a>

## 设备恢复：恢复出厂设置

此操作会清除所有内容，包括面板应用及其设置。即使没有 Meta 的应用、屏幕无法正常工作或 ADB 不可用，也能重置。重新设置需要登录 Meta，因此请勿重置能正常使用的 Portal。

1. 拔掉电源，并**断开所有连接电脑的 USB 线**。
2. 按住**两个音量按钮**并重新插入电源。继续按住，直到 Portal 显示正在擦除数据。
3. 重新完成 Meta 初始设置，[启用 ADB](#enabling-adb)并[安装 Panel Assistant](#installing-panel-assistant)。

如果电脑将 Portal 识别为高通 USB 设备，说明重置没有开始，设备未发生任何更改。请从第 1 步重新开始。

<a id="specifications"></a>

## 规格

其他销售名称包括 Meta Portal、Facebook Portal、Portal（第二代）和 Portal 10 英寸。Android 报告的型号为 `Portal`，设备为 `omni`。

|          |                                                                  |
| -------- | ---------------------------------------------------------------- |
| SoC      | 高通 **QCS605**，8 核                                            |
| RAM      | 约 **3 GB**                                                      |
| 存储     | 应用和数据可用 6.7 GB，设置后约剩 3.9 GB，无存储卡插槽           |
| 屏幕     | **1280×800** 横屏，10.1 英寸                                     |
| Android  | 10（API 29），arm64-v8a                                          |
| 传感器   | 加速度计和倾斜传感器，可检测颜色的环境光传感器。**无接近传感器** |
| 摄像头   | **1300 万像素**。应用可使用 1280×720 分辨率                      |
| 音频     | 两个麦克风，一个扬声器                                           |
| 隐私     | 三档滑块：全部开启、遮住摄像头、遮住摄像头并关闭麦克风           |
| 按钮     | 仅有音量按钮。无电源按钮                                         |
| 无线连接 | Wi-Fi、蓝牙（支持低功耗蓝牙）                                    |
| Root     | 无。没有已知的引导加载程序解锁方法                               |

<a id="firmware"></a>

## 固件

[固件目录](/zh-hans/hardware/firmware/builds/meta-portal-10-gen2/)列出了各个固件版本和下载链接。引导加载程序已锁定，因此无法刷入镜像。有关此固件的社区研究，请参阅 [CVE-2026-43499](/zh-hans/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。Panel Assistant 尚未对此进行测试。
