---
title: '修复'
description: '如何处理 Home Assistant 中的各项 Panel Assistant 修复提示。'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

在 Home Assistant 中打开**设置 → 系统 → 修复**，选择 Panel Assistant 的消息。点击**了解更多**可打开下方对应的章节。如果没有对应章节，请按照修复提示中的说明操作。

如果没有修复提示能解释问题，请参阅[故障排除](/zh-hans/manage/troubleshooting/)。

<a id="从-面板-移除-panel-assistant"></a>

<a id="remove-panel-assistant-from-panel"></a>

## 从 &lt;panel&gt; 移除 Panel Assistant

在你确认之前，面板不会发生任何变化。

- **要保留应用：** 选择**保留 Panel Assistant**。
- **要移除应用：** 选择**移除 Panel Assistant**，阅读[移除的影响和重新安装方法](/zh-hans/manage/removal-risks/)，然后选择**提交**。

移除成功后，面板也会从 Home Assistant 中删除。如果修复提示要求你在面板上为 Home Assistant 授权，请按要求操作，然后再次确认移除。

<a id="panel-app-too-old"></a>

## 面板应用版本过旧

在 Home Assistant 中打开**设置 → 系统 → 更新**，为此面板安装应用更新，然后等待面板重新连接。如果没有可用更新，请按照[面板无法更新时的处理指南](/zh-hans/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)操作。请勿盲目尝试安装旧版本。

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## 面板仍在运行旧版应用

Panel Assistant 1.0 及更高版本无法自动迁移旧版 ha-paneld 应用。替换旧版应用后，面板将成为 Home Assistant 中的新设备，历史记录将重新开始。

1. 在旧版应用的 Web 界面中，打开**安装**，选择**导出设置**。如果版本低于 0.9.5，请改用**配置**页面上的**导出包**。

   移除应用前，请妥善保存导出的文件。默认情况下，该文件不包含密码和令牌，请记下之后还会用到的密码和令牌。

