---
title: '咨询开发者'
description: '向开发者反映问题或提出想法，并了解报告包含哪些内容。'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

从 1.1.0-rc2 起，你可以通过**咨询开发者**直接向 Panel Assistant 的开发者反映问题、提出想法或表达谢意。你可以在 Panel Assistant 侧边栏、修复项、面板的**配置**菜单和面板自身的页面中找到此功能。

<a id="ask-from-the-sidebar"></a>

## 从侧边栏咨询

1. 在 Home Assistant 侧边栏中打开 **Panel Assistant**，选择你要咨询的面板。如需咨询其他事项，请停留在**所有面板**页面。
2. 选择**咨询开发者**。在手机上，该选项位于 **⋮** 菜单中。
3. 填写留言，保持选中**自动**，然后选择**提交**。
4. 记下编号，例如 `PA-482913`。如果希望收到回复，请在 [GitHub](https://panel-assistant.io/go/report-issue) 或 [Discord](https://panel-assistant.io/go/discord) 上提供该编号。由于提交是匿名的，开发者需要通过编号找到你提交的内容。

只有侧边栏提供留言框。你需要拥有 Home Assistant 管理员权限。其他用户看到的是指向 GitHub 的链接。

<a id="what-is-in-the-report"></a>

## 报告包含哪些内容

| 咨询入口       | 报告内容                                                       |
| -------------- | -------------------------------------------------------------- |
| 可以打开的面板 | 面板的诊断信息，包括硬件、软件版本、当前状态及近期日志（如有） |
| 无法打开的面板 | Home Assistant 最后获取的面板连接信息                          |
| **所有面板**   | Panel Assistant 和 Home Assistant 的版本                       |
| 修复项         | 该故障的完整记录，包括所有已保存的事件                         |

<a id="ask-about-a-failed-installation-or-update"></a>

## 咨询安装或更新失败的问题

1. 在 Home Assistant 中打开**设置 → 系统 → 修复**，选择失败的项目。
2. 选择**咨询开发者**，保持选中**自动**，然后选择**提交**。如果版本早于 1.1.0-rc2，请改选**发送给开发者**。如果版本早于 1.0.7，请改为[复制报告](#copy-the-report-instead)。
3. 在[新建的议题](https://panel-assistant.io/go/report-issue)或 [Discord](https://panel-assistant.io/go/discord) 上引用该参考编号。说明你当时在做什么，以及面板上发生了什么。

如果[通过 USB 安装](/zh-hans/install/install-over-usb/)失败，请改为打开安装程序的支持详情。

<a id="ask-from-configure-or-the-panels-page"></a>

## 从“配置”或面板页面提问

在 Home Assistant 中，打开**设置 → 设备与服务**，选择 Panel Assistant，在对应的面板条目中选择**配置**，然后选择**咨询开发者**。在 1.1.0-rc2 之前的版本中，请改选**发送此面板的报告**。

在面板页面上，**咨询开发者**位于**功能**卡片中。在 1.1.0-rc2 之前的版本中，先点击**发送给开发者**，再点击**发送**。如果发送失败，请选择**手动**，将面板的诊断信息复制到议题中。

<a id="copy-the-report-instead"></a>

## 改为复制报告

1. 依次选择**咨询开发者**、**手动**和**提交**。在 1.1.0-rc2 之前的版本中，请改为打开对应的修复项并选择**支持报告**。
2. 复制文本。从 Panel Assistant 1.0.7 起，点击文本框内任意位置，先选择“全选”，再选择“复制”。
3. [新建议题](https://panel-assistant.io/go/report-issue)并粘贴报告。补充说明你当时在做什么，以及发生了什么。

<a id="how-to-read-the-fields"></a>

## 如何解读各字段

| 字段                                                                         | 含义                                                                     |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | 软件版本                                                                 |
| `repair.issue_id`                                                            | 修复项 ID                                                                |
| `events[N]`                                                                  | 按时间顺序排列的已保存事件。较晚的事件可能记录的是重试暂停，而非首次失败 |
| `events[*]`                                                                  | 各事件共用的值                                                           |
| `events.count`                                                               | 事件数量                                                                 |
| `kind`                                                                       | `install`、`update` 或 `retry_hold`                                      |
| `at`                                                                         | 记录的时间（如有）                                                       |
| `panel`                                                                      | 面板名称或地址                                                           |
| `address`                                                                    | Home Assistant 访问面板时使用的地址                                      |
| `entry_id`                                                                   | 集成条目                                                                 |
| `job_id`                                                                     | 安装尝试                                                                 |
| `reason`                                                                     | 已保存的结果或错误消息                                                   |
| `target_version`, `artifact.*`                                               | 为更新选定的版本                                                         |
| `receipt.*`                                                                  | 安装目标和步骤详情                                                       |
| `receipt.result_code`                                                        | 总体结果                                                                 |
| `receipt.failure_stage`                                                      | 失败时正在执行的步骤                                                     |
| `receipt.result_subcode`                                                     | 更具体的诊断信息。取值可能随版本而变化                                   |
| `exception`                                                                  | 技术错误详情。最后几行通常能看出直接导致失败的问题                       |
| `note:`                                                                      | 为使报告能放入一个 GitHub 议题而删减了多少内容                           |

<a id="installation-results"></a>

### 安装结果

在下方查找你的 `receipt.result_code`。对于更新或重试，相关消息可能会改为显示在 `reason` 中。

| 结果                                          | 含义                                |
| --------------------------------------------- | ----------------------------------- |
| `authorization_failed`                        | Home Assistant 未获得操作面板的权限 |
| `preflight_rejected`                          | 安装前检查失败                      |
| `artifact_rejected`                           | 应用文件未被接受                    |
| `transport_failed`                            | 与面板通信失败                      |
| `install_failed`                              | 安装步骤失败                        |
| `launch_failed`                               | 应用启动步骤失败                    |
| `health_check_failed`                         | 安装后检查失败                      |
| `ambiguous_mutation`, `verification_required` | Home Assistant 无法确认面板的状态   |

如果结果为 `ambiguous_mutation` 或 `verification_required`，请先[检查面板](/zh-hans/manage/troubleshooting/#the-install-may-have-changed-the-panel)，再尝试操作。对于其他结果，[修复](/zh-hans/home-assistant/repairs/#installer-failure)页面会说明需要修复什么以及何时可以重试。

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## 请 AI 助手帮忙解读报告

复制这段提示词，然后在后面粘贴你已检查过的报告。报告并不显示面板的当前状态。

```text
我需要帮助解读 Home Assistant“修复”中的一份 Panel Assistant 支持报告。Panel Assistant 是一个 Home Assistant 集成，用于在 Android 壁挂面板上安装或更新应用。报告是一段文本，其中包含以点号分隔的确切字段名及其值。已保存的安装、更新或暂停重试事件列在 events[N] 下，从 events[0] 开始。精简版报告仅详细显示最新事件，较早的事件只显示摘要，共用的值可能仅在 events[*] 下显示一次。最新事件的日志或堆栈回溯可能经过删减。

请按时间顺序，用通俗的语言解释发生了什么。指出失败原因、失败时的安装步骤（如果有 receipt.failure_stage 字段），以及报告中最有力的证据。将 receipt.result_subcode 视为诊断详情，不要假定它是有稳定性保证的公开错误码。区分观察到的事实和推测。建议一些我可以在 Home Assistant 中或面板上安全进行的检查。如果面板上的安装状态尚不确定，在核实该状态之前，不要建议重新安装、清除数据或重试。告诉我还缺少哪些信息，以及在 GitHub 议题中应提供哪些内容。请勿在回答中重复任何私密地址或标识符。

支持报告：
```
