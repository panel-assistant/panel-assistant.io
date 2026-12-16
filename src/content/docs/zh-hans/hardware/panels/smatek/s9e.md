---
title: Smatek S9E
description: Smatek S9E 硬件信息：10.1 英寸 Rockchip RK3566 嵌墙面板，带两个市电继电器、四个 LED 背光按键、雷达接近检测、Zigbee、以太网和 RS485。
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10.1 英寸, 1920 × 1200
support: 社区测试
root: 继电器、按键 LED、接近检测（据报告，应用可使用 su）
webview: 2024-07 固件为 Chromium 83；2025-12 为 131
released: '不早于 2021 年（根据 RK3566 SoC 估计）'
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
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
webview_ships_with: '2024-07 固件上的 Chromium 83；2025-12 固件上的 131'
webview_can_reach: '尚未确认；仅有 root 和 userdebug 并不能证明替换方案可用'
---

未找到此处记录的两个版本的厂商固件发行说明。对比依据是这两个镜像。

:::note
规格来自 Smatek 的商品信息。控制途径来自 [seaky/nspanel_pro_tools_apk 问题 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98)、Home Assistant 社区讨论和机主报告。一位机主已在固件 1.1.0 上从 Home Assistant 切换继电器和按键 LED（[问题 93](https://github.com/panel-assistant/android/issues/93)）。内置 S9E 配置文件为实验性。固件镜像和机主报告确认了下列固件上的个别途径；这并不代表对所有 S9E 设备的完整支持。
:::

10.1 英寸 **1920×1200** RK3566 嵌墙面板，与 TPA10 属于同一 SoC 系列，带**两个板载市电继电器**、四个 LED 背光按键、雷达接近传感器，以及 **Zigbee、以太网和 RS485**。

## 首次调试访问

经检查的两个原厂固件构建（`S9_Android_1.0.2` / `20240712` 和 `S9_Android_1.1.0` / `20251202`）都使用原版 Android 11（含 `Launcher3QuickStep` 和原版设置，没有厂商的专用终端锁定限制），并且**每次开机都会自动在 TCP 5555 端口开启网络 ADB**。将面板连接到 Wi-Fi 或以太网，在 Android 设置中查看面板的 IP 地址，并让 Panel Assistant 连接 `<ip>:5555`。

如果想用 USB，请打开 Android 11 的**设置 → 关于平板电脑 → 版本号**，点按七次，再前往**系统 → 开发者选项 → USB 调试**，连接支持数据传输的 USB 线后使用 [USB 安装程序](/zh-hans/install/install-over-usb/)。root 权限和首次启用调试是两个独立的问题。面板卡住时，请参阅[恢复卡住的面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/)。

## 其他销售名称

Smatek S9E、Smatek S9、S9E-NZ（不带 Zigbee 网关）、S9PE、S9PE-NZ（PoE 版本）、`Build.MODEL` S9、`Build.DEVICE` rk3566_r、`ro.product.version` S9_Android_1.0.2 和 S9_Android_1.1.0。

:::tip
**继电器切换市电负载**（root sysfs，一位机主报告在固件 1.1.0 上可用）。内置 [S9E 配置文件](#buttons-f1-to-f4-keyevents-app-direct)通过 root 辅助进程捕获四个 **F1 至 F4** 按键。请先检查 WebView：2024-07 固件自带 **Chromium 83**。
:::

| 项目       | 详情                                                                                                                                                                                                                                          |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Rockchip **RK3566**（四核 Cortex-A55），与 TPA10 同属一个 SoC 系列                                                                                                                                                                            |
| RAM 与存储 | **2 GB** RAM、**16 GB** eMMC                                                                                                                                                                                                                  |
| 显示屏     | **10.1 英寸**、**1920×1200** 多点触控                                                                                                                                                                                                         |
| Android    | 11                                                                                                                                                                                                                                            |
| 连接       | Wi-Fi、Bluetooth、**Zigbee**、**RJ45 以太网**、**RS485**（另有 PoE 版本 **S9PE**）                                                                                                                                                            |
| 传感器     | 接近**雷达**、环境**光**、**温度和湿度**                                                                                                                                                                                                      |
| 输入       | **4 个实体按键**，各自带 LED                                                                                                                                                                                                                  |
| 继电器     | **2 个板载市电继电器**                                                                                                                                                                                                                        |
| Root       | 厂商应用包含 root 命令途径（`execRootCmd`）。一位机主报告，在固件 1.1.0 上可以从应用沙箱使用 `su`。其他固件上的应用侧 root 访问和辅助进程途径未经验证。                                                                                       |
| 上市时间   | 无法可靠确定；RK3566 SoC 系列约在 2021 年才上市，这是目前找到的最早可能时间依据（[CNX Software 2020 年 12 月的 RK3566 数据手册报道](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)） |

:::danger
下列控制接口通过 **root 写入 sysfs**，继电器切换的是**市电负载**。一位用户报告继电器和按键 LED 在 1.1.0 上可用。检查出厂镜像确认，1.0.2 与 1.1.0 使用相同的 `boot.img` Linux 4.19.232 `st_relay` / `st-relay-timer` 驱动，也都通过 `uboot.img` 中的 U-Boot 从 `vendor_storage` 的 `ralaysave` 恢复上电时的继电器状态。1.0.2 尚未经实机验证，请在依赖此功能前先在自己的 S9E 上验证。
:::

:::tip
旧固件自带 **Chromium 83**。2025-12 固件自带 Chromium 131。此型号尚无经过验证的 WebView 替换方案。仅有 root 和 userdebug 构建并不能证明替换兼容性。参见[更新系统 WebView](/zh-hans/hardware/guides/update-the-webview/)。
:::

:::tip
S9E 正面有四个功能键，没有记录可通过电源键和音量键的组合进入恢复模式。1.0.2 和 1.1.0 均在启动时启用 TCP 5555 端口上的网络 ADB。**1.1.0 的 U-Boot 移除了连续中断 5 次启动后进入恢复的 `smatekrepair` / `user_reboot_count` 机制**（1.0.2 的 U-Boot 保留此机制）。1.1.0 还新增 `storage_detection.sh`，如果 `/data` 可用空间低于 100 MB，且启动未能在 180 秒内完成，就会触发恢复模式擦除 `/data`。在操作分区之前，请参阅[固件备份与恢复](/zh-hans/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。
:::

## 固件版本

已分析两个原厂镜像。它们是 AOSP 动态分区格式的基于块的 OTA `.zip` 文件：使用 `brotli -d` 解压 `.new.dat.br`，用 `lpunpack` 解包 super 镜像，然后使用 `strings` 搜索 `build.prop` 和 init `.rc` 文件。两者均报告 `Build.MODEL` 为 **`S9`**、`Build.DEVICE` 为 **`rk3566_r`**、Android 11；厂商版本代码在 **`ro.product.version`** 中：

| 镜像                               | `ro.product.version` | 构建                         | 继电器类              |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**两个已记录的固件镜像之间，继电器 sysfs 类发生了变化。** 1.0.2 镜像使用 `/sys/class/st_relay`，1.1.0 镜像使用 `/sys/class/strelay`。后者也出现在[机主报告](https://github.com/panel-assistant/android/issues/3)中。面板应用探测两个类名，并使用面板提供的类。参见[继电器](#继电器strelay-或-st_relay-类root)。
:::

两个镜像均由报告者从 Smatek 获取并分享：`S9_1920x1200_20240712_Android_US`（**1.0.2**）和 `S9_1920x1200_20251202_Android_US`（**1.1.0**）。位于 `docs.smatek.store:10001` 的原 Smatek 下载链接已无法访问；请联系 Smatek 支持或报告者获取副本。

两个镜像的产品版本都以 S9 为前缀。内置配置文件将此前缀作为匹配规则之一。匹配到配置文件并不能验证其他固件上的硬件途径。

## 继电器：`strelay` 或 `st_relay` 类（root）

仅在具有继电器 sysfs 类的面板上，面板应用将两个市电继电器提供为 `switch.<panel>_relay1` 和 `switch.<panel>_relay2`。

:::note
**类名取决于固件**（参阅[固件版本](#固件版本)）：已记录的 1.0.2 镜像使用 `st_relay`，1.1.0 镜像使用 `strelay`。检查出厂镜像确认，两版固件共用 `boot.img` 中的 Linux 4.19.232 `st_relay` / `st-relay-timer` 驱动，且 `uboot.img` 中的 U-Boot 均会在上电时从 `vendor_storage` 的 `ralaysave` 恢复继电器状态。面板应用探测**两个**名字。1.0.2 尚未经实机验证。
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

<a id="按键f1-至-f4-keyevent应用直接访问"></a>

## 按键：通过 root 辅助进程读取 `F1` 至 `F4`

在面板应用 1.0.8 和 1.1 开发版应用中，内置的实验性 S9E 配置文件通过 root 辅助进程经 evdev 读取四个按键。Home Assistant 在 `event.<panel>_button` 上接收 `KEYCODE_F1` 至 `KEYCODE_F4`，松开各按键时还会收到对应的 `_RELEASED` 事件。配置文件独占这些按键，避免每次按下又通过 Android 无障碍功能重复报告。

## LED：各按键的 GPIO 背光

每个按键在 `/sys/class/gpio/gpio<16+keycode>/value` 处有一个 LED，F1 至 F4 对应 GPIO **147 至 150**。每个 LED 为单色，只能开启或关闭。面板应用将其提供为 `light.<panel>_button_led1` 至 `light.<panel>_button_led4`（通过 `su` 切换），编号依据配置文件的 `hardware.button_led_gpio_base`。这些 LED **不在** `/sys/class/leds` 下，S9E 的该目录只有 `mmc2::` SD 卡 LED；它们是原始 GPIO。

:::note
**固件分析：**init 脚本**仅导出 `gpio113`**。按键 LED 引脚 **gpio147 至 gpio150 开机时未导出**，因此在导出前不存在对应 `/sys/class/gpio/gpioNNN/value` 节点。面板应用按需导出每个引脚，并在首次写入前将其设为输出，这就是未在开机时导出仍能使用 LED 的原因。
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
固件还包含 **RGB 状态 LED**（`led_r`、`led_g`、`led_b`）、**振动马达**和**以太网活动 LED**。面板应用未提供这些功能。
:::

## 传感器：接近信号来自 GPIO 18，而非 `SensorManager`

:::caution
`SensorManager` 中注册了一个接近传感器，声明为 `Proximity=yes · Binary · 0/1 cm`。在报告者的 S9E 上，该传感器没有发出事件，而光照传感器正常工作（约 46 lx）。报告者确认了通过 `gpio18` 检测接近。[后续报告](https://github.com/panel-assistant/android/issues/5)。
:::

应用的 S9E 配置文件通过 root 辅助进程从 GPIO 18 读取接近信号。

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

S9E 配置文件声明 `sensors.proximity_gpio: 18`。root 辅助进程保持数值描述符打开，在内核支持 GPIO 边沿时立即推送变化。否则，每秒通过同一描述符检查两次。描述符丢失会明确报告，因此 Home Assistant 会将传感器显示为不可用，直到恢复后的辅助进程流提供当前值。此信号与 Android 传感器使用相同的引导设置和已保存校准。设置成功后可使用校准后的存在检测和手势输出。报告者确认 GPIO 18 读数为**远离时 0，靠近时 1**；引导设置会测量端点。环境光使用 `SensorManager`。在内置配置文件中，室温和湿度使用 root 辅助进程的直接 I²C 传感器途径。

## 访问模型概览

- **继电器：**通过继电器 sysfs 类（root）提供 `switch.<panel>_relay1` 和 `switch.<panel>_relay2`；同时探测 `strelay` 和 `st_relay`。
- **按键：**通过 root 辅助进程在 `event.<panel>_button` 上提供 `KEYCODE_F1` 至 `KEYCODE_F4` 及对应的 `_RELEASED` 事件。
- **按键 LED：**通过 `su` 提供 `light.<panel>_button_led1` 至 `light.<panel>_button_led4`（GPIO 147 至 150，按需导出）。
- **接近检测：**通过 root 辅助进程保持打开的 `gpio18` 事件流，提供已校准的 `binary_sensor.<panel>_proximity` 和归一化的 `sensor.<panel>_proximity_level`。
- **光照：**通过 `SensorManager` 提供 `sensor.<panel>_illuminance`，据报告可用。
- **室温和湿度：**由 root 辅助进程通过配置文件定义的直接 I²C 途径读取。
- **息屏：**内置配置文件选择 `su-blpower`，以关闭背光并让 Android 保持交互状态。应用先尝试 root 辅助进程，如果没有回应，可以使用应用侧 `su`。

## 来源

- [GitHub 上的 Smatek S9E 报告](https://github.com/panel-assistant/android/issues/3)：报告者的 `/diag`（检测字符串、`SensorManager` 接近传感器）、继电器类从 `st_relay` 改名为 `strelay`，以及两个固件镜像。
- 报告者分享的 Smatek S9E 原厂固件：1.0.2（20240712）和 1.1.0（20251202），即已分析的两个镜像。原 Smatek 下载链接（`docs.smatek.store:10001`）已无法访问。
- [seaky/nspanel_pro_tools_apk issue 98，“添加 Smatek S9E 支持”](https://github.com/seaky/nspanel_pro_tools_apk/issues/98)：继电器（`st_relay`）、按键（键码 131 至 134）、按键 LED（GPIO 147 至 150）和接近检测（GPIO 18）控制路径。
- [Home Assistant 社区：“Smatek S9E 触摸面板”](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244)：WebView 更新、GPIO 18 接近检测脚本、集成说明。
- [Smatek S9E 产品页面](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/)和 [S9PE-NZ PoE 版本](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/)：SoC、RAM 和存储、显示屏、传感器、连接功能。
- [Smatek S9E 规格表（PDF）](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf)：仅含图像、无法提取文字的扫描件，但它是原始数据表。
