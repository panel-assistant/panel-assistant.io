---
title: Lenovo Smart Display 7、8 和 10
description: 由机主自行准备系统的 Lenovo Smart Display 7（ivy）、8（amber）和 10（blueberry）所用独立社区配置文件的证据说明。
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
这些仅供导入的社区配置文件来自对机主自行准备的 Android Things 8.1（`OIMK` / `OIMC`）`userdebug` 固件的静态分析。它们严格限于独立的社区配置范围。项目未内置这些配置文件，不会自动选择它们，也未在实机上验证。Panel Assistant 不提供引导加载程序解锁、EDL 或刷机工具。系统准备、恢复和 ROM 维护均不在项目范围内。
:::

Lenovo 已停止为这些 Android Things 智能显示屏提供云服务。设备分为两个硬件系列：采用 Qualcomm Snapdragon 624 的 8 英寸和 10 英寸机型（`amber` 和 `blueberry`），以及采用 MediaTek MT8167S 的 7 英寸机型（`ivy`）。两个系列均使用仅支持 32 位 `armeabi-v7a` 的 Android 8.1（API 27）用户空间，外围设备都遵循 Android Things 的行为。

|               | Smart Display 8（`amber`）和 10（`blueberry`）                                                                                                                                            | Smart Display 7（`ivy`）                                                                                                                                                               |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 配置文件      | `community-lenovo-smart-display-8-10.yaml`（面向 Panel Assistant 1.1，位于 [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)） | `community-lenovo-smart-display-7.yaml`（面向 Panel Assistant 1.1，位于 [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)） |
| 型号          | `SD-8501F`（8 英寸）、`SD-X701B` / `SD-X701F`（10 英寸）、`SD-X501F`（日本版 M10，无扬声器功放）                                                                                          | `CD-17302F`（7 英寸）                                                                                                                                                                  |
| 配置文件指纹  | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                            | `model: iot_mt8167s_xl` + `device: mt8167s_xl`，或 `oem_product_name: cd-17302f`，或 `model: cd-17302f`                                                                                |
| SoC           | Qualcomm Snapdragon 624（`APQ8053` / `MSM8953`），8× Cortex-A53                                                                                                                           | MediaTek `MT8167S`（`mt8516` 主板）                                                                                                                                                    |
| Android / ABI | Android Things 8.1（`OIMK`，API 27，`userdebug`），仅 `armeabi-v7a`                                                                                                                       | Android Things 8.1（`OIMC`，API 27，`userdebug`）或社区版 `ivy-aosp81`，仅 `armeabi-v7a`                                                                                               |
| 显示屏        | 800×1280（8.0 英寸，`amber`）或 1200×1920（10.1 英寸，`blueberry`）                                                                                                                       | 600×1024（7.0 英寸，`ivy`）                                                                                                                                                            |
| 环境光        | `com.google.android.things.sparrow.oem` 提供 Android `TYPE_LIGHT`                                                                                                                         | `com.google.android.things.sparrow.oem`（`OIMC`）或 `ivy-aosp81` 驱动提供 VCNL4200 的 `TYPE_LIGHT`                                                                                     |
| 息屏          | `brightness-zero`（背光亮度 0，加支持轻触唤醒的黑色遮罩）                                                                                                                                 | `OIMC` 使用 `brightness-zero`，`ivy-aosp81` 提供标准 Android 休眠                                                                                                                      |
| WebView / TLS | 仅 `com.android.webview`（`armeabi-v7a`，最高 Chromium 138）或内置渲染器；有 `ISRG Root X1`，无 `ISRG Root X2`                                                                            | 仅 `com.android.webview`（`armeabi-v7a`，最高 Chromium 138）或内置渲染器；有 `ISRG Root X1`，无 `ISRG Root X2`                                                                         |

<a id="scope-and-owner-provisioned-boundary"></a>

## 适用范围与机主自行准备系统的要求

Panel Assistant 不会解锁引导加载程序、运行 EDL 加载器或刷写系统分区。这些配置文件仅适用于机主已在自己的设备上准备好 `userdebug` Android Things 8.1（`OIMK` / `OIMC`）或完整社区 AOSP（`ivy-aosp81`）系统的情况。零售设备的锁定固件不受支持。

<a id="screen-off-and-wake-behaviour"></a>

## 息屏与唤醒行为

