---
title: Meta Portal Mini
description: Meta Portal Mini 的硬件规格及运行 Panel Assistant 时可预期的表现。这款 8 英寸第二代 Portal 与经过测量的第二代 10 英寸 Portal 采用相同的 Qualcomm QCS605 平台。
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 英寸，1280 × 800
support: 未经测试
root: 无需 root 权限，预计开启 Meta 提供的 ADB 开关即可
webview_ships_with: '尚未确认此机型搭载的 WebView'
webview_can_reach: '此机型的情况尚未确认。原厂固件只允许使用 Meta 提供的 WebView，这一限制已在第二代 10 英寸 Portal 上得到验证。'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
---

:::note
**未经测试。** 目前尚未在任何 Portal Mini 上运行过 Panel Assistant。一位机主报告说，设备自报代号为 `omni`，与 [Portal 10 英寸（第二代）](/zh-hans/hardware/panels/meta/portal-10-gen2/) 使用同一 Android 平台，因此设备会获得 Meta Portal 系列配置文件。
:::

Portal Mini 是第二代 Portal 中最小的一款，配备 8 英寸屏幕。公开拆解资料显示，它与经过测量的第二代 10 英寸型号使用同一款 Qualcomm **QCS605** 处理器，内存容量也相同。因此，除屏幕外，预计两款设备的表现相近。

|          | Portal Mini                                       | Portal 10 英寸（第二代，实测） |
| -------- | ------------------------------------------------- | ------------------------------ |
| 屏幕     | 8 英寸，1280×800                                  | 10.1 英寸，1280×800            |
| SoC      | Qualcomm QCS605（TechInsights 拆解资料）          | Qualcomm QCS605                |
| 内存     | 3 GB LPDDR4X                                      | 约 3 GB                        |
| 存储     | 8 GB                                              | 应用和数据可用 6.7 GB          |
| Android  | 10                                                | 10                             |
| 连接     | Wi-Fi 5、Bluetooth 5.0、扬声器网罩后的 USB-C 接口 | Wi-Fi、Bluetooth LE、USB-C     |
| 发布年份 | 2019 年                                           | 2019 年                        |

## 设置和使用

以下内容均在 [Portal 10 英寸（第二代）](/zh-hans/hardware/panels/meta/portal-10-gen2/) 上实测。由于 Mini 也在同一 Android 10 平台上运行相同的 Meta 软件，预计这些结果也适用，但尚未在 Mini 上验证。请阅读该页面的以下章节：

- [购买前须知](/zh-hans/hardware/panels/meta/portal-10-gen2/#购买前)：Meta 账户必须保持登录，重启后需要重新启用 ADB。
- [启用 ADB](/zh-hans/hardware/panels/meta/portal-10-gen2/#启用-adb)与[安装 Panel Assistant](/zh-hans/hardware/panels/meta/portal-10-gen2/#安装-panel-assistant)。
- [可用功能](/zh-hans/hardware/panels/meta/portal-10-gen2/#可用功能)与[当前限制](/zh-hans/hardware/panels/meta/portal-10-gen2/#当前限制)。
- [更新](/zh-hans/hardware/panels/meta/portal-10-gen2/#更新)、[隐私](/zh-hans/hardware/panels/meta/portal-10-gen2/#隐私)与[恢复出厂设置](/zh-hans/hardware/panels/meta/portal-10-gen2/#恢复恢复出厂设置)。

面板应用首次启动时会根据 Portal 自报的设备信息选择配置文件。请参阅[面板应用如何识别 Portal](/zh-hans/hardware/panels/meta/#how-to-tell-which-model-you-have)。机主可以[提交](https://github.com/panel-assistant/android/issues)设备自报的代号，这是最有用的信息。

## 固件

<div lang="en">

Community research reports Portal Mini on `omni`, firmware `3051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

</div>

[Portal Mini 固件目录](/zh-hans/hardware/firmware/builds/meta-portal-mini-8/)收录了已建立索引的固件版本、Meta 原始下载地址及 Internet Archive 存档副本。

## 资料来源

- [TechInsights，Facebook Portal Mini DT90GB 拆解](https://www.techinsights.com/products/ddt-2007-804)：QCS605 处理器。
- [维基百科，Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal)：屏幕、内存、存储、Android 版本、连接方式和发布年份。
