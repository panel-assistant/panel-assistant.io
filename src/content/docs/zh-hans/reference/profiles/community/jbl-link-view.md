---
title: JBL Link View（opal）
description: 由机主自行准备 Android Things 8.1 环境的 JBL Link View（opal）所用社区配置文件的硬件与设置说明。仅供导入。
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
这是一个仅供导入的社区配置文件，来自对机主已自行准备系统的 JBL Link View（`opal`，Android Things 8.1.0 `OIMK.211005.001`）的固件静态分析。项目未内置该配置文件，不会自动选择它，也未在实机上验证。Panel Assistant 不提供引导加载程序解锁、EDL 或刷机工具。
:::

JBL Link View（`opal`）是一款 8.0 英寸台式智能显示屏，配有双 10 W 立体声扬声器和 500 万像素前置摄像头，摄像头有实体隐私遮挡滑块。它搭载 Qualcomm Snapdragon 624（`APQ8053` / `MSM8953`），运行 Android Things 8.1.0（`OIMK.211005.001`），用户空间仅支持 32 位 `armeabi-v7a`。

|                  |                                                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 配置文件指纹     | 型号 `iot_msm8x53_som`、设备 `msm8x53_som`、`ro.oem.product.brand` 为 `jbl`                                            |
| SoC              | Qualcomm Snapdragon 624（`APQ8053` / `MSM8953`），八个 Cortex-A53 核心                                                 |
| Android          | Android Things 8.1.0（API 27，`OIMK.211005.001`）                                                                      |
| 用户空间 ABI     | 仅 32 位 `armeabi-v7a`（`ro.product.cpu.abilist64` 为空）                                                              |
| 显示屏           | 800×1280 MIPI-DSI 横屏，8.0 英寸，`ro.sf.lcd_density=200`（`ro.display.defaultrotation=270`）                          |
| Root             | 无需 root（`su_form: none`，`app_can_su: false`）                                                                      |
| 传感器           | 通过 `ro.hardware.sensors=iot`（`com.google.android.things.sparrow.oem`）提供 Android 环境光感测（`TYPE_LIGHT`）       |
| 摄像头与音频     | 500 万像素前置摄像头，边框处带实体隐私遮挡开关，另有双数字麦克风阵列及双 10 W 立体声扬声器（实机验证前不声明采集功能） |
| 继电器与无线模块 | 无板载继电器，无 Zigbee 或 Thread 无线模块                                                                             |
| 息屏             | `brightness-zero`（亮度 `0`，并显示支持轻触唤醒的全屏黑色遮罩）                                                        |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## 通过品牌区分 `iot_msm8x53_som` 设备

JBL Link View 与 Lenovo Smart Display 8 和 10（`amber` / `blueberry`）共用 `ro.product.model=iot_msm8x53_som` 和 `ro.product.device=msm8x53_som`。配置文件除了这两项基本属性，还要求 `ro.oem.product.brand=JBL`，因此不会匹配 Lenovo Smart Display 或无品牌的 `iot_msm8x53_som` 主板。

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Android Things `OIMK` 的特殊行为与须保留的组件

- **息屏：** `OIMK.211005.001` 会拒绝标准 Android `PowerManager.goToSleep()` 和 `lockNow()` 调用。息屏使用 `brightness-zero`，把背光亮度设为 `0`，同时显示支持轻触唤醒的全屏黑色遮罩。
- **保留 `com.google.android.things.sparrow.oem`：** 此包包含用于环境光感测和实体按键的 Android Things 用户空间 PIO 驱动。切勿停用 `sparrow.oem`，否则环境光感测将失效。
- **`mixer_paths.xml` 中的双数字麦克风增益：** 原厂 `/system/etc/mixer_paths.xml` 未设置 `speaker-dmic-endfire-TERT_MI2S_TX` 的 `DEC1 Volume` 和 `DEC2 Volume`，导致采集增益为 0 dB，音量太低，无法可靠支持唤醒词或 Assist 语音控制。在机主自行准备的 `userdebug` 环境中，需新增 `DEC1 Volume=108` 和 `DEC2 Volume=108`，使增益达到可用水平。
- **停留在 2021 年的 `tzdata`：** 原厂 `/system/usr/share/zoneinfo/tzdata` 使用 2021 年的规则。在 2021 年之后调整过夏令时的地区，如果机主不更新时区数据库，时间可能偏差一小时。

<a id="webview-and-tls-trust"></a>

## WebView 与 TLS 信任

用户空间仅支持 32 位 `armeabi-v7a`，API 27 上的 `config_webview_packages.xml` 仅允许 `com.android.webview`。原厂 AOSP `com.android.webview` 已过时，且系统 CA 信任库有 `ISRG Root X1`（`6187b673.0`），没有 `ISRG Root X2`（`8794b4e3.0`）。请升级至适用于 API 27 的 `armeabi-v7a` 版 `com.android.webview`（最高 Chromium 138），或使用 `armeabi-v7a` 版内置渲染器。

<a id="first-activation"></a>

## 首次激活

按[社区目录操作流程](/zh-hans/reference/profiles/community/)导入 `docs/profiles/unofficial/community-jbl-link-view.yaml`（计划随 Panel Assistant 1.1 提供），验证配置文件，并在有人能看到并触摸设备时激活。重启后：

1. 确认“配置文件”页面显示 `Unofficial JBL Link View (opal)` 已激活，且没有回退至 Generic。
2. 从面板界面和 Home Assistant 分别检查调暗、`brightness-zero` 息屏和轻触唤醒。
3. 确认环境光读数随光线变化，借此验证 `com.google.android.things.sparrow.oem` 仍处于启用状态。
4. 在无人值守使用该配置文件前，先测试**回滚**。
