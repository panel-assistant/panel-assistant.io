---
title: Shelly Wall Display X2i
description: 了解如何在 Shelly Wall Display X2i 上设置 Panel Assistant，以及这款 6.9 英寸 Android 11 面板支持哪些功能。
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6.9 英寸，1440 × 720
support: 完全支持
root: '无需 root；设置需要 USB 调试，其解锁方式取决于固件'
webview_ships_with: '固件 2.5.4 随附 Chromium 131.0.6778.200'
webview_can_reach: 'Chromium 131——在 2.8.5 之前的实测固件上仅能使用厂商版本，没有更新的 Shelly 签名提供程序。2.8.5 增加了用户可选择的 WebView；这些提供程序尚未在此 X2i 上验证。Chromium 131 已不再获得 Chromium 上游安全修复'
released: '2025-12（预计）'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[请将固件保持在 2.8.5 或更早版本]
**暂时请勿将 X2i 升级至固件 2.8.6 或更高版本。** 在 2.8.6 和 2.8.7 中，Shelly 启动器（Shelly 自带的主屏幕应用）会取代 Panel Assistant 成为主屏幕。您无法从设置中回退这两个版本，X2i 也会拒绝降级。

请参阅[固件公告](/zh-hans/hardware/panels/shelly/#current-firmware-and-compatibility)。
:::

<a id="install-panel-assistant"></a>

## 安装 Panel Assistant

1. [解锁开发者模式](#unlocking-developer-mode)并开启 USB 调试。在桌面上操作时，第 2 步中的 USB 数据线可为面板供电，无需接入市电。
2. 使用支持数据传输的 **USB-A 转 USB-C** 数据线将面板连接到电脑。USB-C 转 USB-C 数据线无法使用。
3. 在 Home Assistant 中运行 [USB 安装程序](/zh-hans/install/install-over-usb/)。如果面板提示您接受电脑的密钥，请接受。
4. 安装程序在面板上打开 Wi-Fi 设置时，请连接 Wi-Fi。如果安装程序未打开设置，或你跳过了这一步，可稍后通过面板上的**网络设置**连接。
5. 如果面板提示您选择主屏幕应用，请按屏幕上的说明操作。
6. 按设置提示做出手势，让面板学会识别何时有人靠近。

如果安装程序找不到面板，请[换一条数据线试试](/zh-hans/hardware/panels/shelly/#connecting-a-panel-to-a-computer)。

从 1.0 版起，Panel Assistant 会设置显示大小和文字大小，还会关闭悬浮在所有应用上方的 Shelly 小控件。

要打开 Shelly 自带的应用，请显示导航栏，并将**配置**页面中的**启动器应用**保持为自动选择。然后打开**启动器**，如果列表中有 Shelly 应用，请选择它。

<a id="unlocking-developer-mode"></a>

## 解锁开发者模式

这种隐藏的解锁方式在较早的固件（包括 2.5.4）上有效。[一位用户报告，该方法在 2.8.4 上已失效](https://github.com/RapierXbox/ShellyElevate/issues/125)。

1. 打开**设置 → 常规 → 关于设备**。
2. 按以下顺序点击这两行右侧的**值**。请保持稳定的点击节奏，因为几秒不点击，屏幕就会返回主页面。

   > **固件版本：**、**硬件修订版：**、**固件版本：**、**固件版本：**、**硬件修订版：**、**固件版本：**、**硬件修订版：**、**硬件修订版：**

   ![X2i 的“关于设备”页面。上方硬件信息卡列出序列号、设备 ID、数字设备 ID 和硬件修订版，截图中前三项的值已隐去。下方软件信息卡列出固件版本、固件日期、WebView 和 WebView 版本。在上方卡片的“硬件修订版”行和下方卡片的“固件版本”行中，右侧的值用实线框标出，左侧的标签用虚线框标出。卡片下方有崩溃报告开关和检查更新按钮。](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. 如果没有打开任何界面，请按相同的顺序点击虚线框中的两个**标签**。
4. 在“设置”中新出现的**开发者选项**中开启 USB 调试。

如果无法解锁，请向 Shelly 索取适用于您具体型号和固件版本的开发者模式开启步骤。目前我们尚不知道如何在不使用电脑的情况下开启网络 ADB，因此首次安装需要使用 USB。

<a id="screen-off-and-waking"></a>

## 关闭屏幕与唤醒

从 Panel Assistant 1.0 起，面板应用无需 root 即可完全关闭背光。唤醒方式如下：

- **触摸：** 触摸屏幕一次。
- **靠近：** 挥手或走近面板。需要先按设置提示做出手势。
- **Home Assistant：** 手动或通过自动化开启屏幕。

从 1.1.0-rc2 起，如果启用了 Shelly 的密码保护，面板会改用 Android 的屏幕超时或锁屏功能。如果两者都不起作用，面板只能调暗屏幕。

设置 Shelly 密码后，模拟点击未能唤醒我们的面板。我们尚未测试实际触摸。移除密码后，Home Assistant 成功重新开启了屏幕。

<a id="relays"></a>

## 继电器

从面板应用 1.0.1 起，Panel Assistant 无需 root 即可控制电源底座中的继电器开关。在我们测试的 X2i 上，开关操作正常。当面板配置文件和固件支持时，Home Assistant 中会显示继电器控制选项。

- **面板通过 USB 供电时，继电器不工作。** 继电器需要通过电源底座接入市电。
- Shelly 固件更新可能会阻止继电器控制。
- 从 1.1.0-rc2 起，即使没有 Home Assistant，连接到 SW 端子的按钮开关也能打开或关闭继电器 1。使用 Shelly 固件 2.8.6 或更高版本时，按钮开关仅在屏幕亮起时有效。此功能无法关闭。

<a id="what-this-panel-does-not-have"></a>

## 此面板不具备的功能

- **最近任务：** 固件没有任务切换器。
- **硬件：** 没有摄像头、温度传感器、湿度传感器或实体按键。
- **Root：** 原厂固件没有提供受支持的 root 获取方式。从面板应用重启设备需要 root。

通过无障碍服务，无需 root 也可实现截图和远程点击。远程点击还取决于您的安全设置。

社区提供的 root 方法会修改启动分区，而我们没有经过验证、可用于还原该分区的镜像。切勿将其他设备的 `security` 或 `trust` 分区写入此设备。复制任何分区前，请阅读 [Shelly 固件备份注意事项](/zh-hans/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。

<a id="firmware-and-why-the-shipped-version-matters"></a>

## 固件与出厂版本的重要性

以下结果来自一台出厂固件为 2.5.4 的 X2i。

| 固件             | 该面板的实测结果                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 2.5.4            | 没有设备所有者，也没有设备管理员                                                                                         |
| 2.7.4            | Shelly 启动器取得 Android 的“设备所有者”角色，无法再禁用。它没有限制其他应用。Panel Assistant 仍为主屏幕应用，并持续运行 |
| 2.8.2            | 通过 Home Assistant 更新应用后，保留了设置和主屏幕选择                                                                   |
| 2.8.3            | 通过网络完成了全新安装。尚未在此版本上测试通过 Home Assistant 更新应用                                                   |
| 2.8.2 和 2.8.3   | 恢复设置、重启后保持亮度以及关闭屏幕（未设置 Shelly 密码时）均正常。恢复时会跳过开机提示音静音设置和网络 ADB 设置        |
| 2.8.4 和 2.8.5   | 仅测试了部分功能，详见[系列页面](/zh-hans/hardware/panels/shelly/#current-firmware-and-compatibility)                    |
| 2.8.5 安全软件包 | 安装此单独下载的软件包后，面板会要求在屏幕上确认接受电脑的密钥。该软件包与标准 2.8.5 更新不同                            |

在 2.8.2 和 2.8.3 上，我们尚未测试用手指实际触摸唤醒屏幕，也未测量接近传感器和环境光传感器的读数。

固件 2.8.0 至 2.8.5 提供**卸载所有更新**选项，可将 Shelly 应用恢复至出厂版本。**如果面板的出厂固件早于 2.6.2，此操作还会将面板恢复为出厂默认设置。** 我们尚未验证此操作是否会保留 Panel Assistant。

请先分别备份 Panel Assistant 和 Shelly 的设置。两份备份都不是完整的 Android 备份。然后阅读[恢复说明](/zh-hans/hardware/panels/shelly/#returning-to-the-shipped-version)。

<a id="specifications"></a>

## 规格

固件代号为 **Jenna**，使用 **WallDisplayV2** 更新分支。可使用 Shelly 内置的 AppStore。

|         |                                                                                                                                                                                                                 |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Shelly 规格为 RK3326-S；芯片报告 RK3326 系列，四核 Cortex-A35                                                                                                                                                   |
| 屏幕    | **1440×720**，6.9 英寸，240 dpi                                                                                                                                                                                 |
| Android | 11（API 30），arm64-v8a，`user` 构建                                                                                                                                                                            |
| WebView | 出厂固件 2.5.4 随附 Chromium **131.0.6778.200**，高于 Panel Assistant 的最低要求。2.8.5 之前仅有厂商版本。固件 2.8.5 增加了可选择的 WebView，尚未在此 X2i 上验证。Chromium 131 已不再获得 Chromium 上游安全修复 |
| 传感器  | 接近和环境光传感器（Sensortek STK3A5x），均无需权限                                                                                                                                                             |
| 麦克风  | 内置；靠近面板时语音功能正常，在房间另一端拾音较弱                                                                                                                                                              |
| 扬声器  | 内置                                                                                                                                                                                                            |
| 继电器  | 可更换底座：标准为 1 路输出，可选 2 路输出底座                                                                                                                                                                  |
| 上市    | 约于 2025 年 12 月 22 日在欧洲上市（估计，见 [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html)）                                         |

来源：[Shelly Wall Display X2i 知识库](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i)。
