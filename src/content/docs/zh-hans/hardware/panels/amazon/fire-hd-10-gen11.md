---
title: 'Amazon Fire HD 10（第 11 代）'
description: '适用于运行 Fire OS 7.3.3.1 的 Amazon Fire HD 10（第 11 代，2021 年，KFTRWI / trona）的硬件参数与壁挂面板配置指南，涵盖 Smart Suspend、Doze、锁屏限制、Show Mode、霍尔传感器位置、电池保养以及安全的厂商软件包精简方案。'
vendor: Amazon
model: 'Fire HD 10（第 11 代），KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10.1 英寸，1200 × 1920'
support: 未测试
root: '原厂 Fire OS 无 Root 权限（Bootloader 已锁定、SELinux 处于 enforcing 模式）；通过 USB ADB 即可完成配置'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium)，Fire OS 7.3.3.1 自带 Chromium 120'
webview_can_reach: '锁定为 com.amazon.webview.chromium；仅能通过 Amazon OTA 或 Amazon Appstore 更新（低于 Home Assistant 2026.12 现代前端最低要求的 Chromium 132）'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10（第 11 代）'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**未经实机测试。** 本页所有内容均基于原厂 Fire OS 7.3.3.1（`PS7331.4494N`，Android 9 / API 28）的静态分析与公开硬件规格，尚未在我们的测试台上运行过实机。在 Panel Assistant 1.1 中，内置的 `amazon-fire-hd-10-trona` 配置文件会自动匹配主板为 `trona` 的 `KFTRWI` 型号。该配置不适用于第 11 代 Fire HD 10 Plus（`KFTRPWI`）或其他代际的 Fire 平板。
:::

Amazon Fire HD 10（第 11 代，2021 年，型号 `KFTRWI`，代号 `trona`）是一款 10.1 英寸 1200×1920 消费级平板电脑，搭载联发科 MT8183 处理器、3 GB 内存、32 GB 内置 eMMC 存储、环境光传感器、加速度计、6300 mAh 电池、双麦克风以及前后摄像头。与运行 Fire OS 的 Echo Show 设备不同，Fire HD 10 的原厂 Fire OS 提供开发者选项和 USB 调试功能，因此无需解锁或重刷固件即可直接通过 USB 安装 Panel Assistant。

