---
title: 'Amazon Echo Show 5（第 2 代）'
description: '所有者报告了刷入 LineageOS 18.1 的 2021 年款 Echo Show 5 的仪表板兼容性，并提供了有限范围内的测试结果。'
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Community-tested
sold_as:
  - brand: Amazon
    name: 'Echo Show 5 Kids (2nd generation)'
evidence: []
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
        outcome: works
        notes: '所有者报告应用在 Generic 配置文件下运行良好。触控操作尚未单独确认。'
    limitations:
      - '设备运行社区提供的 LineageOS 18.1 镜像，替代了亚马逊的 Fire OS。原厂 Fire OS 无法运行面板应用。解锁和刷机不在 Panel Assistant 的支持范围内。'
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
      level: community
      id: community.cronos-lineageos18
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: '所有者报告 Android 的背光调节范围为 10 到 255。没有单独报告通过 Home Assistant 调节亮度的结果。'
      - behavior: light
        outcome: untested
        notes: 'Android 报告有环境光输入。尚未确认它是否响应实际光线变化。'
      - behavior: proximity
        outcome: not-fitted
        notes: '报告中未提及接近传感器。'
      - behavior: leds
        outcome: not-fitted
        notes: '报告中未提及任何 LED。'
      - behavior: relays
        outcome: not-fitted
        notes: '报告中未提及任何继电器。'
    limitations:
      - '此配置文件仍内置于应用时，曾在这台面板上匹配。后来它被移入只能手动导入配置文件的社区目录。应用不会自动选用此配置文件。'
      - '仅涵盖 2021 年款的第 2 代设备（代号 cronos）。这些信息不涉及第 1 代或第 3 代 Echo Show 5，也不涉及任何 Echo Show 8。'
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

Echo Show 5 Kids（第 2 代）是同一款 2021 年设备，随附儿童保护套和订阅服务，因此本页也涵盖该版本。一位所有者报告，刷入 LineageOS 18.1 的 2021 年款 Echo Show 5 具备基本的仪表板兼容性。此结果不适用于其他 Echo Show 型号或亚马逊自有的 Fire OS。只能手动导入的[社区配置文件](/zh-hans/reference/profiles/community/echo-show-5-gen2/)页面列有完整证据。各项控制功能和传感器的结果分别列在所有者报告中。这些结果并非来自项目方的台架检查。
