---
title: Smatek S9E
description: 连接 Smatek S9E。这款 10.1 英寸 Rockchip RK3566 嵌墙面板带有两个市电继电器、四个背光按键、Zigbee、以太网和 RS485。
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10.1 英寸，1920 × 1200
support: 社区测试
root: 继电器、按键 LED、接近检测（据报告，应用可使用 su）
webview_ships_with: '2024-07 固件自带 Chromium 83；2025-12 固件自带 Chromium 131'
webview_can_reach: '尚未确认；仅有 root 和 userdebug 并不能证明替换方案可用'
released: 'not before 2021 (est., RK3566 SoC)'
sold_as_note: 'Zigbee（Tuya）版本，带两个市电继电器，AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: '不带 Zigbee 网关的 Android 版本：RS485、四个按键、AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: '与 S9E-NZ 相同，但使用以太网供电（PoE）或 DC 9-24 V，而非市电'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## 首次连接调试

1. 将面板连接到 Wi-Fi 或以太网。
2. 在 Android 设置中查看面板的 IP 地址。
3. 在 [Panel Assistant](/zh-hans/install/installing-ha-paneld/#over-the-network) 中选择**添加网络中的面板**，输入该地址，不带端口号。

固件 1.0.2 和 1.1.0 每次开机都会自动在 TCP 5555 端口开启网络 ADB。Panel Assistant 会自动尝试该端口。

如果通过网络连接失败，请尝试 USB。此方式尚未在 S9E 实机上验证，也没有 USB 接口位置的记录。

1. 打开**设置 → 关于平板电脑**，点按**版本号**七次。
2. 开启**系统 → 开发者选项 → USB 调试**。
3. 连接电脑前，请先断开市电。尚不清楚仅靠 USB 能否为面板供电。
4. 连接支持数据传输的 USB 线，然后按照 [USB 安装程序](/zh-hans/install/install-over-usb/)的指引操作。

如果面板停止响应，请参阅[恢复卡住的面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/)。

<a id="what-works-in-home-assistant"></a>

## Home Assistant 中可用的功能

一位机主已在固件 1.1.0 上通过 Home Assistant 控制继电器和按键 LED 的开关。也有机主报告光照传感器和原始接近信号可用。

应用的 S9E 配置文件仍处于实验阶段，尚未确认是否支持所有 S9E 设备或固件版本。

继电器控制的是**市电负载**。请先在自己的 S9E 上测试，确认可用后再依赖此功能。继电器尚未在运行 1.0.2 的实机上验证。

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| 控制项        | 在 Home Assistant 中                                                              |
| ------------- | --------------------------------------------------------------------------------- |
| 继电器        | `switch.<panel>_relay_1` 和 `_relay_2`                                            |
| F1 至 F4 按键 | `event.<panel>_button`：`KEYCODE_F1` 至 `KEYCODE_F4`，各有对应的 `_RELEASED` 事件 |
| 按键 LED      | `light.<panel>_button_led_1` 至 `_button_led_4`，可开启或关闭                     |
| 接近检测      | `binary_sensor.<panel>_proximity` 和 `sensor.<panel>_proximity_level`             |
| 光照          | `sensor.<panel>_illuminance`                                                      |
| 室温和湿度    | `sensor.<panel>_room_temperature` 和 `_room_humidity`，由 root 辅助进程读取       |
| 息屏          | 关闭背光，Android 继续运行                                                        |

- 除光照传感器外，以上功能都需要 root 权限。
- 按键需要面板应用 1.0.0 或更高版本。
- 使用接近检测前，需要先完成[引导设置](/zh-hans/manage/adaptive-proximity/#guided-setup)。
- 应用未提供 RGB 状态 LED、振动马达或以太网活动 LED 的控制功能。

<a id="hardware"></a>

## 硬件

|            |                                                                  |
| ---------- | ---------------------------------------------------------------- |
| SoC        | Rockchip **RK3566**（四核 Cortex-A55）                           |
| RAM 与存储 | **2 GB** RAM、**16 GB** eMMC                                     |
| 显示屏     | **10.1 英寸**、**1920×1200** 多点触控                            |
| Android    | 11                                                               |
| 连接       | Wi-Fi、蓝牙、**Zigbee**、**RJ45 以太网**、**RS485**              |
| 传感器     | 接近**雷达**、环境**光**、**温度和湿度**                         |
| 音频       | **四个麦克风**和两个 2 W **扬声器**，暂无语音测试记录            |
| Root       | 一位机主报告，在固件 1.1.0 上可从应用使用 `su`。其他固件尚未验证 |

规格来自 Smatek 的商品信息。

<a id="dashboard-looks-broken"></a>

## 仪表盘显示异常

请检查负责显示仪表盘的 WebView。固件 1.0.2 自带 Chromium 83，1.1.0 自带 Chromium 131。此型号尚无经过验证的 WebView 替换方案。参阅[更新系统 WebView](/zh-hans/hardware/guides/update-the-webview/)。

<a id="also-sold-as"></a>

## 其他销售名称

Smatek S9、S9E-NZ（不带 Zigbee 网关）、S9PE 和 S9PE-NZ（PoE 版本）。Android 报告的 `Build.MODEL` 为 `S9`，`Build.DEVICE` 为 `rk3566_r`。

<a id="firmware-versions"></a>

## 固件版本

未找到这两个版本的厂商固件发行说明。要查看自己的固件版本，请运行 `adb shell getprop ro.product.version`。

| 镜像                               | `ro.product.version` | 构建                         | 继电器类              |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

两个镜像都包含相同的继电器驱动和上电恢复继电器状态的功能。这两项功能均未在运行 1.0.2 的实机上测试。应用会检查两个继电器类名。

原 Smatek 下载链接已失效。请联系 Smatek 技术支持或[分享镜像的机主](https://github.com/panel-assistant/android/issues/3)获取副本。

:::caution
固件 1.1.0 可能会擦除面板数据。如果 `/data` 的可用空间低于 100 MB，且启动未能在 180 秒内完成，固件就会擦除 `/data`。
:::

固件 1.0.2 在启动中断五次后会触发恢复模式，1.1.0 移除了这一机制。两个版本都没有通过电源键和音量键组合进入恢复模式的记录。在进行任何分区操作之前，请阅读[固件备份与恢复](/zh-hans/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。

<a id="sources"></a>

## 来源

- [GitHub 上的 Smatek S9E 报告](https://github.com/panel-assistant/android/issues/3)：两个固件镜像。
- [固件 1.1.0 上的继电器和按键 LED 可用](https://github.com/panel-assistant/android/issues/93)和[通过 GPIO 18 检测接近](https://github.com/panel-assistant/android/issues/5)：机主报告。
- [seaky/nspanel_pro_tools_apk 问题 98，“添加 Smatek S9E 支持”](https://github.com/seaky/nspanel_pro_tools_apk/issues/98)：控制路径。
- [Home Assistant 社区：“Smatek S9E 触摸面板”](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244)。
- [Smatek S9E 产品页面](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/)。
- [Smatek S9E-NZ 市电供电版本](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/)。
- [Smatek S9PE-NZ PoE 版本](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/)。
- [Smatek S9E 规格表（PDF）](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf)。
