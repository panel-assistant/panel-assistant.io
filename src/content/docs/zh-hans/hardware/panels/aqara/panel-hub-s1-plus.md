---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus 的固件分析硬件信息及原厂操作系统/ADB 限制。原厂固件已锁定且不受支持；需要机主自行准备 Android 环境。
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: 研究
root: 原厂固件无 root；引导加载程序锁定，使用生产版 user 构建
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186（armeabi-v7a，固件 4.5.80_0016.0017）'
webview_can_reach: '机主自行准备的 Android 环境需要升级至现代 32 位 armeabi-v7a WebView'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 06eedd22c1d488c17fe799ed210242950c3e73b6
---

:::note
**仅有固件分析：项目尚未测试任何实机，也未随附此面板的配置文件。** 不支持原厂 Aqara 固件。本页硬件信息仅供参考，也供已在 Panel Assistant 安装范围之外自行维护预先准备的 Android 环境的机主参考。
:::

## 原厂固件的限制

对原厂构建 `4.5.80_0016.0017` 的固件分析确认，Aqara Panel Hub S1 Plus 出厂时具有锁定的引导加载程序，并运行锁定的 Android 10 生产版 `user` 构建（API 29、`QP1A.191105.004`、`ro.secure=1`、`ro.adb.secure=1`、`ro.debuggable=0`、`persist.sys.usb.config=none`），`LumiSettings` 中没有面向用户的开发者选项或 ADB 开关。由于原厂固件没有提供无需 root 的 ADB 安装途径，因此不支持运行原厂固件的面板。Panel Assistant 不开发原厂操作系统支持，也不提供解锁引导加载程序、刷机或获取提升权限的说明。

## 型号与主板标识

- **销售名称与型号 ID：** Aqara Panel Hub S1 Plus / MagicPad S1 Plus（`lumi.switch.agl003` 为全球版 EU/US/AU/KR；`lumi.switch.acn034` 为中国版；厂商产品代码为 Wi-Fi 版 `JYMKP01LM`，以及带 USB 以太网 `eth0` 的 `JYMKP02LM`）。
- **主板和厂商标识：** `Allwinner/peony_evb2/peony-perf1`（`QUAD-CORE R818 EVB2`、`ro.board.platform=peony`），对应 `/vendor/etc/build.prop` 属性 `ro.sys.name=Aqara-Panel`、`ro.sys.model=lumi.switch.acn034` 和 `ro.sys.manufacturer=Aqara`。
- **分析的固件：** `4.5.80_0016.0017`。

## 由机主自行准备 Android 环境的硬件参考

以下接口信息来自对 `4.5.80_0016.0017` 固件的静态分析，未经实机验证。

