---
title: JBL Link View（opal）
description: 为已自行准备好且运行 Android Things 8.1 的 JBL Link View（opal）导入并检查社区配置文件。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

请在你已自行准备好的 JBL Link View（`opal`）上使用此社区配置文件。列入目录并不意味着面板应用能在出厂状态的显示屏上运行。Panel Assistant 不提供解锁或刷机工具。

此配置文件来自对固件 `OIMK.211005.001` 的静态分析，项目尚未在实机上测试。

<a id="try-the-profile"></a>

## 试用配置文件

请在有人能看到并触摸显示屏时执行以下操作。

1. 按[社区目录操作流程](/zh-hans/reference/profiles/community/#trying-a-community-profile-safely)导入、验证并激活 `community-jbl-link-view.yaml`。从 [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) 下载此文件。它需要 Panel Assistant 1.1。
2. 面板应用会重启。确认“配置文件”页面显示 `Unofficial JBL Link View (opal)` 已激活，且未切回“通用”配置文件。
3. 从面板界面和 Home Assistant 分别检查调暗、息屏和轻触唤醒。
4. 确认环境光读数随光线变化。切勿停用 `com.google.android.things.sparrow.oem`，它负责驱动光线传感器和实体按键。
5. 在面板无人值守前，先测试能否撤销更改。在“配置文件”页面的**你的面板**下，选择**自动**，确认配置文件已切换，然后重新选择此配置文件。

<a id="update-webview"></a>

## 更新 WebView

请升级已过时的原厂 WebView，内置渲染器也使用它。请使用适用于 API 27 的 `armeabi-v7a` 版 `com.android.webview`，此固件不接受其他软件包。此配置文件允许的最高版本为 Chromium 138。

系统证书包含 `ISRG Root X1`（`6187b673.0`），但不包含 `ISRG Root X2`（`8794b4e3.0`）。

<a id="known-problems"></a>

## 已知问题

- **麦克风音量过低：** 出厂设置下，麦克风音量太低，无法使用唤醒词或 Assist 语音控制。在 `userdebug` 系统上，请在 `/system/etc/mixer_paths.xml` 的 `speaker-dmic-endfire-TERT_MI2S_TX` 中添加 `DEC1 Volume=108` 和 `DEC2 Volume=108`。
- **时钟不准：** `/system/usr/share/zoneinfo/tzdata` 使用的是 2021 年的时区数据。如果你所在地区的夏令时规则此后有变，请更新此文件，否则时钟可能相差一小时。

<a id="hardware-and-profile-facts"></a>

## 硬件与配置文件信息

|                  |                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------ |
| 配置文件指纹     | 型号 `iot_msm8x53_som`、设备 `msm8x53_som`、`ro.oem.product.brand` 为 `jbl`                                        |
| 不匹配的设备     | Lenovo Smart Display 8 和 10（`amber` / `blueberry`）或无品牌的 `iot_msm8x53_som` 主板                             |
| SoC              | Qualcomm Snapdragon 624（`APQ8053` / `MSM8953`），八个 Cortex-A53 核心                                             |
| Android          | Android Things 8.1.0（API 27，`OIMK.211005.001`）                                                                  |
| 用户空间 ABI     | 仅 32 位 `armeabi-v7a`（`ro.product.cpu.abilist64` 为空）                                                          |
| 显示屏           | 800×1280 MIPI-DSI 横屏，8.0 英寸，`ro.sf.lcd_density=200`（`ro.display.defaultrotation=270`）                      |
| Root             | 无需 root（`su_form: none`，`app_can_su: false`）                                                                  |
| 传感器           | 通过 `ro.hardware.sensors=iot`（`com.google.android.things.sparrow.oem`）提供 Android 环境光感测（`TYPE_LIGHT`）   |
| 摄像头与音频     | 500 万像素前置摄像头，带隐私遮挡盖，两个麦克风，双 10 W 立体声扬声器（实机测试前不声明支持摄像头和麦克风采集功能） |
| 继电器与无线模块 | 无继电器、Zigbee 或 Thread                                                                                         |
| 息屏             | `brightness-zero`：由于固件不允许 Android 进入休眠状态，因此将背光亮度设为 `0`，并显示支持轻触唤醒的遮罩层         |
