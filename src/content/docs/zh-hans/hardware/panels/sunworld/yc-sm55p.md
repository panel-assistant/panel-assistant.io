---
title: Sunworld YC-SM55P
description: 将 Sunworld YC-SM55P 连接到 Panel Assistant，了解机主反馈的可用功能。
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5.5 英寸，1280 × 720
support: 经社区测试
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
      - 机主报告时使用的是 Generic 配置文件。后来发布的社区配置文件并不能证明该配置文件已启用或支持面板硬件。
      - 面板以 Sunworld YC-SM55P 名称销售，采用 Portworld P76S01 主板。Android 报告的原始型号为 rk3576s_u。
      - 机主确认未安装摄像头。仅凭固件中的声明，无法确认实机是否配有相关硬件。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## 首次启用调试访问

1. 将面板连接到 Wi-Fi 或以太网，在设置中查看面板的 IP 地址。
2. 在 Panel Assistant 中选择**添加网络中的面板**，输入该地址，不要填写端口。Panel Assistant 会自动尝试连接端口 5555。

也可以使用支持数据传输的 USB 线和 [USB 安装程序](/zh-hans/install/install-over-usb/)。此处未记录 USB 接口在机身上的位置。

经检查的固件版本运行 Android 14：`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`。USB 调试和 TCP 5555 端口上的网络 ADB 出厂时均已开启。

如果你的面板未开启调试，请前往**设置 → 关于平板电脑 → 版本号**，点按版本号七次。然后打开**系统 → 开发者选项**，[开启调试](/zh-hans/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)。

如果面板卡住，请参阅[恢复卡住的面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/)。

<a id="what-works"></a>

## 可用功能

一位机主报告称，在 Android 14 上使用 Generic 配置文件时，仪表盘可用。控制功能和传感器的情况见上方的机主报告。其他固件版本的表现可能有所不同。

<a id="before-you-buy"></a>

## 购买前须知

请向卖家确认你将收到的面板运行哪个 Android 版本。部分商品页面提供 Android 11 或 13 版本，这两个版本均未经验证。

据 2026 年 11 月查阅的[一个 AliExpress 商品页面](https://www.aliexpress.com/item/1005012430488902.html)称：

- IPS 屏幕，无摄像头
- 两个麦克风，1 W 扬声器
- RJ45 网口，仅商品标题提到 RS485
- 支持 12 V 直流供电或以太网供电