将 Fire 平板作为 24/7 运行的 Home Assistant 壁挂面板使用，需要绕过 Fire OS 在电源管理、锁屏和桌面启动器方面的多项默认策略。在将平板安装上墙前，请按顺序完成下方的[壁挂面板配置](#wall-panel-setup-on-fire-os-7331)检查清单。

## 硬件概览

|            |                                                                                                                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 型号       | `KFTRWI`（`ro.product.device=trona`、`ro.product.board=trona`，系统包 `com.amazon.trona.android.os`）                                                                           |
| SoC        | MediaTek **MT8183**，8 核（4× Arm Cortex-A73 + 4× Arm Cortex-A53）                                                                                                              |
| 内存       | **3 GB**（可用约 2.86 GB，无 swap）                                                                                                                                             |
| 存储       | **32 GB** eMMC（`24 GiB` `/data`，ext4 文件系统，启用 `noatime`，无 `dirsync`，无 `discard`）；enforcing 模式下的 SELinux 会拒绝访问 eMMC sysfs 磨损节点，因此遥测使用 `StatFs` |
| 显示屏     | **1200×1920** 原生竖屏 IPS LCD，10.1 英寸，基础密度 240 dpi，60 Hz，支持自动旋转；通过 `Settings.System` 调节亮度（`3`–`255`，默认 `77`）                                       |
| Android    | **9**（API 28）/ Fire OS **7.3.3.1**（`PS7331.4494N`），正式版 `user` 构建，SELinux enforcing，`arm64-v8a` + `armeabi-v7a`                                                      |
| WebView    | **仅限 `com.amazon.webview.chromium`**（`PS7331.4494N` 上为 Chromium **120**）；无法选择 Google Play 或 AOSP 的 `com.android.webview`                                           |
| TLS 根证书 | 134 个系统 CA，包含 **ISRG Root X1**（`6187b673.0`）；缺少 **ISRG Root X2**（`8794b4e3.0`）                                                                                     |
| 传感器     | **环境光传感器**（`TYPE_LIGHT`，MTK）、**加速度计**（`TYPE_ACCELEROMETER`，MTK）、**霍尔磁吸保护套开关**。**无距离传感器、陀螺仪或指南针**                                      |
| 摄像头     | **前置 200 万像素**（`Camera2 FULL`，1600×1200，可选作视频流或移动唤醒输入）与 **后置 500 万像素**（`Camera2 FULL`，2592×1944，贴墙安装时会被遮挡）                             |
| 音频       | 双内置麦克风、扬声器、3.5 mm 耳机孔、USB-C 与蓝牙音频；**25 级媒体音量**（`ro.config.media_vol_steps=25`），启用了安全音量保护                                                  |
| 电池       | **6300 mAh** 锂离子电池，通过 `BatteryManager` 暴露（在 Home Assistant 中提供电量、状态、温度、健康度与外接电源实体）                                                           |
| 无线连接   | 双频 Wi-Fi（`wlan0`）、蓝牙 / BLE；可通过 USB-C OTG 以太网/PD 分线器使用有线以太网                                                                                              |
| 接口       | **USB-C**（支持 ADB、充电、OTG、进液检测）、microSD 卡槽、3.5 mm 音频接口                                                                                                       |
| 按键       | 电源键、音量加、音量减；无振动马达                                                                                                                                              |
| Root 权限  | 原厂 Fire OS 无 Root 权限（Bootloader 已锁定、`ro.adb.secure=1`、SELinux enforcing）                                                                                            |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Fire OS 7.3.3.1 壁挂面板配置

### 1. 启用 USB 调试并安装 Panel Assistant

1. 打开 **Settings › Device Options › About Fire Tablet**，连续点击 **Serial Number** 七次以解锁开发者选项。
2. 打开 **Settings › Device Options › Developer Options**，开启 **Enable ADB**（USB 调试）。
3. 使用 USB-C 数据线将平板连接到电脑，在屏幕上允许调试授权，然后使用 [USB 安装程序](/zh-hans/install/install-over-usb/)安装 Panel Assistant。

由于原厂 Fire OS 没有 Root 权限且重启后会清除网络 ADB，若重启导致网络调试在应用更新前断开，请做好重新通过 USB 连接的准备（参见[无法更新的面板](/zh-hans/manage/updates-and-recovery/#无法更新的面板)）。

### 2. 关闭 Fire OS Smart Suspend（防止夜间断开 Wi-Fi）

Fire OS 默认启用 **Smart Suspend**（`config_smartsuspend_enabled=1`、`config_smartsuspend_autowifiEnabled=1`，预设夜间计划）。如果不关闭，平板会在闲置和夜间断开 Wi-Fi，导致面板在 Home Assistant 中离线。

请在 **Settings › Battery › Smart Suspend** 中关闭 Smart Suspend。在 ADB 允许的情况下，也可以确认 `smartsuspend_enabled=0` 和 `smartsuspend_auto_wifi_enabled=0`，或在接入墙壁电源时保持平板唤醒。

### 3. 将 Panel Assistant 加入 Doze 白名单（Fire OS Smart Idle）

Fire OS 设置了 `config_AmazonSmartIdle_bypass_motion=true`，这使静止不动的壁挂平板即使在运动传感器未检测到活动时也能迅速进入 Deep Doze。请在 Fire OS 设置中将 Panel Assistant 排除在电池优化之外，或通过 USB ADB 将其加入 Doze 白名单：

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. 锁屏覆盖限制与 Special Offers 广告

Fire OS 设置了 `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`，阻止第三方应用显示在锁屏之上（`FLAG_SHOW_WHEN_LOCKED`）。含广告版本的 Fire 平板还会运行 Special Offers（`com.amazon.kindle.kso`），它会在锁屏注入广告，且在 Fire OS 7.3.2.2+ 上无法通过 `pm disable-user` 禁用。

为了确保唤醒后可靠直达仪表盘，请使用无广告锁屏（通过 Amazon 账户或设备设置移除 Special Offers），并将 **Screen Lock** 设为 **None**。如果无法移除锁屏广告，请在接入墙壁电源时保持屏幕常亮，并将亮度调暗至 Panel Assistant 的最低亮度（`Settings.System` `3`–`255` 刻度中的 `3`），而不是让 Android 休眠进入锁屏界面。

### 5. 关闭 Show Mode、Alexa Hands-Free 和 Screen Saver (Dreams)

Fire OS 默认在连接底座或电源状态切换时启动 Screen Saver / Dreams（`config_dreamsActivatedOnDockByDefault=true`），而 Show Mode（`com.amazon.alexa.multimodal.gemini`）在断电恢复时可能会抢占 Home Assistant 的前台焦点。请在 Fire OS 设置中关闭 **Alexa Hands-Free**、**Show Mode** 和 **Screen Saver / Dreams**，并可选择按照下方[安全免 Root 精简厂商应用](#safe-rootless-vendor-app-taming-fire-os-7322)列表禁用 `com.amazon.alexa.multimodal.gemini`。

### 6. 避免在霍尔传感器附近使用磁吸支架，并避免在潮湿房间内使用 USB-C 接口

Fire HD 10 内置磁吸保护套 **霍尔传感器**，且启用了 `config_lidControlsSleep=true`。若磁吸壁挂支架靠近霍尔传感器，会立即触发屏幕休眠并与常亮设置冲突。最终安装前请在亮屏状态下测试磁铁位置，或改用非磁性壁挂边框。

Fire OS 还启用了 **USB-C 进液检测**（`com.amazon.feature.liquiddetection`），一旦检测到接口内有湿气可能会暂停 USB-C 充电。在潮湿的浴室或厨房安装时请格外注意，保持 USB-C 接口干燥且通风良好。

### 7. 使用智能插座保护 6300 mAh 电池（20–80%）

原厂 Fire OS 不提供需要 Root 权限的 sysfs 充电上限控制，因此让内置 6300 mAh 锂离子电池的平板长期保持 100% 插电状态会加速电池鼓包。在 Panel Assistant 1.1 中，`amazon-fire-hd-10-trona` 配置文件会声明真实电池，并向 Home Assistant 暴露 **Battery level**、**Battery status**、**Battery temperature**、**Battery health** 和 **External power** 实体。

请将平板充电器接入 Home Assistant 智能插座，并设置自动化在电量达到 **80%** 时断电、降至 **20%** 时重新通电。在封闭式壁挂边框内使用时，请密切关注电池温度实体。

## 显示屏、音频、传感器、WebView 与 HTTPS

- **亮度（`3`–`255`，`Settings.System`）：** 该平板不提供 `/sys/class/backlight` 节点。亮度通过 Android 的 `Settings.System.SCREEN_BRIGHTNESS` 控制，硬件下限为 `3`（默认 `77`），因此配置文件设置了 `min_brightness: 3` 和 `backlight.route: setting`。
- **媒体音量（25 级）：** Fire OS 将 `ro.config.media_vol_steps=25` 配置为 25 级而非 AOSP 默认的 15 级，并启用了安全媒体音量。Panel Assistant 会动态查询 `AudioManager.getStreamMaxVolume()`，从而让 Home Assistant 的音量百分比能够准确映射到全部 25 级。
- **传感器与可选前置摄像头：** 环境光传感器（`TYPE_LIGHT`）支持自适应亮度以及向 Home Assistant 上报照度（lux），加速度计支持竖屏或横屏安装。设备**没有硬件距离传感器**、陀螺仪、磁力计或振动马达；如需唤醒或触发，请使用触控、外部 Home Assistant 在场触发器，或在需要摄像头画面或移动检测触发时启用可选的 200 万像素前置摄像头（`Camera2 FULL`，在配置界面默认关闭）。
- **存储遥测：** `/data`（`24 GiB`，未启用 `dirsync` 或 `discard` 的 ext4）相比 8 GB `dirsync` 壁挂面板具有更低的闪存磨损风险。由于 enforcing 模式下的 SELinux 阻止普通应用读取 `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`，Panel Assistant 会平滑降级为使用 `StatFs("/data")` 获取可用和总容量空间，不会反复刷屏报错日志。请注意，`/cache`（`519 MiB`）可能会因暂存的 Fire OS OTA 镜像而接近 98% 满，这在原厂固件上属于正常现象。
- **WebView（仅限 `com.amazon.webview.chromium`）与 Let's Encrypt TLS：** `config_webview_packages.xml` 白名单**仅允许 `com.amazon.webview.chromium`**。切勿尝试侧载 `com.android.webview` 或 `com.google.android.webview`——Android 会忽略它们，Panel Assistant 也会在此配置下拒绝它们。Fire OS `7.3.3.1` 内置 Chromium **120**，目前可以渲染 Home Assistant 仪表盘，但低于 Home Assistant 的[现代前端最低版本要求](/zh-hans/hardware/guides/home-assistant-frontend-floor/)（2026.12 版本要求 Chromium 132），因此除非 Amazon 通过 OTA 或 Amazon Appstore 推送更新版 WebView，否则 Home Assistant 会提供旧版前端。使用 HTTPS 反向代理时，请提供证书链可追溯到 **ISRG Root X1** 的标准证书（系统已包含 `6187b673.0`）；Fire OS 7.3.3.1 的 CA 证书库中缺少 **ISRG Root X2**（`8794b4e3.0`）。

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## 安全免 Root 精简厂商应用（Fire OS 7.3.2.2+）

Fire OS 7.3.2.2 及更高版本（包括 7.3.3.1）在 `system_server` 中强制执行 `LauncherHijackPreventer` 和 `ControlProtectedPackagesCallback`。对 Amazon 受保护的软件包运行 `pm disable-user --user 0` 会按设计直接失败。Panel Assistant 的 Fire HD 10 配置文件已将所有受保护软件包排除在精简预设之外，避免初始化流程触发无意义的报错。

- **Fire OS 7.3.2.2+ 受保护包（切勿尝试禁用）：** `com.amazon.firelauncher`、`com.amazon.device.software.ota`、`com.amazon.device.software.ota.override`、`com.amazon.kindle.otter.oobe.forced.ota`、`com.amazon.kindle.kso`、`com.amazon.dcp`。请使用常亮信息亭模式、Screen Pinning、无障碍前台恢复，或在恢复出厂设置后登录 Amazon 账户前进行 Device Owner 配置，而不是尝试禁用 Fire Launcher。
- **保持启用（保障系统、WebView 与界面稳定所必需）：** `com.amazon.webview.chromium`、`com.amazon.settings`、`com.android.settings`、`com.android.systemui`、`com.android.launcher3`（最近任务/概览）、`com.amazon.platform`，以及 `com.amazon.venezia`（如果依赖 Amazon Appstore 获取 `com.amazon.webview.chromium` 更新）。
- **专用壁挂仪表盘场景下可通过 USB ADB 安全禁用（可使用 `pm enable <pkg>` 恢复）：**
  - _推荐禁用（Show Mode、Alexa、零售演示与遥测）：_ `com.amazon.alexa.multimodal.gemini`、`com.amazon.dee.app`、`com.amazon.kor.demo`、`com.amazon.advertisingidsettings`、`com.amazon.hybridadidservice`、`com.amazon.device.metrics`、`com.amazon.client.metrics`、`com.amazon.wirelessmetrics.service`。
  - _可选禁用（消费级媒体、浏览器、儿童与办公应用）：_ `com.amazon.kindle`、`com.amazon.mp3`、`com.amazon.cloud9`、`com.amazon.cloud9.kids`、`com.amazon.comms.kids`、`com.amazon.avod`、`com.audible.application.kindle`、`com.amazon.tahoe`、`com.amazon.imdb.tv.mobile.app`、`com.amazon.photos`、`com.amazon.ags.app`、`com.amazon.windowshop`、`com.amazon.weather`、`com.kingsoft.office.amz`。

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```
