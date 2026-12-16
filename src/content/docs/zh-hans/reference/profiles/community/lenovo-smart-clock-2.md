---
title: Lenovo Smart Clock 2（CD-24502F）
description: 运行原厂 Android 10 Go 的 Lenovo Smart Clock 2（CD-24502F、Helios）所用社区配置文件的硬件与设置说明。仅供导入。
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
这是一个仅供导入的社区配置文件，来自对 Lenovo Smart Clock 2（`CD-24502F`、`Helios`、`1.2.2`）原厂固件的静态分析。项目未内置该配置文件，不会自动选择它，也未在实机上验证。Panel Assistant 不提供引导加载程序解锁、BROM/EDL 或刷机工具。
:::

Lenovo Smart Clock 2（`LenovoCD-24502F`，主板 `Helios`）是一款 4.0 英寸台式智能时钟，运行原厂 Android 10 Go（`QP1A.190711.020`、`ro.config.low_ram=true`），配有 1 GB 内存，用户空间仅支持 32 位 `armeabi-v7a`。零售设备的外壳没有外露 USB 端口（USB 数据走背面的磁吸底座弹簧触点），原厂 `user/release-keys` 固件也不提供 `su`。因此，此配置文件仅适用于由机主自行准备系统的无 root 启动器及自助终端设置。

|                          |                                                                                                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| 配置文件指纹             | 型号 `lenovocd-24502f`                                                                                                   |
| SoC                      | MediaTek MT8167S（`mt8167s-som`）                                                                                        |
| Android                  | Android 10 Go（API 29，`QP1A.190711.020`、`user/release-keys`、`ro.config.low_ram=true`）                                |
| 用户空间 ABI             | 仅 32 位 `armeabi-v7a`（`ro.product.cpu.abilist64` 为空）                                                                |
| 显示屏                   | 480×800 WVGA，4.0 英寸，`ro.sf.lcd_density=240`                                                                          |
| 内存                     | 1 GB（`low_ram`）                                                                                                        |
| Root                     | 无（`su_form: none`，`app_can_su: false`）                                                                               |
| 传感器                   | Android 环境光与接近感测有两种传感器来源（`stk3x1x` / `ltr559`），另有检测轻拍以延后闹铃的加速度计（`mc3416` / `da213`） |
| 实体控件                 | 音量加键、音量减键和背面低电平有效的麦克风静音滑块（`KEY_MICMUTE`，键码 248）                                            |
| 摄像头、继电器和无线模块 | 无前置摄像头（`camera: false`）、板载继电器或 Zigbee / Thread 无线模块                                                   |
| 息屏                     | `brightness-zero`（保守的默认设置；原厂 Android 10 Go 也支持标准 Android 休眠）                                          |

<a id="memory-webview-and-tls-trust"></a>

## 内存、WebView 与 TLS 信任

由于只有 1 GB 内存，且 Android 10 Go 会按低内存设备限制资源，较复杂的 Home Assistant 仪表盘或同时运行 WebView 和摄像头串流都可能导致内存不足，进程被系统终止。请用轻量的仪表盘，例如床头时钟或尺寸适合 480×800 屏幕的紧凑磁贴卡片。

所有 APK、内置渲染器软件包和原生辅助程序都必须包含 `armeabi-v7a` 二进制文件，因为设备无法运行 64 位 `arm64-v8a` 文件。API 29 上的原厂 AOSP `com.android.webview` 已过时，且系统 CA 信任库有 `ISRG Root X1`（`6187b673.0`），没有 `ISRG Root X2`（`8794b4e3.0`）。请升级 `armeabi-v7a` 版 `com.android.webview`（避开存在反向代理兼容性回归的旧版 Bromite），或使用 `armeabi-v7a` 版内置渲染器。

<a id="vendor-packages"></a>

## 厂商软件包

当机主选择 Panel Assistant 作为启动器时，可以安全地停用下列原厂软件包或限制其行为：

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell`（Cast 接收器）
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` 和 `AsseccoryOTA`（底座 OTA）

请保留 `com.google.oem` 启用，除非已确认目标设备不使用它。

<a id="first-activation"></a>

## 首次激活

按[社区目录操作流程](/zh-hans/reference/profiles/community/)导入 `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`（计划随 Panel Assistant 1.1 提供），验证配置文件，并在有人能看到并触摸时钟时激活。重启后：

1. 确认“配置文件”页面显示 `Unofficial Lenovo Smart Clock 2 (CD-24502F)` 已激活，且没有回退至 Generic。
2. 从面板界面和 Home Assistant 分别检查调暗、息屏和唤醒。
3. 确认环境光和接近读数会随实际情况变化，并检查音量键与背面的麦克风静音滑块。
4. 在无人值守使用该配置文件前，先测试**回滚**。
