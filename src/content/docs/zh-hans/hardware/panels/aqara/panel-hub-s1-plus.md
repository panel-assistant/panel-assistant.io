---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus 的固件分析硬件信息及原厂操作系统/ADB 限制。原厂固件已锁定且不受支持；需要机主自行准备 Android 环境。
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: 研究
root: 原厂固件无 root；引导加载程序锁定，使用生产版 user 构建
webview_ships_with: 'product 分区上的 AOSP System WebView（固件 4.5.80_0016.0017）'
webview_can_reach: '尚未确定；需要在机主自行准备的 Android 上使用 32 位 armeabi-v7a WebView'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

:::note
**仅有固件分析：项目尚未测试任何实机，也未随附此面板的配置文件。** 不支持原厂 Aqara 固件。本页硬件信息仅供参考，也供已在 Panel Assistant 安装范围之外自行维护预先准备的 Android 环境的机主参考。
:::

## 原厂固件的限制

对原厂构建 `4.5.80_0016.0017` 的固件分析确认，Aqara Panel Hub S1 Plus 出厂时具有锁定的引导加载程序，并运行锁定的 Android 10 生产版 `user` 构建（API 29、`QP1A.191105.004`、`ro.secure=1`、`ro.adb.secure=1`、`ro.debuggable=0`、`persist.sys.usb.config=none`），`LumiSettings` 中没有面向用户的开发者选项或 ADB 开关。由于原厂固件没有提供无需 root 的 ADB 安装途径，因此不支持运行原厂固件的面板。Panel Assistant 不开发原厂操作系统支持，也不提供解锁引导加载程序、刷机或获取提升权限的说明。

## 型号与主板标识

- **销售名称与型号 ID：** Aqara Panel Hub S1 Plus / MagicPad S1 Plus（`lumi.switch.agl003` 全球版 EU/US/AU/KR；`lumi.switch.acn034` 中国版）。
- **主板标识：** `Allwinner/peony_evb2/peony-perf1`（`QUAD-CORE R818 EVB2`）。
- **分析的固件：** `4.5.80_0016.0017`。

## 由机主自行准备 Android 环境的硬件参考

以下接口信息来自对 `4.5.80_0016.0017` 固件的静态分析，未经实机验证。

- **SoC 与 ABI：** Allwinner R818 / A133（`sun50iw10p1`、`peony`），Android 10（API 29），**用户空间仅支持 32 位 `armeabi-v7a`**（`ro.product.cpu.abilist=armeabi-v7a,armeabi`；`abilist64` 为空）。在机主自行准备的设备上安装的任何 APK 或 System WebView（`product/app/webview`）都需要 `armeabi-v7a` 二进制文件；无法运行 64 位（`arm64-v8a`）APK。
- **墙壁底座继电器（`switch_ch`）：** 由可拆卸底板 MCU（`lichun`）通过 UART `/dev/ttyS5`（`system:system`）管理，通过串行通信处理物理继电器通道和功率计量，而非直接使用 GPIO 或 `/sys/class/strelay` sysfs 节点。
- **Zigbee / Thread 无线电：** UART `/dev/ttyS3`（`0777`、`system:system`）上的 Silicon Labs EFR32 NCP，在原厂固件上与 `cpcd` 和 `zigbeed` / `Z3Gateway`（PTY `/dev/ttyZigbeeNCP`）配合；这些守护进程运行时，直接串口访问会与其争用。
- **麦克风与音频：** 通过 Android `AudioRecord` 使用的 4 通道数字麦克风阵列（`SUNXI-DMIC`，ALSA 混音器卡 `1`，通过 `tinymix` 操作控件 `0..3`），以及扬声器（`SUNXI-CODEC`）。
- **接近 / 毫米波雷达：** 通过 Android `SensorManager`（`TYPE_PROXIMITY`）暴露，雷达保持阈值 sysfs 节点位于 `/sys/class/input/event6/device/{ahold,bhold}`。
- **显示屏、触摸与温度：** 背光通过 `Settings.System.screen_brightness`（`0`–`255`）或 PWM sysfs `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}`（`/sys/class/leds/lcd-backlight/brightness` 仅限 `system:system`）；`ro.sf.lcd_density=240`；Goodix 电容触摸控制器（`/sys/class/ctp/tp_version`）；SoC 温度位于 `/sys/class/thermal/thermal_zone0/temp`（千分之一摄氏度）。
- **不具备：** 面向用户的原厂开发者选项或 ADB 开关、运行 64 位（`arm64-v8a`）程序、物理摄像头硬件（尽管 `/vendor/etc/init` 中有延迟启动的摄像头 HAL 占位定义），以及直接 GPIO sysfs 继电器节点。
