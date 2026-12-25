---
title: 更新与恢复
description: 如何让面板上的应用保持最新，以及出现问题时可以恢复哪些内容。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## 更新面板

1. 为确保有备份，请先[创建备份](#make-a-backup)。
2. 在 Home Assistant 中，打开**设置 → 系统 → 更新**，找到面板的更新实体。
3. 如果有新版本，请安装。Panel Assistant 会确认面板已恢复正常运行。

在受支持的面板上，更新还可以安装兼容的 System WebView，用于显示仪表盘。如果这一步一直未完成，请在面板更新的[修复条目](/zh-hans/home-assistant/repairs/)中选择**重试**。其他面板请参阅[更新系统 WebView](/zh-hans/hardware/guides/update-the-webview/)。

<a id="automatic-updates"></a>

### 自动更新

Panel Assistant 1.0 仅在你请求时更新面板。在 Panel Assistant 1.1 中，打开**所有面板 → 设置**，在**系统**下找到**自动更新面板**。

- **开启：** 更新 Panel Assistant 时，也会逐台为所有面板安装对应版本的面板应用。已关机的面板会在重新开机后安装更新。
- **关闭：** 仅在你请求时才开始更新。

全新安装时默认开启。如果你在 1.1 之前就已有面板，则默认关闭。

<a id="panels-that-need-adb"></a>

### 需要 ADB 的面板

有些面板无法自行安装应用更新。Panel Assistant 会通过 Android 的调试连接 ADB 更新这些面板。

如果面板需要授权，Home Assistant 会显示一个注明该面板名称的修复条目。请按照修复条目的指引，在该面板上确认授权提示。

你可以稍后[撤销授权](/zh-hans/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)。

<a id="a-panel-that-cannot-be-updated"></a>

### 无法更新的面板

如果面板需要 ADB，但 ADB 无法正常工作，面板会继续运行当前版本。Home Assistant 发现这一情况时，会显示一个注明面板名称的修复条目。在 Panel Assistant 1.1 中，如果面板已连接，通常要等到更新失败后才会发现这一情况。

厂商固件更新、恢复出厂设置或厂商提供的恢复出厂软件选项都可能关闭 ADB。对于大多数面板，重新开启开发者选项和 USB 调试即可恢复更新，具体请参阅[准备面板](/zh-hans/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)。

如果修复条目仍然存在，或面板会自行关闭网络调试，请使用 USB 数据线。例如，Meta Portal 重启后或 Shelly Wall Display 重置后就可能出现这种情况。

在 Sonoff NSPanel Pro 120P 上，使用 USB 可能会清除面板上的应用和设置，因此请[先尝试通过网络连接](/zh-hans/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging)。

1. 如果面板直接接入市电，请先断开断路器，再将面板从墙上取下。面板连接到计算机期间，断路器必须保持断开。
2. 通过 USB 将面板连接到计算机。
3. 按照[通过 USB 安装](/zh-hans/install/install-over-usb/#it-starts-inside-home-assistant)中的说明，从 Home Assistant 启动 USB 安装程序。无需先卸载应用。
4. 如果面板询问，请勾选**始终允许使用这台计算机进行调试**，并点按**允许**。等待安装程序提示 Panel Assistant 已能再次访问面板。
5. 从 Home Assistant 安装面板更新。面板的设置和历史记录会保留。

如果 Home Assistant 还显示**允许在……上更新**，说明面板尚未授权此 Home Assistant 进行更新：

1. 打开该修复条目。也可以依次打开**设置**、**设备与服务**、**Panel Assistant**，选择面板的**配置**，再选择**允许更新**。
2. 面板询问时，勾选**始终允许使用这台计算机进行调试**，并点按**允许**。

<a id="what-an-update-protects"></a>

## 更新时会保护哪些内容

从 Home Assistant 更新面板应用之前，Panel Assistant 会尝试创建并验证面板设置的备份。如果备份失败：

- **Panel Assistant 1.0** 会停止更新。
- **Panel Assistant 1.1** 会在面板持续忙碌时停止更新。在其他大多数情况下，即使没有新备份，也会继续更新，并显示**更新前备份失败**通知。

请参阅[备份包含哪些内容以及如何恢复备份](/zh-hans/manage/install-safety/#backed-up-before-app-updates)。

<a id="make-a-backup"></a>

### 创建备份

在进行任何没有把握的改动之前，请先备份。

1. 在 Panel Assistant 侧边栏中，选择面板并打开**安装**。
2. 在**备份与恢复**下，选择**下载备份**。输入密码以创建加密的 `.hpb` 文件，或选择未加密的 `.zip` 文件。请保留下载的文件。

如需在另一台面板上使用备份，请参阅[更换损坏的面板](/zh-hans/manage/replace-a-panel/)。

<a id="if-a-restore-does-not-complete"></a>

### 如果恢复未完成

在 Panel Assistant 1.1 中，如果恢复失败、仅恢复了部分内容或恢复中断，面板会开启 **REST API**。这样你仍可通过网络访问面板并重试。

如果恢复中断，应用会在下次启动时开启此设置。如果面板无法保存更改，恢复结果中会说明这一点。应用会在下次启动时再次尝试保存。

要关闭此设置，请在面板上或 Panel Assistant 侧边栏中该面板的页面上打开**配置**。**REST API** 位于**系统**下的高级设置中。如果在其他设备上通过面板地址打开页面，则无法在该页面上更改此设置。

<a id="recovery"></a>

## 恢复

- **更新后仪表盘无法加载：** 请参阅[故障排查](/zh-hans/manage/troubleshooting/)。
- **无按键的壁挂面板出现黑屏、启动器卡死或反复重启：** 请参阅[解救卡死的面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/)。
- **固件：** Panel Assistant 从不改动固件。在部分已取得 root 权限的面板上，你可以手动[备份和恢复固件](/zh-hans/hardware/guides/firmware-backup-and-restore/)。

:::danger
固件恢复属于实验性功能，尚未在已变砖的设备上测试。任何分区级操作都可能导致面板无法使用。请在开始前完整阅读该指南。
:::
