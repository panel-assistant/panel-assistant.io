---
title: Lenovo ThinkSmart View
description: 一位机主报告了 Lenovo ThinkSmart View 运行 LineageOS 15.1（Android 8.1）时可用的功能。本文还介绍了设备的硬件详情。
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8.0 英寸 1280×800
android: '8.1'
support: 已通过社区测试
root: Lenovo 原厂固件（Teams 或 Zoom 版）无 root；机主安装的 LineageOS 15.1 userdebug 提供 root 和网络 ADB
webview_ships_with: 'LineageOS 15.1 (Android 8.1) 上过时的 AOSP System WebView'
webview_can_reach: 'Android 8.1 最高支持 Chromium 138 (com.android.webview，仅限 32 位 armeabi-v7a)'
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
requires_custom_os: true
ownerReports:
  - schemaVersion: 1
    id: android-130-generic
    source: https://github.com/panel-assistant/android/issues/130
    observed: '2026-08-29'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: 机主报告称，除了关闭屏幕，其他功能都能正常运行。触控操作未单独证实。
      - behavior: brightness
        outcome: works
        notes: 授予修改系统设置权限后，可以调暗屏幕。
      - behavior: sleep-wake
        outcome: fails
        notes: 使用 Generic 配置文件时，即使亮度为零，仪表盘仍明显亮着。此固件没有用于关闭显示屏的背光控制功能。
    limitations:
      - 面板运行带 root 权限的社区版 LineageOS 15.1 (Android 8.1) 镜像，已替换 Lenovo 原厂固件。Panel Assistant 不涵盖解锁或重新刷机。
  - schemaVersion: 1
    id: android-130-community-profile
    source: https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655
    observed: '2026-09-09'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: unknown
      appBuild: unknown
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.lenovo-thinksmart-view-lineageos
      revision: unknown
    results:
      - behavior: sleep-wake
        outcome: works
        notes: 使用社区配置文件时，Home Assistant 可以调暗面板、完全关闭屏幕，再唤醒面板。触摸无法唤醒面板，按任意一个音量键可以唤醒。
      - behavior: light
        outcome: untested
        notes: Android 报告有环境光传感器。机主未报告传感器是否会对实际光线变化作出响应。
      - behavior: proximity
        outcome: untested
        notes: Android 报告有接近传感器。机主未报告传感器是否有响应。
      - behavior: microphone
        outcome: untested
        notes: 尚未证实麦克风在此固件上可用。配置文件未声明麦克风，因此面板应用 1.0 及更高版本仅在 Android 报告有内置麦克风时才提供语音助手，并在开始聆听前检查麦克风能否拾音。
    limitations:
      - 结果仅适用于一位机主的面板及其固件版本。配置文件必须手动导入，不会自动选用。
      - 请勿为面板设置 PIN、图案或密码。对设置了锁屏保护的面板，关闭屏幕的操作只会调暗屏幕，面板不会进入休眠。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

使用 Panel Assistant 前，必须将 Lenovo 原厂软件替换为 LineageOS 15.1 (Android 8.1)。Teams 版和 Zoom 版的原厂固件均不受支持。Panel Assistant 不提供解锁或重新刷机的说明。

[一位机主报告称](https://github.com/panel-assistant/android/issues/130)，仪表盘的基本功能在 LineageOS 15.1 上可正常使用。

1. 请勿设置 PIN、图案或密码。设置后，面板在应当关闭屏幕时只会调暗屏幕。
2. 授予面板应用[**修改系统设置**权限](/zh-hans/home-assistant/repairs/#panel-permissions)，以便调暗屏幕。
3. [导入并启用社区配置文件](/zh-hans/reference/profiles/community/lenovo-thinksmart-view/#first-activation)，以便完全关闭屏幕。仅将亮度调至零，屏幕仍会亮着。
4. 在 Home Assistant 中关闭或打开**屏幕**。触摸无法唤醒面板，按任意一个音量键可以唤醒。

<a id="community-profile-version"></a>

## 社区配置文件版本

社区配置文件的修订版为 `0.4.1`，需要面板应用 1.1.0-rc1 或更高版本。它仅适用于报告 `ro.lineage.device=starfire` 的 LineageOS 版本。

要检查你的设备，请运行 `adb shell getprop ro.lineage.device`。

较早的 `0.3.0` 修订版不检查 LineageOS。如果你已导入该版本，更新应用后它仍会保持启用，直到你导入并启用新版文件。

<a id="stock-firmware-limits"></a>

## 原厂固件的限制

原厂固件仅允许运行其会议应用（Teams 版使用 Microsoft Teams，Zoom 版使用 Zoom），不提供常规的 Android 应用安装途径。

<a id="hardware-details"></a>

## 硬件详情

以下信息来自上述机主报告和对 LineageOS 镜像 `lenovo-thinksmart-view-lineage-15.1-20240531` 的检查。报告中未标为正常工作的项目均未经验证。

- **型号：** `CD-18781Y`。Teams 版和 Zoom 版的硬件相同。
- **处理器：** Qualcomm Snapdragon 624 / APQ8053（`msm8953`）。仅能运行 32 位 `armeabi-v7a` 应用。
- **WebView：** Android 8.1（API 27）仅接受 `com.android.webview`，最高支持 Chromium 138。
- **屏幕：** 8.0 英寸 1280×800 电容触摸屏。配置文件使用 `KEYCODE_SLEEP` 关闭屏幕。
- **传感器：** 环境光传感器、接近传感器和用于检测面板自身移动的运动传感器。尚无机主报告证实能获取实时读数。
- **摄像头：** 500 万像素前置摄像头，带滑动遮挡板。
- **音频：** 两个麦克风，配有硬件静音开关，另有一个 10 W 扬声器。尚无机主报告证实摄像头或麦克风可用。
- **不具备：** 板载继电器、Zigbee 或 Thread 无线模块。
