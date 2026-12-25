---
title: 第三方工具
description: 面板硬件页面使用的外部工具及其获取方式。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: 第三方工具
  order: 2
---

请先查看[对应面板的硬件页面](/zh-hans/hardware/)，了解已知的设置步骤。某些面板和固件需要先用访问工具开启调试，才能安装 Panel Assistant。

<a id="access-and-shell"></a>

## 访问与命令行

| 工具                            | 用途                                                                                                                                                                                                                                                                                                                          | 获取方式                                                                            |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| **adb**（Android Debug Bridge） | 通过 USB 或网络（端口 5555）运行命令、安装应用（APK）和[复制分区镜像](/zh-hans/hardware/guides/firmware-backup-and-restore/)。Home Assistant 的 SSH 加载项不包含 adb。要在这些加载项中使用 adb，请在加载项配置中添加 `android-tools`。Terminal & SSH 中添加到 `apks` 下，Advanced SSH & Web Terminal 中添加到 `packages` 下。 | [Android 开发者文档](https://developer.android.com/tools/adb)                       |
| **SuperSU `su` 2.76**           | [在 Sonoff NSPanel Pro 上授予面板应用 root 权限](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)。                                                                                                                                                                                                              | 无链接。通过 `adb push` 复制的静态二进制文件。                                      |
| **ultra-small-launcher**        | 在 eWeLink 应用不提供开发者模式的 NSPanel Pro 固件上进入开发者选项。也可用于恢复卡在厂商二维码界面的面板。**为安装此工具而启动恢复模式会清除面板上的应用和设置。** 请先阅读[获取 adb 和 root 访问权限](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)。                                                        | [从 blakadder 下载](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) |
| **Tuya 诊断应用**               | [首次访问 Tuya TPA10](/zh-hans/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)。应用打开期间，通过 USB 使用 adb 无需密码。                                                                                                                                                                                           | 面板上的开发者选项中                                                                |

<a id="webview-builds"></a>

## WebView 构建版本

WebView 负责显示你的仪表盘。请参阅[更新系统 WebView](/zh-hans/hardware/guides/update-the-webview/)，了解适合各面板的构建版本并获取文件链接。

| 工具                           | 用途                                                                                                                                                                                                                         | 获取方式                                                                                                                                                                                 |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LineageOS System WebView**   | 推荐用于替换系统 WebView（`com.android.webview`）。Android 8.1（NSPanel Pro）使用 138 版，Android 10 及以上（TPA10）使用 150 版。使用它时，Home Assistant 的摄像头视频流可以自动播放。尚未在 Smatek S9E 上验证任何替代版本。 | [Panel WebView 镜像发行版](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                                       |
| **Cromite SystemWebView**      | 备用 WebView（TPA10 上使用 Cromite 147）。它会阻止自动播放，因此必须轻触屏幕才会启动摄像头视频流。请使用 SystemWebView 构建版本，不要使用 Cromite 浏览器应用。                                                               | [Panel WebView 镜像发行版](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                                       |
| **APKMirror**                  | 获取 LineageOS WebView 138 APK 的另一来源。                                                                                                                                                                                  | [APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download) |
| **Magisk OpenWebView**         | 社区报告的一种在 Smatek S9E 上更新 WebView 的途径。                                                                                                                                                                          | 无链接                                                                                                                                                                                   |
| **Shelly WebView 更新 ZIP 包** | 在初代 Wall Display（`SAWD-0A1XX10EU1`）上安装 `com.google.android.webview` 119 版。为保留 `ISRG Root X2` 证书，请在安装固件 `2.8.x` **之前**应用此更新，或在应用此更新后重新安装 `2.8.x`。                                  | [repo.shelly.cloud](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip)                                                                         |

<a id="rockchip-flashing-and-recovery"></a>

## Rockchip 刷写与恢复

| 工具                             | 用途                                                                                                                                                                                             | 获取方式                                                                                    |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| **rkdeveloptool**                | 通过 USB 恢复分区，仅适用于 TPA10 和 WF1589T。[设置 rkdeveloptool](/zh-hans/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) 介绍了 macOS、Linux 和 Windows 上的设置方法。 | [rockchip-linux/rkdeveloptool](https://github.com/rockchip-linux/rkdeveloptool)             |
| **RKDevTool** 和 **AndroidTool** | 旧版 Rockchip 工具，仅支持 Windows，且需要专用驱动。据社区报告，通过 USB 对 NSPanel Pro 进行底层重刷时，使用的是 Maskrom 模式下的 AndroidTool，配合 **RKDumper**（无链接）。                     | [Radxa 的 Rockchip 刷写工具概览](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools) |

<a id="firmware-analysis"></a>

## 固件分析

设置面板时无需使用这些工具。

| 工具               | 用途                                                                                  | 获取方式                                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **curl** 和 **od** | [检查 NSPanel Pro 固件地址](/zh-hans/hardware/firmware/nspanel-pro/#cdn-url-scheme)。 | [curl](https://curl.se/)                                                                                    |
| **brotli**         | 解压 `.new.dat.br` 系统镜像，例如 Smatek S9E 固件中的系统镜像。                       | [google/brotli](https://github.com/google/brotli)                                                           |
| **lpunpack**       | 解包 Android `super` 镜像。                                                           | [AOSP 分区工具](https://android.googlesource.com/platform/system/extras/+/refs/heads/main/partition_tools/) |
