---
title: Sunworld YC-SM55P
description: 社区配置文件的证据说明，涵盖一位贡献者使用的、搭载 Portworld P76S01 主板的 5.5 英寸 Sunworld YC-SM55P。
sourceCommit: 9ed23605515042202889b6c00a0373444df17a42
---

:::caution
这是一个仅供导入的社区配置文件，依据是一位贡献者的诊断报告，以及通过 GitHub [#129](https://github.com/panel-assistant/android/issues/129) 提供的厂商固件镜像。项目未将其内置，不会自动选择它，也未对其进行验证。
:::

报告中的面板以 5.5 英寸 Sunworld YC-SM55P 的名称销售，使用 Portworld YC-P76S01 主板。它搭载 Rockchip RK3576S，运行 Android 14，其所有者已使用 Magisk 获取 root 权限。提交的厂商镜像确认了主板、显示屏、触摸和按键硬件，而非仅依赖正在运行的 Android 系统。 同一 P76S01 主板系列也用于 8 英寸 **YC-SM08P**（`P76S01-…-SM08P-…`，也以 Wiren Board “Wall panel 8 inches Portworld”、ALLNET “Touch Display Tablet 8 Zoll”及 herry-24 “Android Panel 8 Zoll POR-Serie”销售）。它们采用相同的 `rk3576s_u` 构建标识、纯 64 位 `arm64-v8a` 用户空间、只允许 `com.google.android.webview` 的 WebView 白名单，以及低电平有效的 `/sys/ex_ctl/human` 人体移动输入。

|                  |                                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 配置文件指纹     | 型号 `rk3576s_u`、设备 `rk3576s_u` 和产品版本 `1.0.0`（在 Panel Assistant 1.1 中，内置的 `sunworld-p76s01` 配置文件匹配 `P76S01-*`） |
| 型号             | 5.5 英寸 `YC-SM55P`（`P76S01-…-55P-…`）和 8 英寸 `YC-SM08P`（`P76S01-…-SM08P-…`）                                                    |
| SoC              | Rockchip RK3576S，四个 Cortex-A72 核心加四个 Cortex-A53 核心                                                                         |
| Android          | Android 14 (API 34)，userdebug                                                                                                       |
| 报告中的固件     | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                    |
| 已检查的厂商镜像 | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                        |
| 显示屏           | 720×1280，5.5 英寸；报告中面板的逻辑密度为 240 dpi                                                                                   |
| RAM / 存储       | 报告中的面板为 3.8 GB / 62.5 GB                                                                                                      |
| Root 权限        | 所有者自行安装了 Magisk；报告显示，应用可访问的 Android 风格 `su` 和 ha-paneld root 辅助程序均处于活动状态                           |
| 触摸 / 按键      | CHSC 电容式触摸和标准 Android 音量键                                                                                                 |
| 人体移动输入     | `/sys/ex_ctl/human`（低电平有效：`"0"` = 检测到移动，`"1"` = 无移动；原始输出含末尾的 `\n\0`，须移除 NUL 字节和 ASCII 空白）         |
| LED              | 没有面板 RGB LED。固件中的 eMMC 活动指示 LED 并非面向用户的面板灯，因此保持原样，不作改动                                            |
| 息屏             | `brightness-zero`；已确认使用 PWM 背光，但真正的面板电源控制路径尚未经过测试                                                         |

## 为什么仅供导入

固件将自身标识为 `rk3576s_u`，产品版本为 `1.0.0`。这些是通用的 Rockchip 构建值，而非零售产品的唯一指纹，因此内置此配置文件会有在其他 P76S01 面板上选中它的风险。手动导入可将选择权留给能够确认眼前产品的所有者。 计划在 Panel Assistant 1.1 中内置的 `sunworld-p76s01` 配置文件通过主板特有的 `P76S01-` 构建显示前缀匹配 `YC-SM55P` 和 `YC-SM08P`。

此配置文件有意不声明显示屏的物理像素密度。零售商品信息给出的对角线尺寸为 5.5 英寸，但固件中的面板尺寸似乎是通用主板数据，而非对成品的可靠测量。

## 仍待确认的硬件

厂商镜像包含 AHT20 温湿度传感器、EM3071x 光线和接近传感器，以及 GC2145 摄像头的设备树条目。运行中的 I2C 总线上也出现了相应条目，但设备树节点并不能证明某个组件已实际安装、已向 Android 提供接口或可供 ha-paneld 使用。报告者表示成品没有摄像头或接近传感器，因此本草案不声明这些可选设备中的任何一个。

固件也包含 Portworld 的 `com.portworld.humansensor`（`BodyInductionService`）工具。它每 2 秒轮询 `/sys/ex_ctl/human`；当 `persist.sys.humansensor.switch=true` 时，会在探测不到移动 30 秒后使屏幕休眠。已在 `YC-SM08P` 实机上确认，`/sys/ex_ctl/human` 返回低电平有效的 `"0\n\0"`（检测到移动）或 `"1\n\0"`（无移动），末尾包含 NUL 字节（`0x00`）。在 Panel Assistant 1.1 中，面板应用会将此字节与末尾的 ASCII 空白一并移除。由 Panel Assistant 管理屏幕休眠和唤醒时，请保持 `persist.sys.humansensor.switch=false` 或停用 `com.portworld.humansensor`。

## 首次激活

按照适用于已安装版本的[社区目录操作流程](/zh-hans/reference/profiles/community/)，检查并试用 [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml)。请安排一位能看到并触摸面板的人在现场。面板应用恢复运行后：

1. 确认正在运行的配置文件为 `Unofficial Sunworld YC-SM55P (P76S01)`，且修订版正是你试用的版本。确认应用没有恢复之前的配置文件。
2. 分别通过面板界面和 Home Assistant 检查亮度、息屏和触摸唤醒。
3. 检查音量键和音频播放；如果零售设备配有麦克风，也检查麦克风。
4. 记录是否实际可获取环境光、接近、温度、湿度或摄像头数据。I2C 总线上的设备条目并不能证明该组件实际已安装。
5. 在现场人员仍在面板旁时，先检查并测试恢复，再依赖此配置文件进行无人值守运行。在已发布的面板应用 1.0 中，如果**配置文件**（<span lang="en">**Profile**</span>）选项卡提供**回滚**（<span lang="en">**Rollback**</span>），请使用它。在 Panel Assistant 1.1 开发构建中，配合兼容的面板应用，在**面板工具**（<span lang="en">**Panel tools**</span>）下选择测试面板，并检查**恢复**（<span lang="en">**Recovery**</span>）。中央分配或默认配置文件策略可能覆盖或阻止恢复。

只有在该固件构建上测试了确切修订版并记录结果后，才能将该构建加入 `tested_firmware`。只有实机测试确认某个可选设备已安装且可用时，才声明该设备。
