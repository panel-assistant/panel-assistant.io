---
title: Meta Portal 系列
description: 了解哪些 Meta Portal 型号可以运行 Panel Assistant、支持程度如何、面板应用怎样识别各型号，以及购买二手或未拆封的 Portal 用作 Home Assistant 壁挂面板前需要了解的事项。
vendor: Meta
panelIndex: true
sidebar:
  label: 概览
  order: 0
sourceCommit: 08db8a47ec8dc9404eb3d23533cd5779916c3d63
---

未找到与目录所列 Portal 固件构建编号相对应的厂商发行说明。固件目录收录软件包元数据和留存的下载文件。Meta 的产品公告无法说明某个具体构建有哪些变化。

:::note
**目前只有 [Portal 10 英寸（第二代）](/zh-hans/hardware/panels/meta/portal-10-gen2/) 经过实机测试。** 该型号的页面列出了实测结果、可用与不可用的功能，以及需要留意的设置步骤。面板应用从 1.0 版起支持 Portal，包含两种 Portal 配置文件。早期版本在 Portal 上使用 Generic 配置文件。Panel Assistant 1.1 为 Portal（第一代）、Portal+（第一代）和 Portal Go 各新增了专用配置文件。本页关于其他型号的信息均来自 Meta 开发者文档和机主公开报告，尚未在实机上验证。
:::

Meta（原 Facebook）从 2018 年起销售用于视频通话的 Portal 智能显示器，直到 2022 年停售消费版型号（[MobileSyrup，2022 年 6 月](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)）。所有 Portal 都在 Android 上运行，使用 Meta 自有界面。Meta 开发者文档说明，各型号都在 **Settings › Debug** 下提供 **ADB Enabled** 开关（[Meta，为 Android 应用设置 Portal](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)）。Panel Assistant 借助这个开关安装面板应用。在价格低、容易买到的智能显示器中，很少有设备像 Portal 一样，无需 root 就能用作 Home Assistant 面板。

