---
title: 工作原理
description: Panel Assistant 在面板上提供什么，以及哪些部分留在 Home Assistant 中。
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant 由两部分组成：Home Assistant 中的集成和每台面板上的应用。集成会帮你安装应用。请按照[入门指南](/zh-hans/start/getting-started/)开始使用。

<a id="in-home-assistant-the-integration"></a>

## 在 Home Assistant 中：集成

如果你使用的是 Home Assistant 2026.11 或更高版本，请从 Marketplace 安装集成。如果使用的是 2026.8.3 至 2026.10 版本，请[使用 HACS](/zh-hans/home-assistant/custom-integration/)。

向集成提供新面板的网络地址，或者将面板连接到笔记本电脑。集成会检查面板、安装并启动应用，然后创建设备。

如果面板已经在运行此应用，集成会直接添加该面板，无需重新安装。

每台面板都会作为设备出现，并带有自身的状态和诊断信息。管理员也可以从 Panel Assistant 侧边栏打开面板自己的网页界面。

<a id="on-the-panel-the-app"></a>

## 在面板上：应用

- **显示你现有的 Home Assistant 仪表盘。** 设置时可能会提供实体筛选选项。启用后，应用只会请求仪表盘使用的实体。对于廉价面板，卡顿与否的差别主要就在于此。
- **驱动面板硬件。** 你的面板型号配备的屏幕、LED、按键、继电器和传感器都会作为实体出现在 Home Assistant 中。缺少的功能不会显示，或会显示为不可用并注明原因。
- **管理主屏幕。** 应用会取代厂商的主屏幕，[移除时](/zh-hans/manage/removal-risks/#what-removal-does)会尝试将其恢复。应用还会为没有按键的面板提供屏幕导航，并在你的网络中提供状态页面。
- 出错时会**自行恢复**。

部分型号有专用的[硬件配置文件](/zh-hans/reference/profiles/)。这是一个纯文本文件，你可以在浏览器中编辑。

没有专用配置文件的[兼容面板](/zh-hans/install/supported-panels/#what-a-panel-needs)会使用 Generic 配置文件启动。它支持仪表盘、亮度、音频、导航和标准 Android 传感器，如光照和距离传感器。LED、按键和继电器需要适用于你的面板型号的配置文件，你可以[申请或自行编写](/zh-hans/install/supported-panels/#every-other-android-panel)。

本站有些页面将这个应用称为 ha-paneld。两者是同一个应用，无需额外安装任何东西。

<a id="where-the-pieces-live"></a>

## 各部分在哪里

[集成](https://github.com/panel-assistant/ha-integration)和[应用](https://github.com/panel-assistant/android)均免费开源，不含任何厂商代码。

<a id="what-it-is-not"></a>

## 适用范围与限制

Panel Assistant 面向由市电供电的专用墙面面板。平板电脑和手机也可以运行它，但它并非为这些设备设计。它运行你已有的仪表盘，不会创建新的仪表盘。

Panel Assistant 尚未完成，硬件支持情况因型号而异。请在[我的面板受支持吗？](/zh-hans/install/supported-panels/)中查看你的面板是否受支持。
