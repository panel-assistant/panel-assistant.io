---
title: Amazon Echo Show 5（第 2 代，仅有 LineageOS 机主报告）
description: 一份关于 2021 年款 Echo Show 5 运行 LineageOS 18.1 的机主报告。Panel Assistant 尚未在设备上验证，不支持原厂 Fire OS。
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5.5 英寸 960×480
android: '11'
support: 仅有机主报告
root: 原厂 Fire OS 无 root；机主安装的 LineageOS 18.1 userdebug 提供 root 调试
webview_ships_with: 'LineageOS 18.1 (Android 11) 上的 AOSP System WebView'
webview_can_reach: '当前的 Android 11 System WebView (com.android.webview 或 com.google.android.webview，仅限 32 位 armeabi-v7a)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5（第 2 代，cronos），5.5 英寸 960×480，一份 LineageOS 18.1 机主报告'
covers:
  - name: Echo Show 5 （第 1 代）
    note: 代号 checkers，5.5 英寸 960×480 显示屏，MT8163，仅有 LineageOS 18.1 固件分析（未经实机测试）
  - name: Echo Show 8 （第 1 代）
    note: 代号 crown，8.0 英寸 1280×800 显示屏，MT8163，仅有 LineageOS 18.1 固件分析（未经实机测试）
  - name: Echo Spot （第 1 代）
    note: 代号 rook，2.5 英寸 480×480 圆形显示屏，TI OPT3001 仅感测环境光（无接近传感器），无摄像头遮挡开关服务，MT8163，仅有 LineageOS 18.1 固件分析（未经实机验证）
ownerReports:
  - schemaVersion: 1
    id: android-28-generic
    source: https://github.com/panel-assistant/android/issues/28
    observed: '2026-07-10'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.0
      appBuild: '158'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: untested
        notes: 机主报告应用在 Generic 下运行良好。报告未描述仪表盘、触摸操作或 Home Assistant 连接测试。
    limitations:
      - 该报告仅涵盖一个社区 LineageOS 18.1 镜像。Panel Assistant 没有受支持的原厂 Fire OS 安装途径。
  - schemaVersion: 1
    id: android-28-profile
    source: https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989
    observed: '2026-07-15'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.2-rc1
      appBuild: '200'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: echo-show-5-gen2
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: '所有者报告 Android 的背光调节范围为 10 到 255。没有单独报告通过 Home Assistant 调节亮度的结果。'
      - behavior: light
        outcome: untested
        notes: 'Android 报告有环境光输入。尚未确认它是否响应实际光线变化。'
      - behavior: proximity
        outcome: untested
        notes: '报告中未提及接近传感器。'
      - behavior: leds
        outcome: untested
        notes: '报告中未提及任何 LED。'
      - behavior: relays
        outcome: untested
        notes: '报告中未提及任何继电器。'
    limitations:
      - 机主 7 月 12 日的诊断显示，当初步配置文件仍随应用提供时，它识别了该设备。自 v0.9.5 起，草稿可供手动导入。该报告早于这份草稿。
      - 两份报告均来自同一位机主、同一台 2021 年款第 2 代设备以及同一个 LineageOS 镜像。
sourceCommit: ead1bdbb4717afd2d2256102c0163658d84a6bd9
---

一位机主报告在 Echo Show 5（第 2 代，2021 年款，`cronos`）上使用 LineageOS 18.1 运行 ha-paneld。项目尚未在设备上确认这一点。不支持原厂 Fire OS。对社区 LineageOS 18.1 镜像的静态分析也记录了同系列的 MediaTek MT8163 型号（上面列出的 `checkers`、`crown` 和 `rook`），这些型号仍未经实机测试；不涵盖 Kids 版及更新的代际（例如 Echo Show 8 Gen 2 或 Echo Show 5 Gen 3）。

我们建议选择其他面板来显示 Home Assistant 仪表盘。如果你已拥有运行 LineageOS 18.1 的这些 MT8163 Echo 型号之一，请参阅[社区配置文件与选购指南](/zh-hans/reference/profiles/community/echo-show-5-gen2/)，了解机主报告、配置文件草稿的限制，以及支持更完善的选择。

## 原厂固件的限制

Echo Show 和 Echo Spot 设备上的原厂 Amazon Fire OS 不提供可用的开发者模式或常规第三方 Android 应用安装途径，因此不支持原厂固件。Panel Assistant 不提供解锁引导加载程序、刷机或安装自定义操作系统的说明。在 Panel Assistant 1.1 中，仅供导入的社区配置文件要求机主已安装 LineageOS 18.1（`ro.product.system.device` 为 `checkers`、`cronos`、`crown` 或 `rook`，且同时具有 LineageOS 构建标识），因此原厂 Fire OS 永远不会匹配（`main` 上较早的 1.0 `cronos` 草稿早于这些 LineageOS 检查条件）。

## 型号与主板标识

