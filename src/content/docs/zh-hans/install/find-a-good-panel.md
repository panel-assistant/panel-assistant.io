---
title: 该买哪款面板
description: 购买壁挂面板前要检查什么，以及哪些面板能在原厂固件上运行 Panel Assistant。
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**选择采用 ARM 架构、搭载 Android 8.0 或更新版本且能开启调试的壁挂面板。** 有些大品牌的智能显示屏处于锁定状态。

<a id="check-before-you-buy"></a>

## 购买前检查这些事项

1. **在[我的面板受支持吗？](/zh-hans/install/supported-panels/)中查找面板**，可以用它的任一名称。查看硬件页面上注明的测试固件版本，后续更新可能会改变面板允许进行的操作。
   - 列在**需由机主自行准备 Android** 下的面板无法在原厂固件上安装 Panel Assistant。
2. **确认商品页面注明采用 ARM 架构，搭载 Android 8.0 或更新版本。**
3. **如果没找到这款面板，请向卖家询问调试功能。** 出厂固件能否开启 USB 调试或网络调试（ADB）？
   - 仅在设置中看到“开发者选项”还不够，厂商仍可能限制调试。
4. **核对墙壁底盒。** 各国的底盒尺寸不同，例如 86 mm 和 120 mm。请确认面板背部能装进你的底盒。
5. **核对供电方式。** 同一个型号可能有市电、以太网供电（PoE）和低压供电版本。
6. **如果要控制负载的通断，请核对继电器额定值。** [NSPanel Pro Gen2 86](/zh-hans/hardware/panels/sonoff/nspanel-pro-gen2-86/) 在阻性负载下的标称电流为每个继电器 5 A、总计 10 A。
   - 其他类型的负载可能要求降低电流上限。继电器只有在面板接入市电时才工作。
7. **按仪表盘的用途挑选。** 小方屏适合放少量控件，只有 2 GB 内存时，运行复杂的仪表盘会受限。

面板到手后，请按说明[准备面板](/zh-hans/install/prepare-a-panel/)。

<a id="panels-that-run-on-their-own-firmware"></a>

## 能在原厂固件上运行 Panel Assistant 的面板