因此，二手 Portal 值得考虑。通常花很少的钱就能买到一块做工扎实的 10 英寸屏幕，还配有摄像头、麦克风、扬声器和隐私滑块。与专用壁挂面板相比，Portal 也有额外的使用条件，主要是 Meta 账户必须保持登录，而且调试连接会在重启后断开。购买前请阅读 [Portal 10 英寸（第二代）的购买建议](/zh-hans/hardware/panels/meta/portal-10-gen2/#购买前)。

<a id="also-sold-as"></a>

## 其他销售名称

Facebook Portal、Meta Portal、Portal (2nd gen)、Portal 10"、Portal Mini、Portal+、Portal Plus、Portal Go。第二代 10 英寸机型的型号为 WD50JM。设备代号包括 `omni`、`aloha`、`ohana`、`cipher` 和 `terry`，Meta 软件包的名称前缀为 `com.facebook.aloha`。

<a id="models-and-support"></a>

## 型号与支持情况

| 型号                                                                 | 发布年份 | 屏幕                          | Android | 设备代号               | Panel Assistant 支持情况                                                                                                       |
| -------------------------------------------------------------------- | -------- | ----------------------------- | ------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Portal（第二代）**                                                 | 2019     | 10.1 英寸，1280×800，横屏     | 10      | `omni`（实测）         | **[初步支持](/zh-hans/hardware/panels/meta/portal-10-gen2/)**。已测试一台设备，有专用硬件配置文件                              |
| [Portal Mini](/zh-hans/hardware/panels/meta/portal-mini/)            | 2019     | 8 英寸，1280×800              | 10      | `omni`（一位机主报告） | 使用系列配置文件，未经测试                                                                                                     |
| [Portal+（第二代）](/zh-hans/hardware/panels/meta/portal-plus-gen2/) | 2021     | 14 英寸，2160×1440            | 10      | `cipher`（社区报告）   | 未经测试。使用系列配置文件                                                                                                     |
| [Portal Go](/zh-hans/hardware/panels/meta/portal-go/)                | 2021     | 10.1 英寸，1280×800，配有电池 | 10      | `terry`（社区报告）    | 未经测试。Panel Assistant 1.1 提供专用配置文件，尚未在实机上验证                                                               |
| [Portal（第一代）](/zh-hans/hardware/panels/meta/portal-gen1/)       | 2018     | 10.1 英寸，1280×800           | 9       | `aloha`（机主报告）    | 未经测试。Panel Assistant 1.1 提供专用配置文件，尚未在实机上验证。平台较旧，传感器较少。据报告，有环境光传感器，没有运动传感器 |
| [Portal+（第一代）](/zh-hans/hardware/panels/meta/portal-gen1/)      | 2018     | 15.6 英寸，1920×1080，可旋转  | 9       | `aloha`（机主报告）    | 未经测试。Panel Assistant 1.1 提供专用配置文件，尚未在实机上验证                                                               |
| Portal TV                                                            | 2019     | 无屏幕，连接电视使用          | 9       | `ripley`（机主报告）   | **不支持**，因为设备本身没有屏幕或触摸输入                                                                                     |

Android 版本以 Meta 开发者文档为准。文档列出的第二代系列、Mini 和 Go 运行 Android 10，第一代型号运行 Android 9。两者都高于 Panel Assistant 要求的最低版本 Android 8.0。

<a id="how-to-tell-which-model-you-have"></a>

## 如何辨认手中的型号

**Portal 10 英寸（第二代）**的标签上印有型号 **WD50JM**。查看二手商品时请认准这个编号。卖家常把各代产品都写成“Portal”，而第一代使用的是不同的、更早的平台。

启用自动选择配置文件时，面板应用根据 Android 报告的设备信息识别 Portal。Meta 印在包装盒上的名称不会影响选择。

- 如果 Android 报告的型号是 **Portal**、设备代号是 **`omni`**，面板应用就会将其视为 Portal 10 英寸（第二代），使用[专用配置文件](/zh-hans/hardware/panels/meta/portal-10-gen2/)，并按实测结果启用摄像头、麦克风和光传感器。
- 在 Panel Assistant 1.1 中，报告 **`terry`** 的 Portal 使用 Portal Go 的专用配置文件。报告硬件标识 **`ohana`** 的第一代 Portal 使用 Portal（第一代）配置文件；设备和硬件标识均报告为 **`aloha`** 时，使用 Portal+（第一代）配置文件。这三个配置文件尚未在实机上验证。
- 其他报告设备代号为 **`omni`**（Android 10 平台，据报告 Mini 也使用此平台）、**`aloha`** 或 **`ohana`**（第一代 Portal 和 Portal+ 的 Android 9 平台），或 **`cipher`**（据报告为 Portal+ 第二代所用）的 Portal 使用 **Meta Portal 系列配置文件**。该配置文件保留真正关闭屏幕的功能，以及对 Meta 启动器的处理。摄像头和麦克风由面板应用自行检查。由于尚未在这些型号上实测，配置文件不声明配有光传感器，也不指定屏幕密度。
- 报告其他设备代号的 Portal（包括代号为 `ripley` 的 Portal TV）会使用 [Generic 配置文件](/zh-hans/install/supported-panels/#所有其他-android-面板)。

在面板应用的诊断信息中可以看到选中的配置文件。如果您有 Portal Mini、Portal+ 或 Portal Go，可以[提交](https://github.com/panel-assistant/android/issues)设备代号和选中的配置文件，协助核实[面板列表](/zh-hans/install/supported-panels/)中的对应条目。

<a id="what-applies-to-the-whole-family"></a>

## 整个系列的共通之处

以下内容来自 Meta 的文档，或基于各型号共用的 Meta 软件。已在 Portal 10 英寸（第二代）上确认，预计也适用于其他型号，但尚未在那些型号上验证。

- **ADB 开关位于 Meta 自有设置中，独立于 Android 的开发者选项。** 路径是 **Settings › Debug › ADB Enabled**。Meta 文档说明，如有提示，请输入 PIN。实测设备要求输入设置时为 Meta 账户创建的 PIN。
- **初次设置时必须登录 Meta 账户**才能打开 Settings。Meta 提供 Facebook 和 WhatsApp 两种登录方式，测试时只有 Facebook 可用。只要还在用 Portal 当面板，就请保持该账户登录。原因见 [Portal 10 英寸（第二代）页面](/zh-hans/hardware/panels/meta/portal-10-gen2/#购买前)。
- **原厂固件没有 root 权限。** 零售版 Portal 出厂使用锁定的生产构建，没有 `su`，也没有已知的引导加载程序解锁方法。社区研究报告称，特定构建可使用临时提升的权限进行配置，详见 [CVE-2026-43499](#cve-2026-43499-and-community-provisioning)。Panel Assistant 在 Portal 上无需 root，但依赖 root 的应用自行更新和基于屏幕截图的远程控制均不可用。实测 Portal 运行 Android 10，而无需 root 的无障碍截图要求 Android 11。
- **设置期间，Panel Assistant 会尝试在报告设备代号为 `omni` 或 `aloha` 的 Portal 上关闭软件包验证。** 关闭后，Android 安装程序安装应用或更新时会跳过 Meta 的签名检查，包括面板应用的更新。设置流程会记录日后要恢复的验证状态。如果首次记录时验证已经关闭，则会记录原厂默认的开启状态。在 Panel Assistant 中选择**从此面板移除**，会尝试通过网络 ADB 恢复记录的状态。即使恢复失败，仍可继续卸载应用。
- **Meta 自有的 WebView。** 已验证的原厂固件仅接受 Meta 提供的 WebView，因此只有 Meta 能提高版本。实测的 10 英寸 Portal（第 2 代）出厂时搭载 Chromium **131**。2026 年 11 月，Meta 自带的更新程序安装了 WebView 16.0.1（Chromium **138**）。Chromium 138 已不再获得 Chromium 安全修复，但尚无仪表盘故障被归因于它。下文提到的社区配置研究尚未证实有其他 WebView 升级途径。其他 Portal 型号的 WebView 版本和可升级上限仍未验证。
- **Meta 正在逐步终止 Portal。** Meta 在 2022 年停售 Portal，此后陆续撤除部分功能。随着时间推移，可能会有更多 Meta 自有服务停止工作，登录方式也可能受影响。面板应用不依赖这些服务，但 Meta 账户和受其控制的 ADB 开关都完全由 Meta 掌控。

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 与社区配置研究

**截至 2026 年 10 月 29 日。** [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) 于 2026 年 5 月 21 日公布，是 Linux 内核 rtmutex/futex 锁机制中的漏洞，可能让已在本地运行的代码取得更高权限。[官方 CVE 记录](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json)将其评为高危，CVSS 3.1 评分为 **7.8**。恶意应用等不可信的本地代码可能利用该漏洞控制设备。机主也可能借此更改原本受限的设置。

社区研究人员报告称，可在部分 Portal 固件构建上临时提升权限。Panel Assistant 尚未独立验证这些结果。报告无法证实所有固件构建均受支持，Panel Assistant 也仍不支持 Portal TV。

Panel Assistant 仍使用现有的[原厂固件 USB 安装方式](/zh-hans/hardware/panels/meta/portal-10-gen2/#安装-panel-assistant)，未集成此漏洞利用程序。尝试利用该漏洞可能导致设备卡死或重启。能够在重启后保留的配置改动并不能修复此漏洞。这些页面上的原厂固件实测结果和型号支持状态仍然适用。

研究详情见 [Meta Portal 系列概览的英文版](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。

<a id="firmware"></a>

## 固件

以下目录列出了已收录的构建、Meta 原始下载 URL 和 Internet Archive 存档副本。原始 URL 是带签名的 CDN 链接，可能失效。

- [Portal（第一代）](/zh-hans/hardware/firmware/builds/meta-portal-10-gen1/)。
- [Portal+（第一代）](/zh-hans/hardware/firmware/builds/meta-portal-plus-gen1/)。
- [Portal 10 英寸（第二代）](/zh-hans/hardware/firmware/builds/meta-portal-10-gen2/)。
- [Portal Mini](/zh-hans/hardware/firmware/builds/meta-portal-mini-8/)。
- [Portal+（第二代）](/zh-hans/hardware/firmware/builds/meta-portal-plus-gen2/)。
- [Portal Go](/zh-hans/hardware/firmware/builds/meta-portal-go/)。
- [Portal TV](/zh-hans/hardware/firmware/builds/meta-portal-tv/)。Panel Assistant 不支持将其用作面板。

<a id="sources"></a>

## 来源

- **Settings › Debug › ADB Enabled** 的操作步骤、支持的型号列表及各型号的 Android 版本见 [Meta 开发者文档《为 Android 应用设置 Portal》](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)。
- Meta 停售消费版 Portal 型号的报道见 [MobileSyrup，2022 年 6 月](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)。
