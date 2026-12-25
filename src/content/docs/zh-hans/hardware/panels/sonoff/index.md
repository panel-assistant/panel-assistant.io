---
title: Sonoff NSPanel Pro
description: 原版 Sonoff NSPanel Pro 86P 和 120P 的硬件信息：内置 Zigbee 无线模块的 Rockchip PX30 面板。
vendor: Sonoff
panelIndex: true
sidebar:
  label: 概览
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

在手机上的 eWeLink 应用中[启用 adb](#gaining-adb-and-root-access)，然后[安装面板应用](/zh-hans/install/installing-ha-paneld/)。

本页介绍 **[86P](/zh-hans/hardware/panels/sonoff/nspanel-pro-86p/)** 和 **[120P](/zh-hans/hardware/panels/sonoff/nspanel-pro-120p/)**，不包括双继电器型号 **[NSPanel Pro Gen2 86](/zh-hans/hardware/panels/sonoff/nspanel-pro-gen2-86/)**。

<a id="gaining-adb-and-root-access"></a>

## 获取 adb 和 root 访问权限

:::caution
**有一台 120P 在通过 USB 端口供电时启动了原厂更新，清除了面板上的应用和设置。** 如果使用 120P，请先尝试通过 eWeLink 启用 adb。只有在准备好重新设置面板的情况下，才使用 USB。
:::

通过 adb，电脑或 Home Assistant 可以在面板上安装应用。面板**没有 adb 密码**。执行任何包含 `adb` 命令的步骤前，请先[在电脑上安装 adb](/zh-hans/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。

<a id="1-turn-on-adb"></a>

### 1. 启用 adb

**固件为 1.3.2 或更高版本，或不清楚固件版本时：**

1. 将面板关联到你的 eWeLink 账号。
2. 在手机上的 **eWeLink 应用**中打开面板的 _设备设置_，不要在面板上操作。
3. 连续点击**设备 ID** 八次，或直到出现 _开发者模式_。
4. 在其中启用 adb。

部分固件还会同时启用网络 adb，这样就无需打开外壳。

要检查是否已启用，请在电脑上运行 `adb connect <panel-ip>:5555`。可在路由器的已连接设备列表中查看面板的地址。

如果连接成功，跳过第 2 步中的命令。如果连接失败，请按下文针对较旧固件的 USB 步骤操作。在 120P 上，这些步骤可能会清除面板上的应用和设置。

**较旧固件：** 使用外壳内的 USB 端口。

1. 断开断路器，切断市电。面板连接电脑期间，保持市电断开。
2. 如果使用 86P，拆下背面螺钉并断开触摸连接器。端口位于后盖和电路板后方。
3. 通过 USB 连接电脑。在 120P 上，此操作可能会清除面板上的应用和设置。

120P 的端口也在外壳内，但第 2 步仅适用于 86P。

**仅当 eWeLink 应用不提供开发者模式时**（据报告，部分 1.4 及更高版本的固件存在这种情况），才强制让面板以恢复模式启动。**此操作会清除面板上的应用和设置。** 面板还会恢复到恢复分区中的固件版本，通常是出厂时的较旧版本。

1. 将 [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) 下载到电脑。
2. 断开断路器，切断市电，然后打开外壳，通过 USB 连接电脑。连接期间保持市电断开。
3. 在 Sonoff 启动动画期间，将面板**断电重启五次**。外壳打开时，切勿使用市电断路器执行此操作。
4. 在面板以恢复模式启动期间，运行 `adb install ultra-small-launcher.apk`。
5. 重启后，将该启动器（主屏幕应用）设为默认应用。
6. 依次进入 _设置 → 系统 → 关于平板电脑 → 版本号_，连续点击版本号七次，然后开启 USB 调试。

<a id="2-switch-to-network-adb"></a>

### 2. 切换到网络 adb

在 adb 可通过 USB 正常连接时，在电脑上运行以下命令：

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

要安装自己的应用，请运行 `adb -s <panel-ip>:5555 install your-app.apk`。

### 3. Root

Root 是可选的，面板应用[无需 root 即可安装和运行](/zh-hans/hardware/guides/root-access/#what-root-is-for)。在这款面板上，root 权限可让应用彻底关闭背光。

Root 会永久保留，即使恢复出厂设置也不会消失。已在 eWeLink 注册的面板获取 root 权限后，还会[永久失去部分云端功能](/zh-hans/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。

要获得 root 权限，面板应用需要永久安装 `su`，这是为应用授予 root 权限的程序。已测试的版本为 **SuperSU `su` 2.76**：

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

在 adb 和 `su` 都能稳定工作之前，不要停用 eWeLink 应用（`com.eWeLinkNSPro.dev`、`com.eWeLinkControlPanel`）。你还需要其他方式返回主屏幕和上一页，例如面板应用的导航操作。在 4.x 固件上，如果未开启 [Zigbee 路由器开关](#zigbee-gateway)，停用 `com.eWeLinkControlPanel` 可能会导致 Zigbee 网关一直处于关闭状态。

来源：blakadder 的[旁加载](https://blakadder.com/nspanel-pro-sideload/)和[隐藏功能](https://blakadder.com/nspanel-pro-secrets/)指南。

<a id="webview-update-this-first"></a>

## WebView：请先更新

系统 WebView 负责渲染仪表盘。从 Home Assistant 发起的安装和面板应用更新可安装经过验证的兼容 WebView。

如果更新一直未完成，请在面板更新的“修复”项中选择**重试**。[手动备用方法](/zh-hans/hardware/guides/update-the-webview/#manual-fallback)是通过 adb 更新。

一台运行 3.5.1 固件的 86P 自带 Chromium 107（`107.0.5304.105`），版本过旧，无法正常显示当前的 Home Assistant 仪表盘。通过 adb 更新后，该面板运行 Chromium 138。请先检查已安装的版本。

<a id="variants-86p-and-120p"></a>

## 型号：86P 和 120P

|                      | 86P                                            | 120P                                               |
| -------------------- | ---------------------------------------------- | -------------------------------------------------- |
| 显示屏               | **480×480** 正方形，约 4 英寸，160 dpi，仅竖屏 | **750×1334** 竖屏，240 dpi（覆盖值 250），支持横屏 |
| 芯片                 | Rockchip **PX30**                              | Rockchip **RK3326-S**，同一系列                    |
| `ro.product.version` | `NSPanel86P_x.y.z` 或 `s6_android_x.y.z`       | `NSPanel120P_x.y.z`                                |
| 完整固件镜像         | **3.0.0** 及更早版本，以及 **4.0.12**          | 仅 **4.0.12**                                      |

两款型号均具备以下配置：

- Android 8.1（API 27）、arm64-v8a、2 GB RAM 和约 3.5 GB 的 `/data` 存储空间
- Zigbee 3.0、Wi-Fi 和蓝牙，不支持 NFC、红外、以太网或蜂窝网络
- 可配合[语音助手](/zh-hans/manage/voice-assistant/)使用的麦克风和扬声器

两款型号均报告为 `px30_evb`。可通过显示屏尺寸区分，也可运行 `adb shell getprop ro.product.version`。

<a id="firmware-quirks-by-version"></a>

### 各固件版本的特殊行为

为稳妥起见，两款型号都建议停留在 **4.0.12**。如需使用更新的版本，请先在一台面板上试用。刷写流程仅在实机上测试至 **4.4.0**。

下表使用 eWeLink 应用中显示的版本号，而非 `ro.product.version`。

| 固件               | 变化                                                                                                                                                                                    | 建议操作                                                                                        |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **1.4 及更高版本** | 曾有报告称开发者模式已移除，但有机主反馈在 1.7.0 和 3.4.0 上仍可使用。检查过的 4.x 固件仍包含此功能                                                                                     | [先尝试使用 eWeLink 应用](#gaining-adb-and-root-access)。备用方法**会清除面板上的应用和设置**。 |
| **4.0.0**          | 内置 F-Droid 应用商店                                                                                                                                                                   | 确认 **APP** 和 **OS** 版本均为 4.0.0 或更高。                                                  |
| **4.5.1 和 4.5.2** | 大量机主报告两款型号均出现循环重启，约每 10 至 60 分钟重启一次。这里尚未复现                                                                                                            | 使用 4.0.12，或先在一台面板上测试更新的版本。                                                   |
| **4.5.3**          | 支持 Matter 自动发现。120P 更新系统固件，86P 仅更新应用                                                                                                                                 | 没有针对该版本的循环重启证据。                                                                  |
| **4.6.0**          | 新增本地 Web 门户 `nspanelpro.local`，可通过 MQTT Discovery 导出到 Home Assistant，也可使用 Matter Bridge。这两项功能均[在 4.1.0 中推出](/zh-hans/hardware/firmware/nspanel-pro/)       | 4.6.2 仅更新应用。                                                                              |
| **4.7.0**          | 可在屏幕上控制 BASIC-1GS 开关。[有机主报告](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789)子设备连接异常，尚未验证                                                       | 部分机主重启后解决了问题，但并非对所有人都有效。                                                |
| **4.8.0**          | 支持屏幕旋转、更多 Zigbee 设备，以及通过 Home Assistant 控制智能安防。eWeLink 工作人员[介绍了自动更新选项](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | 稳定性未知。请检查自动更新设置，否则面板可能会自行更新。                                        |
| **4.9.x**          | `com.eWeLinkControlPanel` 新增 BTHome 蓝牙网关                                                                                                                                          | 如果面板运行蓝牙代理，请停用该应用。请先了解[何时可以安全停用](#3-root)。                       |

发行说明见 [Sonoff 更新日志](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq)，下载和刷写方法见 [NSPanel Pro 固件](/zh-hans/hardware/firmware/nspanel-pro/)。更换固件前，请阅读[固件备份与恢复](/zh-hans/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。不要在这款面板上使用 `rkdeveloptool`。

请使用与具体型号完全匹配的固件。Tuya S6E 和 T6E 采用不同的硬件，兼容性尚未验证。Seaky 提醒，Sonoff 更新[可能导致另一种 T6E 变体无法启动](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643)。机主报告：[S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) 和 [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944)。

<a id="zigbee-gateway"></a>

## Zigbee 网关

安装面板应用后，面板可作为 Zigbee **路由器**，扩展现有的 ZHA 或 Zigbee2MQTT 网络。这需要 **2.2.0 或更高版本**的固件，其中包含 Sonoff 自己的 Zigbee 网关软件。没有该软件，下方的开关就不会出现。

1. 在 ZHA 或 Zigbee2MQTT 中允许设备加入网络。
2. 开启 `switch.<panel>_zigbee_router`。
3. 如果使用 4.x 固件，还需在面板应用的“配置”选项卡中选择**请求加入**。在这些版本上，单独开启开关不会搜索网络。

随后，面板会在 ZHA 或 Zigbee2MQTT 中显示为路由器。如果 15 分钟后仍未加入网络，请重试或关闭开关。反复尝试加入网络可能会占用大量 CPU 资源。

在 3.x 及更早版本的固件上，如果网关运行异常，面板应用可以关闭开关。传感器 `sensor.<panel>_zigbee_gateway_health` 显示网关状态。如果无法识别 4.x 的网关布局，读数为 `unknown`。

面板应用支持 4.0.12 的网关布局。使用更新的 4.x 版本时，可能需要更新面板应用。社区来源：seaky 工具的问题 [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241)、[244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) 和 [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255)。

尚无文档表明这款面板支持 Thread 边界路由器。

**原厂固件 3.8.0 的 CPU 占用率过高：** 一位机主在 120P 上[确认厂商的 Zigbee 看门狗存在缺陷](https://github.com/panel-assistant/android/issues/34)。该缺陷可能占满一个 CPU 核心，导致 Zigbee 无法恢复。重启只能暂时缓解问题。

社区检查时未在 4.0.12 或 4.6.0 中发现该缺陷。面板应用检测到该缺陷时可以发出警告。尝试修复前，请参阅[性能调优](/zh-hans/manage/performance/)。

**从 NSPanelTools 迁移：** 启用 Panel Assistant 的屏幕和传感器控制前，请先移除 NSPanelTools。它在 `/vendor` 中安装的网关会保留，Panel Assistant 可以继续使用。

如果希望改为在面板上运行完整的 Zigbee2MQTT 或 ZHA 协调器，请参阅 [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee)。它会替换厂商的网关。

<a id="sensors-light-and-proximity-are-app-direct"></a>

## 传感器：光照和接近传感器可由应用直接访问

面板应用无需 root 即可读取光照和接近传感器。面板还配有加速度计，但没有温度或湿度传感器。

请按引导设置接近检测，因为不同设备、型号和固件的读数各不相同。静止时读数偏高是正常现象。

- **较旧固件：** 可提供不同距离的读数。
- **约从 3.0.0 到 3.4 之间的某个版本开始（各方报告不一），直至 4.0.12 之前：** 大多只能区分远近。一位 86P 机主在 3.7.0 上仍能获得不同距离的读数。
- **4.0.12：** 86P 恢复提供不同距离的读数，120P 仍只能区分远近。

来源：seaky 工具的问题 [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142)、[144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144)、[171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) 和 [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262)。

## LED

尚未发现可控的 RGB LED。

<a id="performance-expectations"></a>

## 性能预期

在完整支持的面板中，这款面板的[性能属于入门级](/zh-hans/hardware/#performance-comparison)。包含大量卡片、大图或长时间跨度历史图表的大型仪表盘可能会卡顿或重新加载。请先使用[性能调优](/zh-hans/manage/performance/)中的自动仪表盘实体筛选功能。

<a id="also-sold-as"></a>

## 其他销售名称

NSPanel Pro 86、NSPanel Pro 120、NSPanel Pro Gen1、SN_3326S、SN-RKPX30-NSP-01、nspanel-pro-ver120。
