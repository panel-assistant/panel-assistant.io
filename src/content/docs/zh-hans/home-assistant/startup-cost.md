---
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
title: 对启动耗时的影响
description: Panel Assistant 会让 Home Assistant 的启动时间增加多少，以及如何在自己的系统上查看这段耗时。
---

测试中，所有面板均响应时，Panel Assistant 1.1 在 Home Assistant 启动过程中耗时 0.3 到 0.4 秒。一台卡死的面板可能使初始化延迟约 2.6 秒，在 1.0 版中则为 11.7 秒。增加面板几乎不会增加耗时。

<a id="see-your-own-setup-time"></a>

## 查看自己系统的初始化耗时

此功能需要 Panel Assistant 1.1。请将以下内容添加到 `configuration.yaml`：

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

重启 Home Assistant。打开**设置 → 系统 → 日志**，在菜单中选择**显示原始日志**。包含 `Panel Assistant set up in` 的日志行会显示：

- Panel Assistant 自身的初始化耗时
- 面板数量
- 初始化最慢的面板所用的时间
- 未在规定时间内响应的面板数量

<a id="what-it-costs"></a>

## 初始化耗时

| 面板数 | 所有面板均响应 | 面板已开机，但应用未运行 | 面板已卡死 |
| ------ | -------------- | ------------------------ | ---------- |
| 1      | 0.3 s          | 0.1 s                    | 2.6 s      |
| 10     | 0.3 s          | 0.1 s                    | 2.6 s      |
| 30     | 0.4 s          | 0.2 s                    | 2.6 s      |

这些数据来自使用模拟面板对 Panel Assistant 1.1 进行的测试。每个数值都是全新安装的 Home Assistant 启动三次的中位数。

未测量面板已关机的情况。预计和面板卡死时一样，最多需等待 2.5 秒。

在一套配置了约 200 个集成和 10 台面板的大型 Home Assistant 系统中，有一台面板正在重启时，系统报告的初始化耗时为 8.3 秒。当时使用的是 Panel Assistant 1.1 开发版，尚未进行缩短初始化耗时的优化。

<a id="when-a-panel-does-not-answer"></a>

## 面板不响应时

Panel Assistant 1.1 等待面板首次响应的时间最长为 2.5 秒，超时后会跳过该面板，继续初始化。面板一有响应，其实体就会更新。
