---
title: Portworld YC-SM10P
description: Portworld YC-SM10P 的机主仪表盘兼容性报告及有限范围的测试结果。
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 on the 2026 Android 14 version
android: '11'
screen: 10.1 in, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: '部分卖家以 Sunworld 名称刊登此面板'
support: Community-tested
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
      - 这条仪表盘使用报告早于后来的社区配置文件测试。传感器结论的更正见后续记录。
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
        notes: '更正。最初报告的传感器没有响应。日志记录传感器已启动，未能证实有读数。'
      - behavior: proximity
        outcome: fails
        notes: '更正。系统声明的传感器没有响应。最初报告的成功结果已撤回。'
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
      - 直接调用 su 可用，辅助程序能否持久运行仍未确定。
      - 仪表盘兼容性是在 Generic 配置文件下较早报告的。本记录未另行证实使用此社区配置文件时仪表盘也兼容。
sourceCommit: 4818f3643b069620cac3e87e1d37a390a0e87b25
---

一位机主报告称，使用 Generic 配置文件时，仪表盘基本可用。下文分别列出各项控制功能和传感器的结果。这些结果来自机主对所报告固件版本的测试，未经台架检查。

## 已发布的规格

AliExpress 商品页面列出的面板屏幕为 10.1 英寸，分辨率为 1280 × 800。同一型号名称下有两个版本在售。一条商品信息描述的是搭载 Rockchip RK3566 和 Android 11 的版本，上述机主报告来自该版本。另一条商品信息描述的是配备 RK3576、Android 14、4 GB 内存、IPS 屏幕以及 RJ45、RS485 和 USB Type-C 接口的 2026 年版本。第三条商品信息以 Sunworld YC-SM10P 的名称销售此面板。

以上数据来自 2026 年 11 月查阅的卖家说明，未经测量。商品信息中的品牌字段无法表明卖家的身份。请参阅 [RK3566 商品页面](https://www.aliexpress.com/item/1005011952795896.html)、[RK3576 商品页面](https://www.aliexpress.com/item/1005012371267912.html)和[以 Sunworld 名称刊登的商品页面](https://www.aliexpress.com/item/1005012467458518.html)。
