---
title: Portworld YC-SM10P
description: Portworld YC-SM10P 的机主兼容性报告及产品规格。
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566；2026 年 Android 14 版本采用 RK3576
android: '11'
screen: 10.1 英寸，1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: '部分卖家以 Sunworld 的名义销售此面板'
support: 经社区测试
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-138-generic
    source: https://github.com/panel-assistant/android/issues/138
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.6
      appBuild: '527'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: 机主报告称，在 Generic 配置文件下，仪表盘使用内置渲染器运行良好。触控操作未单独证实。
    limitations:
      - 这份仪表盘使用报告早于社区配置文件测试。传感器结论的更正见后续记录。
  - schemaVersion: 1
    id: android-138-corrected-hardware
    source: https://github.com/panel-assistant/android/issues/138#issuecomment-5570358840
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.7-rc3
      appBuild: '707'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.yc-sm10p
      revision: unknown
    results:
      - behavior: brightness
        outcome: works
        notes: 授予 WRITE_SETTINGS 权限后，亮度调节可用。
      - behavior: sleep-wake
        outcome: works
        notes: 机主在休眠和唤醒时观察到背光供电值为 4 / 0，亮度值为 0 / 120。
      - behavior: light
        outcome: fails
        notes: '更正：最初报告的传感器没有响应。日志记录传感器已启动，未能证实有读数。'
      - behavior: proximity
        outcome: fails
        notes: '更正：系统声明的传感器没有响应。最初报告的成功结果已撤回。'
      - behavior: buttons
        outcome: not-fitted
        notes: 未报告有实体按键。
      - behavior: leds
        outcome: not-fitted
        notes: 未报告有 LED。
      - behavior: relays
        outcome: not-fitted
        notes: 未报告有继电器。
    limitations:
      - 当时启用的是 0.1.1 版社区配置文件，确切的修订哈希未知。
      - 直接调用 su 可行，辅助程序的持久化问题仍未解决。
      - 此前的仪表盘兼容性报告基于 Generic 配置文件。本记录未单独验证仪表盘与此社区配置文件的兼容性。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

一位机主报告称，在搭载 RK3566 和 Android 11 的版本上，使用 Generic 配置文件时，仪表盘基本可用。上述报告分别列出了各项控制功能和传感器的测试结果。这些测试并非由我们进行，也未涵盖所有固件版本。

<a id="published-specifications"></a>

## 已发布的规格

同一型号有两个版本，购买前请确认芯片（RK3566 或 RK3576）和 Android 版本。卖家列出的屏幕尺寸为 10.1 英寸，分辨率为 1280 × 800。

- **[RK3566 商品页面](https://www.aliexpress.com/item/1005011952795896.html)：** 搭载 Android 11，即机主报告中的版本。
- **[RK3576 商品页面](https://www.aliexpress.com/item/1005012371267912.html)：** 2026 年版本，配备 Android 14、4 GB 内存、IPS 屏幕以及 RJ45、RS485 和 USB Type-C 接口。

此面板也以 [Sunworld YC-SM10P](https://www.aliexpress.com/item/1005012467458518.html) 的名称销售。以上信息来自 2026 年 11 月查阅的卖家说明，并非实测结果。
