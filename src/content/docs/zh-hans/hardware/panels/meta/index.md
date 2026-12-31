---
title: Meta Portal 系列
description: 了解哪些 Meta Portal 型号可以运行 Panel Assistant、如何区分各型号，以及购买二手 Portal 前需要注意的事项。
vendor: Meta
panelIndex: true
sidebar:
  label: 概览
  order: 0
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

如果您打算购买，请认准 **Portal 10 英寸（第二代）**，型号为 **WD50JM**。这是我们唯一测试过的 Portal 型号。您必须让 Meta 账户保持登录状态。请先阅读[购买前须知](/zh-hans/hardware/panels/meta/portal-10-gen2/#before-you-buy)，因为默认情况下，设备重启后，用于设置的调试连接（ADB）会断开。

<a id="models-and-support"></a>

## 型号与支持情况

| 型号                                                                          | 发布年份 | 屏幕                          | Android | 设备代号               | Panel Assistant 支持情况                         |
| ----------------------------------------------------------------------------- | -------- | ----------------------------- | ------- | ---------------------- | ------------------------------------------------ |
| **[Portal 10 英寸（第二代）](/zh-hans/hardware/panels/meta/portal-10-gen2/)** | 2019     | 10.1 英寸，1280×800           | 10      | `omni`（实测）         | **初步支持**：已测试一台设备                     |
| [Portal Mini](/zh-hans/hardware/panels/meta/portal-mini/)                     | 2019     | 8 英寸，1280×800              | 10      | `omni`（一位机主报告） | 未经测试。使用系列配置文件                       |
| [Portal+（第二代）](/zh-hans/hardware/panels/meta/portal-plus-gen2/)          | 2021     | 14 英寸，2160×1440            | 10      | `cipher`（社区报告）   | 未经测试。使用系列配置文件                       |
| [Portal Go](/zh-hans/hardware/panels/meta/portal-go/)                         | 2021     | 10.1 英寸，1280×800，配有电池 | 10      | `terry`（社区报告）    | 未经测试                                         |
| [Portal（第一代）](/zh-hans/hardware/panels/meta/portal-gen1/)                | 2018     | 10.1 英寸，1280×800           | 9       | `aloha`（机主报告）    | 未经测试。据报告，有环境光传感器，没有运动传感器 |
| [Portal+（第一代）](/zh-hans/hardware/panels/meta/portal-gen1/)               | 2018     | 15.6 英寸，1920×1080，可旋转  | 9       | `aloha`（机主报告）    | 未经测试                                         |
| Portal TV                                                                     | 2019     | 无屏幕，连接电视使用          | 9       | `ripley`（机主报告）   | **不支持**：设备本身没有屏幕，也不支持触摸输入   |

Portal 配置文件需要面板应用 1.0 或更高版本。1.1 版的配置文件尚未在实机上验证。未经测试的型号信息来自 Meta 和公开报告。

<a id="set-up-a-portal"></a>

## 设置 Portal

:::caution
**请让 Meta 账户保持登录状态，不要停用 Meta 的设置应用。** 移除账户并停用该应用后，实测 Portal 的 ADB 开关就消失了。只有[硬件重置](/zh-hans/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset)才能恢复该开关，而这会清除所有数据。
:::

以下步骤已在 10 英寸（第二代）上验证，尚未在其他型号上验证。[Meta 文档介绍了各型号的 ADB 开关](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)。

在第 3 步中，Panel Assistant 会尝试在报告设备代号为 `omni` 或 `aloha` 的 Portal 上关闭 Android 的软件包验证。从 1.1.0-rc2 起，也会在 `cipher` 和 `terry` 上尝试关闭此验证。使用更早版本时，这些机型可能会拒绝安装应用更新。关闭后，Android 安装应用或更新时会跳过 Meta 的签名检查。

选择**从此面板移除**时，Panel Assistant 会尝试通过网络 ADB 恢复该设置。即使恢复失败，仍可继续移除。

1. 设置时请使用 Facebook 登录 Meta，因为我们测试时无法使用 WhatsApp 登录。如果可以，请拒绝下载固件，因为 Meta 没有公布回退方法。
2. 打开**设置 › 调试**，点按[**启用 ADB**](/zh-hans/hardware/panels/meta/portal-10-gen2/#enabling-adb)。如有提示，请输入设置时为 Meta 账户创建的 PIN。
3. 在 Home Assistant 中使用 [USB 安装程序](/zh-hans/install/install-over-usb/)安装面板应用。

<a id="how-to-tell-which-model-you-have"></a>

## 如何辨认手中的型号

10 英寸（第二代）的标签上印有型号 **WD50JM**。卖家常把各代产品都写成“Portal”。较早的 Portal（第一代）屏幕尺寸相同，但没有三挡隐私滑块。

其他型号可对照[上表](#models-and-support)中的屏幕信息来辨认。

安装后，您可以在面板应用的[诊断信息](/zh-hans/manage/troubleshooting/)中查看选中的配置文件。设备代号位于 `Device=` 行末尾的括号内。据机主报告，两款第一代机型都使用代号 `aloha`，因此应用还会检查硬件名称。

| Android 报告的信息                                     | 配置文件                                                                  |
| ------------------------------------------------------ | ------------------------------------------------------------------------- |
| 型号为 **Portal**，设备代号为 `omni`                   | [Portal 10 英寸（第二代）](/zh-hans/hardware/panels/meta/portal-10-gen2/) |
| `terry`                                                | Portal Go，1.1 版起提供                                                   |
| 硬件名称为 `ohana`                                     | Portal（第一代），1.1 版起提供                                            |
| 设备代号和硬件名称均为 `aloha`                         | Portal+（第一代），1.1 版起提供                                           |
| 其他 `omni`、`aloha` 或 `ohana` 机型，或 `cipher` 机型 | Meta Portal 系列                                                          |
| 其他所有情况，包括 `ripley`                            | [通用](/zh-hans/install/supported-panels/#every-other-android-panel)      |

系列配置文件支持完全关闭屏幕。面板应用会自行检查设备是否配有摄像头、麦克风和环境光传感器。

如果您有未经测试的型号，请[提交](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md)设备代号和选中的配置文件。

<a id="limits-to-expect"></a>

## 使用限制

- **无需 root 权限。** 原厂 Portal 没有 root 权限。[更新](/zh-hans/hardware/panels/meta/portal-10-gen2/#updates)面板应用时，如果 Android 的安装提示一直显示在屏幕上，请点按**安装**。
- **远程查看：** 从 1.1 版起，面板显示内置仪表盘时，您可以在 Home Assistant 中查看并点按该仪表盘。查看和操作其他界面需要 root 权限或 Android 11，实测 Portal 两项条件都不满足。
- 在已验证的原厂固件上，**只有 Meta 能更新 WebView**。实测 Portal 出厂时搭载 Chromium **131**，Meta 于 2026 年 11 月将其更新至 **138**。
- **Chromium 138 已不再获得 Chromium 安全修复。** 我们尚未发现由此引起的仪表盘故障。其他型号的 WebView 版本尚未验证。
- [Meta 于 2022 年停售 Portal](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)。预计会有更多 Meta 服务停止工作，登录功能也可能失效。面板应用不依赖这些服务。
- **账户完全由 Meta 控制**，ADB 开关依赖该账户。恢复出厂设置后的初始设置也依赖该账户。

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 与社区提供的设备配置方案

Panel Assistant 无需也不会使用这种方法。尝试使用可能导致设备卡死或重启。

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) 是一个 Linux 内核漏洞，恶意应用可能借此控制设备。该漏洞[被评为高危](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json)，CVSS 3.1 评分为 **7.8**。

[社区研究](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088)利用该漏洞在 Portal 上临时取得更高权限。截至 2026 年 10 月 29 日，作者[表示已测试以下固件版本](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models)：

| 型号                                  | 固件构建编号       |
| ------------------------------------- | ------------------ |
| Portal 和 Portal+（第一代）           | `1041515800015050` |
| Portal 10 英寸（第二代）、Portal Mini | `3051355900018050` |
| Portal+（第二代）                     | `4051355900018050` |
| Portal Go                             | `5051355900018050` |

我们尚未测试这些固件版本。此方法在其他版本上可能无效。

- **该研究推荐的 `kiosk` 预设会替换 Panel Assistant。** 它会安装另一款应用，将其设为主屏幕和设备所有者，移除 Meta 账户并停用服务。
- **这种方法不会修复该漏洞。** 该研究尚未找到升级 WebView 的可行方法。

<a id="firmware"></a>

## 固件

以下目录列出了固件构建、Meta 下载链接和 Internet Archive 存档副本。Meta 的链接可能失效。

- [Portal（第一代）](/zh-hans/hardware/firmware/builds/meta-portal-10-gen1/)。
- [Portal+（第一代）](/zh-hans/hardware/firmware/builds/meta-portal-plus-gen1/)。
- [Portal 10 英寸（第二代）](/zh-hans/hardware/firmware/builds/meta-portal-10-gen2/)。
- [Portal Mini](/zh-hans/hardware/firmware/builds/meta-portal-mini-8/)。
- [Portal+（第二代）](/zh-hans/hardware/firmware/builds/meta-portal-plus-gen2/)。
- [Portal Go](/zh-hans/hardware/firmware/builds/meta-portal-go/)。
- [Portal TV](/zh-hans/hardware/firmware/builds/meta-portal-tv/)。

<a id="also-sold-as"></a>

## 其他销售名称

Facebook Portal、Portal Plus。
