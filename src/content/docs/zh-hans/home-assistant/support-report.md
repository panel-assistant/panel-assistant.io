---
title: 读懂支持报告
description: 了解 Panel Assistant 安装或更新失败的情况，并在求助时分享报告。
sourceCommit: 9d098839121f176fd5c9e1c6a182c752fd4cfba5
---

如果网络安装或面板应用更新失败，请在 Home Assistant 的**设置 → 系统 → 修复**中打开对应条目，并选择**支持报告**。报告会在可复制的文本块中保留准确的字段名和值。开头是 `panel_assistant.version` 和 `panel_assistant.build`，接着是 `home_assistant.version`，以及 `repair.issue_id` 中的 Repair ID。保存的事件列在 `events[N]` 下，其中 `N` 从 0 开始。

从 Panel Assistant 1.0.7 起，报告显示在文本框中。点击文本框，先选择“全选”，再选择“复制”。复制的报告会详细列出最新事件，并概述较早的事件，列出已有的时间、类型和原因。摘要也可能包含目标版本，如果异常的最后一行与最新事件的不同，也可能列出这一行。共同的值可以在 `events[*]` 下只列出一次。`events.count` 表示事件总数。如果复制的报告仍太长，无法放进单个 GitHub 问题中，可以先去掉最新事件中最早的面板日志行，再按需删减异常追踪的开头。`note:` 行会说明这样删减了多少内容。

## 将报告发送给开发者

同一个修复项也提供 **发送给开发者** 操作。它通过只有 Panel Assistant 开发者可以读取的私人渠道发送完整报告，其中包含每个事件的全部字段。发送后会显示参考编号，例如 `PA-482913`。在 [新建的 GitHub 问题](https://panel-assistant.io/go/report-issue) 或 Discord 中，只需提供这个编号，并说明你当时在做什么，以及面板上发生了什么。你可以自行决定是否发送报告。只有把编号告诉开发者，它才有用。

从 Panel Assistant 1.0.7 起，针对安装和更新之外的故障，部分修复项也提供 **发送给开发者** 操作。如果该修复项没有发送操作，或没有修复项描述这个问题，请在 Home Assistant 的 **设置 → 设备与服务** 中打开 Panel Assistant，在该面板的条目上选择 **配置**，然后选择 **发送此面板的报告**。确认发送后，Panel Assistant 会在能够收集到相关数据时将面板的诊断信息和近期日志一并发送。

使用 Panel Assistant 1.0.7 时，也可以从面板自己的状态页面发送报告。在 Home Assistant 中打开该面板的设备页面，选择 **访问**，再在 **功能** 卡片上选择 **发送给开发者**，然后选择 **发送**。如果面板能够将报告交给 Panel Assistant，报告由集成发送，面板本身无需访问互联网。否则，面板会尝试直接发送报告，此时需要访问互联网。如果发送失败，请从同一卡片下载诊断信息，并将其附到问题报告中。

在 Panel Assistant 1.1 中，如果您在修复项中选择**提交**后页面仍然打开并显示错误，可以在该页面选择 **重试**、**发送给开发者** 或 **支持报告**。

如果 [USB 安装](/zh-hans/install/install-over-usb/)失败，请改为打开安装程序的支持详情。

将复制的报告粘贴到任何公开位置之前，请先阅读报告内容。它可能包含面板地址、设备标识符、发布版本详情和异常追踪信息。删除你不想在公开问题中发布的内容。尽可能保留失败原因和相关详情，它们有助于解释发生了什么。

如果你不想发送报告，可以 [为 Home Assistant 集成创建问题](https://panel-assistant.io/go/report-issue)，并将复制的报告粘贴到问题正文中。补充你当时在做什么、预期会发生什么，以及面板实际发生了什么。如果能够访问面板，下载其 [诊断信息](/zh-hans/manage/troubleshooting/)可以提供更多背景。

## 如何理解各字段

- `events[N]` 按顺序列出已保存的事件，从 `events[0]` 开始。较晚的事件可能描述的是重试被暂缓，而不是最初的失败。
- `kind` 表明事件来自 `install`、`update` 还是 `retry_hold` 尝试。`at` 如果存在，则表示记录的时间。
- `panel` 是面板的显示名称或地址；`address` 是 Home Assistant 使用的网络目标。`entry_id` 标识 Home Assistant 集成条目。`job_id` 标识一次安装尝试。
- `reason` 是已保存的结果或错误消息。对于安装，`receipt.result_code` 表示总体结果，`receipt.failure_stage` 表明失败时正在执行哪个步骤。`receipt.result_subcode` 如果存在，可以缩小诊断范围；它的值可能随发布版本变化。
- `target_version` 和 `artifact.*` 描述更新时选择的发布版本。`receipt.*` 保存安装回执，其中包括目标和步骤详情。`exception` 是技术追踪信息；最后几行通常指向直接导致失败的问题。

安装结果为 `authorization_failed`，表示 Home Assistant 未能获得操作面板的权限。`preflight_rejected` 表示面板未通过安装前检查。`artifact_rejected` 表示所选应用文件未被接受。`transport_failed` 表示与面板的通信失败。`install_failed` 和 `launch_failed` 分别表示安装步骤和应用启动步骤失败。`health_check_failed` 表示应用未通过安装后检查。`ambiguous_mutation` 或 `verification_required` 表示 Home Assistant 无法确认面板的状态；再次尝试前请检查面板。更新或重试则可能改为在 `reason` 中显示描述性错误消息。

## 请 AI 助手协助解读

复制以下提示词，然后在其后粘贴你已检查过的报告。助手可以解释报告中的证据并建议检查方法，但仅凭报告无法了解面板当前的状态。

```text
I need help understanding a Panel Assistant support report from Home Assistant Repairs. Panel Assistant is a Home Assistant integration that installs or updates an app on an Android wall panel. The report is a text block with exact dotted field names and values. It starts with panel_assistant.version and panel_assistant.build, followed by home_assistant.version and the Repair ID in repair.issue_id. Saved install, update, or retry-hold events appear under events[N], starting at events[0]. In a compact copy, events.count gives the number of events and the newest event is shown in detail. Earlier events are summarized and may include the target version and a final exception line that differs from the newest event's. Shared values can appear once under events[*]. If the compact copy was too long, the newest event's log or traceback may be shortened.

Explain in plain language what happened, in time order. Identify the failure reason, the installation step if receipt.failure_stage is present, and the strongest evidence in the report. Treat receipt.result_subcode as diagnostic detail, not as a guaranteed public error code. Distinguish observed facts from guesses. Suggest safe checks I can make in Home Assistant or on the panel. If the panel's installed state is uncertain, do not suggest reinstalling, clearing data, or retrying until that state is checked. Tell me what information is missing and what to include in a GitHub issue. Do not repeat private addresses or identifiers in your answer.

Support report:
```
