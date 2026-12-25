---
title: Echo Show 5 Gen 2（LineageOS 用户报告）
description: 一位用户在运行 LineageOS 18.1 的 2021 年款 Echo Show 5 上观察到了什么，以及哪些方面仍未经验证。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

如果您打算购买用于显示 Home Assistant 仪表盘的设备，请从[面板指南](/zh-hans/install/supported-panels/)中另选一款面板。购买前请确认准确的型号和固件。壁挂面板可能还需要安装底盒、市电接线和安装人员。

以下英国价格已于 2026 年 11 月 22 日核实：

- 二手 2021 年款 Echo Show 5：含运费 [£44.98](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681)，状况良好。
- 全新 [Sonoff NSPanel Pro 86P](/zh-hans/hardware/panels/sonoff/nspanel-pro-86p/)，适合显示少量控件的紧凑型壁挂面板：[£75](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)，含标准配送费。
- 全新 [Shelly Wall Display X2i](/zh-hans/hardware/panels/shelly/wall-display-x2i/)，较大的壁挂面板：[£159.99](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/)，按商家条款可享免费标准配送。

如果您已经有一台 2021 年款 Echo Show 5（第二代，`cronos`），请检查它运行的系统：

- **Fire OS（Amazon 自家的系统）：** 不受支持，请继续将它用作 Echo。本项目不支持安装 LineageOS、维护社区 ROM 或恢复设备。
- **LineageOS 18.1（Android 11 的社区版本）：** 您可以试用配置文件草稿，其中包含面板应用的设置。一位用户报告称，面板应用（ha-paneld）运行良好。项目团队尚未用实机确认。

<a id="try-the-draft-profile"></a>

## 试用配置文件草稿

1. 根据面板应用版本下载 `cronos` 配置文件草稿：
   - **1.1.0-rc1 或更高版本：** [此文件](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml)是 1.1 草稿。面板应用 1.0 会拒绝导入。
   - **1.0：** 较早的 [1.0 草稿](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml)也使用 `brightness-zero` 息屏。它不检查系统是否为 LineageOS，并假定应用可以使用 root 权限。只有 Android 报告的型号为 `AMZN Echo Show 5 (2nd Generation)`（包括 `AMZN`）时才会匹配。
2. 按照[手动导入步骤](/zh-hans/reference/profiles/community/#trying-a-community-profile-safely)操作。
3. 面板应用重启后，请检查当前激活的配置文件和 Home Assistant 连接。让面板无人值守运行前，请逐一测试您需要的显示功能。

<a id="what-is-unverified"></a>

## 哪些方面尚未验证

2026 年 7 月的报告仅涉及一台设备。面板应用曾使用 Generic 配置文件运行，后来推出的初版内置配置文件也识别出了该设备。以下方面仍未经验证：

- Home Assistant 连接、仪表盘和触控
- 调暗、休眠与唤醒
- 环境光读数
- 当前的配置文件草稿
- 其他 Echo Show 型号和儿童版

报告中的背光数值不足以确定受支持的亮度驱动，也不足以确定安全的硬件限值。报告涉及的设备配有 5.5 英寸显示屏和 1 GB 内存。

请参阅这位用户的[首次报告](https://github.com/panel-assistant/android/issues/28)、[后续诊断](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919)和[原始观察记录](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989)。

<a id="profiles-in-panel-assistant-11"></a>

## Panel Assistant 1.1 中的配置文件

MT8163 系列有三个仅供导入的配置文件。请从[配置文件目录](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)下载后两个文件，然后按相同的步骤导入：

| 配置文件                                      | 修订版  | 型号                                                                                  | 备注                                                                                 |
| --------------------------------------------- | ------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `community-cronos-lineageos18.yaml`           | `1.2.0` | `cronos`                                                                              | 针对 960×480 显示屏设置了 `setting_defaults.dashboard_zoom: 85`                      |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0` | Echo Show 5：`checkers`（第一代）、`cronos`（第二代）；Echo Show 8：`crown`（第一代） | Solteam `JSA1214` 传感器                                                             |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0` | 初代 Echo Spot `rook`，2.5 英寸 480×480 圆形显示屏                                    | 仅感测环境光的 TI `OPT3001` 传感器，`sensors.proximity: false`，无摄像头遮挡开关服务 |

`rook` 并非 Echo Show 8（第二代）。三个配置文件均遵循以下规则：

- **匹配：** 必须同时匹配 `ro.product.system.device` 和 LineageOS 构建标识（`ro.build.display.id` 或 `ro.lineage.device`）。原厂 Fire OS 永远不会匹配。
- **控制：** 均无需 root 权限即可运行，这称为零 root 模式（`platform.su_form: none`、`platform.app_can_su: false`）。通过 Android `AccessibilityService` 实现远程点击、截图和导航栏控制。
- **息屏：** 默认使用 `brightness-zero`。使用 `accessibility-lock` 后，触摸即可唤醒还是必须按音量键唤醒，尚未测试。
- **摄像头遮挡开关：** 应用可以读取 Show 5/8 上实体隐私开关的状态，但绝不会更改它。
