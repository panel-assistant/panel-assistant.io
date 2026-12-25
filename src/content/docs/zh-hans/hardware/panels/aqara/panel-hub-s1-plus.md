---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus 的原厂固件已锁定，Panel Assistant 不支持该固件。本页硬件信息供已在面板上运行自行准备的 Android 系统的机主参考。
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: 研究
root: 原厂固件无 root；引导加载程序锁定，使用生产版 user 构建
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186（armeabi-v7a，固件 4.5.80_0016.0017）'
webview_can_reach: '机主自行准备的 Android 环境需要升级至新版 32 位 armeabi-v7a WebView'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant 不支持运行 Aqara 原厂固件的这款面板。如果你还在选购，请[选择受支持的面板](/zh-hans/install/supported-panels/)。

以下信息供已在面板上运行自行准备的 Android 系统的机主参考。信息来自固件 `4.5.80_0016.0017`，我们尚未进行实机测试。由于未随附此面板的配置文件，面板应用会使用通用配置（Generic），无法控制继电器或 Zigbee 无线模块。

<a id="stock-firmware"></a>

## 原厂固件

面板的引导加载程序和运行的 Android 10 生产版系统均已锁定。设置应用 `LumiSettings` 中没有面向用户的开发者选项或 ADB 开关，也没有无需 root 即可通过 ADB 安装应用的途径。我们不提供解锁、刷机或提升权限的说明。

<a id="models"></a>

## 型号

| 项目                            | 值                                               |
| ------------------------------- | ------------------------------------------------ |
| 全球版型号 ID（EU、US、AU、KR） | `lumi.switch.agl003`                             |
| 中国版型号 ID                   | `lumi.switch.acn034`                             |
| Wi-Fi 版产品代码                | `JYMKP01LM`                                      |
| USB 以太网版（`eth0`）产品代码  | `JYMKP02LM`                                      |
| 主板                            | `Allwinner/peony_evb2/peony-perf1`，平台 `peony` |

<a id="apps-webview-and-https"></a>

## 应用、WebView 和 HTTPS

- **应用：** 只能运行 32 位 `armeabi-v7a` 版本，无法运行 `arm64-v8a` 版本。
- **WebView：** 原厂 Chromium `74.0.3729.186` 版本太旧，无法运行现代 Home Assistant 仪表盘。请将其替换为[表格中此面板对应行](/zh-hans/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements)列出的新版 `armeabi-v7a` WebView。我们尚未在此面板上验证该版本。Panel Assistant 的内置渲染器也需要新版 WebView。
- **HTTPS：** 原厂证书库包含 `ISRG Root X1`，但没有 `ISRG Root X2`。如果你使用 Let's Encrypt，证书链必须直接或通过交叉签名追溯到 `ISRG Root X1`。[修复证书错误](/zh-hans/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors)。

<a id="replacing-the-aqara-apps"></a>

## 替换 Aqara 应用

每次开机时，`com.lumi.systemmanager` 都会运行 `setprop sys.gateway.config 3` 来启动接近传感器。只有在其他程序会在开机时运行该命令的情况下，才能禁用此应用，否则传感器始终不会启动。

请保留 `com.lumi.settings`，因为系统没有标准的 Android 设置应用。

根据固件静态分析，可考虑禁用以下应用，但均未经实机验证。`com.lumi.ota` 是更新应用。

- **Aqara：** `com.aqara.inhome.launcher`、`com.aqara.inhome.manager`、`com.aqara.inhome.vassistant`、`com.aqara.inhome.embedded_chat`、`com.aqara.music`
- **Lumi：** `com.lumi.siri`、`com.lumi.dream`、`com.lumi.ota`、`com.lumi.aging`、`com.lumi.factory`
- **其他：** `com.goodix.rawdata`、`com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## 继电器与功率计量

请先停止厂商的 `ha_*` 守护进程（`sys.svc.gateway=100`），以免争用串口。可拆卸墙上底座通过 `/dev/ttyS3` 以 `115200 8N1` 控制继电器，没有可直接控制继电器的 GPIO 或 sysfs 节点。

命令：`/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| 资源 ID                      | 功能                                                          |
| ---------------------------- | ------------------------------------------------------------- |
| `4.1.85`、`4.2.85`、`4.3.85` | 继电器 1 至 3                                                 |
| `0.12.85`                    | 负载功率（W）                                                 |
| `0.13.85`                    | 累计电量                                                      |
| `8.0.2014`                   | 保护状态：`0` 正常，`1` 过热（`85 °C`），`2` 过载（`2200 W`） |
| `8.0.2022`                   | 墙上底座固件版本                                              |

<a id="zigbee-and-thread-radio"></a>

## Zigbee 和 Thread 无线模块

直接使用无线模块前，请停止厂商的 `zigbee_*` 守护进程（`sys.zigbee.ota=21`）。该模块是 Silicon Labs EFR32MG Multi-PAN 无线协处理器（RCP）。

| 连接 | 值                                               |
| ---- | ------------------------------------------------ |
| SPI  | `/dev/spidev2.0`，运行时 `4 MHz`，更新时 `2 MHz` |
| 中断 | `PH19` / `gpio243`                               |
| 唤醒 | `PB8` / `gpio40`                                 |
| 复位 | `PB7` / `gpio39`                                 |

<a id="sensors-sound-and-screen"></a>

## 传感器、音频和屏幕

- **接近传感器：** `VI5300`，Android `TYPE_PROXIMITY`，采用**反向二值**（`1.0` = 近，`0.0` = 远）。重启后，传感器保持空闲，直至运行 `/system/bin/vi5300 -s`（`setprop sys.gateway.config 3`）。
- **距离（毫米）：** `/dev/vi5300`。`ioctl` `0x8010700c` 读取 16 字节的测距结构体，`0x4004700f` 设置触发阈值。
- **环境光：** `MK6212`，`TYPE_LIGHT`。
- **音频：** 扬声器和 4 通道数字麦克风阵列（`AudioRecord`；麦克风控件为 ALSA 声卡 `1` 上的 `0` 至 `3`）。
- **屏幕：** 竖屏 `720x1440` 或横屏 `1440x720`，密度 `240`。
- **背光：** `Settings.System.screen_brightness`，范围为 `0` 至 `255`。仅 `system` 可访问 `/sys/class/leds/lcd-backlight/brightness`。
- **处理器温度：** `/sys/class/thermal/thermal_zone0/temp`，单位为千分之一摄氏度。
- **未配备：** 摄像头、加速度计、陀螺仪、磁力计、温度传感器或湿度传感器。
