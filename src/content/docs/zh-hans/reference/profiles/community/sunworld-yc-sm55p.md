---
title: Sunworld YC-SM55P
description: 如何为搭载 Portworld P76S01 主板的 5.5 英寸 Sunworld YC-SM55P 选择配置文件，以及哪些信息仍待确认。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

在面板上打开**设置 → 关于平板电脑**，查看**版本号**。如果版本号以 `P76S01-` 开头，面板应用 1.0.10 或更高版本就能识别该面板，无需导入配置文件。内置配置文件 `sunworld-p76s01` 适用于 YC-SM55P 和 8 英寸 YC-SM08P。

下方的社区配置文件需要手动导入，项目尚未对其进行验证。它依据一位面板所有者的报告和 GitHub [#129](https://github.com/panel-assistant/android/issues/129) 中提供的厂商固件镜像编写。

<a id="try-the-community-profile"></a>

## 试用社区配置文件

请先试用内置配置文件。导入前，请确认你的面板是 5.5 英寸 YC-SM55P。社区配置文件也可能匹配其他 P76S01 面板。

1. 根据面板应用版本下载对应的文件：
   - 面板应用 1.1：[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml)。
   - 面板应用 1.0：[修订版 `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml)。
2. 确保现场有人能看到并触摸面板，然后按照[试用社区配置文件的步骤](/zh-hans/reference/profiles/community/#trying-a-community-profile-safely)操作。
3. 面板应用恢复运行后，确认正在使用的配置文件为 `Unofficial Sunworld YC-SM55P (P76S01)`，且修订版正是你试用的版本。
4. 分别通过面板和 Home Assistant 检查亮度、息屏和触摸唤醒。
5. 检查音量键和音频。如果配有麦克风，也检查麦克风。
6. 在让面板无人值守之前，测试能否恢复之前的配置文件。
   - 面板应用 1.0：如果**配置文件**选项卡提供**回滚**功能，请使用它。
   - Panel Assistant 1.1 搭配面板应用 1.1：在**你的面板**下找到该面板。选择**自动**或之前使用的配置文件。

<a id="motion-sensor"></a>

## 人体移动传感器

在 Panel Assistant 1.1 中，内置配置文件会读取人体移动输入，社区配置文件则不会。实时读数来自一台 YC-SM08P。

如需设置屏幕何时休眠，请参阅[屏幕休眠](/zh-hans/manage/adaptive-proximity/#screen-sleep)。

Portworld 的 `com.portworld.humansensor` 应用也能控制屏幕。当 `persist.sys.humansensor.switch=true` 时，该应用会在检测不到移动 30 秒后使屏幕休眠。由 Panel Assistant 控制屏幕时，请将该属性保持为 `false` 或停用该应用。

<a id="hardware-not-confirmed"></a>

## 仍待确认的硬件

面板所有者表示，该面板没有摄像头或接近传感器。厂商固件列出了以下部件，但尚未确认面板是否配有这些部件，社区配置文件也未包含它们：

- AHT20 温湿度传感器
- EM3071x 光线和接近传感器
- GC2145 摄像头

<a id="panel-facts"></a>

## 面板信息

|                         |                                                                                                                               |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 社区配置文件匹配条件    | 型号 `rk3576s_u`、设备 `rk3576s_u` 和产品版本 `1.0.0`                                                                         |
| 主板                    | Portworld YC-P76S01                                                                                                           |
| 型号                    | 5.5 英寸 `YC-SM55P`（`P76S01-…-55P-…`）和 8 英寸 `YC-SM08P`（`P76S01-…-SM08P-…`）                                             |
| YC-SM08P 的其他销售名称 | Wiren Board “Wall panel 8 inches Portworld”、ALLNET “Touch Display Tablet 8 Zoll”和 herry-24 “Android Panel 8 Zoll POR-Serie” |
| SoC                     | Rockchip RK3576S，四个 Cortex-A72 核心加四个 Cortex-A53 核心                                                                  |
| Android                 | Android 14 (API 34)，userdebug，仅支持 `arm64-v8a`                                                                            |
| WebView                 | 仅支持 `com.google.android.webview`                                                                                           |
| 报告中的固件            | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                             |
| 已检查的厂商镜像        | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                 |
| 显示屏                  | 720×1280，5.5 英寸；报告中面板的逻辑密度为 240 dpi                                                                            |
| RAM / 存储              | 报告中的面板为 3.8 GB / 62.5 GB                                                                                               |
| Root 权限               | 所有者自行安装了 Magisk；报告显示，应用可访问的 `su` 和 ha-paneld root 辅助程序均处于活动状态                                 |
| 触摸 / 按键             | CHSC 电容式触摸和标准 Android 音量键                                                                                          |
| 人体移动输入            | `/sys/ex_ctl/human`：`"0"` = 检测到移动，`"1"` = 无移动。原始读数以 `\n\0` 结尾，须移除这两个字符                             |
| LED                     | 面板没有 RGB LED                                                                                                              |
| 息屏                    | 社区配置文件：`brightness-zero`。已确认使用 PWM 背光，尚未测试面板断电                                                        |

如需报告测试结果，请按照[需要记录的内容](/zh-hans/reference/profiles/testing/#what-to-record)中的说明操作。