- **SoC、ABI、WebView 和 TLS：** Allwinner R818 / A133（`sun50iw10p1`、`peony`）、Android 10（API 29），**用户空间仅支持 32 位 `armeabi-v7a`**（`ro.product.cpu.abilist=armeabi-v7a,armeabi`，`abilist64` 为空）。机主自行准备系统后，安装的 APK 或 System WebView（`product/app/webview`）均须使用 `armeabi-v7a` 二进制文件，无法运行 64 位（`arm64-v8a`）APK。原装 WebView 为 Chromium `74.0.3729.186`（`armeabi-v7a`），版本太旧，无法运行现代 Home Assistant 仪表盘。请升级至现代 `armeabi-v7a` WebView 或使用内置渲染器。`/system/etc/security/cacerts/` 中有 138 个根 CA，包含 Let's Encrypt 的 `ISRG Root X1`（`6187b673.0`），但没有 `ISRG Root X2`（`8794b4e3.0`）。因此，Let's Encrypt HTTPS 证书链须直接或通过 X1 交叉签名追溯到 `ISRG Root X1`。
- **墙上底座继电器与功率计量：** 由可拆卸墙上底座中的 MCU（华大 HC32 / `UniverBase`）通过 UART `/dev/ttyS3`（`115200 8N1`、`0777`、`system:system`）管理，无直接 GPIO 或 `/sys/class/strelay` sysfs 节点。`/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` 可访问继电器通道 `4.1.85`–`4.3.85`（CH1–CH3）、负载有功功率 `0.12.85`（W）、累计电量 `0.13.85`、保护状态 `8.0.2014`（`0` 正常、`1` 过热 `85 °C`、`2` 过载 `2200 W`）和底座 MCU 固件版本 `8.0.2022`。直接访问 `/dev/ttyS3` 前，请停止厂商 `ha_*` 守护进程（`sys.svc.gateway=100`），避免与 `ha_master` 争用串口。
- **Zigbee / Thread 无线模块：** Silicon Labs EFR32MG Multi-PAN Zigbee/Thread RCP 通过 SPI `/dev/spidev2.0` 连接（运行时 `4 MHz`，OTA 时 `2 MHz`；IRQ `PH19` / `gpio243`，唤醒 `PB8` / `gpio40`，复位 `PB7` / `gpio39`）。原厂固件搭配 `cpcd` 以及 `zigbeed` / `Z3Gateway` / `ha_matter`（PTY `/dev/ttyZigbeeNCP`）。直接接管 SPI 前，请停止厂商 `zigbee_*` 守护进程（`sys.zigbee.ota=21`）。
- **接近和环境光传感器：** VisionICs `VI5300` 飞行时间（ToF）接近传感器（`twi1` `0x6c`、`"vi5300 Proximity Sensor"`）通过 Android `SensorManager`（`TYPE_PROXIMITY`）提供，采用**反向二值**极性（`1.0` = 近，`0.0` = 远）。`/dev/vi5300` 提供原始毫米距离和触发阈值（`ioctl` `0x8010700c` 读取 16 字节测距结构体，`0x4004700f` 设置以 mm 为单位的触发阈值）。环境光由 `MK6212`（`twi1` `0x43`、`"mk6212 Ambient Light Sensor"`、`TYPE_LIGHT`）感测。重启后，`VI5300` 保持空闲，直至运行 `/system/bin/vi5300 -s`（`setprop sys.gateway.config 3`）。
- **厂商软件与启动初始化：** 在机主自行准备系统并替换 Aqara 界面的设备上，`com.lumi.systemmanager`（`SystemManager.apk`）在启动时触发 `setprop sys.gateway.config 3`，启动 `VI5300` 测距。禁用 `com.lumi.systemmanager` 前请保留这一启动触发机制，否则 `TYPE_PROXIMITY` 将一直处于未激活状态。请保留 `com.lumi.settings`（`LumiSettings.apk`），因为系统没有原版 AOSP `Settings.apk`。静态固件分析表明，替换 Aqara 界面时可考虑禁用以下原装软件包，尚未经实机验证，其中包括厂商的 OTA 应用 `com.lumi.ota`：`com.aqara.inhome.launcher`、`com.aqara.inhome.manager`、`com.aqara.inhome.vassistant`、`com.aqara.inhome.embedded_chat`、`com.aqara.music`、`com.lumi.siri`、`com.lumi.dream`、`com.lumi.ota`、`com.lumi.aging`、`com.goodix.rawdata`、`com.lumi.factory` 和 `com.android.gallery3d`。
- **麦克风与音频：** 通过 Android `AudioRecord` 使用 4 通道数字麦克风阵列（`SUNXI-DMIC`，ALSA 混音器声卡 `1`，由 `tinymix` 访问控件 `0..3`）。另有扬声器（`SUNXI-CODEC`，功放启用引脚 `PF2`）。
- **显示、触摸、RTC 和温度：** 4 通道 MIPI DSI `gc9702_lcd`（竖屏 `720x1440` 或横屏 `1440x720`，`ro.sf.lcd_density=240`）。可通过 `Settings.System.screen_brightness`（`0`–`255`）或 `/sys/class/leds/lcd-backlight/brightness`（仅 `system:system`，硬件 `pwm3` 为 `50 kHz`）调节背光。Goodix 电容触摸控制器（`twi0` `0x5d`、`/sys/class/ctp/tp_version`），`sd2059` 硬件 RTC（`twi1` `0x32`），SoC 温度位于 `/sys/class/thermal/thermal_zone0/temp`（千分之一摄氏度）。
- **不具备：** 面向用户的原厂开发者选项或 ADB 开关、64 位（`arm64-v8a`）运行能力、系统原装 CA 存储中的 Let’s Encrypt `ISRG Root X2`（`8794b4e3.0`；已有 `ISRG Root X1`）、实体摄像头（尽管 `/vendor/etc/init` 中存在未启用的摄像头 HAL 占位项）、加速度计、陀螺仪、磁力计、温湿度传感器、直接控制 GPIO 继电器的 sysfs 节点，以及 `/dev/ttyS2`、`/dev/ttyS4`、`/dev/ttyS5`（已在 DTS 中禁用）。
