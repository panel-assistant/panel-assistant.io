---
title: Sunworld YC-SM55P
description: Sunworld YC-SM55P 的机主仪表盘兼容性报告及有限范围的测试结果。
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5.5 in, 1280 × 720
support: Community-tested
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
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
        notes: 机主报告称，仪表盘在使用 Generic 配置文件的设备上可用。内置渲染器报告已完成渲染。触控操作未单独证实。
      - behavior: proximity
        outcome: not-fitted
        notes: 机主确认没有接近感应硬件。
      - behavior: leds
        outcome: not-fitted
        notes: 机主报告没有彩色 LED。
    limitations:
      - 此报告使用的是 Generic 配置文件。后来发布社区配置文件一事无法证明该配置文件已启用或支持面板硬件。
      - 面板以 Sunworld YC-SM55P 名称销售，采用 Portworld P76S01 主板。Android 报告的原始型号为 rk3576s_u。
      - 机主确认未安装摄像头。仅凭固件中的声明，无法确认实机是否配有相关硬件。
sourceCommit: d4bc441d28602654b5d4238abf58e5892392d3e6
---

一位机主报告称，使用 Generic 配置文件时，仪表盘基本可用。下文分别列出各项控制功能和传感器的结果。这些结果来自机主对所报告固件版本的测试，未经台架检查。

## 已发布的规格

AliExpress 上有一条品牌标为 Sunworld 的商品信息，描述了 5.5 英寸 IPS 屏幕、1280 × 720 分辨率、两个麦克风、一个 1 W 扬声器、无摄像头及 RJ45 接口。面板可通过 12 V 直流电源或以太网供电。标题还提到 RS485。卖家列出的面板系统版本为 Android 11 或 13。上述机主报告来自一台运行 Android 14 的面板。以上规格来自 2026 年 11 月查阅的[商品页面](https://www.aliexpress.com/item/1005012430488902.html)，由卖家提供，未经测量。
