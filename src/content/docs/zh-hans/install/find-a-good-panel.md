---
title: 寻找合适的面板
description: 写给还没有壁挂面板的人的选购指南。了解为什么小众厂商的面板往往比大品牌智能显示屏更值得买、哪些担心有道理，以及付款前要检查什么。
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**日常用起来最省心的面板，往往出自一家你从没听过的厂商。** 商品页面没多少信息，同一款面板挂着好几个牌子卖，通常也没有文档。但它本来就是为壁挂设计的，往往运行普通版本的 Android，调试接口也保持开放，这正是安装 Panel Assistant 所需要的。

大品牌的智能显示屏恰好相反。硬件做得不错，软件却把设备限制在厂商自己的生态里。有些显示屏在满足一定条件后可以开放访问，有些在原厂固件上根本无法运行 Panel Assistant。

<a id="two-kinds-of-panel"></a>

## 两类面板

|            | 小众厂商的面板                                                                                                                                                      | 大品牌的智能显示屏                                                                                                                                                                                                                                                                               |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 购买前     | 可参考的信息不多。我们的[硬件页面](/zh-hans/hardware/)记录了已知面板的内部硬件，以及销售时使用的[其他名称](/zh-hans/install/supported-panels/#面板支持与用户报告)。 | 厂商和评测都提供了不少信息。                                                                                                                                                                                                                                                                     |
| 安装       | [选择面板](/zh-hans/install/supported-panels/)上的大多数面板都能在原厂固件上安装 Panel Assistant。                                                                  | [Aqara Panel Hub S1 Plus](/zh-hans/hardware/panels/aqara/panel-hub-s1-plus/)、运行 Fire OS 的 [Echo Show](/zh-hans/hardware/panels/amazon/echo-show-5-gen2/) 和 [Lenovo ThinkSmart View](/zh-hans/hardware/panels/lenovo/thinksmart-view/) 出厂时均处于锁定状态，需要机主自行准备 Android 系统。 |
| 使用条件   | 安装完成后，厂商不再附加条件。                                                                                                                                      | [Meta Portal](/zh-hans/hardware/panels/meta/) 可以安装 Panel Assistant，但必须保持 Meta 账户登录。每次重启都会失去调试连接。                                                                                                                                                                     |
| 设计用途   | 安装在墙上，可装在墙壁底盒上。部分型号有继电器、LED、按钮和温湿度等环境传感器。                                                                                     | 放在桌上，配有厂商自己的助理和视频通话功能。                                                                                                                                                                                                                                                     |
| 浏览器引擎 | 到手时通常已经过时。许多型号上[可以更新](/zh-hans/hardware/guides/update-the-webview/)。                                                                            | 取决于厂商允许使用什么。Portal 10 英寸（第二代）使用的是 Chromium 138，已不再收到安全修复。                                                                                                                                                                                                      |
| 购买渠道   | 可以从电商平台上的商家购买新机。                                                                                                                                    | 往往只能买到二手货。Meta 已于 2022 年停止销售 Portal。                                                                                                                                                                                                                                           |

<a id="panels-that-run-on-their-own-firmware"></a>

## 能在原厂固件上运行的面板

Panel Assistant 已在以下每款面板的原厂固件上运行过。这里按硬件页面是否记录了第一步（开启调试）来分组。支持级别与[硬件页面](/zh-hans/hardware/#面板)上的一致。

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### 可用原厂固件设置，且已有步骤记录

| 面板                                                                                                                                    | 支持级别     | 先核实什么                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Sonoff NSPanel Pro 86P](/zh-hans/hardware/panels/sonoff/nspanel-pro-86p/) 和 [120P](/zh-hans/hardware/panels/sonoff/nspanel-pro-120p/) | 完整支持     | 从固件 1.4 起，设置中移除了开发者模式。[固件版本表](/zh-hans/hardware/panels/sonoff/#各固件版本的特殊行为)列出了各版本允许进行哪些操作。               |
| [Tuya TPA10](/zh-hans/hardware/panels/tuya/tpa10/)                                                                                      | 完整支持     | 调试访问和浏览器引擎都取决于固件版本。硬件页面列出了机主报告的版本。                                                                                   |
| [Shelly Wall Display X2i](/zh-hans/hardware/panels/shelly/wall-display-x2i/)                                                            | 完整支持     | 能否解锁开发者模式[取决于固件](/zh-hans/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)。                                           |
| [Meta Portal 10 英寸（第二代）](/zh-hans/hardware/panels/meta/portal-10-gen2/)                                                          | 初步支持     | 必须保持 Meta 账户登录，每次重启后还要重新开启调试。请参阅[购买前](/zh-hans/hardware/panels/meta/portal-10-gen2/#购买前)。                             |
| [Smatek S9E](/zh-hans/hardware/panels/smatek/s9e/)                                                                                      | 经社区测试   | 经检查的两个构建都在开机时开启 5555 端口上的网络调试。请确认要购买哪种供电版本（市电或 PoE/DC）。                                                      |
| [Electron WF2489T](/zh-hans/hardware/panels/electron/wf2489t/)，也以 Apolosign WF2489T 和 ZHICAI SMT1019 的名称销售                     | 经社区测试   | 原厂 V1.0A 可使用 Android 14 的标准开发者选项，供应商 V2.0 则在开机时启用 USB 调试和 5555 端口上的网络调试。原厂和供应商的构建在 root 权限方面有差异。 |
| [Sunworld YC-SM55P](/zh-hans/hardware/panels/sunworld/yc-sm55p/)                                                                        | 经社区测试   | 经检查的 Android 14 构建在开机时开启 USB 调试和 5555 端口上的网络调试，但商品页面也提供 Android 11 或 13。请确认所购版本。                             |
| [Sonoff NSPanel Pro Gen2 86](/zh-hans/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                      | 仅有机主报告 | 经检查的 4.8.0 至 4.9.6 固件采用相同的 eWeLink 开发者模式启用流程。实机报告仍只涉及两台机主设备，固件分别为 4.6.0 和 4.7.0。                           |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### 已能运行，但尚未记录第一步

请向卖家确认如何在面板的原厂固件上开启 USB 调试，并确认 USB 接口支持数据传输。

| 面板                                                                                                  | 支持级别     | 先核实什么                                                         |
| ----------------------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------ |
| [Electron WF1589T](/zh-hans/hardware/panels/electron/wf1589t/)                                        | 完整支持     | 如何开启调试。其余步骤均有记录。                                   |
| [Electron SMT156](/zh-hans/hardware/panels/electron/smt156/)                                          | 经社区测试   | 如何开启调试。                                                     |
| [Portworld YC-SM10P](/zh-hans/hardware/panels/portworld/yc-sm10p/)，也以 Sunworld YC-SM10P 的名称销售 | 经社区测试   | 同名产品有两个版本，机主报告针对搭载 RK3566 和 Android 11 的版本。 |
| [Electron SMT97T](/zh-hans/hardware/panels/electron/smt97t/)                                          | 仅有机主报告 | 来自一位机主的报告。                                               |

<a id="where-you-live"></a>

## 看你所在的地区

有三件事取决于你所在的地区。

- **墙壁底盒。** 各国的底盒尺寸不同。[Sonoff NSPanel Pro](/zh-hans/hardware/panels/sonoff/) 有 86P 和 120P 两款，分别以 86 mm 和 120 mm 底盒命名。[NSPanel Pro Gen2 86](/zh-hans/hardware/panels/sonoff/nspanel-pro-gen2-86/) 适用于欧盟 86 mm 底盒。请确认面板背部能装进你的底盒。
- **供电与继电器。** 同一个型号可能有市电、以太网供电和低压供电版本。[Smatek S9E](/zh-hans/hardware/panels/smatek/s9e/) 有 AC 100–240 V 版本，也有支持 PoE 或 DC 9–24 V 的 S9PE-NZ。请根据要开关的负载核对继电器额定值。厂商标称 NSPanel Pro Gen2 86 在阻性负载下每个继电器为 5 A、总计为 10 A。其他类型的负载可能要求降低电流上限。继电器只有在面板接入市电时才工作。[Shelly Wall Display X2i](/zh-hans/hardware/panels/shelly/wall-display-x2i/) 通过 USB 供电时，继电器不起作用。
- **商品页面上的名称。** [Aqara Panel Hub S1 Plus](/zh-hans/hardware/panels/aqara/panel-hub-s1-plus/) 在欧洲、美国、澳大利亚和韩国使用同一个型号标识，在中国使用另一个。[Tuya T6E](/zh-hans/hardware/panels/tuya/t6e/) 也由 Smatek、Zemismart、Avatto 和 MOES 销售。[选择面板](/zh-hans/install/supported-panels/)列出了我们知道的所有名称。相同硬件的各个名称都指向同一个页面。

<a id="what-about-a-tablet"></a>

## 用平板电脑怎么样？

我们仍然不建议把平板电脑装在墙上。电源线得接到平板上，很难藏好。电池会连续数年连着电源，而锂电池可能带来火灾隐患。旧平板看似便宜，却往往已停止接收安全更新，运行现代仪表盘也比较吃力。壁挂面板可以装在墙壁底盒上，直接从墙内取电，无需给电池充电，装好后看起来也更利落。

<a id="the-fears-honestly"></a>

## 哪些担心有道理？

大多数让人担心的经历归根结底就涉及几个问题。有些问题确实存在，大多数已经解决。

<a id="real-so-check-before-you-buy"></a>

### 确实存在的问题，购买前要确认

- **收银终端看起来合适，却最不值得赌。** 一台收银或点单终端（EPOS）看起来可能和外观简洁的壁挂面板差不多，但这类设备几乎可以肯定是市面上限制最严的 Android 设备，能运行 Panel Assistant 的可能性也最低。
- **有些面板处于锁定状态。** 少数面板出厂时已关闭调试，也没有可以开启调试的设置。在选择面板页面中，它们归在 [需由机主自行准备 Android](/zh-hans/install/supported-panels/) 一组。这些面板在原厂固件上无法安装 Panel Assistant。为其他用途设计的设备最容易遇到这类锁定，例如会议室用的 [Lenovo ThinkSmart View](/zh-hans/hardware/panels/lenovo/thinksmart-view/)。
- **能否访问由固件决定。** [Sonoff NSPanel Pro 的部分固件](/zh-hans/hardware/panels/sonoff/)隐藏了调试开关，而 Shelly Wall Display X2i [能否解锁取决于固件](/zh-hans/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)。各硬件页面都记录了验证时所用的固件。
- **厂商日后可能改变限制。** 一次更新就可能改变面板允许进行的操作。NSPanel Pro 页面保留了[各固件版本的记录](/zh-hans/hardware/panels/sonoff/#各固件版本的特殊行为)。Meta 没有公布 Portal 更新后的回退方法，因此 [Portal 的页面](/zh-hans/hardware/panels/meta/portal-10-gen2/#购买前)建议在设置时拒绝下载更新。
- **有些浏览器引擎无法更新。** 只有 Meta 能更新 Portal 10 英寸（第 2 代）的引擎。最近一次是在 2026 年 11 月，将其更新到了 Chromium 138。搭载 Android 8 或 9 的面板最高只能用到 Chromium 138，该版本已不再获得安全修复。更新的 Android 版本有更多升级空间。
- **小面板容易受内存限制。** 2 GB 内存会限制资源占用较高的仪表盘的运行。[性能对比](/zh-hans/hardware/#performance-comparison)并列展示了入门级、中档和高端面板的表现。

- **有些外观相同的 4 英寸 Tuya 面板运行的是 Linux，并非 Android。** 电商平台上的“4 英寸 Tuya 智能控制面板”既有 Android 8.1 Rockchip PX30 机型（如 [Tuya T6E](/zh-hans/hardware/panels/tuya/t6e/)、[Smatek S6E](/zh-hans/hardware/panels/smatek/s6e/) 和 Sznaner 86M、FX、F7，配有 1–2 GB 内存和 8 GB eMMC），也有外观完全相同的 `TPP01-Z` 和 Smatek `P6EL` Linux 批次，采用 Rockchip RK3308、256 MB 内存、256 MB SPI NAND 和 Linux 5.10。只有 Android 8.1 PX30 面板能运行 Panel Assistant。RK3308 Linux `TPP01-Z` 无法运行 Android 应用。下单前，请核对所选商品确实使用 Android 8.1 和 PX30，且至少配有 1 GB 内存和 8 GB 存储空间。

<a id="mostly-solved"></a>

### 基本解决的问题

- **“仪表盘一片空白”或“浏览器不受支持”。** 原因通常是系统 WebView 过旧。设置期间，Panel Assistant 可以在受支持的面板上安装经过验证的 WebView。其余情况请参阅[更新系统 WebView](/zh-hans/hardware/guides/update-the-webview/)。
- **“哪个列表里都没有我的型号。”** 即使没有列出，只要满足[要求](/zh-hans/install/supported-panels/#面板需要满足的要求)，面板也能运行 Panel Assistant。面板需要采用 ARM 架构、搭载 Android 8.0 或更新版本，并开放调试访问。Generic 配置文件支持仪表盘、屏幕亮度和息屏、音频以及标准传感器。
- **“没人给这些面板写文档。”** 我们的[硬件页面](/zh-hans/hardware/)记录了每款面板的内部硬件、信息来源，以及销售时使用的所有名称。
- **“我得先给面板获取 root 权限。”** 安装需要通过 USB 或网络访问 Android 的调试接口。只有某些型号上的少数附加功能需要 root 权限，各硬件页面会说明具体是哪些功能。
- **“它在我的网络上需要固定地址。”** 不需要。即使面板地址发生变化，Panel Assistant 也能找到它。

<a id="check-before-you-buy"></a>

## 购买前检查这些事项

1. **ARM 架构，Android 8.0 或更新版本。** 商品页面通常会注明 Android 版本。 对于 4 英寸 Tuya 面板（`T6E`、`S6E`、`86M`），还要确认有 PX30、1–2 GB 内存和 8 GB 存储空间，以免买到外观相同的非 Android RK3308 Linux `TPP01-Z`。
2. **用面板的任一名称在[选择面板](/zh-hans/install/supported-panels/)中查找。** 如果找到，阅读硬件页面，并确认当时在什么固件上做过验证。如果面板列在需要机主自行准备 Android 系统的组里，就无法在原厂固件上安装 Panel Assistant。
3. **如果没找到**，请问卖家能否在出厂固件上开启 USB 调试或网络调试（ADB）。设置里有“开发者选项”也不能单凭这一点确认，因为厂商可能限制安装程序使用的调试连接。
4. **核对尺寸与供电。** 检查墙壁底盒尺寸和供电方式（市电、PoE 或 DC）。如果要开关某个负载，还要核对继电器的额定值。
5. **按仪表盘的用途挑选。** 小方屏适合放少量控件，配备 10 英寸屏幕且内存更大的面板适合显示完整的仪表盘。
6. **打算买二手大品牌显示屏？** 先在硬件页面上查看厂商的使用条件。例如，使用 Meta Portal 时需要保持 Meta 账户登录。

面板到手后，请按[准备面板](/zh-hans/install/prepare-a-panel/)的说明，在添加前完成两项检查。
