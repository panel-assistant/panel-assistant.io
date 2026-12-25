---
title: Lenovo Smart Display 7、8 和 10
description: 适用于机主已自行准备好系统的 Lenovo Smart Display 7（ivy）、8（amber）和 10（blueberry）的社区配置文件。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

这些配置文件仅适用于机主已安装 `userdebug` 版 Android Things 8.1 的显示屏。锁定的零售版系统不受支持，两个配置文件都无法与之匹配。Panel Assistant 不会为这些显示屏解锁或刷机。

这些配置文件来自固件分析，尚未在实机上测试。面板应用绝不会自动选择它们。

<a id="import-the-profile"></a>

## 导入配置文件

两个配置文件都需要 Panel Assistant 1.1。

1. 将面板的设备信息与下表中**必须全部匹配**一行的各项逐一核对，忽略大小写。第 3 步中的**检查**按钮不会核对这些信息。

   [社区页面](/zh-hans/reference/profiles/community/#trying-a-community-profile-safely)介绍了在哪里查看主要设备信息。要查看 `oem_product_name`，请运行 `adb shell getprop ro.oem.product.name`。

2. 从 [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) 下载适用于您机型的文件。
3. 按照[社区配置文件的导入步骤](/zh-hans/reference/profiles/community/#trying-a-community-profile-safely)导入文件。
4. 仅在您能看到并触摸面板时激活配置文件。

<a id="models-and-match-rules"></a>

## 机型与匹配规则

|              | Smart Display 8（`amber`）和 10（`blueberry`）                                                                                                                                                              | Smart Display 7（`ivy`）                                                                                                                           |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 配置文件     | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                  | `community-lenovo-smart-display-7.yaml`                                                                                                            |
| 型号         | `SD-8501F`（8 英寸）、`SD-X701B` / `SD-X701F`（10 英寸）                                                                                                                                                    | `CD-17302F`（7 英寸）                                                                                                                              |
| 必须全部匹配 | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`、`sd-x701b` 或 `sd-x701f` + `build_display` 以 `oimk` 开头 + `build_type: userdebug` 或 `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` 以 `oimc` 开头 + `build_type: userdebug` 或 `eng` |
| 芯片         | Qualcomm Snapdragon 624（`APQ8053` / `MSM8953`），8× Cortex-A53                                                                                                                                             | MediaTek `MT8167S`（`mt8516` 主板）                                                                                                                |
| Android      | Android Things 8.1（`OIMK`，API 27）                                                                                                                                                                        | Android Things 8.1（`OIMC`，API 27）                                                                                                               |
| 显示屏       | 800×1280（8.0 英寸）或 1200×1920（10.1 英寸）                                                                                                                                                               | 600×1024（7.0 英寸）                                                                                                                               |

三款机型均有以下特点：

- **应用：** 仅支持 32 位 `armeabi-v7a`。
- **环境光传感器：** 由 `com.google.android.things.sparrow.oem` 提供 `TYPE_LIGHT`（7 英寸机型使用 VCNL4200）。
- **息屏：** 固件拒绝正常休眠请求，因此配置文件使用 `brightness-zero`。背光会完全熄灭，轻触即可唤醒。在 8 英寸和 10 英寸机型上，如果改为切断屏幕电源，触摸唤醒也会失效。
- **WebView：** 仅支持 `com.android.webview`，最高支持 Chromium 138。

8 英寸设备可能会将自身型号报告为 `Lenovo Smart Display 10`。两种尺寸共用同一个配置文件。

以下两个版本不匹配：

- **日本版 M10（`SD-X501F`）：** 无法通过扬声器播放声音。
- **运行 `ivy-aosp81` 的 Smart Display 7：** 您需要自行复制一份配置文件，按需修改匹配规则、息屏方式、软件包建议和 WebView 版本上限。此版本支持标准 Android 休眠。

<a id="packages-you-can-disable"></a>

## 可停用的软件包

切勿停用 `com.google.android.things.sparrow.oem`。否则，环境光传感器和音量键都会失效。在 8 英寸和 10 英寸机型上，还请保持 `com.google.assistant.gallium.client.androidthingshost` 启用。

三款机型均可安全停用以下软件包：

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

以下软件包仅可在指定机型上安全停用：

- **Smart Display 8 和 10：** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7：** `com.google.android.apps.quartz` 和 `com.google.assistant.core`

<a id="known-problems"></a>

## 已知问题

- **WebView 版本过旧：** 请[更新 WebView](/zh-hans/hardware/guides/update-the-webview/)。应用的内置渲染器也使用它。该指南中尚无经确认适用于这些显示屏的版本。
- **Let's Encrypt 证书：** 系统缺少 `ISRG Root X2`。反向代理应提供证书链指向 `ISRG Root X1` 的默认证书。
- **8 英寸和 10 英寸机型的麦克风音量过低，无法使用语音控制：** 编辑 `/system/etc/mixer_paths.xml`，在 `speaker-dmic-endfire-TERT_MI2S_TX` 中添加 `DEC1 Volume=108` 和 `DEC2 Volume=108`。
- **屏幕键盘不显示：** 在运行 `OIMK` 的 10 英寸 `SD-X701B` 上，Lenovo 屏幕键盘可能无法显示。请使用其他输入法或通过 ADB 设置 Wi-Fi。
- **时钟相差 1 小时：** 在更新 `/system/usr/share/zoneinfo/tzdata` 之前，夏令时可能不正确。
