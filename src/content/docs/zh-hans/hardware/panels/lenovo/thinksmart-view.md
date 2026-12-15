---
title: Lenovo ThinkSmart View
description: Lenovo ThinkSmart View 运行 LineageOS 15.1 (Android 8.1) 时的机主仪表盘兼容性报告及有限范围的测试结果。
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8.0 英寸 1280×800
android: '8.1'
support: Community-tested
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
        notes: 尚未证实麦克风在此固件上可用。配置文件将其保持为禁用状态。
    limitations:
      - 结果只涉及一位机主的面板及其固件构建。配置文件必须手动导入，不会自动选用。
      - 请勿为面板设置 PIN、图案或密码。对设置了锁屏保护的面板，关闭屏幕的操作只会调暗屏幕，面板不会进入休眠。
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

ThinkSmart View 曾以 Microsoft Teams 版和 Zoom 版销售。两个版本的硬件相同，使用不同的会议软件，因此本页适用于两个版本。一位机主报告称，刷入 LineageOS 15.1 (Android 8.1) 后，ThinkSmart View 的仪表盘基本可用。要关闭屏幕并唤醒面板，需要导入[社区配置文件](/zh-hans/reference/profiles/community/lenovo-thinksmart-view/)。该页面提供了启用步骤和完整测试记录。机主报告分别列出了各项控制功能和传感器的结果。这些结果来自机主测试，未经过台架检查，也不涉及 Lenovo 原厂固件。

## 原厂固件的限制

Lenovo ThinkSmart View 原厂固件锁定为专用会议客户端（Teams 版使用 Microsoft Teams，Zoom 版使用 Zoom），不提供常规 Android 应用安装途径。两个版本均不支持原厂固件。Panel Assistant 不提供解锁引导加载程序、刷机或安装自定义操作系统的说明。配置文件修订版 `0.4.0`（适用于面板应用 1.1.0+）增加了 `ro.lineage.device=starfire` 检查条件，因此 Lenovo 原厂固件永远不会匹配（链接指向的 `main` 上的 `0.3.0` 草稿只匹配型号和设备，不包含此 LineageOS 检查条件）。

## 型号与主板标识

- **销售名称与型号 ID：** Lenovo ThinkSmart View（`CD-18781Y`，以 Microsoft Teams 版和 Zoom 版销售）。
- **LineageOS 主板标识：** `ro.product.model=Lenovo StarView`、`ro.product.device=starfire`、`ro.lineage.device=starfire`。
- **分析的社区固件：** `lenovo-thinksmart-view-lineage-15.1-20240531`（`OPM7.181205.001`、`lineage_starfire-userdebug`）。

## 由机主自行准备 Android 环境的硬件参考

以下硬件信息来自对社区 LineageOS 15.1 镜像的静态分析，并结合上方唯一一位机主的报告；机主报告中未标为正常工作的项目，均未经实机验证。

- **SoC 与 ABI：** Qualcomm Snapdragon 624 / APQ8053（`msm8953`），Android 8.1.0（API 27，SELinux 为 permissive 模式），**用户空间仅支持 32 位 `armeabi-v7a`**（`ro.product.cpu.abilist=armeabi-v7a`；`abilist64` 为空）。无法运行 64 位（`arm64-v8a`）二进制文件。
- **WebView 运行时上限：** Android 8.1 框架配置仅允许 `com.android.webview`（系统允许列表拒绝 `com.google.android.webview`），API 27 上限为 Chromium 138。
- **显示屏、背光与关屏：** 8.0 英寸 1280×800（`ro.sf.lcd_density=260`）Goodix（`gt9xx-i2c@14`）电容触摸屏。授予**修改系统设置**权限后，亮度使用标准 `Settings.System.screen_brightness`（`0`–`255`）。由于 Android 亮度为零时屏幕仍明显亮着，真正关屏通过社区配置文件的 `keyevent` 路径使用 `KEYCODE_SLEEP`；本机触摸无法唤醒屏幕，而物理音量键可以。请勿设置锁屏 PIN、图案或密码。
- **传感器：** 环境光、接近和 IMU 传感器通过 Android `SensorManager`（`sensors.qcom` 和 `/sys/devices/iio:device*`）暴露，但机主报告尚未确定实际读数的特性。
- **按键、摄像头与音频：** 物理按键通过标准按键布局映射（`VOLUME_UP`、`HOMEPAGE`、`POWER`、`VOLUME_DOWN`）；带物理滑动遮挡板的 500 万像素前置摄像头通过 Android `Camera2`；带硬件静音开关的双麦克风阵列及 10 W 扬声器通过标准 Android 音频 API（社区构建上的摄像头和麦克风采集仍未经验证）。
- **温度与调试：** 标准 Linux 温度区域位于 `/sys/class/thermal/thermal_zone*/temp`（千分之一摄氏度）；机主在开发者选项中启用后，LineageOS 15.1 提供网络 ADB（`service.adb.tcp.port=5555`）。
- **不具备：** 在原厂操作系统上安装、运行 64 位（`arm64-v8a`）程序、板载继电器，以及 Zigbee 或 Thread 无线硬件。
