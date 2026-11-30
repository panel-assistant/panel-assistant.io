---
title: Sunworld YC-SM55P
description: 社区配置文件的证据说明，涵盖一位贡献者使用的、搭载 Portworld P76S01 主板的 5.5 英寸 Sunworld YC-SM55P。
sourceCommit: cb91a53b7fe4ae129274b56dae846d3dcc4a9eff
---

:::caution
这是一个仅供导入的社区配置文件，依据是一位贡献者的诊断报告，以及通过 GitHub [#129](https://github.com/panel-assistant/android/issues/129) 提供的厂商固件镜像。项目未将其内置，不会自动选择它，也未对其进行验证。
:::

报告中的面板以 5.5 英寸 Sunworld YC-SM55P 的名称销售，使用 Portworld YC-P76S01 主板。它搭载 Rockchip RK3576S，运行 Android 14，其所有者已使用 Magisk 获取 root 权限。提交的厂商镜像确认了主板、显示屏、触摸和按键硬件，而非仅依赖正在运行的 Android 系统。

|                  |                                                                                                            |
| ---------------- | ---------------------------------------------------------------------------------------------------------- |
| 配置文件指纹     | 型号 `rk3576s_u`、设备 `rk3576s_u` 和产品版本 `1.0.0`                                                      |
| SoC              | Rockchip RK3576S，四个 Cortex-A72 核心加四个 Cortex-A53 核心                                               |
| Android          | Android 14 (API 34)，userdebug                                                                             |
| 报告中的固件     | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                          |
| 已检查的厂商镜像 | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                              |
| 显示屏           | 720×1280，5.5 英寸；报告中面板的逻辑密度为 240 dpi                                                         |
| RAM / 存储       | 报告中的面板为 3.8 GB / 62.5 GB                                                                            |
| Root 权限        | 所有者自行安装了 Magisk；报告显示，应用可访问的 Android 风格 `su` 和 ha-paneld root 辅助程序均处于活动状态 |
| 触摸 / 按键      | CHSC 电容式触摸和标准 Android 音量键                                                                       |
| LED              | 没有面板 RGB LED。固件中的 eMMC 活动指示 LED 并非面向用户的面板灯，因此保持原样，不作改动                  |
| 息屏             | `brightness-zero`；已确认使用 PWM 背光，但真正的面板电源控制路径尚未经过测试                               |

## 为什么仅供导入

固件将自身标识为 `rk3576s_u`，产品版本为 `1.0.0`。这些是通用的 Rockchip 构建值，而非零售产品的唯一指纹，因此内置此配置文件会有在其他 P76S01 面板上选中它的风险。手动导入可将选择权留给能够确认眼前产品的所有者。

此配置文件有意不声明显示屏的物理像素密度。零售商品信息给出的对角线尺寸为 5.5 英寸，但固件中的面板尺寸似乎是通用主板数据，而非对成品的可靠测量。

## 仍待确认的硬件

厂商镜像包含 AHT20 温湿度传感器、EM3071x 光线和接近传感器，以及 GC2145 摄像头的设备树条目。运行中的 I2C 总线上也出现了相应条目，但设备树节点并不能证明某个组件已实际安装、已向 Android 提供接口或可供 ha-paneld 使用。报告者表示成品没有摄像头或接近传感器，因此初版配置文件将所有这些可选设备保持为禁用状态。

固件还包含 Portworld 的开机启动和人体感应工具。此修订版未禁用它们，因为尚未检查它们在这款具体产品上的用途和影响。

## 首次激活

在有人能够看到并触摸面板的情况下，按照[社区目录操作流程](/zh-hans/reference/profiles/community/)导入 [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml)，验证并激活它。重启后：

1. 确认配置文件页面将 `Unofficial Sunworld YC-SM55P (P76S01)` 显示为当前激活的配置文件，且未回滚到 Generic。
2. 分别通过面板界面和 Home Assistant 检查亮度、息屏和触摸唤醒。
3. 检查音量键和音频播放；如果零售设备配有麦克风，也检查麦克风。
4. 记录是否实际可获取环境光、接近、温度、湿度或摄像头数据；不要仅凭 I2C 列表作出推断。
5. 在依赖此配置文件进行无人值守运行之前，先实际操作一次**回滚**。

首次激活的结果可用于将已确认的固件移入 `tested_firmware`，并以经过实机测试支持的硬件声明补上这些出于谨慎而省略的内容。
