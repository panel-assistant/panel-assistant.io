---
title: Meta Portal Go
description: Meta Portal Go 的硬件规格。这款 2021 年推出的 10.1 英寸 Portal 由电池供电，运行 Panel Assistant 时的预期表现以第二代 10 英寸 Portal 的实测结果为依据。
vendor: Meta
model: Portal Go
soc: 未公开
android: '10'
screen: 10.1 英寸，1280 × 800
support: 未经测试
root: 无需 root 权限，预计开启 Meta 提供的 ADB 开关即可
webview_ships_with: '尚未确认此机型搭载的 WebView'
webview_can_reach: '此机型的情况尚未确认。原厂固件只允许使用 Meta 提供的 WebView，这一限制已在第二代 10 英寸 Portal 上得到验证。'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
---

<div lang="en">

:::note
**未经测试。** 项目尚未在 Portal Go 上运行过 Panel Assistant，也未在实机上看到它报告的 Android 设备代号。在 Panel Assistant 1.1 中，如果设备报告社区研究提供的此型号代号 `terry`，面板应用会选择 Portal Go 的专用配置文件。该配置文件尚未在实机上验证，在此型号的摄像头和麦克风通过检查前，会保持两者关闭。该配置文件声明了电池，因此面板会在 Home Assistant 中提供**电池电量**、**电池状态**、**电池温度**、**电池健康状况**传感器和**外部电源已连接**二元传感器。
:::

The Portal Go is the portable 2021 Portal: the same 10.1 in, 1280×800 screen size as the 10" (2nd gen), with a 44 Wh battery and a charging cradle. As a wall panel it would normally sit on its cradle; the battery mainly matters because a panel that is always on keeps it fully charged. Meta's ADB documentation covers it, with its USB-C port behind a rubber cover.

</div>

|          | Portal Go                              | Portal 10 英寸（第二代，实测） |
| -------- | -------------------------------------- | ------------------------------ |
| 屏幕     | 10.1 英寸，1280×800                    | 10.1 英寸，1280×800            |
| SoC      | 未公开                                 | Qualcomm QCS605                |
| 摄像头   | 12 MP 超广角                           | 13 MP 传感器                   |
| 音频     | 四个麦克风、两个扬声器和一个低音扬声器 | 两个麦克风和一个扬声器         |
| 电源     | 44 Wh 电池、充电底座                   | 电源适配器                     |
| Android  | 10                                     | 10                             |
| 发布年份 | 2021 年                                | 2019 年                        |

<div lang="en">

## Setup and use

Everything below was measured on the [Portal 10" (2nd gen)](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform. It has not been checked on this model. Read each section on that page:

- [Before you buy](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#before-you-buy): the Meta account that has to stay signed in, and ADB that does not survive a restart.
- [Enabling ADB](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#enabling-adb) and [installing Panel Assistant](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [What works](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#what-works) and [current limitations](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Updates](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#updates), [privacy](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#privacy) and the [factory reset](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

On first start the panel app picks the profile from what the Portal reports about itself; see [how the panel app recognises a Portal](https://panel-assistant.io/hardware/panels/meta/#how-to-tell-which-model-you-have). The device codename this model reports is the most useful thing an owner can [send in](https://github.com/panel-assistant/android/issues).

## Firmware

Community research reports Portal Go on `terry`, firmware `5051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

See the [Portal Go firmware catalogue](https://panel-assistant.io/hardware/firmware/builds/meta-portal-go/) for indexed builds, original Meta download URLs and Internet Archive copies.

## Sources

- [Tech Advisor, Portal Go](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) and [Meta, Portal Go tech specs](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): screen, camera, audio and battery.
- [Meta for Developers: Portal setup for Android apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android version, the ADB procedure and the USB-C port.

</div>
