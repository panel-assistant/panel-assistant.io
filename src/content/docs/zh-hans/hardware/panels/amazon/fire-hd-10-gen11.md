---
title: 'Amazon Fire HD 10（第 11 代）'
description: '如何将运行 Fire OS 7.3.3.1 的 Amazon Fire HD 10（第 11 代，2021 年，KFTRWI / trona）设置为壁挂面板，以及该平板的硬件参数。'
vendor: Amazon
model: 'Fire HD 10（第 11 代），KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10.1 英寸，1200 × 1920'
support: 未测试
root: '原厂 Fire OS 无 Root 权限（Bootloader 已锁定、SELinux 处于强制模式），通过 USB ADB 即可完成配置'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium)，Fire OS 7.3.3.1 自带 Chromium 120'
webview_can_reach: '锁定为 com.amazon.webview.chromium，仅能通过 Amazon OTA 或 Amazon Appstore 更新（低于 Home Assistant 2026.12 现代前端最低要求的 Chromium 132）'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10（第 11 代）'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

请在将平板安装上墙前完成以下设置。**未经实机测试：** 我们尚未在这款平板上运行过 Panel Assistant。以下信息来自原厂 Fire OS 7.3.3.1 固件和公开的硬件规格。

Panel Assistant 1.1 会自动识别型号 `KFTRWI`，并使用 `amazon-fire-hd-10-trona` 配置文件。该配置文件不适用于 Fire HD 10 Plus（`KFTRPWI`）或其他代际的 Fire 平板。

<a id="set-up-the-tablet"></a>

## 设置平板

<a id="1-install-panel-assistant-over-usb"></a>

### 1. 通过 USB 安装 Panel Assistant

1. 打开 **设置 › 设备选项 › 关于 Fire 平板电脑**，连续点击 **序列号** 七次。
2. 打开 **设置 › 设备选项 › 开发者选项**，开启 **启用 ADB**（USB 调试）。
3. 使用 USB-C 数据线将平板连接到电脑，在弹出的提示中允许调试。
4. 使用 [USB 安装程序](/zh-hans/install/install-over-usb/)安装 Panel Assistant。

重启会关闭网络调试。如果之后应用更新失败，请[重新通过 USB 连接](/zh-hans/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)。

<a id="2-turn-off-smart-suspend"></a>

### 2. 关闭智能暂停

关闭 **设置 › 电池 › 智能暂停**。此功能会在平板闲置时和夜间断开 Wi-Fi。

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. 将 Panel Assistant 排除在电池优化之外