Panel Assistant 已在以下每款面板上运行过。硬件页面介绍了各个[支持级别](/zh-hans/hardware/#panels)。

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### 可在原厂固件上完成设置，步骤已有记录

| 面板                                                                                                                                    | 支持级别     | 先核实什么                                                                                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/zh-hans/hardware/panels/sonoff/nspanel-pro-86p/) 和 [120P](/zh-hans/hardware/panels/sonoff/nspanel-pro-120p/) | 完整支持     | 先试试在 eWeLink 手机应用中开启开发者模式。如果没有这个选项，[其他方法](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)需要一台电脑和一根 USB 线。 |
| [Tuya TPA10](/zh-hans/hardware/panels/tuya/tpa10/)                                                                                      | 完整支持     | 能否开启调试以及使用哪种浏览器引擎，都取决于固件版本。硬件页面列出了机主报告的版本。                                                                             |
| [Shelly Wall Display X2i](/zh-hans/hardware/panels/shelly/wall-display-x2i/)                                                            | 完整支持     | 能否解锁开发者模式[取决于固件](/zh-hans/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)。通过 USB 供电时，继电器不起作用。                    |
| [Meta Portal 10" (2nd gen)](/zh-hans/hardware/panels/meta/portal-10-gen2/)                                                              | 初步支持     | 请阅读下方有关 Meta Portal 的警告。                                                                                                                              |
| [Smatek S9E](/zh-hans/hardware/panels/smatek/s9e/)                                                                                      | 经社区测试   | 经检查的两个固件版本都会在开机时开启网络调试（端口 5555）。请确认要购买哪种供电版本（市电或 PoE/DC）。                                                           |
| [Electron WF2489T](/zh-hans/hardware/panels/electron/wf2489t/)，也以 Apolosign WF2489T 和 ZHICAI SMT1019 的名称销售                     | 经社区测试   | 原厂 V1.0A 可使用 Android 14 的开发者选项，供应商 V2.0 则在开机时启用 USB 调试和 5555 端口上的网络调试。两个固件版本的 root 权限有所不同。                       |
| [Sunworld YC-SM55P](/zh-hans/hardware/panels/sunworld/yc-sm55p/)                                                                        | 经社区测试   | 经检查的 Android 14 固件会在开机时开启 USB 调试和网络调试（端口 5555）。请确认所购版本，商品页面也列有 Android 11 或 13 版本。                                   |
| [Sonoff NSPanel Pro Gen2 86](/zh-hans/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                      | 仅有机主报告 | 经检查的 4.8.0 至 4.9.6 固件采用相同的 eWeLink 开发者模式启用步骤。实机报告来自两台机主设备，固件分别为 4.6.0 和 4.7.0。                                         |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### 已能运行，但尚未记录第一步

请向卖家确认如何在出厂固件上开启 USB 调试，以及 USB 接口是否支持数据传输。

| 面板                                                                                                  | 支持级别     | 先核实什么                                                         |
| ----------------------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------ |
| [Electron WF1589T](/zh-hans/hardware/panels/electron/wf1589t/)                                        | 完整支持     | 如何开启调试。其余步骤均有记录。                                   |
| [Electron SMT156](/zh-hans/hardware/panels/electron/smt156/)                                          | 经社区测试   | 如何开启调试。                                                     |
| [Portworld YC-SM10P](/zh-hans/hardware/panels/portworld/yc-sm10p/)，也以 Sunworld YC-SM10P 的名称销售 | 经社区测试   | 同名产品有两个版本，机主报告针对搭载 RK3566 和 Android 11 的版本。 |
| [Electron SMT97T](/zh-hans/hardware/panels/electron/smt97t/)                                          | 仅有机主报告 | 来自一位机主的报告。                                               |

<a id="think-twice-about-these"></a>

## 购买以下设备前请慎重考虑

- **4 英寸 Tuya 面板。** 外观完全相同的 Linux 机型无法运行 Android 应用。请在所选商品的页面上确认其搭载 Android 8.1 或更新版本，采用 PX30，且至少配有 1 GB 内存和 8 GB 存储空间。
  - Android 机型包括 [Tuya T6E](/zh-hans/hardware/panels/tuya/t6e/)、[Smatek S6E](/zh-hans/hardware/panels/smatek/s6e/) 和 Sznaner 86M。目前尚未确认其中任何一款能运行 Panel Assistant。
  - 避开运行 Linux 的 `TPP01-Z` 和 Smatek `P6EL`（RK3308、256 MB 内存、256 MB 存储空间）。
- **处于锁定状态的智能显示屏。** [Aqara Panel Hub S1 Plus](/zh-hans/hardware/panels/aqara/panel-hub-s1-plus/)、运行 Fire OS 的 [Echo Show](/zh-hans/hardware/panels/amazon/echo-show-5-gen2/) 和 [Lenovo ThinkSmart View](/zh-hans/hardware/panels/lenovo/thinksmart-view/) 均需由机主自行准备 Android 系统。
- **使用 [Meta Portal](/zh-hans/hardware/panels/meta/) 必须保持 Meta 账户登录。** 每次重启都会关闭调试。面板应用中的**保持 USB ADB 开启**设置可以重新开启 USB 调试，但无法重新开启网络调试。
  - Meta 没有公布更新后的回退方法，因此请尽可能[在设置时拒绝下载更新](/zh-hans/hardware/panels/meta/portal-10-gen2/#enabling-adb)。
- **收银终端（EPOS）。** 这类设备看起来可能像壁挂面板，但几乎可以肯定已被严格锁定，能运行 Panel Assistant 的可能性也最低。
- **搭载 Android 8 或 9 的面板。** 其浏览器引擎最高只能用到 Chromium 138，该版本已不再获得安全修复。Portal 10" (2nd gen) 使用的也是 Chromium 138，且只有 Meta 能更新它。
- **平板电脑。** 我们不建议把平板电脑装在墙上。锂电池连续数年接着电源，可能带来火灾隐患。

<a id="common-worries"></a>

## 常见顾虑

- **仪表盘一片空白或提示“浏览器不受支持”：** 原因通常是系统 WebView 过旧。设置期间，Panel Assistant 可以在受支持的面板上安装经过验证的 WebView。在许多其他型号上，你也可以[自行更新 WebView](/zh-hans/hardware/guides/update-the-webview/)。
- **列表中没有我的型号。** 即使没有列出，只要满足[要求](/zh-hans/install/supported-panels/#what-a-panel-needs)，面板也能运行 Panel Assistant。
- **Root 权限。** 安装不需要 root 权限。某些型号上的[少数附加功能](/zh-hans/hardware/guides/root-access/)需要 root 权限。