2. 更改主屏幕前，请阅读[移除应用可能对面板造成的影响](/zh-hans/manage/removal-risks/)。请保持网络 ADB 在端口 **5555** 上启用，以便 Panel Assistant 安装新版应用。

   从移除旧版应用到安装新版应用期间，请勿重启面板。某些面板的主屏幕无法打开 Android 设置，包括 Shelly Wall Displays 和固件版本低于 4.0.0 的 Sonoff NSPanel Pro 面板。

   如果面板尚未加入 Panel Assistant，或旧版应用的版本低于 0.9.8，你就需要使用 Android 设置。请立即确认能否[从旧版应用打开 Android 设置](/zh-hans/manage/removal-risks/#opening-android-settings-from-ha-paneld)。如果无法打开，请就此停止，继续使用旧版应用。

   如果你曾使用旧版应用来减少厂商应用的干扰，请打开旧版应用的**安装**页面，选择**恢复主屏幕**。如果版本低于 0.9.8，请改为在**厂商软件包**下，逐一选择各应用旁的**重新启用**（版本低于 0.9.5 时，此选项位于**配置**页面）。

3. 移除旧版应用。如果面板已加入 Panel Assistant，且旧版应用的版本为 0.9.8 或更高，请在 Home Assistant 中打开该面板的**配置**菜单。

   选择**从此面板移除**，然后选择**提交**。此操作会卸载旧版应用，并从 Home Assistant 中删除该面板。

   如果不符合上述条件，或移除过程中出现无法解决的错误而中断，请从旧版应用打开 Android 设置。在“应用”下，先选择其他主屏幕应用作为默认应用。然后打开 ha-paneld，选择**卸载**。

   如果无法打开 Android 设置，或没有其他主屏幕应用可供选择，请勿卸载。请继续使用旧版应用。请勿重置面板。

4. 如果 Panel Assistant 中仍有此面板的条目，请将其移除。然后使用当前版本的 Panel Assistant [添加面板](/zh-hans/install/installing-ha-paneld/)。提示选择版本时，请选择 1.0 系列的最新版本。应用 1.1.0-rc2 及更高版本无法导入旧应用的设置。

   在链接指向的面板设置页面上完成设置，然后返回 Home Assistant，选择**提交**。

5. 在新版应用的 Web 界面中，打开**安装**，选择**导入设置…**，然后选择之前导出的文件。应用更改前，请先检查更改内容。

   MQTT 设置不会随之导入。旧版应用的默认设置可能会覆盖新版应用的默认设置，因此请在**配置**页面检查语音助手和实体过滤器。

6. 打开**配置 → Home Assistant 连接**，选择**浏览器登录**旁的**重新连接**。导入操作可能会清除部分登录信息。

   确认仪表盘能正常加载，且面板在 Home Assistant 中显示为已连接。然后更新使用旧实体的自动化。

<a id="panel-permissions"></a>

## 面板权限

面板的部分功能需要 Android 授权后才能使用。仪表盘仍可正常使用。

1. 在面板上打开 Android 设置 → 应用 → Panel Assistant。授予其中列出的相机、麦克风和通知权限。
2. 在“特殊应用权限”下，允许“修改系统设置”和“显示在其他应用的上层”。
3. 在“无障碍”下启用 Panel Assistant。
4. 返回修复提示，选择**提交**。

开启相机时需要相机权限。开启相机或语音功能时需要麦克风权限。

<a id="finish-setting-up"></a>

## 完成设置

1. 确保面板已开机并已连接。如有需要，请完成面板的设置向导。
2. 等待该面板上正在进行的安装或更新完成。
3. 打开修复提示，选择**立即完成设置**（如果有此选项），然后选择**提交**。
4. 如果面板提示你为 Home Assistant 授权，请确认授权。如果 Android 请求授予设备管理员权限，请确认授权，以便应用锁定屏幕。

如果仍然失败，请解决修复提示中**检查结果**下列出的问题，然后重试。

要让面板保持现状，请选择**不再询问**（如果有此选项）。下次你为该面板启动安装或更新时，系统会再次执行设置步骤。

<a id="panel-proximity-setup"></a>

## 面板接近传感器设置

设置好接近传感器后，才能挥手唤醒面板。支持触摸唤醒的面板仍可用触摸方式唤醒。

1. 打开此面板的**配置**页面，找到**在场检测与唤醒**，选择**在面板上设置接近传感器**。
2. 站在面板前，按照面板上的说明操作。

如果不想使用此功能，或无法完成设置，请关闭**挥手唤醒**，或选择**忽略**此修复提示。

当**在场检测**设为**自动**、**手动**或**混合**时，自动休眠可能也需要进行相同的设置。在传感器校准完成前，自动休眠会暂停。在某些面板上，**自动**和**混合**模式可以根据你的触摸操作进行学习。

<a id="dashboard-unfiltered"></a>

## 仪表盘未过滤实体

面板正在加载 Home Assistant 的所有实体，而非仅加载仪表盘使用的实体。

1. 在 Panel Assistant 侧边栏中打开此面板，然后打开**实体**，查看面板正在等待什么。
2. 如果标记的规则需要你决定如何处理，请在此处逐一做出选择。
3. 如果 Home Assistant 拒绝了登录请求，请从**配置**页面重新登录。
4. 如果 Panel Assistant 为该面板提供了更新版本的浏览器引擎，请安装。

随后，面板会恢复加载经过过滤的仪表盘，修复提示也会自动消失。

<a id="voice-microphone-silent"></a>

## 语音助手麦克风仅录到静音或稳定的背景噪声

麦克风检查时只录到静音或稳定的背景噪声，因此面板目前未监听唤醒词。

1. 在 Panel Assistant 侧边栏中打开此面板，然后打开**配置 → 语音助手**。
2. 关闭语音助手再重新开启，以再次运行检查。
3. 如果检查仍然失败，请更改同一卡片中高级设置下的**音频源**。

检查通过后，修复提示会消失。关闭语音功能也会清除此提示。

<a id="voice-microphone-no-audio"></a>

## 语音助手麦克风无音频输入

麦克风检查时未收到任何音频，因此面板目前未监听唤醒词。请按照[语音助手麦克风仅录到静音或稳定的背景噪声](#voice-microphone-silent)中的步骤操作。

<a id="voice-microphone-no-audio-detail"></a>

## 语音助手麦克风无音频输入的详细信息

麦克风检查时未收到任何音频，修复提示中显示了面板报告的错误。请按照[语音助手麦克风仅录到静音或稳定的背景噪声](#voice-microphone-silent)中的步骤操作。

<a id="wake-word-kept"></a>

## 已保留唤醒词

此面板在同一唤醒词 ID 下有自己的模型，因此未使用共享模型。如果这正是你的本意，无需操作。

要使用共享模型，请在 Panel Assistant 中打开该面板，然后依次选择**设置**、**唤醒词**。在 1.1 中，请先展开**语音**卡片的高级设置。

在此处导入共享模型配套的 .json 清单文件和 .tflite 文件。这会替换共享副本，并可能更新其他面板。

如果面板显示的是**在所有面板上更改**，请按照[替换共享唤醒词](/zh-hans/manage/custom-wake-words/#replacing-a-shared-wake-word)中的说明操作。你需要备齐这两个文件，并为它们指定一个新名称。如果没有这两个文件，请保持现状。

<a id="wake-word-refused"></a>

## 唤醒词被拒绝

此面板拒绝了共享唤醒词。其余唤醒词仍可正常使用。

1. 根据修复项中给出的原因，修正或重新训练 microWakeWord 模型。
2. 在 Panel Assistant 中打开此面板，然后依次选择**配置**、**唤醒词**。
3. 在 1.1 中，请先展开**语音**卡片的高级设置。导入配套的 .json 清单文件和 .tflite 文件。这会替换共享副本，并可能更新其他面板。
4. 如果希望面板监听该唤醒词，请选中它。

如果面板显示的是**在所有面板上更改**，请使用修正后的文件，按照[替换共享唤醒词](/zh-hans/manage/custom-wake-words/#replacing-a-shared-wake-word)中的说明操作。在新唤醒词能正常使用之前，请保留旧唤醒词，因为一旦移除，所有面板上的旧唤醒词都会被移除。

<a id="volume-number-removed"></a>

## 音量数值实体已移除

现在由面板的媒体播放器控制音量，单独的音量数值实体已移除。

1. 打开“自动化”或“脚本”，找到修复项中列出的自动化或脚本。
2. 将针对已移除数值实体的 number.set_value 操作替换为针对面板媒体播放器的 media_player.volume_set 操作。
3. 将 volume_level 设为 0 到 1 之间的值，例如 0.5 表示 50%。
4. 更新所有其他对旧数值实体的引用，保存并逐一检查是否正常工作。然后忽略该修复项。

<a id="restart-required"></a>

## 需要重启

Home Assistant 仍在运行上一版本的 Panel Assistant。准备好重启 Home Assistant 时，请打开修复项并选择**提交**。

<a id="panel-user-mismatch"></a>

## 面板用户不匹配

一名已登录的 Home Assistant 用户请求以此面板的身份连接。只有在你确实为此面板设置了修复项中指明的用户时，才可选择**提交**。如果此请求出乎你的预料，请关闭对话框并忽略该修复项。

如果面板已有其他账号，确认后将不再接受原账号。

<a id="no-update-route"></a>

## 无可用的更新途径

请按照[面板无法更新时的处理指南](/zh-hans/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)操作。仅在指南要求时，才恢复调试访问权限或通过 USB 重新连接。

面板会继续使用当前版本的应用正常运行。

<a id="merged-panel-identity"></a>

## 面板身份标识已合并

多个面板上报了相同的身份标识，因此 Home Assistant 无法区分它们。

1. 更新每个受影响面板上的应用，让各面板上报各自的身份标识。
2. 在 Home Assistant 中删除合并后的设备。这也会删除该设备的控件、传感器、存储历史记录和唤醒录音，但不会删除面板上的应用或其设置。
3. 逐个重新添加面板。
4. 检查早期版本禁用的所有实体。这些实体不会自动恢复。

<a id="installer-failure"></a>

## 安装程序出错

打开修复项中的[支持报告](/zh-hans/home-assistant/support-report/#copy-the-report-instead)，解决报告指出的问题，然后选择**重试**。

在确认已安装的内容之前，请勿开始新的自动安装，也不要执行卸载或重置操作。请参阅[安装恢复](/zh-hans/manage/troubleshooting/#a-network-install-stopped-partway)。

**清除错误**会删除报告，不会对面板做任何更改。

<a id="installer-failure-authorization-failed"></a>

## 安装程序出错：授权失败

安装已停止，尚未对面板做任何更改。请使用相同的地址重新添加面板，如果面板提示授权，请在面板上批准 Home Assistant 的请求。如果仍然失败，请发送[支持报告](/zh-hans/home-assistant/support-report/)。

<a id="installer-failure-preflight-rejected"></a>

## 安装程序出错：未通过预检

面板未通过检查，因此未安装应用。请解决[支持报告](/zh-hans/home-assistant/support-report/#copy-the-report-instead)中指出的问题。确认所选面板和发布版本仍符合你的要求，然后选择**重试**。

<a id="installer-failure-artifact-rejected"></a>

## 安装程序出错：安装包被拒绝

无法验证发布版本或完成安装准备，因此未安装应用。请解决[支持报告](/zh-hans/home-assistant/support-report/#copy-the-report-instead)中指出的问题，然后通过修复项重试。

<a id="installer-failure-transport-failed"></a>

## 安装程序出错：传输失败

Home Assistant 无法完成应用的传输或安装。请恢复面板的连接，然后选择**重试**。Panel Assistant 会先检查面板，再继续操作。

<a id="installer-failure-install-failed"></a>

## 安装程序出错：安装失败

Android 拒绝了安装。请解决[支持报告](/zh-hans/home-assistant/support-report/#copy-the-report-instead)中的 Android 错误，然后选择**重试**。

<a id="installer-failure-launch-failed"></a>

## 安装程序出错：启动失败

应用已安装，但未能启动。请从面板的应用列表中打开 Panel Assistant，然后选择**重试**。如果无法打开，请查看[支持报告](/zh-hans/home-assistant/support-report/#copy-the-report-instead)。

<a id="installer-failure-health-check-failed"></a>

## 安装程序出错：健康检查失败

Home Assistant 未收到应用通过 TCP 端口 8888 发回的响应。

1. 确认面板已开机并连接到平时使用的网络，然后在面板上打开 Panel Assistant。
2. 在路由器中检查面板的地址是否与你在 Home Assistant 中输入的地址一致。
3. 如果一致，请在防火墙或网络规则中允许 Home Assistant 通过 TCP 端口 8888 访问面板。
4. 使用面板当前的地址重新添加面板。
5. 如果之后仍显示该修复项，请选择**清除错误**。

<a id="installer-failure-ambiguous-mutation"></a>

## 安装程序出错：无法确定是否已更改面板

Panel Assistant 无法确定此次失败的尝试是否对面板做了更改。请勿为了清除此消息而卸载应用、清除应用数据或重置面板。

查看修复项中的[支持报告](/zh-hans/home-assistant/support-report/#copy-the-report-instead)。

如果面板上已安装 Panel Assistant 且能正常打开，请选择**重试**。否则，请先[寻求帮助](/zh-hans/manage/troubleshooting/#the-install-may-have-changed-the-panel)，再重试。

<a id="installer-failure-verification-required"></a>

## 安装程序出错：需要验证

Panel Assistant 必须先检查面板，才能继续安装任何内容。

请勿为了清除此消息而卸载应用、清除应用数据或重置面板。请查看[支持报告](/zh-hans/home-assistant/support-report/#copy-the-report-instead)。

如果面板上已安装 Panel Assistant 且能正常打开，请选择**重试**。否则，请先[寻求帮助](/zh-hans/manage/troubleshooting/#the-install-may-have-changed-the-panel)，再重试。

<a id="installer-failure-update"></a>

## 安装程序出错：更新异常

Home Assistant 无法确认更新是否已完成。应用可能已更新，但其浏览器引擎（WebView）尚未更新。在情况未明时，请勿卸载应用或重置面板。

1. 如果修复项提供**允许更新**选项，请使用该选项在面板上为 Home Assistant 授权。
2. 查看[支持报告](/zh-hans/home-assistant/support-report/#copy-the-report-instead)，解决报告中指出的连接或安装问题。
3. 选择**重试**。如果只剩浏览器引擎需要更新，且应用版本已确认，则不会重新安装应用。

如果无法更新浏览器引擎，请参阅 [WebView 指南](/zh-hans/hardware/guides/update-the-webview/)。

<a id="installer-failure-retry-hold"></a>

## 安装程序出错：重试已暂停

安全检查或意外错误导致重试暂停。在确认已安装的内容之前，请勿重新安装、卸载或重置。

解决[支持报告](/zh-hans/home-assistant/support-report/#copy-the-report-instead)中指出的问题。确认所选面板和发布版本仍符合你的要求，然后选择**重试**。

<a id="panel-address-unreachable"></a>

## 无法访问面板地址

Home Assistant 仍可控制面板，但面板已保存的地址不再响应。请将面板重新连接到你的网络，或使用面板的当前地址[重新添加同一块面板](/zh-hans/install/installing-ha-paneld/)。请勿批准使用该地址的其他面板。

<a id="panel-address-unverified"></a>

## 面板地址未验证

Home Assistant 仍可控制面板，但无法验证面板的地址。请将面板重新连接到你的网络，或使用面板的当前地址[重新添加同一块面板](/zh-hans/install/installing-ha-paneld/)。请勿批准使用该地址的其他面板。

<a id="panel-identity-mismatch"></a>

## 面板身份不匹配

此面板的地址上可能有另一块面板或另一个安装实例在响应，因此系统拒绝接收其状态信息，也不允许对其进行控制。

请检查面板及其地址。如果面板的地址已更改，请使用当前地址重新添加该面板。切勿仅因地址与原来相同就批准不同的面板身份。

<a id="panel-link-shared"></a>

## 多个条目共用面板连接

Panel Assistant 无法确定重装后的面板属于哪个现有条目。请保留仍在使用的面板条目。仅移除不再使用的条目，或单独添加重装后的面板。

<a id="panel-identity-confirmation"></a>

## 确认面板身份

Panel Assistant 无法将身份已更改的面板与其现有配置对应起来。请逐一核对列表中所有面板的名称和地址。仅当确认列表中的每块面板都与其现有配置相符时，才选择**提交**。

<a id="installer-failure-adb-authorization"></a>

## 安装程序出错：ADB 授权失败

1. 在修复项中选择**允许更新**，然后选择**提交**。
2. 在指定的面板上，勾选**一律允许使用这台计算机进行调试**，然后点按**允许**。
3. 返回修复项，选择**重试**。

<a id="adb-update-authorization"></a>

## ADB 更新授权

在面板授权之前，Home Assistant 无法更新此面板。打开修复项，选择**提交**。在指定的面板上，勾选**一律允许使用这台计算机进行调试**，然后点按**允许**。

<a id="home-assistant-certificate"></a>

## Home Assistant 证书

面板已登录，但无法验证其 Home Assistant 地址所用的证书。恢复证书需要 Panel Assistant 1.1 和支持此功能的面板应用。

1. 如果修复项显示正在恢复，请等待面板重新连接。
2. 否则，请检查面板上的地址是否指向你的 Home Assistant。
3. 检查证书是否在有效期内，且适用于该地址。
4. 如果证书由反向代理提供，请为代理配置面板已信任的证书。你也可以使用具有受信任证书的 Home Assistant 地址。

部分面板在断开连接五分钟后，可以重新开启受管理的网络 ADB 以恢复证书。重新连接后，面板会再次将其关闭。

<a id="local-https-for-new-panels"></a>

### 为新面板启用本地 HTTPS

如果 Home Assistant 使用明文 HTTP 提供服务，你可以为新面板添加单独的 HTTPS 地址。这需要 Panel Assistant 1.1.0-rc2 或更高版本以及支持此功能的面板应用。

1. 在 Home Assistant 中，打开**设置 → 设备与服务 → Panel Assistant**，然后在任一面板上选择**设置**。
2. 选择**本地 HTTPS**，开启**为新面板启用本地 HTTPS**，然后选择**提交**。

该地址使用检测到的 Home Assistant 私有地址和 TCP 端口 8124。当前的 HTTP 端口、现有客户端和已配置的面板均保持不变。

在新面板上完成登录，以便面板使用该地址和证书。

<a id="panel-storage-low"></a>

## 面板存储空间不足

面板仍能正常工作，但剩余空间可能不足以安装下一次应用更新。

1. 重启面板，如果出现提示，请解锁。
2. 十分钟后如果修复提示仍在，请在面板的 Android 设置中卸载不使用的应用。

请保留面板上的 Panel Assistant 及其数据。清除应用数据会删除设置和配对信息。

<a id="another-home-assistant"></a>

## 另一个 Home Assistant

此面板已配置为连接另一个 Home Assistant。将其添加到此处不会更改面板已保存的服务器或账号。

如果面板应继续使用另一台服务器，请保留其原有设置并忽略此修复项。要改为连接到此处，请按以下步骤操作：

1. 在面板本机的屏幕上打开**设置**，然后选择 **Home Assistant 连接**。
2. 输入此 Home Assistant 的地址并保存。
3. 重新连接，然后用你想为面板指定的账号登录。

<a id="entity-filter-not-converged"></a>

## 实体筛选器未收敛

至少 30 分钟以来，面板一直未接受同一项实体筛选器更新。面板的仪表盘仍在使用原来的一组实体。此修复项自 Panel Assistant 1.1 起提供。

如果仪表盘上有内容缺失或未更新，请重启面板。如有提示，请解锁面板。面板接受更新后，此修复项会自动消失。

<a id="entity-filter-analysis-unavailable"></a>

## 实体筛选器分析不可用

Panel Assistant 无法读取或分析某个仪表盘。请检查该仪表盘能否在 Home Assistant 中打开。如果此状态持续存在，请前往**设置 → 系统 → 日志**查看 Panel Assistant 的错误信息。

此状态自 Panel Assistant 1.1 起提供。

<a id="panel-storage-writes"></a>

## 面板存储写入量

面板仍可正常工作。近期面板的存储写入量过大，可能导致存储设备提前老化。修复项会显示面板的每日写入量及该面板的写入量上限。

1. 请安装 Home Assistant 为此面板提供的所有应用更新。新版应用的写入量更低。
2. 在面板的 Android 设置中卸载不用的应用。请保留面板上的 Panel Assistant 及其数据。
3. 如果一周后此修复项仍未消失，请打开它，选择**咨询开发者**，保持选中**自动**，然后选择**提交**。

仅有一天写入量较高（例如更新应用时）通常不会触发此修复项。只有连续三至七天的平均写入量较高时才会触发，平均值下降后便会自动消失。这可能需要几天时间。

要更快了解更改是否有效，请查看面板设备页面上的**每日存储写入量**。该值反映过去一天的写入量。

此修复项自 Panel Assistant 1.1 起提供。

<a id="home-screen-kept"></a>

## 已保留原主屏幕

此面板上的 Android 保留了自带的启动器作为主屏幕。Panel Assistant 仍在运行，设置已完成。请选择**忽略**。

<a id="root-access-lost"></a>

## 已失去 root 权限

重启面板以恢复 root 权限。如果面板未设置屏幕锁，Home Assistant 可以通过修复项重启面板。否则，请手动重启面板并解锁。
