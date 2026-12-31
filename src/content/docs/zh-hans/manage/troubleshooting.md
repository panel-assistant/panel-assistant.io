---
title: 故障排查
description: 壁挂面板常见的问题，以及应先检查什么。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

如果下方各节都与你的问题不符，请打开面板自身的报告：

1. 在 Home Assistant 中，打开**设置 → 设备与服务 → Panel Assistant**。打开面板的设备页面，查看其状态传感器。
2. 选择**访问**。
3. 在**功能**卡片上，打开**诊断转储**（`/diag`）。

如果 Home Assistant 无法访问面板，请检查面板的供电和网络。然后在浏览器中打开 `http://<panel-address>:8888/diag`。

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## 仪表盘空白、只显示一部分，或出现大量脚本错误

1. 检查负责显示仪表盘的系统 WebView。WebView 版本过旧是最常见的原因。[更新系统 WebView](/zh-hans/hardware/guides/update-the-webview/)说明了你的面板可用的更新方式。
2. 在面板的设备页面上，点击**重新加载仪表盘**。
3. 在 Panel Assistant 1.1 中，如果内置仪表盘一直卡住，请[启用并按下 **重启仪表盘应用**](/zh-hans/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app)。仅受支持的面板有此按钮。

如果 WebView 已是最新版本，请参阅[启动与恢复](/zh-hans/manage/built-in-renderer/#startup-and-recovery)。

<a id="the-dashboard-is-slow"></a>

## 仪表盘响应缓慢

[性能](/zh-hans/manage/performance/)说明了应测量哪些指标，以及通常哪些措施有帮助。

<a id="the-installer-cannot-reach-the-panel"></a>

## 安装程序无法访问面板

通过网络安装时：

1. 在路由器的设备列表中查看面板的地址。
2. 在面板的设置中，确认网络调试（TCP 端口 5555 上的网络 ADB）仍处于开启状态。有些面板会在重启后关闭它。
3. 如果面板提示你授权连接，请接受。

通过 USB 安装时：

1. 在连接了 USB 线的电脑上使用 Chrome、Edge 或其他基于 Chromium 的浏览器。
2. 确认已开启 USB 调试，然后换一根线试试。

[准备面板](/zh-hans/install/prepare-a-panel/)和[硬件页面](/zh-hans/hardware/)说明了如何开启调试。如果面板始终不接受网络连接，请[通过 USB 安装](/zh-hans/install/install-over-usb/)。

<a id="a-network-install-stopped-partway"></a>

## 网络安装中途停止

不要卸载 Panel Assistant、清除其数据或重置面板。

在下方找到与你看到的消息对应的情况，按步骤操作。

如果已添加面板，且你当时是在**配置**或修复流程中允许更新的，请回到那里重试。即使下方步骤要求再次添加集成，也不要再次添加。

<a id="no-apk-was-installed"></a>

### 未安装任何 APK

消息提示未安装任何内容、未安装应用或 APK（应用的安装文件），或未对面板做出任何改动。

1. 确认面板已开机，仍以同一地址连接到你的网络。
2. 再次添加 Panel Assistant 集成并输入该地址。
3. 如果安装再次停在同一位置，且面板上已有 Panel Assistant，请按照下一节操作。否则，请[求助](#the-install-may-have-changed-the-panel)。

<a id="installed-but-not-started-or-checked"></a>

### 已安装，但未启动或未完成检查

消息提示 Panel Assistant 已安装，但 Home Assistant 无法启动或访问它，或未能完成检查。

1. 从面板的应用列表中打开 Panel Assistant，等待设置界面或仪表盘出现。如果两者都没有出现，不要重试自动安装，请[求助](#the-install-may-have-changed-the-panel)。
2. 使用同一地址再次添加 Panel Assistant 集成。如果应用有响应，Home Assistant 不会安装任何内容。
3. 如果看到“完成此面板的设置”，请选择**打开设置向导**并完成设置。
4. 如果看到“Panel Assistant 已安装但未连接”，请选择**连接到 Home Assistant**。

Home Assistant 可能会提示面板上已有其他构建版本。如果出现此提示，请在面板上打开应用，关闭对话框，然后再次添加面板。

<a id="the-install-may-have-changed-the-panel"></a>

### 安装可能已改动面板

消息提示安装中途停止、可能未完成，或无法确认是否已完成。在旧版本中，消息提示安装程序“因无法识别的结果而停止”，或无法确认继续操作是否安全。

请暂勿重试自动安装。只有在检查面板和[支持报告](/zh-hans/home-assistant/support-report/)后，才能在修复项中选择**重试**。请查看面板：

- **面板正在显示 Panel Assistant，或可以从应用列表中打开它：** 按照[上一节](#installed-but-not-started-or-checked)的步骤连接它。
- **面板上没有 Panel Assistant：** 请在[集成的问题区](https://github.com/panel-assistant/ha-integration/issues)求助。请附上面板型号、所选版本、完整消息，以及 Home Assistant 日志中包含 `panel_assistant` 的行。

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Home Assistant 中缺少面板的硬件

[硬件页面](/zh-hans/hardware/)说明了每款面板提供哪些硬件功能。

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## 面板一直黑屏或应用卡死

请按照[恢复卡住的面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/)中的步骤操作。请先阅读其中的用电安全建议。如果面板无法恢复，请参阅[更换损坏的面板](/zh-hans/manage/replace-a-panel/)。

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS 与 Let's Encrypt 证书错误

如果只有面板报告证书不受信任，请检查反向代理提供的证书链是否以 `ISRG Root X2` 为根、仅使用 ECDSA，且没有 `ISRG Root X1` 的交叉签名。如果是，请将代理或 ACME 客户端配置为提供以 `ISRG Root X1` 为根的默认证书。

已归档完整 ROM 的壁挂面板包含以下根证书：

- **ISRG Root X1（`6187b673.0`）：** 所有这些面板均包含此根证书。
- **ISRG Root X2（`8794b4e3.0`）：** Android 14 面板（如 Sunworld P76S01 和 ZHICAI SMT1019）包含此根证书。使用 2.8.5 或更新版本固件的 Shelly Wall Display 也包含此根证书。其他已归档的 Android 8.1、9、10 和 11 面板均不包含它。

在 Panel Assistant 1.1 中，面板 `/diag` 报告中的 `[tls-trust]` 一行会显示面板信任其中哪些根证书。

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## 面板时钟或时区不正确

使用 Panel Assistant 1.1 和 1.1 版面板应用时，请确认已开启**使用 Home Assistant 的时间和时区**。面板每五分钟检查一次 Home Assistant 的时间。

如果时钟偏差过大，导致面板无法建立安全连接，可能需要手动校正。

<a id="see-the-panels-live-log"></a>

## 查看面板的实时日志

- **Panel Assistant 1.1：** 在 Panel Assistant 侧边栏中打开**所有面板**，然后选择**日志**。
- **Panel Assistant 1.0：** 使用面板自身页面上的**日志**标签页。

在 1.1 中，请保持该标签页打开。除非设置了日志目标，否则该标签页只在打开期间显示日志行。重启 Home Assistant 会清空其中的日志。

<a id="something-else"></a>

## 其他问题

请在[集成的问题区](https://github.com/panel-assistant/ha-integration/issues)提问。涉及面板应用本身的问题，请在 [ha-paneld 的问题区](https://github.com/panel-assistant/android/issues)提问。请附上面板型号、面板设备页面显示的版本，以及从该页面下载的诊断信息。

发布前请通读诊断信息，删除任何可识别你的面板、网络或 Home Assistant 配置的信息。
