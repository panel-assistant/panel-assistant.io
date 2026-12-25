---
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
title: 连接面板
description: 了解如何在面板上显示仪表盘，以及面板硬件在 Home Assistant 中的显示方式。
---

<a id="choose-the-dashboard"></a>

## 选择仪表盘

如需更改设置时选择的仪表盘：

1. 在 Home Assistant 中，打开 **设置 → 设备与服务 → Panel Assistant**，选择对应的面板设备。
2. 选择 **访问**。
3. 打开 **配置** 选项卡。
4. 在 **主仪表盘** 下选择另一个仪表盘。

如果仪表盘无法加载，请参阅[启动与恢复](/zh-hans/manage/built-in-renderer/#startup-and-recovery)。如果仪表盘运行缓慢，请参阅[性能](/zh-hans/manage/performance/)。如需更改面板使用的 Home Assistant 账户，请参阅[面板账户](/zh-hans/manage/panel-security/)。

<a id="use-the-panels-hardware"></a>

## 使用面板硬件

您的面板型号所配备的屏幕、LED、按钮、传感器和继电器会作为实体显示在面板设备下。您可以在自动化中使用这些实体。[硬件页面](/zh-hans/hardware/)介绍了各款面板配备的硬件。

<a id="open-the-status-page"></a>

## 打开状态页面

选择 **访问** 即可在 Panel Assistant 侧边栏中打开状态页面。页面上会显示面板正在执行的操作、诊断报告和 **配置** 选项卡。

每块面板也通过本地网络提供此页面，默认地址为 `http://<panel>:8888/`。请将 `<panel>` 替换为路由器设备列表中的面板地址。当 Home Assistant 无法连接到面板时，**访问** 会改为链接到此本地页面。

此页面专为[受信任的家庭网络](/zh-hans/reference/security/)设计。请将访问此页面视为访问面板本身。
