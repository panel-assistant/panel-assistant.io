---
title: 故障排查
description: 壁挂面板常见的问题，以及应先检查什么。
sourceCommit: 03a4ef94d2f13624feee19f2a8df41935d3bc2ac
---

先查看 Home Assistant 中的面板设备，它提供状态传感器和可下载的诊断信息；同时查看面板自身的状态页面：在 Home Assistant 中该面板的设备页面上使用 **访问**。该页面的 `/diag` 报告无需猜测就能回答下方大多数问题。

如果需要实时查看面板正在做什么，该页面的**日志**标签页会实时传输面板应用自身的日志，并遮盖令牌和密码。 在 Panel Assistant 1.1 中，如需在一个列表中查看所有已连接面板的日志行，请在 Panel Assistant 侧边栏中打开**所有面板**并选择**日志**标签页。可按面板、来源（应用、系统或浏览器控制台）和最低级别筛选。当同一页面**设置**中的日志目标为“关闭”时，该标签页只在打开期间实时显示日志行。该标签页只将日志行保存在内存中，因此重启 Home Assistant 会将其清除。选定的目标可以另存一份副本。

![面板网页界面的日志标签页，显示面板应用的实时日志，带有筛选框以及跟随和暂停控件](/screenshots/ui-logs-dark.png)

## 仪表盘空白、只显示一部分，或出现大量脚本错误

先检查系统 WebView。这是首次运行时最常见的故障，远超其他原因。旧版 WebView 恰好会造成这些症状，却看起来像面板应用出错。[更新系统 WebView](/zh-hans/hardware/guides/update-the-webview/)说明了各款面板可用的更新方式。

