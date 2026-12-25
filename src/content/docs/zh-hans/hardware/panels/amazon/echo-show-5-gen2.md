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
  - name: Echo Show 5 (1st generation)
    note: 代号 checkers，5.5 英寸 960×480 显示屏，MT8163，仅有 LineageOS 18.1 固件分析（未经实机测试）
  - name: Echo Show 8 (1st generation)
    note: 代号 crown，8.0 英寸 1280×800 显示屏，MT8163，仅有 LineageOS 18.1 固件分析（未经实机测试）
  - name: Echo Spot (1st generation)
    note: 代号 rook，2.5 英寸 480×480 圆形显示屏，TI OPT3001 仅感测环境光（无接近传感器），无摄像头遮挡开关服务，MT8163，仅有 LineageOS 18.1 固件分析（未经实机测试）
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
      - 该报告仅涵盖一个社区 LineageOS 18.1 镜像。Panel Assistant 不提供在原厂 Fire OS 上安装应用的受支持方式。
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
        notes: '机主报告 Android 的背光调节范围为 10 到 255。没有单独报告通过 Home Assistant 调节亮度的结果。'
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
      - 机主 7 月 12 日的诊断结果显示，当时应用内置的初版配置文件与该设备匹配。自 v0.9.5 起，草稿可供手动导入。该报告早于这份草稿。
      - 两份报告均来自同一位机主、同一台 2021 年款第 2 代设备以及同一个 LineageOS 镜像。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

打算为 Home Assistant 选购面板？请从[面板指南](/zh-hans/install/supported-panels/)中选择其他面板。

如果你的 Echo 属于[下列型号](#models)，且已运行 LineageOS 18.1，请参阅[社区配置文件指南](/zh-hans/reference/profiles/community/echo-show-5-gen2/)获取对应的设置文件。指南中的步骤仅适用于 Echo Show 5（第 2 代）。

其他三款型号需要 Panel Assistant 1.1。请下载 [`checkers` 和 `crown` 共用的文件](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml)或 [`rook` 文件](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml)，然后[导入文件](/zh-hans/reference/profiles/community/)。

Panel Assistant 不支持 Echo 出厂预装的 Fire OS。该系统没有可用的开发者模式，也没有安装第三方 Android 应用的常规途径。Panel Assistant 不提供解锁引导加载程序或将 Fire OS 替换为 LineageOS 的说明。

<a id="what-has-been-tested"></a>

## 测试情况

[一位机主报告](https://github.com/panel-assistant/android/issues/28)在安装了 LineageOS 18.1 的 Echo Show 5（第 2 代，`cronos`）上运行了面板应用（ha-paneld）。项目团队尚未在实机上验证这一点。

其他三款型号均未经实机测试。不涵盖 Kids 版，也不涵盖更新的型号，例如 Echo Show 8（第 2 代）或 Echo Show 5（第 3 代）。

<a id="models"></a>

## 型号

在 Panel Assistant 1.1 中，社区配置文件会检查 `ro.product.system.device` 和 LineageOS 构建标识。早期为 1.0 版面板应用提供的 `cronos` 配置文件草稿不检查 LineageOS。

| 型号                   | `ro.product.system.device` | 屏幕                    | 已分析的 LineageOS 镜像                      |
| ---------------------- | -------------------------- | ----------------------- | -------------------------------------------- |
| Echo Show 5（第 1 代） | `checkers`                 | 5.5 英寸 960×480        | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5（第 2 代） | `cronos`                   | 5.5 英寸 960×480        | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8（第 1 代） | `crown`                    | 8.0 英寸 1280×800       | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot（第 1 代）   | `rook`                     | 2.5 英寸 480×480 圆形屏 | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## 硬件详情

以下信息来自对四个 LineageOS 镜像的分析，尚未在实机上验证。

- **处理器：** MediaTek MT8163，Android 11。仅能运行 32 位 `armeabi-v7a` 应用。
- **WebView：** `com.android.webview` 或 `com.google.android.webview`。
- **息屏：** 在实机台架测试确认前，1.1 版配置文件默认使用 `brightness-zero`，旨在保留触摸唤醒功能。触摸唤醒尚未得到验证。使用 `accessibility-lock` 后能否通过触摸唤醒，还是必须按音量键，也尚未确认。
- **触摸：** 在 `checkers`、`cronos` 和 `rook` 上，`goodix-ts.idc` 未声明 `touch.wake = 1`。`crown` 的触摸控制器尚未确认。
- **Root：** 1.1 版配置文件按无 root 模式运行，因此应用没有 root 权限。要远程点击、截图和控制导航栏，请启用 Android `AccessibilityService`。`/system/bin/adb_root` 仅供 ADB 调试。
- **仪表盘尺寸：** `community-cronos-lineageos18.yaml` 设置了 `dashboard_zoom: 85`。Echo Show 8 在 100% 缩放下可显示标准仪表盘。Echo Spot 需要使用便览卡片或时钟卡片布局。
- **摄像头遮挡开关：** 在 `checkers`、`cronos` 和 `crown` 上，Panel Assistant 将物理开关视为只读。Echo Spot 没有摄像头遮挡开关服务。
- **摄像头和麦克风：** 四款型号均未验证。
- **Echo Show 5 和 8 的传感器（实机读数未经验证）：** 镜像提供环境光和接近传感器（`JSA1214`）。机主报告中未列出 Echo Show 5（第 2 代）的接近传感器。
- **Echo Spot 的传感器（实机读数未经验证）：** 配有 `OPT3001` 光线传感器，没有光学接近传感器。
- **按键和音频：** 音量键、麦克风静音键和标准 Android 音频。
- **未配备：** 继电器、以太网、PoE、Zigbee 和 Thread。
