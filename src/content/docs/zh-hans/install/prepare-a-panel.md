---
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
title: 准备面板
description: 添加面板前，请开启调试，并检查面板的 WebView 能否显示您的仪表盘。
---

请先查看面板的[硬件页面](/zh-hans/hardware/)。具体步骤取决于型号和固件。

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. 开启开发者选项和调试

1. 在大多数面板上，打开 **设置**，进入 **关于**。连续点按 **版本号** 七次，直到面板提示您已成为开发者。
2. 在设置中打开 **开发者选项**。
3. 如果使用数据线安装（[USB 方式](/zh-hans/install/install-over-usb/)），请开启 **USB 调试**。如果通过网络安装，请开启 **TCP 端口 5555 上的网络 ADB**。
4. 如果面板自身的屏幕提示您授权连接，请勾选 **一律允许使用这台计算机进行调试**，然后点按 **允许**。这样，Home Assistant 就可以安装和更新面板应用。

有些厂商会隐藏或重命名这些设置。部分版本的 Sonoff NSPanel Pro 固件需要先使用 [eWeLink 手机应用或装有 adb 的电脑](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)。

您所用型号的硬件页面会说明是否有网络 ADB 开关。如果无法通过网络访问，请使用 USB 方式。如果页面说明 USB 访问也尚未验证，请在安装前向供应商询问操作方法。

在 Sonoff NSPanel Pro 120P 上，使用 USB 可能会清除面板上的应用和设置，因此请[先尝试网络方式](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)。

Android 通过配对使用的“无线调试”是另一种连接方式，此安装程序不支持。

安装无需 root 权限，也无需固定地址。即使面板地址发生变化，Panel Assistant 也能找到它。

<a id="withdraw-the-approval"></a>

### 撤销授权

即使您移除了应用，面板也会保留授权。如果连续七天未使用该授权，较新版本的 Android 可能会将其取消。如果 Home Assistant 再次需要授权，会向您提出请求。

在大多数面板上，要撤销授权，请打开 **开发者选项**，选择 **撤销 USB 调试授权**。此操作会撤销对所有电脑的授权。

<a id="2-the-system-webview-is-current"></a>

## 2. 系统 WebView 已是最新版本

系统 WebView 负责绘制仪表盘。旧版 WebView 可能导致仪表盘空白或显示不完整。如果版本过旧，设置向导会显示警告。

在受支持的面板上，网络和 USB 安装程序均可请求安装经验证兼容的更新。如果更新未能完成，你仍可完成面板的设置向导。随后，Home Assistant 会等待面板能够显示你的仪表盘。要重试，请在 Home Assistant 中依次进入 **设置**、**系统**、**修复**，打开面板更新的修复项，选择 **重试**。

如果无法安装更新，请按照[更新系统 WebView](/zh-hans/hardware/guides/update-the-webview/)中的说明操作。

<a id="before-you-root-or-reflash-a-panel"></a>

## 在获取面板 root 权限或重新刷写固件之前

Panel Assistant 不会获取面板的 root 权限或重新刷写固件。如果您手动执行这些操作，某些更改将无法撤销。请先阅读[固件备份与恢复](/zh-hans/hardware/guides/firmware-backup-and-restore/)和[可以备份哪些内容](/zh-hans/manage/updates-and-recovery/)。
