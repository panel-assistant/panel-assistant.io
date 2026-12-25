---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: 社区面板配置文件
description: 导入社区配置文件（主要适用于没有内置配置文件的面板），或启用配置文件未声明的相机。
sidebar:
  label: 概览
  order: 0
---

在[目录](#catalogue)中找到您的面板，下载对应的 YAML 文件，然后按您所用版本的步骤操作。如果目录中没有您的面板，可以[自行编写配置文件](/zh-hans/reference/profiles/)。

面板应用绝不会自动选择这些配置文件。配置文件可能针对经过改装的面板，也可能仅基于一位用户报告的安装情况。列入目录并不表示面板应用 ha-paneld 能在出厂状态的面板上运行。

<a id="trying-a-community-profile-safely"></a>

## 安全试用社区配置文件

仅在有人能看到并触摸面板时，才可按[配置文件测试清单](/zh-hans/reference/profiles/testing/)操作。

导入前请阅读 YAML。文件中所述的固件、修改情况以及至少一个完整[匹配组](/zh-hans/reference/profiles/format/#match)中的每条规则都必须与您的面板相符。

要查看面板的各项参数，请打开 `http://<panel-ip>:8888/diag`。`Device` 末尾依次显示型号和括号内的设备名。`Firmware` 对应 `build_display`，`ha-paneld` 显示应用版本。要查看目录中名为 `ro.…` 的属性值，请运行 `adb shell getprop`，后接该属性名。

<a id="released-panel-app-10"></a>

### 已发布的 1.0 面板应用

1. 在 Home Assistant 中打开面板的设备页面，选择 **访问**，然后打开 **配置文件**。也可以打开 `http://<panel-ip>:8888/profiles`（默认端口）。
2. 导出当前激活的修订版，并[创建完整的面板备份](/zh-hans/manage/updates-and-recovery/#make-a-backup)。
3. 选择 **导入**，然后选择 **验证 YAML**。如果设备标识匹配不完整、缺少所需驱动，或系统报告输入映射不安全，请停止操作。
4. 选择 **保存修订版**。
5. 选择 **激活**。面板应用会重启。
6. 检查当前激活的修订版，然后测试控件和 Home Assistant 实体。激活成功并不能证明它们都能正常工作。
7. 在面板无人值守前，请测试 **回滚**。如果应用无法正常启动，它可以自动恢复到上次正常工作的配置文件。

选择 **使用自动匹配** 可让面板重新使用内置配置文件。如果没有匹配项，则使用 Generic。

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 与 1.1 面板应用

1. [创建完整的面板备份](/zh-hans/manage/updates-and-recovery/#make-a-backup)。

   在 Home Assistant 中打开 **所有面板** → **配置文件**，然后打开当前激活的配置文件。复制全部文本，与新的 YAML 一起保存。

2. 选择 **新建配置文件**，用新的 YAML 替换编辑器中的文本。
3. 在 **用于检查的面板** 下选择面板，然后选择 **检查**。如果缺少所需驱动，或系统报告输入映射不安全，请停止操作。

   如果配置文件针对的是其他硬件，**检查** 不会发出警告，因此请自行核对匹配规则。

4. 选择 **保存配置文件**。如果改为编辑共享配置文件，可能会更新所有已分配该配置文件的面板。
5. 点击标有您面板名称的 **在此面板上试用** 按钮。面板应用会重启。
6. 检查正在运行的修订版，然后测试控件和 Home Assistant 实体。激活成功并不能证明它们都能正常工作。
7. 在面板无人值守前，请测试能否恢复原配置。在 **您的面板** 下选择 **自动** 或面板之前使用的配置文件。

无论使用哪个版本，如果屏幕变黑或停止响应，请按[这些恢复步骤](/zh-hans/reference/profiles/testing/#the-panel-is-dark-or-unresponsive)操作。

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## 在配置文件未声明相机的面板上启用相机

大多数配有可用相机的面板无需更改配置文件。如果没有相机选项，请在 Home Assistant 中打开面板的设备页面，选择 **访问**，然后选择 **配置**。相机卡片会显示以下原因之一：

- **配置文件禁用了相机。** `hardware.camera: false` 表示该设备无法用作房间相机，例如 HDMI 采集设备。要提供相机选项，请删除该行或将其设为 `true`。
- **Android 未找到相机。** 如果面板确实有相机，请在配置文件中设置 `hardware.camera: true`。
- **Android 尚未响应。** 请等待几秒钟，然后重新加载 **配置** 页面。

要更改配置文件，请制作一个副本，编辑后在面板上使用。参阅 [1.1 操作步骤](/zh-hans/reference/profiles/#panel-assistant-11)或 [1.0 操作步骤](/zh-hans/reference/profiles/#panel-app-10)。有关 `hardware.camera` 的说明，请参阅[格式参考](/zh-hans/reference/profiles/format/#platform-and-hardware)。

如果声明了面板并不具备的相机，打开相机时会失败并报错 `no_camera_id`。屏幕关闭时，只有面板配有正常工作的 LED 指示灯，相机才能工作。

相机在您启用前一直处于关闭状态。通过 Home Assistant 中的相机实体开启相机时，面板屏幕上会出现批准请求。

<a id="catalogue"></a>

## 目录

以下配置文件均为草稿。没有单独链接的文件位于 [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)，需要搭配使用 Panel Assistant 1.1 和 1.1 面板应用。

解锁、刷机和 ROM 维护不在本文范围内。

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 和 Echo Spot

适用于机主已自行安装 LineageOS 18.1 的 MT8163 设备。不支持原厂 Fire OS。请在[型号表](/zh-hans/hardware/panels/amazon/echo-show-5-gen2/#models)中找到设备代号，然后阅读[证据说明](/zh-hans/reference/profiles/community/echo-show-5-gen2/)。

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml)：`cronos`。
- `community-amazon-echo-show-lineageos18.yaml`：`checkers`、`cronos` 和 `crown`。
- `community-amazon-echo-spot-lineageos18.yaml`：Echo Spot `rook`。

上方链接中的 `cronos` 草稿需要 1.1 面板应用。使用 1.0 时，请选用 [1.0 版 `cronos` 草稿](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml)，该版本使用 `brightness-zero` 息屏。

1.0 版不会检查是否安装了 LineageOS，并且要求应用能使用 root 权限。它仅匹配 Android 型号名称恰好为 `AMZN Echo Show 5 (2nd Generation)` 的设备。

在 Panel Assistant 1.1 中，三个草稿均有以下特点：

- 要求同时匹配 `ro.product.system.device` 和 LineageOS 构建标识；
- 运行时不使用 root 权限，使用 Android `AccessibilityService`，不使用应用级 `su`；
- 默认使用 `brightness-zero` 息屏；
- 假定 `rook` 没有接近传感器，其 `OPT3001` 仅检测环境光；
- Show 5/8 的相机隐私遮挡开关始终为只读。

上方链接中的 `cronos` 草稿还设置了 `dashboard_zoom: 85`。

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 和 S1 Pro

适用于机主已自行准备好系统的设备。原厂设备没有机主可访问的 ADB 设置。准备系统需要使用 FEL（S1）或 MediaTek BROM/fastboot（S1 Pro）。

|            | MagicPad S1                                  | MagicPad S1 Pro                                 |
| ---------- | -------------------------------------------- | ----------------------------------------------- |
| 文件       | `community-aqara-magicpad-s1.yaml`           | `community-aqara-magicpad-s1-pro.yaml`          |
| 型号       | `lumi.controller.a4acn1`                     | `lumi.controller.acn002` / `AIP10A`             |
| 处理器     | Allwinner R311                               | MediaTek MT8788                                 |
| Android    | 8.1                                          | 9                                               |
| ABI        | 仅 `armeabi-v7a`                             | `arm64-v8a` + `armeabi-v7a`                     |
| 接近传感器 | 读数反转的 `Si1151` `TYPE_PROXIMITY`         | 读数反转的 `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` |
| 无线模块   | 通过 UART 连接到 `/dev/ttyS2` 的 `EFR32MG21` | 无 Zigbee 无线模块                              |
| 继电器     | 无                                           | 无                                              |

### JBL Link View

- `community-jbl-link-view.yaml`：适用于机主已自行准备好系统、运行 Android Things 8.1（`OIMK.211005.001`）的 `opal` 设备。
- 要求 `ro.oem.product.brand` 为 `jbl`，不区分大小写，因此绝不会匹配 Lenovo Smart Display 8/10。
- 使用 `brightness-zero` 息屏。
- 请保持 `com.google.android.things.sparrow.oem` 启用。参阅[证据说明](/zh-hans/reference/profiles/community/jbl-link-view/)。

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`：适用于机主已自行准备好系统、运行原版 Android 10 Go 的 `CD-24502F`（`Helios`）设备。
- 适用于无 root 的 32 位 `armeabi-v7a` 启动器或自助终端设置。参阅[证据说明](/zh-hans/reference/profiles/community/lenovo-smart-clock-2/)。

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7、8 和 10

- `community-lenovo-smart-display-8-10.yaml`：适用于机主已自行准备好系统、运行 Android Things `OIMK` 的 8（`amber`）和 10（`blueberry`）设备。
- `community-lenovo-smart-display-7.yaml`：仅适用于机主已自行准备好系统、运行 `OIMC` 的 7（`ivy`）设备。不匹配社区版 `ivy-aosp81` 系统。
- 请对照[证据说明](/zh-hans/reference/profiles/community/lenovo-smart-display/)核对型号和固件。
- 两个配置文件都仅支持 32 位 `armeabi-v7a`，并使用 `brightness-zero` 息屏。
- 请保持 `com.google.android.things.sparrow.oem` 启用。

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) 适用于机主已自行安装 LineageOS 15.1（Android 8.1）的设备。它匹配 `lenovo starview` / `starfire`。

- 使用 `KEYCODE_SLEEP` 息屏。
- 触摸无法唤醒面板，按音量键可以唤醒。
- 贡献者已确认可以通过 Home Assistant 调暗屏幕、息屏和唤醒。参阅[设置步骤](/zh-hans/reference/profiles/community/lenovo-thinksmart-view/)。

上方链接中的草稿（`0.4.1`）需要 1.1 面板应用，并要求 `ro.lineage.device=starfire`。使用 1.0 时，请选用 [`0.3.0` 草稿](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml)。

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) 适用于搭载 RK3566、运行 Android 11 的 [Portworld YC-SM10P](/zh-hans/hardware/panels/portworld/yc-sm10p/)。它要求应用能使用 root 权限。1.0 和 1.1 使用同一文件。

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) 适用于运行 KonstaKANG LineageOS（Android 16）并配有另购触摸屏的设备。只有为触摸屏添加 Android 输入配置文件后，才能通过触摸唤醒屏幕。1.0 和 1.1 使用同一文件。

### Sunworld YC-SM55P

请先试用内置的 `sunworld-p76s01` 配置文件。从面板应用 1.0.10 起，它可以匹配 YC-SM55P 和 YC-SM08P 的 `P76S01-` 构建显示前缀。在 1.1 中，如果面板配有运动传感器，它还会读取该传感器的数据。

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) 基于一位贡献者的 5.5 英寸 YC-SM55P 编写，该设备搭载 RK3576S。

- 该设备使用 Portworld P76S01 主板。8 英寸 YC-SM08P 及以 Wiren Board、ALLNET 和 herry-24 品牌销售的同款面板也使用该主板。
- 在实机测试前，可选传感器和相机保持停用。参阅[证据说明](/zh-hans/reference/profiles/community/sunworld-yc-sm55p/)。
- 上方链接中的草稿需要 1.1 面板应用。使用 1.0 时，请选用[修订版 `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml)。
