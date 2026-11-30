---
title: Lenovo ThinkSmart View
description: Lenovo ThinkSmart View 运行 LineageOS 8.1 时的机主仪表盘兼容性报告及有限范围的测试结果。
vendor: Lenovo
model: ThinkSmart View
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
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
      - 面板运行带 root 权限的社区版 LineageOS 8.1 镜像，已替换 Lenovo 原厂固件。Panel Assistant 不涵盖解锁或重新刷机。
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
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

ThinkSmart View 曾以 Microsoft Teams 版和 Zoom 版销售。两个版本的硬件相同，使用不同的会议软件，因此本页适用于两个版本。一位机主报告称，刷入 LineageOS 8.1 后，ThinkSmart View 的仪表盘基本可用。要关闭屏幕并唤醒面板，需要导入[社区配置文件](/zh-hans/reference/profiles/community/lenovo-thinksmart-view/)。该页面提供了启用步骤和完整测试记录。机主报告分别列出了各项控制功能和传感器的结果。这些结果来自机主测试，未经过台架检查，也不涉及 Lenovo 原厂固件。