否则，Fire OS 可能会让平板很快进入深度休眠。你可以在 Fire OS 设置中更改此选项，也可以通过 USB 运行以下命令。请先[在电脑上安装 `adb`](/zh-hans/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. 关闭锁屏并移除锁屏广告

1. 通过 Amazon 账户或设备设置移除特别优惠（广告）。
2. 将 **屏幕锁定** 设为 **无**。Fire OS 不允许其他应用显示在锁屏界面上方。

如果无法移除广告，请将亮度调至最低（设为 `3`，最大值为 `255`），并保持屏幕常亮。默认情况下，**防止闲置时调暗屏幕** 已开启，**自动休眠** 已关闭。在此设置下，[内置渲染器](/zh-hans/manage/built-in-renderer/#setting-it-up)会保持屏幕常亮。

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. 关闭展示模式、Alexa 和屏幕保护程序

在 Fire OS 设置中关闭 **Alexa 免提**、**展示模式** 和 **屏幕保护程序 / 互动屏保**。接通或断开电源时，展示模式和屏幕保护程序可能会遮挡仪表盘。

<a id="6-limit-charging-to-80"></a>

### 6. 将充电上限设为 80%

长期保持 100% 电量会让电池更早鼓包。在原厂 Fire OS 上，Panel Assistant 无法限制充电。

1. 将充电器接入 Home Assistant 智能插座。
2. 在 Panel Assistant 1.1 中，使用 **电池电量** 实体，在电量达到 **80%** 时关闭插座，降至 **20%** 时开启插座。
3. 如果使用封闭式边框，请留意 **电池温度** 实体的读数。

<a id="7-check-the-mount"></a>

### 7. 检查壁挂支架

- 磁铁靠近保护套传感器时会使屏幕熄灭。请使用不带磁铁的边框，或在亮屏状态下测试磁铁的位置。
- 保持 USB-C 接口干燥、通风。接口受潮可能会导致充电停止。

<a id="return-to-the-dashboard-automatically"></a>

## 自动返回仪表盘

使用[内置渲染器](/zh-hans/manage/built-in-renderer/#setting-it-up)显示 Home Assistant 仪表盘。该页面介绍了如何登录、选择仪表盘和打开 **配置** 页面。

在 **配置** 页面的 **行为** 高级设置中开启 **应用看门狗**。如果其他应用一直开着，约五分钟后就会自动返回仪表盘。

**将 Android 锁定到仪表盘** 需要 Root 权限。原厂 Fire OS 不提供此权限，因此无法使用该功能。

<a id="webview-and-https"></a>

## WebView 与 HTTPS

切勿侧载 `com.android.webview` 或 `com.google.android.webview`。Android 会忽略它们，Panel Assistant 也会拒绝使用它们。只能通过 Fire OS 或 Amazon Appstore 获取更新。

Fire OS 7.3.3.1 自带 Chromium 120，目前可以显示 Home Assistant 仪表盘，但低于 Home Assistant 2026.12 [最低要求的 Chromium 132](/zh-hans/hardware/guides/home-assistant-frontend-floor/)，因此 Home Assistant 会提供运行较慢的旧版前端。

从 1.1.0-rc2 起，如果存储空间足够，Panel Assistant 会改为安装[自带的浏览器引擎](/zh-hans/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated)。如果平板电脑上的应用仍是 1.0 版，则要多更新一次才能获得内置浏览器引擎。

如果使用 Let's Encrypt 证书启用 HTTPS，证书链必须可追溯到 **ISRG Root X1**。Fire OS 7.3.3.1 不包含 **ISRG Root X2**。

<a id="disable-amazon-apps-optional"></a>

## 禁用 Amazon 应用（可选）

以下命令可在 Fire OS 7.3.2.2 及更高版本上通过 USB 运行。如需重新启用某个应用，请运行 `adb shell pm enable <package>`。

以下代码块无法在 Windows PowerShell 中运行。请针对每个包名分别运行一次 `.\adb.exe shell pm disable-user --user 0 <package>`。

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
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

请保持以下软件包启用：

- **平板运行所需：** `com.amazon.webview.chromium`、`com.amazon.settings`、`com.android.settings`、`com.android.systemui`、`com.android.launcher3`、`com.amazon.platform`
- **通过 Appstore 更新 WebView 所需：** `com.amazon.venezia`
- **受 Fire OS 保护：** `com.amazon.firelauncher`、`com.amazon.device.software.ota`、`com.amazon.device.software.ota.override`、`com.amazon.kindle.otter.oobe.forced.ota`、`com.amazon.kindle.kso`、`com.amazon.dcp`。尝试禁用这些软件包会失败。

<a id="hardware"></a>

## 硬件

|            |                                                                                                                        |
| ---------- | ---------------------------------------------------------------------------------------------------------------------- |
| 型号       | `KFTRWI`，代号 `trona`                                                                                                 |
| 处理器     | MediaTek **MT8183**，8 核（4× Cortex-A73、4× Cortex-A53），`arm64-v8a` 和 `armeabi-v7a`                                |
| 内存与存储 | **3 GB** 内存，**32 GB** eMMC 存储（24 GiB 用于应用和数据），microSD 卡槽                                              |
| 显示屏     | 10.1 英寸 IPS LCD，竖屏分辨率 **1200×1920**，240 dpi，60 Hz，可竖屏或横屏安装                                          |
| 亮度       | 通过 Android 设置调节，范围为 `3` 至 `255`，默认值为 `77`                                                              |
| Android    | **9**（API 28），Fire OS **7.3.3.1**（`PS7331.4494N`）                                                                 |
| 传感器     | 环境光传感器、加速度计、霍尔磁吸保护套开关。**无距离传感器、陀螺仪或指南针**，请通过触摸屏幕或 Home Assistant 唤醒平板 |
| 摄像头     | 前置 200 万像素（可选视频流，默认关闭，不支持移动检测），后置 500 万像素（贴墙安装时会被遮挡）                         |
| 音频       | 双麦克风、扬声器、3.5 mm 耳机孔、USB-C 和蓝牙音频，25 级音量                                                           |
| 电池       | 6300 mAh 锂离子电池                                                                                                    |
| 网络       | 双频 Wi-Fi、蓝牙 / BLE，可通过 USB-C 以太网和供电分线器连接有线以太网                                                  |
| 按键       | 电源键、音量加键、音量减键，无振动马达                                                                                 |
| Root 权限  | 原厂 Fire OS 无 Root 权限（Bootloader 已锁定、SELinux 处于强制模式）                                                   |