在 Android Things `OIMK` 和 `OIMC` 构建中，`PowerManagerService` 会拒绝所有休眠请求（`goToSleep()` 和 `lockNow()`）。在 `amber` 和 `blueberry` 上切断 Himax MIPI-DSI 显示屏的电源，也会使触摸唤醒失效。因此，这两个社区配置文件都使用 `brightness-zero`，将背光亮度设为 `0`，使背光完全熄灭，同时显示全屏黑色遮罩并继续接收触摸，以支持轻触唤醒。运行完整社区 AOSP（`ivy-aosp81`）的 7 英寸机型支持标准 Android 休眠，机主也可按需在本机调整息屏方式。

<a id="keep-list-and-package-disable-recommendations"></a>

## 须保留的组件及可停用的软件包

两个配置文件都为未使用的 Google 和 Android Things 界面及遥测软件包提供可选和建议的停用项目，并保留厂商的外设守护进程：

- **切勿停用 `com.google.android.things.sparrow.oem`：** 在 Android Things `OIMK` 和 `OIMC` 构建中，`sparrow.oem` 包含环境光传感器（包括 `ivy` 上的 VCNL4200）和实体音量键所用的 Android Things 用户空间 PIO 驱动。停用此软件包会导致环境光感测和实体音量键失效。在 `OIMK` 上也请保持 `com.google.assistant.gallium.client.androidthingshost` 启用。
- **`amber` / `blueberry`（`OIMK`）上可安全停用：** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`、`com.google.android.apps.mediashell`、`com.google.android.things.checkin` 和 `com.google.android.things.customcheckin`。
- **`ivy`（`OIMC`）上可安全停用：** `com.google.android.apps.quartz`、`com.google.assistant.core`、`com.google.android.apps.mediashell`、`com.google.android.things.checkin` 和 `com.google.android.things.customcheckin`。

<a id="hardware-notes-and-known-quirks"></a>

## 硬件说明与已知行为

- **区分 8 英寸（`amber`）与 10 英寸（`blueberry`）：** 机主经常在 8 英寸 `amber` 设备上使用 10 英寸 `blueberry` 的 `OIMK` 镜像，因此两者的 `ro.oem.product.model` 都可能报告 `Lenovo Smart Display 10`。配置文件按 `ro.product.model=iot_msm8x53_som`、`ro.product.device=msm8x53_som` 和 `ro.oem.product.brand=Lenovo` 匹配（排除非 Lenovo 的 `iot_msm8x53_som` 设备），并按物理分辨率（`800×1280` 或 `1200×1920`）区分 8 英寸和 10 英寸屏幕。
- **无扬声器的日本版 M10：** `SD-X501F`（日本版 M10）将 `blueberry` 主板与 8 英寸屏幕搭配使用，且未装扬声器功放，因此这款机型无法通过扬声器播放声音。
- **`amber` / `blueberry` 的麦克风增益（`mixer_paths.xml`）：** 原厂 `/system/etc/mixer_paths.xml` 未设置 `speaker-dmic-endfire-TERT_MI2S_TX` 的 `DEC1 Volume` 和 `DEC2 Volume`，默认增益为 0 dB，音量太低，无法可靠采集唤醒词或 Assist 语音。要在 `userdebug` 构建中使用语音采集，机主需在 `/system/etc/mixer_paths.xml` 添加 `DEC1 Volume=108` 和 `DEC2 Volume=108`。
- **仅 32 位 `armeabi-v7a` 用户空间与 TLS 信任：** 三款机型的 `ro.product.cpu.abilist64` 均为空，无法运行 64 位 `arm64-v8a` APK 和原生软件包。Android 8.1（API 27）的系统 WebView 最高可升级至 Chromium 138 的 `armeabi-v7a` 版 `com.android.webview`，也可使用 `armeabi-v7a` 版内置渲染器。系统 CA 信任库包含 `ISRG Root X1`（`6187b673.0`），没有 `ISRG Root X2`（`8794b4e3.0`）。使用 Let's Encrypt 证书的反向代理应提供证书链默认链接至 `ISRG Root X1` 的证书。
- **输入法和时区数据库：** 运行 `OIMK` 的 10 英寸 `SD-X701B` 的 Lenovo 屏幕键盘可能无法显示，可使用其他输入法或通过 ADB 设置 Wi-Fi。原厂 `OIMK`（2021 年）和 `OIMC`（2019 年）构建的 `/system/usr/share/zoneinfo/tzdata` 文件停留在对应年份，若机主不更新，夏令时时间可能相差 1 小时。

<a id="first-activation"></a>

## 首次激活

按[社区目录操作流程](/zh-hans/reference/profiles/community/)从 [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) 导入 `community-lenovo-smart-display-8-10.yaml` 或 `community-lenovo-smart-display-7.yaml`（计划随 Panel Assistant 1.1 提供）。请确认预览信息与实际设备一致，并在您能看到并触摸面板时激活。
