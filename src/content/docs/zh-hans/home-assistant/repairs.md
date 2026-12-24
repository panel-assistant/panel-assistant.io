---
sourceCommit: 909b9380c8cfacc743c099e74e56e8ef2524d3b8
title: 修复
description: Panel Assistant 各项修复提示的含义、出现原因以及解决方法。
---

在 Home Assistant 中打开 **设置 → 系统 → 修复**，选择 Panel Assistant 消息。第一个链接会打开相关设置或恢复步骤。使用**了解更多**查看下方说明。

在 Panel Assistant 1.1 中，如果您在修复项中选择**提交**后页面仍然打开并显示错误，可以在该页面选择 **重试**、**发送给开发者** 或 **支持报告**。

排查安装或更新失败时，请保留已保存的支持报告。**清除错误**操作会删除该报告；它不会更改面板。

检查报告和面板后，才可使用现有修复中的受保护**重试**操作。安装状态未知时，不要重新启动自动安装、卸载或重置。请参阅[安装恢复](/zh-hans/manage/troubleshooting/#网络安装中途停止)和[支持报告](/zh-hans/home-assistant/support-report/)。

## 查找修复提示

- [从 &lt;面板&gt; 移除 Panel Assistant](#从-面板-移除-panel-assistant)
- [面板应用过旧](#panel-app-too-old)
- [面板仍运行旧应用](#old-app-needs-090)
- [面板权限](#panel-permissions)
- [完成面板设置](#finish-setting-up)
- [面板接近感应设置](#panel-proximity-setup)
- [仪表盘未过滤](#dashboard-unfiltered)
- [语音麦克风静音](#voice-microphone-silent)
- [语音麦克风无音频](#voice-microphone-no-audio)
- [语音麦克风无音频详情](#voice-microphone-no-audio-detail)
- [保留了唤醒词](#wake-word-kept)
- [拒绝了唤醒词](#wake-word-refused)
- [音量数值实体已移除](#volume-number-removed)
- [需要重启](#restart-required)
- [面板用户不匹配](#panel-user-mismatch)
- [没有更新途径](#no-update-route)
- [面板身份已合并](#merged-panel-identity)
- [安装程序失败](#installer-failure)
- [安装程序失败：授权失败](#installer-failure-authorization-failed)
- [安装程序失败：预检拒绝](#installer-failure-preflight-rejected)
- [安装程序失败：安装包拒绝](#installer-failure-artifact-rejected)
- [安装程序失败：传输失败](#installer-failure-transport-failed)
- [安装程序失败：安装失败](#installer-failure-install-failed)
- [安装程序失败：启动失败](#installer-failure-launch-failed)
- [安装程序失败：健康检查失败](#installer-failure-health-check-failed)
- [安装程序失败：更改状态不明确](#installer-failure-ambiguous-mutation)
- [安装程序失败：需要验证](#installer-failure-verification-required)
- [安装程序失败：更新](#installer-failure-update)
- [安装程序失败：重试暂停](#installer-failure-retry-hold)
- [面板地址无法访问](#panel-address-unreachable)
- [面板地址未验证](#panel-address-unverified)
- [面板身份不匹配](#panel-identity-mismatch)
- [面板链接共用](#panel-link-shared)
- [面板身份确认](#panel-identity-confirmation)
- [安装程序失败：ADB 授权](#installer-failure-adb-authorization)
- [ADB 更新授权](#adb-update-authorization)
- [Home Assistant 证书](#home-assistant-certificate)
- [面板存储空间不足](#panel-storage-low)
- [另一个 Home Assistant](#another-home-assistant)

## 从 &lt;面板&gt; 移除 Panel Assistant

**含义：** 有人在此面板的设备页面上按下了**从此面板移除**。此按钮会创建一项待确认的请求，面板维持原状。

**原因：** Panel Assistant 会先请您确认，然后才开始交还主屏幕并尝试卸载 ha-paneld。移除成功后，Home Assistant 也会删除该面板。

**解决方法：** 要撤回请求，请在修复项的菜单中选择**保留 Panel Assistant**。要继续，请选择**移除 Panel Assistant**，阅读[移除会执行哪些操作以及如何重新安装](/zh-hans/manage/removal-risks/)，然后选择**提交**。如果修复项要求您在面板上授权 Home Assistant，请按照提示操作，并在确认表单再次出现时重新确认移除。

<a id="panel-app-too-old"></a>

## 面板应用过旧

**含义：**Home Assistant 无法通过当前连接协议查看或控制面板。

**原因：**面板应用未报告受支持的连接协议，或其协议范围与此 Panel Assistant 能提供的范围不重叠。

**解决方法：**打开 Home Assistant 更新，为此面板安装可用的兼容应用更新，然后等待重新连接。如果没有可用更新，请使用更新恢复指南；不要盲目降级。

<a id="old-app-needs-090"></a>
<a id="旧版应用需要-090"></a>

## 面板仍运行旧应用

**含义：**此面板仍运行旧 ha-paneld 应用。当前 Panel Assistant 无法自动迁移它。

**原因：**1.0 移除了从旧 ha-paneld 应用自动迁移的功能。

**解决方法：**使用当前版本的 Panel Assistant 替换旧应用。这会替换应用并创建新的 Home Assistant 设备：历史记录会重新开始，使用旧实体的自动化需要检查。此方式无需降级 Panel Assistant。

1. 在旧应用的网页界面中打开**安装**，使用**导出设置**。移除应用前先保存文件。导出默认不包含密码和令牌，因此请保留需要重新输入的凭据。
2. 如果曾使用旧应用停用厂商应用，请先在其**安装**页面使用**恢复主屏幕**，再移除旧应用。保持端口 **5555** 上的网络 ADB 启用，以便 Panel Assistant 安装新应用。
3. 通过 ADB 连接面板，仅移除旧应用：

   ```sh
   adb connect PANEL_IP:5555
   adb uninstall io.github.maxlyth.hapaneld
   ```

   将 `PANEL_IP` 替换为面板地址。不要重置面板。

4. 如果此面板在 Home Assistant 的 Panel Assistant 中已有条目，请移除该条目。安装当前 Panel Assistant 后，[添加面板](/zh-hans/install/installing-ha-paneld/)以安装当前应用。完成链接指向的面板设置页面，包括名称、Home Assistant 地址、登录和仪表盘，然后返回 Home Assistant 并选择**提交**。
5. 在新应用的网页界面中打开**安装**，选择**导入设置…**，再选择导出的文件。应用前先查看变更列表。MQTT 设置不会迁移。保存为旧应用默认值的设置可能覆盖新应用的默认值，因此之后请在**设置**页面检查语音助手和实体过滤器。
6. 导入后，打开**设置 → Home Assistant 连接**，使用**浏览器登录**旁的**重新连接**再次登录。导入可能清除部分登录信息，导致下次刷新令牌时出现 **Home Assistant 登录被拒绝**。确认仪表盘可以加载、面板在 Home Assistant 中可以连接，然后检查设置和自动化。

<a id="panel-permissions"></a>

## 面板权限

**含义：**Android 尚未授予某些权限，因此部分面板功能无法工作。仪表盘仍可使用。

**原因：**旧版安装或 Android 权限变更可能使所需授权缺失。启用摄像头时需要摄像头权限；启用摄像头或语音时需要麦克风权限。功能状态未知时，警告会保留，直到能够检查。

**解决方法：**在面板实机上打开 Android 设置 → 应用 → Panel Assistant。允许列出的摄像头、麦克风和通知权限。在特殊应用权限下，允许修改系统设置和显示在其他应用上层，然后在无障碍功能中启用 Panel Assistant。如果导航设为滑动显示或始终显示，但缺少悬浮层权限，请从仪表盘底部向上滑动，打开展示在其他应用上层设置，允许后返回并再次滑动。返回修复并提交。Home Assistant 必须重新验证所有相关授权；读取失败或仅更新应用都不能关闭此修复。

<a id="finish-setting-up"></a>

## 完成面板设置

**含义。** 安装或更新后，最后一个设置步骤尚未完成。此步骤会应用该面板型号的设置，并在收到相关请求时将 Panel Assistant 设为主屏幕。此步骤还可能授予面板应用设备管理员权限，以便锁定屏幕。

**原因。** Panel Assistant 需要收到目标面板的最新响应。面板本身必须已经完成设置，而且连接必须允许 Panel Assistant 执行此步骤。设置检查通过且面板确认主屏幕设置请求已不再等待处理后，Panel Assistant 会清除此修复。如果设置过程中请求了设备管理员权限，Android 必须确认已授予该权限。如果提交后修复中显示 **检查结果**，其中会指出是哪项检查中止了这次尝试。

**解决方法。**请确保面板已开机并连接。如有需要，完成面板上的设置向导，并等待面板上正在进行的安装或更新结束。打开修复，如果有**立即完成设置**选项，请选择它，然后选择**提交**。如果面板提示授权 Home Assistant，请在面板上批准。如果检查仍然失败，请先解决报告的问题，再重试。

如果修复提供**不再询问**选项，选择它即可清除修复并保持面板现状。下次为该面板启动安装或更新时，会再次执行此设置步骤。Panel Assistant 1.0.4 会直接显示**提交**按钮。如果面板仍未准备就绪，会显示常规错误消息。

<a id="panel-proximity-setup"></a>

## 面板接近感应设置

**含义：**在设置好接近传感器之前，面板无法通过挥手唤醒。接近感应是可选功能：触摸屏幕始终可以唤醒面板，只有挥手唤醒需要它。

**原因：**挥手唤醒已开启，但面板报告接近传感器尚未保存校准。校准需要测量当前安装环境，并有人站在面板前。

**解决方法：**要使用挥手唤醒，请打开此面板的设置页面，在存在与唤醒中选择在面板上设置接近传感器，然后按照面板上的提示操作，约需一分钟。仪表盘上的打开接近传感器设置操作也可从面板上启动此流程。面板报告已保存校准后，此修复会自行清除。如果您不想通过挥手唤醒面板，或无法在您的面板上完成设置，请关闭其挥手唤醒开关，或在修复中选择忽略。

<a id="dashboard-unfiltered"></a>

## 仪表盘未过滤

**含义：**面板显示的仪表盘包含 Home Assistant 的所有实体，而非仅包含仪表盘使用的实体。

**原因：**面板学习仪表盘使用哪些实体时，会先显示说明等待原因的画面。如果等待超过 90 秒，面板会显示未过滤的仪表盘，以免您无法使用。短时间未过滤只会在 Home Assistant 日志中产生警告；如果仪表盘在 30 分钟后仍未过滤，才会出现此修复。常见原因包括 Home Assistant 未回应扫描、Home Assistant 拒绝登录、仪表盘规则需要您决定，以及浏览器引擎过旧而无法过滤。面板会在仪表盘后台继续尝试。

**解决方法：**在 Panel Assistant 侧边栏中打开此面板，然后打开实体，查看等待原因。在那里决定如何处理标记的规则；如果 Home Assistant 拒绝登录，请从设置重新登录。如果 Panel Assistant 提供更新的浏览器引擎，请安装。面板会自行恢复为过滤后的仪表盘，此修复也会清除。

<a id="voice-microphone-silent"></a>

## 语音麦克风静音

**含义：**麦克风采集检查只录到静音，因此面板没有监听唤醒词。

**原因：**检查只发现静音或不变的音频底噪。

**解决方法：**在 Panel Assistant 侧边栏中打开此面板，然后打开设置 → 语音助手。关闭后重新开启以再次运行检查。如果仍失败，请更改同一语音卡片中的音频源；直接链接会显示此高级设置。检查成功会清除此修复。关闭语音也会撤销它，因为不再请求监听。

<a id="voice-microphone-no-audio"></a>

## 语音麦克风无音频

**含义：**麦克风采集检查未收到音频，因此面板没有监听唤醒词。

**原因：**Android 音频采集未提供音频，也没有更具体的错误。

**解决方法：**在 Panel Assistant 侧边栏中打开此面板，然后打开设置 → 语音助手。关闭后重新开启以再次运行检查。如果仍失败，请更改同一语音卡片中的音频源；直接链接会显示此高级设置。检查成功会清除此修复。关闭语音也会撤销它，因为不再请求监听。

<a id="voice-microphone-no-audio-detail"></a>

## 语音麦克风无音频详情

**含义：**麦克风采集检查未收到音频，因此面板没有监听唤醒词。

**原因：**Android 音频采集未返回音频；面板报告的详情说明了采集错误。

**解决方法：**在 Panel Assistant 侧边栏中打开此面板，然后打开设置 → 语音助手。关闭后重新开启以再次运行检查。如果仍失败，请更改同一语音卡片中的音频源；直接链接会显示此高级设置。检查成功会清除此修复。关闭语音也会撤销它，因为不再请求监听。

<a id="wake-word-kept"></a>

## 保留了唤醒词

**含义：**此面板保留了共用唤醒词 ID 下自己的模型，因此没有使用共用模型。

**原因：**已安装模型的 SHA-256 与共用模型不同，也不是先前共用模型的副本。Panel Assistant 会保留独立导入的模型，而不会覆盖。

**解决方法：**在 Panel Assistant 中打开此面板，然后打开设置、唤醒词。如果希望在此使用共用模型，请在此面板导入匹配的 .json 清单和 .tflite 模型。如果这是有意保留的模型，请保持不变；自动共享绝不会替换它。通过侧边栏导入时，也会将导入的模型设为共用副本；共享不会激活唤醒词。

通过侧边栏导入会替换共用副本，并可能更新其他面板。请参阅[自定义唤醒词](/zh-hans/manage/custom-wake-words/)。

<a id="wake-word-refused"></a>

## 拒绝了唤醒词

**含义：**共用唤醒词未安装到此面板；其他已安装唤醒词仍可用。

**原因：**面板拒绝了导入的模型，并报告原因。模型可能有无效清单、超出限制、无法通过唤醒词引擎检查或保存失败。一台面板接受的模型可能被另一台拒绝。

**解决方法：**在 Panel Assistant 中打开此面板，然后打开设置、唤醒词。根据报告原因修正或重新训练 microWakeWord 模型，再在那里导入匹配的 .json 清单和 .tflite 文件。导入时会显示面板响应，被拒绝时保留上一个可用模型。共享不会激活唤醒词；如果希望面板监听它，请选中它。不受支持的旧版应用命令和连接超时会产生警告，而非此修复。

通过侧边栏导入会替换共用副本，并可能更新其他面板。请参阅[自定义唤醒词](/zh-hans/manage/custom-wake-words/)。

<a id="volume-number-removed"></a>

## 音量数值实体已移除

**含义：**自动化或脚本仍引用已从面板移除的独立音量数值实体，而该面板现已具有媒体播放器。这些操作需要更新。

**原因：**面板媒体播放器现在负责音量。Home Assistant 启动后，Panel Assistant 只移除该面板原来的音量数值实体，并列出仍引用它的自动化和脚本。

**解决方法：**打开自动化或脚本，找到修复中列出的项目。将以已移除数值实体为目标的 number.set_value 操作替换为以面板媒体播放器为目标的 media_player.volume_set；将 volume_level 设为 0 到 1，例如 0.5 表示 50%。根据其他引用的用途更新它们。保存并检查自动化或脚本可正常工作后，忽略此修复。Panel Assistant 不会自动重写它们。

<a id="restart-required"></a>

## 需要重启

**含义：**Home Assistant 仍在运行先前版本的 Panel Assistant。

**原因：**已安装集成的版本/构建与 Home Assistant 已加载的代码不同。

**解决方法：**打开修复，检查已安装与运行中的版本，准备好重启 Home Assistant 并加载已安装版本后，选择提交。

<a id="panel-user-mismatch"></a>

## 面板用户不匹配

**含义：**一个面板账户请求正在等待您的确认。

**原因：**已登录的 Home Assistant 用户请求以此面板身份连接。首次绑定或更改已保存账户需要您的批准。

**解决方法：**打开修复，将列出的面板和用户与您有意设置的账户进行比较。只有认识此请求时才选择提交。如果面板已有不同账户，确认变更后将停止接受该账户。如果请求出乎意料，请关闭对话框并忽略问题：任何已登录用户都可以请求面板连接。

<a id="no-update-route"></a>

## 没有更新途径

**含义：**Panel Assistant 无法安装应用更新；面板保留当前应用版本，其他功能仍正常工作。

**原因：**面板不再提供可用的更新途径，可能发生在固件变更或重置后。

**解决方法：**按照[无法更新面板的指南](/zh-hans/manage/updates-and-recovery/#无法更新的面板)操作。恢复方式取决于型号和固件：仅在指南要求时恢复调试访问或重新通过 USB 连接。Home Assistant 获得可用更新途径后，此修复会清除。

<a id="merged-panel-identity"></a>

## 面板身份已合并

**含义：**多个条目声明同一身份，因而无法安全确定原生连接的归属。

**原因：**克隆的标识符或历史共用标识符使会话归属不明确；集成拒绝选择面板。

**解决方法：**更新所有受影响面板实机上的应用，使每台都报告自己的身份。然后在 Home Assistant 删除已合并的设备，让面板重新注册。检查先前版本禁用的实体；它们不会自动恢复。

<a id="installer-failure"></a>

## 安装程序失败

**含义：**安装或更新未完成。

**原因：**失败不符合更具体的修复原因。

**解决方法：**打开其支持报告查看情况，解决报告的原因后使用重试。

<a id="installer-failure-authorization-failed"></a>

## 安装程序失败：授权失败

**含义：**安装无法连接到面板上的 Android。

**原因：**面板未接受 Home Assistant 的 ADB 连接。

**解决方法：**按照准备面板指南检查面板调试和批准提示，然后在修复中使用重试。

<a id="installer-failure-preflight-rejected"></a>

## 安装程序失败：预检拒绝

**含义：**请求的应用未安装。

**原因：**安装程序在安装前的检查中拒绝了面板。

**解决方法：**打开支持报告，修正报告的检查问题；如果面板和所选发布版本仍匹配，再使用重试。

<a id="installer-failure-artifact-rejected"></a>

## 安装程序失败：安装包拒绝

**含义：**请求的应用未安装。

**原因：**发布版本无法通过身份验证，或本地暂存检查失败，包括暂存路径不安全或已被占用。

**解决方法：**打开支持报告，找出被拒绝的发布版本或暂存检查，解决原因后通过修复重试。

<a id="installer-failure-transport-failed"></a>

## 安装程序失败：传输失败

**含义：**Home Assistant 无法完成应用传输或安装。

**原因：**传输操作失败；可能是连接问题，也可能是传输或安装操作被拒绝。

**解决方法：**恢复面板连接，然后在修复中使用重试，让 Panel Assistant 在继续前检查其当前状态。

<a id="installer-failure-install-failed"></a>

## 安装程序失败：安装失败

**含义：**Android 拒绝了请求的安装。

**原因：**面板的软件包安装失败；支持报告包含结果。

**解决方法：**阅读支持报告并解决其中的 Android 错误，然后在修复中使用重试。

<a id="installer-failure-launch-failed"></a>

## 安装程序失败：启动失败

**含义：**应用已安装，但未启动。

**原因：**安装程序无法在安装后启动 Panel Assistant。

**解决方法：**从面板应用列表打开 Panel Assistant，然后在修复中使用重试来检查并完成此次尝试。如果无法打开，请使用支持报告寻求帮助。

<a id="installer-failure-health-check-failed"></a>

## 安装程序失败：健康检查失败

**含义：**应用已启动，但尚未确认健康状态。

**原因：**安装程序未收到所需的健康响应。

**解决方法：**检查面板上的应用，然后在修复中使用重试检查状态。如果仍不健康，请使用支持报告寻求帮助。

<a id="installer-failure-ambiguous-mutation"></a>

## 安装程序失败：更改状态不明确

**含义：**Panel Assistant 无法判断失败的尝试是否更改了面板。

**原因：**安装结果未能证明面板最终的软件包状态。

**解决方法：**检查面板实机上安装了什么，并打开修复的支持报告。只有检查报告状态后，才使用受保护的重试操作；不要为了清除消息而卸载、清除应用数据或重置面板。

<a id="installer-failure-verification-required"></a>

## 安装程序失败：需要验证

**含义：**在能够检查面板之前，将暂停其他安装。

**原因：**先前尝试需要先验证，才能继续安装。

**解决方法：**检查面板及其支持报告，然后在修复中使用重试，重新检查当前状态。不要为了清除消息而卸载、清除应用数据或重置面板。

<a id="installer-failure-update"></a>

## 安装程序失败：更新

**含义：**Home Assistant 无法确认更新已完成。面板应用可能已经安装，但浏览器引擎更新仍未完成。

**原因：**应用更新，或其浏览器引擎更新失败或无法验证。修复会保留整个尝试的报告。

**解决方法：**阅读支持报告，恢复报告中要求的连接或安装条件，然后选择**重试**。如果仅浏览器引擎更新未完成，且 Panel Assistant 确认请求的应用版本已安装，它会继续该阶段而不重新安装应用。如果提供**允许更新**，请先用它在面板上批准 Home Assistant。如果浏览器引擎无法更新，请参阅 [WebView 指南](/zh-hans/hardware/guides/update-the-webview/)。

<a id="installer-failure-retry-hold"></a>

## 安装程序失败：重试暂停

**含义：**重试已暂停，尚未获准继续。

**原因：**安全检查或意外重试错误停止了此次尝试。已保存的报告记录观察结果；暂停不代表获准重新安装。

**解决方法：**阅读报告的重试错误和支持报告，检查目标面板与发布版本仍然匹配，解决原因后再使用重试。清除错误只会删除修复及其保存的报告。

<a id="panel-address-unreachable"></a>

## 面板地址无法访问

**含义：**通过实时连接仍可控制面板，但 HTTP 操作没有已验证可访问的地址。

**原因：**已存地址不再响应；自动恢复没有可用候选地址或无法验证候选地址。

**解决方法：**恢复面板网络/HTTP 可访问性，或使用当前地址添加同一面板；不要绕过身份检查。

<a id="panel-address-unverified"></a>

## 面板地址未验证

**含义：**通过实时连接仍可控制面板，但 HTTP 操作没有已验证可访问的地址。

**原因：**已存地址不再响应；自动恢复没有可用候选地址或无法验证候选地址。

**解决方法：**恢复面板网络/HTTP 可访问性，或使用当前地址添加同一面板；不要绕过身份检查。

<a id="panel-identity-mismatch"></a>

## 面板身份不匹配

**含义：**身份不同的端点会被拒绝提供面板状态和控制。

**原因：**某个地址现在响应为另一个安装，或无法安全协调已保存的身份证据。

**解决方法：**检查面板实机和地址；如果已迁移，请重新添加当前已知面板。绝不要仅因不同身份使用旧地址就批准它。

<a id="panel-link-shared"></a>

## 面板链接共用

**含义：**重新安装的面板无法安全地归属于某个现有设置。

**原因：**多个条目记录了相同的旧版设备链接；问题不在地址可访问性。

**解决方法：**保留在线的其他面板；只移除未使用条目，或单独添加重新安装的面板。

<a id="panel-identity-confirmation"></a>

## 面板身份确认

**含义：**面板报告新的设备身份后，现有面板设置正在等待您的确认。

**原因：**Panel Assistant 无法自动证明各新身份属于先前的设置。

**解决方法：**检查列表中每个面板名称和地址。只有每个列出的面板都属于其现有设置时才选择提交。打开对话框不会更改任何内容。

<a id="installer-failure-adb-authorization"></a>

## 安装程序失败：ADB 授权

**含义：**此面板允许 Home Assistant 之前，失败的更新无法继续。

**原因：**仍需批准 ADB 信任；失败更新的报告仍可查看。

**解决方法：**在修复中选择允许更新并提交，然后在指定面板上勾选始终允许使用这台计算机进行调试并点击允许。返回修复，为失败的更新使用重试。

<a id="adb-update-authorization"></a>

## ADB 更新授权

**含义：**面板允许之前，Home Assistant 无法使用 ADB 更新此面板。

**原因：**更新途径要求在面板上明确批准信任。

**解决方法：**打开修复并提交，然后在指定面板上勾选始终允许使用这台计算机进行调试并点击允许。Android 可能将 Home Assistant 称为计算机；批准后流程会继续。

<a id="home-assistant-certificate"></a>

## Home Assistant 证书

> Panel Assistant 1.1 新增证书恢复和本地 HTTPS。以下说明要求面板应用和 Home Assistant 集成都支持这些功能。

**含义：**面板已登录，但无法验证其 Home Assistant 地址提供的证书。在面板重新连接之前，仪表盘和 Home Assistant 控件可能无法使用。

**恢复原理：**如果 Home Assistant 自身提供 HTTPS，Panel Assistant 可以通过已获授权的 Android Debug Bridge (ADB) 连接发送 Home Assistant 的证书。支持受管理网络 ADB 的面板在五分钟内未连接到 Panel Assistant 且证书错误仍未消失时，可以重新开放受管理的网络 ADB。面板重新连接后会再次关闭受管理的网络 ADB。

**解决方法：**如果修复提示显示正在恢复，请等待面板重新连接。否则，请打开面板的**日志**页面，查看失败的连接。确认面板上的 URL 指向你的 Home Assistant，且证书仍然有效并涵盖该地址。如果证书由反向代理提供，请为代理配置面板已信任的证书，或使用具有受信任证书的 Home Assistant 地址。面板重新连接后，修复提示会消失。

### 为新面板启用本地 HTTPS

如果 Home Assistant 提供普通 HTTP 服务，你可以为面板另行启用一个 HTTPS 地址。将以下设置添加到 Home Assistant 的 `configuration.yaml`（若已有 `panel_assistant` 配置块，则合并到该配置块中），然后重启 Home Assistant。

```yaml
panel_assistant:
  local_https: true
```

Panel Assistant 会在检测到的 Home Assistant 私有地址上使用 TCP 端口 8124。Home Assistant 保留原有 HTTP 端口，现有客户端和已配置的面板也保留各自的 URL。兼容的新面板可以在设置期间收到 HTTPS 地址和证书。请在面板上完成登录，以便面板使用收到的证书。

<a id="panel-storage-low"></a>

## 面板存储空间不足

**含义：** 面板仍能正常工作，但剩余空间可能不足以安装下一次应用更新。从 1.1.0-rc2 开始，如果面板空间不足，Panel Assistant 就不会发送更新。自动更新会等到空间充足后再进行。

**原因：** 安装更新时需要同时存放多份应用副本，Android 也会预留一部分存储空间。在 Android 11 上，早期版本的应用每次更新后都可能留下旧副本，直到面板重启才释放这部分空间。1.1.0-rc2 解决了这个问题，但升级到该版本时仍可能留下最后一份旧副本。

**解决方法：** 重启面板，如果出现提示，请解锁。十分钟后如果修复提示仍在，请在面板的 Android 设置中卸载不使用的应用。请保留面板上的 Panel Assistant 及其数据。清除应用数据会删除设置和配对信息。空间充足后，修复提示会自动消失。

<a id="another-home-assistant"></a>

## 另一个 Home Assistant

**含义：**在这里添加面板不会更改其已保存的服务器或账户。

**原因：**面板保存的 Home Assistant 地址指向另一台服务器。

**解决方法：**如果希望此面板连接这里，请按照修复链接打开设置，输入此 Home Assistant 地址，保存，然后重新连接并使用希望面板使用的账户登录。如果它应连接另一台服务器，请保持设置不变并忽略此修复。如果侧边栏无法访问它，请在面板所在网络直接打开设置。

<a id="entity-filter-not-converged"></a>

## 面板尚未接受实体筛选器

> 从 Panel Assistant 1.1 开始支持由服务器管理的实体筛选。

至少 30 分钟以来，面板一直拒绝同一个实体筛选器更新，或无法应用该更新。面板的仪表盘仍使用之前的实体集合。

从修复提示中打开**实体设置**，查看面板的筛选器和连接状态。请按照页面上显示的说明操作。面板接受更新，或报告对应的实体集合已应用或等待应用后，警告就会消失。

<a id="entity-filter-analysis-unavailable"></a>

## 无法分析实体筛选器

> 从 Panel Assistant 1.1 开始支持由服务器管理的实体筛选。

这是仪表盘的分析状态。Panel Assistant 无法读取或分析某个仪表盘时，可能会显示此状态。请确认该仪表盘可在 Home Assistant 中打开。如果此状态持续出现，请在**设置 → 系统 → 日志**中查看是否有 Panel Assistant 错误。
