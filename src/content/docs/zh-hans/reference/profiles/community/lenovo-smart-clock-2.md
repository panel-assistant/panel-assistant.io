---
title: Lenovo Smart Clock 2（CD-24502F）
description: 如何在运行原厂 Android 10 Go 的 Lenovo Smart Clock 2（CD-24502F、Helios）上试用社区配置文件。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

请在已自行准备好的 Lenovo Smart Clock 2（`LenovoCD-24502F`，主板 `Helios`）上使用此社区配置文件。它基于原厂 `1.2.2` 固件，项目团队尚未在实机上测试。

Panel Assistant 不提供时钟解锁或刷机工具。USB 数据通过磁吸底座触点传输，时钟没有 USB 端口。时钟无 root 权限，也没有前置摄像头、继电器、Zigbee 或 Thread 无线模块。

<a id="first-activation"></a>

## 首次激活

1. 请在伸手可及时钟的位置，按[社区目录操作流程](/zh-hans/reference/profiles/community/#trying-a-community-profile-safely)导入、检查并激活 `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`。此配置文件需要 Panel Assistant 1.1，[目录](/zh-hans/reference/profiles/community/#catalogue)中有指向文件所在文件夹的链接。
2. 重启后，确认“配置文件”页面显示当前激活的是 `Unofficial Lenovo Smart Clock 2 (CD-24502F)`，而非 Generic。
3. 从面板界面和 Home Assistant 分别检查调暗、息屏和唤醒。
4. 确认环境光和接近传感器的读数会变化，然后试用音量键和背面的麦克风静音滑块。
5. 在让时钟无人值守运行前，先练习如何切回原来的配置文件。在“配置文件”页面的**你的面板**下，选择**自动**，确认配置文件已切换，然后重新选择此配置文件。

为时钟手动选定配置文件后，**恢复**下的**回滚到上次可用的配置文件**不可用。请改选**自动**。

<a id="webview-and-memory"></a>

## WebView 与内存

请用 32 位 `armeabi-v7a` 版本升级系统 WebView（`com.android.webview`）。原厂版本已过时。请避开旧版 Bromite，这些版本存在反向代理兼容性回归问题。

内置渲染器也使用这个 WebView，因此同样需要升级 WebView。项目团队尚未在这款时钟上确认可用的版本或安装方法。

请使用轻量的仪表盘，例如床头时钟或尺寸适合 480×800 屏幕的紧凑磁贴卡片。由于只有 1 GB 内存，运行复杂的仪表盘或同时运行仪表盘和摄像头串流，都可能导致 Android 关闭应用。

<a id="vendor-packages"></a>

## 厂商软件包

使用 Panel Assistant 作为启动器时，可以安全地停用下列原厂软件包：

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell`（Cast 接收器）
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent`（`lenovoAdminAgent`）和 `com.tonly.helios.ota`（`AsseccoryOTA`，底座 OTA）

请保持 `com.google.oem` 启用，除非已确认你的时钟不使用它。

<a id="hardware-and-software"></a>

## 硬件与软件

|                          |                                                                                                                      |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| 配置文件指纹             | 型号 `lenovocd-24502f`                                                                                               |
| SoC                      | MediaTek MT8167S（`mt8167s-som`）                                                                                    |
| Android                  | Android 10 Go（API 29，`QP1A.190711.020`、`user/release-keys`、`ro.config.low_ram=true`）                            |
| 用户空间 ABI             | 仅支持 32 位 `armeabi-v7a`（`ro.product.cpu.abilist64` 为空），无法运行 `arm64-v8a` 应用                             |
| 显示屏                   | 480×800 WVGA，4.0 英寸，`ro.sf.lcd_density=240`                                                                      |
| 内存                     | 1 GB（`low_ram`）                                                                                                    |
| root 权限                | 无（`su_form: none`，`app_can_su: false`）                                                                           |
| 传感器                   | Android 环境光和接近传感器有两种型号（`stk3x1x` / `ltr559`），另有检测轻拍以延后闹铃的加速度计（`mc3416` / `da213`） |
| 实体控件                 | 音量加键、音量减键和背面低电平有效的麦克风静音滑块（`KEY_MICMUTE`，键码 248）                                        |
| 摄像头、继电器和无线模块 | 无前置摄像头（`camera: false`），无板载继电器，也无 Zigbee 或 Thread 无线模块                                        |
| 息屏                     | 默认为 `brightness-zero`（原厂 Android 10 Go 也支持标准休眠）                                                        |

系统证书库包含 `ISRG Root X1`（`6187b673.0`），但缺少 `ISRG Root X2`（`8794b4e3.0`）。