- **Echo Show 5（第 1 代）：** `ro.product.system.device=checkers`、`ro.product.system.model=Echo Show 5`，5.5 英寸 960×480 横屏（`amazon-checkers-lineage-18.1-checkers-v0.9`）。
- **Echo Show 5（第 2 代）：** `ro.product.system.device=cronos`、`ro.product.system.model=Echo Show 5 (2nd Generation)`，5.5 英寸 960×480 横屏（`amazon-cronos-lineage-18.1-cronos-v0.6`）。
- **Echo Show 8（第 1 代）：** `ro.product.system.device=crown`、`ro.product.system.model=Echo Show 8`，8.0 英寸 1280×800 横屏（`amazon-crown-lineage-18.1-crown-v0.7`）。
- **Echo Spot（第 1 代）：** `ro.product.system.device=rook`、`ro.product.system.model=Echo Spot`，2.5 英寸 480×480 圆形显示屏（`amazon-rook-lineage-18.1-rook-v0.3`）。代号 `rook` 是第 1 代 Echo Spot，不涵盖 Echo Show 8（第 2 代）。

## 由机主自行准备 Android 环境的硬件参考

以下硬件信息来自对四个社区 LineageOS 18.1 镜像的静态分析，尚未在台架实机上验证。

- **SoC 与 ABI：** MediaTek MT8163，Android 11（API 30、`RQ3A.211001.001`、`userdebug`、SELinux 为 permissive 模式），**用户空间仅支持 32 位 `armeabi-v7a`**（`ro.product.cpu.abilist=armeabi-v7a,armeabi`；`abilist64` 为空）。无法运行 64 位（`arm64-v8a`）二进制文件。Android 11 框架配置的允许列表同时包含 `com.android.webview` 和 `com.google.android.webview`（`armeabi-v7a`）。
- **显示屏背光与关屏：** 亮度通过 `mediatek,lcd-backlight` 使用标准 `Settings.System.screen_brightness`（`0`–`255`）。背光采用 MediaTek LED 类，没有 Linux 背光 `bl_power` 节点。在已确认使用 Goodix 触摸控制器的型号（`checkers`、`cronos`、`rook`）上，镜像中的 `goodix-ts.idc` 未声明 `touch.wake = 1`。静态分析尚未确认 `crown` 的触摸控制器。在台架实测确认 Android 11 的 `accessibility-lock`（`GLOBAL_ACTION_LOCK_SCREEN`）能通过触摸唤醒还是必须按实体音量键之前，Panel Assistant 1.1 中的社区配置文件默认使用 `brightness-zero` 息屏，无需 root，旨在保留触摸唤醒。
- **无 root 运行：** 原版 LineageOS 18.1 的 `/system/bin/adb_root` 仅供 ADB 调试，应用无法调用 `su`。在 Panel Assistant 1.1 中，社区配置文件按无 root 模式运行（`platform.su_form: none`、`platform.app_can_su: false`）。在面板启用 Android `AccessibilityService` 后，无需应用层 `su` 即可远程点击、截图和控制导航栏。
- **默认缩放：** `community-cronos-lineageos18.yaml` 为横向较宽、纵向较短的 5.5 英寸 960×480 显示区域设定 `setting_defaults.dashboard_zoom: 85`。Echo Show 8（`1280×800`）在 100% 缩放下可显示标准仪表盘。Echo Spot（`480×480` 圆形屏）需要专门设计便览卡片或时钟卡片布局。
- **摄像头隐私遮挡开关（只读）：** 在 `checkers`、`cronos` 和 `crown` 上，`EchoParts` 管理硬件开关 `9`（`SW_CAMERA_LENS_COVER`）。Panel Assistant 严格将物理遮挡开关视为只读，绝不独占或写入该开关。Echo Spot（`rook`）没有 `EchoParts` 摄像头遮挡开关服务。
- **传感器：** Echo Show 5/8（`checkers`、`cronos`、`crown`）通过 Android `SensorManager` 提供环境光和接近传感器（Solteam `JSA1214`、I2C `0x44`）。Echo Spot（`rook`）主板仅搭载 TI `OPT3001` 环境光传感器（I2C `0x44`），没有光学接近传感器，因此专用配置文件不探测接近传感器。实机读数特性尚未确认。
- **按键、音频与温度：** 音量键和物理麦克风静音键通过 `gpio-keys` / `mute-gpio`；标准 Android `AudioRecord` / `AudioTrack`（`amazon_wrapper`，`cronos` 上使用 TI TAS5805M 扬声器放大器）；标准 MediaTek 温度区域 `/sys/class/thermal/thermal_zone*/temp`（千分之一摄氏度）；机主在开发者选项中启用后，可使用 LineageOS 18.1 的标准 root 调试（`/system/bin/adb_root`）。
- **不具备：** 在原厂 Fire OS 上安装、在原版 LineageOS 18.1 上调用内置的应用级 `su`、Echo Spot（`rook`）的光学接近传感器、64 位（`arm64-v8a`）运行能力，以及板载继电器、以太网/PoE 或 Zigbee/Thread 无线硬件。
