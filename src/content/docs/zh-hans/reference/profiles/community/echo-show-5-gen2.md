---
title: Echo Show 5 Gen 2 (LineageOS)
description: 社区配置文件的证据说明，涵盖一位贡献者刷入 LineageOS 18.1 的 Amazon Echo Show 5 Gen 2。
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

:::caution
这是一个仅供导入的社区配置文件，依据是一位贡献者在 GitHub [#28](https://github.com/panel-assistant/android/issues/28) 中提供的诊断报告。它描述的是该用户刷入 LineageOS 18.1 后的设备，而非零售时的原装设备。原厂 Fire OS 无法运行 ha-paneld，且本项目并未随附、自动选择或验证此配置文件。
:::

报告中的 2021 年款设备是一款 5.5 英寸智能显示屏，刷入的系统将其硬件标识为设备代号 `cronos`、型号 `Amzn Echo Show 5 (2nd Generation)`。社区配置文件要求在同一匹配组中同时匹配这两个观测值；只有在另一份诊断证明存在真实的固件变体后，才能扩大匹配范围。

|                       |                                                                 |
| --------------------- | --------------------------------------------------------------- |
| 配置文件指纹          | 设备 `cronos` 加上型号 `Amzn Echo Show 5 (2nd Generation)`      |
| SoC                   | MediaTek MT8163，四核                                           |
| Android               | LineageOS 18.1 / Android 11 (API 30)，userdebug                 |
| ABI                   | armeabi-v7a（32 位用户空间）                                    |
| 显示屏                | 960×480，195 dpi，5.5 英寸                                      |
| RAM / 存储            | 1 GB / 8 GB                                                     |
| Root 权限             | 报告所述的那个 LineageOS 构建中，应用可访问 Android 风格的 `su` |
| 传感器                | 报告中有环境光传感器；未报告 Android 接近传感器                 |
| LED / 继电器 / Zigbee | 均未报告                                                        |
| 系统 WebView          | 报告为 LineageOS WebView 146                                    |

## 配置文件范围

[`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) 配置文件只选用现有的已编译 Android 机制：通过调节亮度实现常规熄屏、通过 Android 感测环境光，以及采用报告所述的 Android 风格 `su`。该配置文件未声明与 RGB LED、继电器、无线模块、硬件按键、CPU 调频策略或显示密度相关的行为。

root 声明只记录来自一份系统镜像的证据，不会授予权限。激活配置文件并重启后，正在运行的驱动必须探测实际的访问通道。如果通道不存在或受阻，该通道仍不可用，也不能据此认定其他刷入的系统镜像与此配置文件兼容。

## 限制

- 解锁、重新刷机、恢复以及维护社区 LineageOS 镜像均不属于 ha-paneld 项目的范围。此处不提供安装说明或恢复镜像。
- 此配置文件不描述第一代 Echo Show 5，也不描述任何一代 Echo Show 8。
- 报告中的 `/sys/class/leds/lcd-backlight` 节点并不能证明存在受支持的硬件背光写入机制。屏幕控制仍使用常规的 Android 亮度通道。
- 报告所述的最低亮度值为 10，与 ha-paneld 为防止屏幕变黑而设定的通用亮度下限一致。这个数值不能用来确定硬件的亮度下限。

请按照[社区目录中的流程](/zh-hans/reference/profiles/community/)导入并验证 YAML。在将这套配置用于无人值守运行之前，请先查看一份在面板上新生成的诊断报告，并在重启后逐项确认预期功能。