如果 WebView 已是最新版本，[启动与恢复](/zh-hans/manage/built-in-renderer/#启动与恢复)一节说明了仪表盘加载失败时面板会如何处理，以及如何查看原因。

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS 与 Let's Encrypt 证书错误

如果桌面浏览器能通过 HTTPS 加载 Home Assistant，壁挂面板却报告证书不受信任，请检查反向代理提供的 Let's Encrypt 根证书链，并与下列根证书比较。在 Panel Assistant 1.1 中，面板 `/diag` 报告中的 `[tls-trust]` 一行会显示面板信任其中哪些根证书。

- **ISRG Root X1（`6187b673.0`）：** 所有已归档完整 ROM 的壁挂面板均在 Android 系统 CA 信任库中包含此根证书。标准的 Let's Encrypt RSA 证书链和默认链接至 X1 的 ECDSA 证书在这些面板上开箱即可通过验证。
- **ISRG Root X2（`8794b4e3.0`）：** 在已归档完整 ROM 的壁挂面板中，只有 Android 14 面板（如 Sunworld P76S01 和 ZHICAI SMT1019）以及使用 2.8.5 或更新固件的 Shelly Wall Display 的系统信任库包含此根证书。其他已归档的 Android 8.1、9、10 和 11 面板均不包含它。

若缺少 `ISRG Root X2` 的面板无法验证使用 Let's Encrypt 证书的反向代理，而桌面浏览器可以，请检查代理是否只提供链接至 `ISRG Root X2` 的 ECDSA 证书链，且缺少 `ISRG Root X1` 的交叉签名。请将反向代理或 ACME 客户端配置为提供默认链接至 `ISRG Root X1` 的证书，这样所有面板都能验证证书链，无需降低 TLS 验证要求。

## 仪表盘响应缓慢

原因可能来自面板，也可能来自仪表盘。[性能](/zh-hans/manage/performance/)说明了面板状态页面可以测量什么，以及通常哪些措施有帮助；[硬件参考](/zh-hans/hardware/)对受支持面板进行了性能排序，帮助你判断是否超出了硬件能力。

## 安装程序无法访问面板

通过网络安装时：确认面板地址，并确认面板自身的 **设置** 中仍开启了网络调试（TCP 端口 5555 上的网络 ADB），因为有些面板会在重启后再次关闭它。如果面板出现授权提示，请在面板屏幕上接受。通过 USB 安装时：确认使用的是基于 Chromium 的浏览器，线缆连接的是运行浏览器的电脑，并且已开启 USB 调试。各型号进入开发者选项和开启调试的方式不同，详见 [准备面板](/zh-hans/install/prepare-a-panel/)和 [硬件页面](/zh-hans/hardware/)。如果面板始终无法接受网络连接，请改为 [通过 USB 安装](/zh-hans/install/install-over-usb/)：面板无需网络 ADB，但浏览器仍需连接到 Home Assistant 以获取经过验证的发布版本。

## 网络安装中途停止

当 Home Assistant 停止网络安装时，其消息会说明安装进行到了哪一步。在下面找到与你的消息对应的情况。无论哪种情况，都不要卸载 Panel Assistant、清除其数据或重置面板：面板当前的状态能说明安装停在了哪里。

下述步骤要求再次添加集成时，如果面板已添加，且此消息出现在**配置**或修复中允许更新的过程中，请在那里重试，不要再次添加集成。

### 未安装任何 APK

如果消息说明未安装任何 APK，或未对面板做出任何改动，表示安装在改动之前就停止了。检查面板是否已开机、是否仍以同一地址连接到网络，然后再次添加 Panel Assistant 集成，并输入同一地址。Home Assistant 会在做出任何改动之前重新检查面板。如果安装第二次仍停在同一位置，请查看面板；如果面板上已有 Panel Assistant，请按照下一节操作。

### 已安装，但未启动或未通过检查

如果消息说明 APK 已安装，但 Panel Assistant 未启动或未通过检查，表示应用已在面板上，只缺最后一步。在面板的应用列表中打开 Panel Assistant，并等待设置界面出现。然后以同一地址再次添加 Panel Assistant 集成：应用响应后，Home Assistant 会提供连接选项（“Panel Assistant 已安装但未连接”），不会安装任何内容。如果 Home Assistant 表示已安装应用不是你选择的发布版本，请选择已安装的版本；可以在面板的 Android 设置中，依次打开“应用 › Panel Assistant”查看。如果 Panel Assistant 无法打开，或设置界面始终不出现，请不要重试自动安装，而应按下一节说明求助。

### 安装可能已改动面板

如果消息说明安装程序“因无法识别的结果而停止”、安装可能已改动面板，或 Home Assistant 无法验证结果、无法确认继续操作是否安全，表示 Home Assistant 无法判断面板进行到了哪一步，因此停止操作，而不会猜测。暂时不要重试自动安装。先查看面板：如果正在显示 Panel Assistant 的设置界面或仪表盘，或可以从面板的应用列表中打开应用，请按照上一节连接它。如果面板上没有 Panel Assistant，请在 [集成的问题区](https://github.com/panel-assistant/ha-integration/issues)求助，并附上面板型号、所选版本、完整消息，以及安装时的 Home Assistant 日志行（在日志中搜索 `panel_assistant`）。

## Home Assistant 中缺少面板的硬件

如果部分实体出现，而另一些没有，通常是该型号的硬件配置文件所致，而非连接问题。[硬件页面](/zh-hans/hardware/)说明了每台面板提供哪些实体。

## 面板卡在黑屏或无响应的应用中

大多数壁挂面板没有实体音量键或电源键，因此常规 Android 恢复建议并不适用。[恢复卡住的面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/)先介绍用电安全和不清除数据的修复方法，再列出各面板的厂商恢复方式。

## 面板时钟或时区不正确

使用 Panel Assistant 1.1 和 1.1 版面板应用时，**使用 Home Assistant 的时间和时区**默认开启。面板每五分钟通过现有连接检查一次 Home Assistant 的时间，并在面板允许的情况下更新时钟和时区。时钟偏差过大或时区不一致且面板无法纠正时，会显示警告。Android 的自动时间设置和您指定的 NTP 服务器都会保留。关闭此设置即可将计时交给 Android。如果时钟偏差导致面板无法建立安全连接，可能需要手动校正。

## 其他问题

如果本站或其链接的参考文档中没有答案，请在 [集成的问题区](https://github.com/panel-assistant/ha-integration/issues)提问；涉及面板应用本身的问题，请在 [ha-paneld 的问题区](https://github.com/panel-assistant/android/issues)提问。请附上面板型号、面板设备页面显示的版本，以及下载的诊断信息，因为回答问题首先需要这三项信息。诊断信息已经过脱敏，但公开发布前仍请通读一遍，删除任何残留的、可识别面板、网络或 Home Assistant 配置的信息。
