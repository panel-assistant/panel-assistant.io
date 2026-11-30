---
title: 第三方工具
description: 硬件页面使用的外部工具、各工具在这些面板上的用途及其获取方式。
sourceCommit: 94c471780f14d619cc7e2af3fcef19d53c3d048b
sidebar:
  label: 第三方工具
  order: 2
---

硬件页面使用了少量由项目之外开发的工具。本文列出各工具在这些面板上的用途及其来源。在受支持的面板上运行 Panel Assistant 无需使用这些工具。它们用于获取访问权限、更新 WebView、分析固件，以及备份或恢复分区。

## 访问与命令行

| 工具                            | 用途                                                                                                                                                                                                                                                                                                                                                       | 获取方式                                                      |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| **adb**（Android Debug Bridge） | 这些页面上的所有流程都使用 adb，包括通过 USB 或网络（端口 5555）连接、在 `userdebug` 构建版本上运行 `adb root`、安装 APK、拉取分区镜像及运行 `adb reboot loader`。页面中的 Android shell 命令（`getevent`、`dumpsys sensorservice`、`dumpsys webviewupdate`、`pm list features`、`wm density`）也都通过 adb 执行。Home Assistant 的 SSH 加载项已包含 adb。 | [Android 开发者文档](https://developer.android.com/tools/adb) |
| **SuperSU `su` 2.76**           | 持久安装在 Sonoff NSPanel Pro 的 `/system/xbin/su` 上的 `su` 二进制文件，使面板应用能够从自身沙箱内获取 root 权限。参见[获取 adb 和 root 访问权限](/zh-hans/hardware/panels/sonoff/#获取-adb-和-root-访问权限)。                                                                                                                                           | 无链接。通过 `adb push` 复制的静态二进制文件。                |
| **ultra-small-launcher**        | 一个极简启动器 APK，在运行固件 1.4 或更高版本的 NSPanel Pro 上，趁恢复启动的短暂窗口安装，以便重新进入开发者选项。也可用于恢复卡在厂商二维码界面的面板。                                                                                                                                                                                                   | 无链接                                                        |
| **Tuya 诊断应用**               | Tuya TPA10 上的厂商工程应用，可从开发者选项进入。应用打开期间，USB adb 连接无需密码。这是首次访问该面板的途径。参见 [TPA10 页面](/zh-hans/hardware/panels/tuya/tpa10/#获取-adb-和-root-访问权限)。                                                                                                                                                         | 面板自带                                                      |

## WebView 构建版本

| 工具                           | 用途                                                                                                                                                                                                              | 获取方式                                                                                                         |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **LineageOS System WebView**   | 推荐用于替换系统 WebView（`com.android.webview`）。Android 8.1（NSPanel Pro）使用 138 版，Android 10 及以上（TPA10、S9E）使用 150 版。它基于未经修改的 Chromium，因此 Home Assistant 的摄像头视频流可以自动播放。 | [Panel WebView 镜像发行版](https://github.com/panel-assistant/android/releases/tag/webview-mirror)               |
| **Cromite SystemWebView**      | 备用 WebView（TPA10 上使用 Cromite 147）。它会阻止自动播放，因此必须轻触屏幕才会启动摄像头视频流。请使用 SystemWebView 构建版本。Cromite 浏览器应用不适用于此用途。                                               | [Panel WebView 镜像发行版](https://github.com/panel-assistant/android/releases/tag/webview-mirror)               |
| **APKMirror**                  | 获取 LineageOS WebView 138 APK 的另一来源。直接下载链接会在一小时内失效，因此请链接到下载页面。                                                                                                                   | [APKMirror](https://www.apkmirror.com/)                                                                          |
| **Magisk OpenWebView**         | 社区报告的一种在 Smatek S9E 上更新 WebView 的途径。                                                                                                                                                               | 无链接                                                                                                           |
| **Shelly WebView 更新 ZIP 包** | Shelly 自己的安装包，用于在初代 Wall Display 上安装 `com.google.android.webview` 119 版。                                                                                                                         | [repo.shelly.cloud](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip) |

请参阅[更新系统 WebView](/zh-hans/hardware/guides/update-the-webview/)，了解适合各面板的构建版本。

## Rockchip 刷写与恢复

| 工具                             | 用途                                                                                                                                                                                                                    | 获取方式                                                                                                           |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **rkdeveloptool**                | Rockchip 的开源跨平台 USB 工具。可列出处于 Loader 或 Maskrom 模式的设备，并按名称恢复 TPA10 和 WF1589T 上的分区。参见[固件备份与恢复](/zh-hans/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool)。 | [rockchip-linux/rkdeveloptool](https://github.com/rockchip-linux/rkdeveloptool)                                    |
| **libusb**                       | 构建 `rkdeveloptool` 时链接的 USB 库。                                                                                                                                                                                  | [libusb.info](https://libusb.info)                                                                                 |
| **WSL2** 和 **usbipd-win**       | 若要在 Windows 上运行 `rkdeveloptool`，请在 WSL2 中构建它，再用 `usbipd bind` 和 `usbipd attach --wsl` 将面板的 USB 设备透传给 WSL2。                                                                                   | [WSL2](https://learn.microsoft.com/windows/wsl/about), [dorssel/usbipd-win](https://github.com/dorssel/usbipd-win) |
| **Docker**                       | 可选方式，能在 Linux 主机的容器中运行 `rkdeveloptool`。在 macOS 或 Windows 上通过 Docker Desktop 运行时，工具无法访问 USB。                                                                                             | [Docker](https://www.docker.com/)                                                                                  |
| **RKDevTool** 和 **AndroidTool** | 旧版 Rockchip 图形工具，仅支持 Windows，且需要专用驱动。备份指南改用 `rkdeveloptool`。社区关于重新刷写 NSPanel Pro 的报告使用的是 Maskrom 模式下的 AndroidTool。                                                        | [Radxa 的 Rockchip 刷写工具概览](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools)                        |
| **RKDumper**                     | 在社区报告中，搭配 AndroidTool 通过 USB 在原始数据层面重新刷写 NSPanel Pro。                                                                                                                                            | 无链接                                                                                                             |

## 固件分析

| 工具               | 用途                                                                                                                                                                                   | 获取方式                                                                                                    |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **curl** 和 **od** | 无需下载整个文件即可验证 CDN 上的固件 URL。范围请求会返回 206 状态码和 ZIP 文件的魔数 `50 4b 03 04`。参见 [NSPanel Pro 固件](/zh-hans/hardware/firmware/nspanel-pro/#cdn-url-scheme)。 | [curl](https://curl.se/)                                                                                    |
| **brotli**         | 解压基于块的 OTA 包内的 `.new.dat.br` 系统镜像，例如 Smatek S9E 的固件。                                                                                                               | [google/brotli](https://github.com/google/brotli)                                                           |
| **lpunpack**       | 解包 Android 动态分区镜像 `super`，以检查 `build.prop` 和 init 脚本。                                                                                                                  | [AOSP 分区工具](https://android.googlesource.com/platform/system/extras/+/refs/heads/main/partition_tools/) |
