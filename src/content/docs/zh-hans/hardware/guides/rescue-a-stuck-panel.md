---
title: 恢复卡住的面板
description: Android 壁挂面板卡住时的恢复步骤，先检查用电安全，再尝试保留数据的修复方法。
sidebar:
  label: 恢复卡住的面板
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

遇到黑屏、主屏幕卡死或更新停滞？请先阅读下面的安全注意事项。

插入 USB 键盘，尝试[方法 A](#option-a-plug-in-a-usb-keyboard)。如果无效，请用电脑尝试[方法 B](#option-b-recover-over-adb)。

<a id="safety-and-cables-first"></a>

## 先检查用电安全和数据线

:::danger
打开后盖或接入连接电脑的 USB 数据线前，**务必关闭市电断路器**，并将面板从墙壁底盒上取下。如果 USB 接口位于接入市电的背板后方，切勿让面板同时接入市电和电脑的 USB 接口。
:::

- **使用支持数据传输的 USB 线。** 如果使用仅支持充电的线，电脑就无法检测到面板。
- **使用 OTG 接口连接电脑。** 该接口通常是 USB-C 或内凹的 micro-USB。

<a id="stage-1-rescue-without-wiping"></a>

## 第 1 阶段：保留数据的恢复方法

<a id="option-a-plug-in-a-usb-keyboard"></a>

### 方法 A：插入 USB 键盘

将任意标准 USB 键盘插入面板的 USB 或 OTG 接口，必要时可使用转接头。

- **`Win + I`**：打开 Android 设置（Android 14 及以上版本）。
- **`Win + N`**：在较旧的面板上打开通知栏，然后点击齿轮图标进入设置。
- **`Alt + Tab`**：从卡住的应用切换出去。
- **`Win + Backspace`** 和 **`Win + Enter`**：分别执行返回和回到主屏幕的操作。
- **上、下方向键**和 **Enter**：在 Android 恢复模式的菜单中移动和选择。

<a id="option-b-recover-over-adb"></a>

### 方法 B：通过 ADB 恢复

ADB 可从电脑向面板发送命令。请在电脑上安装 Android Platform Tools（`adb`）：

- **Windows**：下载 [Platform Tools ZIP 压缩包](https://developer.android.com/tools/releases/platform-tools)。解压到 `C:\platform-tools`，然后在该文件夹中打开 **PowerShell**。
- **macOS**：在终端中运行 `brew install --cask android-platform-tools`。
- **Linux（Debian/Ubuntu）**：运行 `sudo apt install adb fastboot`。

如果面板自身设置中的**保持 ADB 关闭**已开启，请关闭此选项。面板连接到 Home Assistant 时，该选项会同时阻止通过网络和 USB 使用 ADB。

根据你的电脑和连接方式，从下方选择并**只运行一组命令**。命令会设置后续操作所需的 `TARGET`。你可以在路由器的设备列表中查看面板的 IP 地址。

以下面板开机时就会开启网络 ADB：

- 运行 `1.0.2` 或 `1.1.0` 的 Smatek S9E
- 运行 Android 14 `V0.02` 的 Sunworld YC-SM55P（同时开启 USB ADB）
- ZHICAI SMT1019 V2.0
- 已开启开发者模式的 Sonoff NSPanel Pro

其他面板请用[方法 A](#option-a-plug-in-a-usb-keyboard) 打开设置，然后[开启调试](/zh-hans/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)。

**macOS 和 Linux，通过网络连接：**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS 和 Linux，通过 USB-OTG 连接：**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell，通过网络连接：**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell，通过 USB-OTG 连接：**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

面板在列表中应显示为 `device`。如果显示 `unauthorized`，请在面板屏幕上点按**允许**。如果列表为空，请重新检查数据线和 OTG 接口。

只运行与你遇到的症状相符的那组命令。以下命令都不会清除应用数据。

在 Windows 上，请用 `.\adb.exe -s $TARGET` 替换 `adb -s "$TARGET"`，用 `$VAR = "value"` 替换 `VAR=value`。

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

<a id="removing-a-broken-app-or-standalone-webview-update"></a>

## 卸载出错的应用或单独安装的 WebView 更新

卸载会**永久删除该应用的本地设置和数据**。请先尝试上面的 `pm disable-user`。仅当出错的第三方应用或单独安装的 WebView 更新无需保留数据时，才将其卸载。

要移除 Panel Assistant 本身，请在 Home Assistant 中使用**从此面板移除**。请先阅读[移除前的检查事项](/zh-hans/manage/removal-risks/)。

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## 第 2 阶段：厂商提供的恢复方式

只有第 1 阶段无法访问面板时，才使用这些方法。**恢复出厂设置或刷写完整镜像会清除面板上的用户数据。**

在 Sonoff、Smatek S9E 或 Tuya TPA10 上，ADB 可能仍有响应。如果有响应，请运行 `adb -s "$TARGET" reboot recovery` 或 `adb -s "$TARGET" reboot loader`。否则，请在下方找到你的面板型号。

固件恢复完成后，请等待 **3 到 5 分钟**，让 Android 完成首次启动，期间切勿断电。首次启动时断电，可能使 Sonoff 和 Smatek 主板再次陷入恢复循环。将面板装回墙壁底盒前，请先拔掉连接电脑的 USB 数据线。

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P、120P 和 Gen2 86

- **如果 ADB 无响应：** 连续 **5 次在启动时断电**，即可触发出厂恢复。**这会清除面板上的数据，包括 Panel Assistant 及其设置。** 面板会恢复到恢复分区中的固件版本，通常是出厂时的较旧版本。
  1. 保持外壳闭合，拔掉 USB 线。显示开机标志、Android 尚未加载完成时关掉电源。
  2. 等待 5 秒，然后重新通电。
  3. 重复 5 次。
- **USB 恢复（仅适用于 86P 或 120P）：** 断开市电，连接 USB-OTG，按照[各面板的固件说明](/zh-hans/hardware/guides/firmware-backup-and-restore/#per-panel-notes)操作。上述所有型号均不得使用 `rkdeveloptool`。
- **切勿擦除** `STSN`、`keypart`、`smatek`、`security`、`trust`、`vendor_storage` 或 `misc`。
- **切勿将 Gen 1 MG21 的 `.gbl` 无线模块文件刷入** Gen2 MG24 面板。

更多信息请参阅 [Sonoff 面板](/zh-hans/hardware/panels/sonoff/)。

### Smatek S9E

- **仅适用于 `1.0.2`：** 在启动过程中断电 5 次即可进入恢复模式。**`1.1.0` 已移除此机制。**
- 连接 USB-OTG 前，**确认供电类型**是市电（`100–240 V`）还是 PoE/DC（`S9PE-NZ`）。
- **如果 ADB 无响应：** 断开市电，使用 [Windows 上的 `RKDevTool`](#setting-up-rockchip-tools-rockchip-panels-only) 通过 USB-OTG 恢复完整的出厂 `.img` 镜像。请向 Smatek 技术支持索取与你的具体型号完全匹配的镜像。
- **使用 `1.1.0` 时，请确保 `/data` 至少有 100 MB 可用空间。** 如果可用空间不足，且启动未在 180 秒内完成，`storage_detection.sh` 可能会清除 `/data`。
- **切勿擦除** `vendor_storage`、`security`、`trust` 或 `baseparameter`。

更多信息请参阅 [Smatek S9E](/zh-hans/hardware/panels/smatek/s9e/)。

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019、Electron WF2489T 和 SMT156

**切勿擦除或格式化 `updatekey` 分区。**

1. 准备好 [Rockchip 工具](#setting-up-rockchip-tools-rockchip-panels-only)。
2. 如果 ADB 仍有响应，请点击 `RKDevTool` 中的**切换**，或运行 `adb -s "$TARGET" reboot loader`。
3. 如果 ADB 无响应，用回形针或取卡针按住内凹的**针孔升级按钮**，同时将 USB-OTG 连接到电脑。当 `RKDevTool` 显示 `Found One LOADER Device` 或 `rkdeveloptool ld` 显示 `Loader` 时，松开按钮。
4. 在 Windows 上使用 `RKDevTool`（`Upgrade Firmware`），刷写供应商为该具体型号提供的完整出厂 `.img` 镜像。

更多信息请参阅 [Electron WF2489T](/zh-hans/hardware/panels/electron/wf2489t/)。

### Electron WF1589T

如果 ADB 有响应，你可以[恢复自己的备份](/zh-hans/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore)。如果 ADB 无响应，目前没有已知的恢复方法。

### Sunworld / Portworld YC-SM55P

- **如果 ADB 无响应：** 断开电源并打开后盖。按住内部的 `RECOVERY` 开关，同时通过 USB-OTG 供电，进入 Loader 或恢复模式。`MASKROM` 开关用于 Rockchip 底层救援。
- **无法安装 32 位 APK。** 这是正常现象，因为 Android 14 `V0.02` 仅支持 `arm64-v8a`。

更多信息请参阅 [Sunworld YC-SM55P](/zh-hans/hardware/panels/sunworld/yc-sm55p/)。

### Tuya TPA10

- **请勿按压内凹针孔中的按钮。**
- **进入 Android 恢复模式：** 按住**右下角的实体按键**，同时通过**墙壁背板**通电。
- **进入 Rockchip Loader 模式：** 将面板从墙壁背板上取下。按住同一按键，同时**仅通过 USB-C 供电**。然后通过 USB-C OTG 使用 `RKDevTool`，或[恢复自己的备份](/zh-hans/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore)。
- **切勿擦除 `vendor_storage`。** 切勿混用不同硬件修订版的 `boot`、`dtbo` 和 `vbmeta` 镜像。
- **接受厂商更新前**，请查看 [TPA10 页面](/zh-hans/hardware/panels/tuya/tpa10/)。厂商的 `2.9.604` 和 `3.x` 更新会替换 `2.6.8` 版本。

<a id="shelly-wall-display-family"></a>

### Shelly Wall Display 系列

- **如果面板已连接网络：** 使用 Shelly 面板自带的重置功能或本地 HTTP `POST /rpc/Shelly.FactoryReset`。
- **如果 ADB 有响应：** 禁用或卸载出错的应用，再重新启用 `cloud.shelly.stargate`。
- **使用固件 `2.8.6` 或 `2.8.7` 时：** 恢复出厂设置**不会**将 `/system/priv-app` 降回 `2.8.5`。`Shelly.UninstallAllUpdates` 已移除。
- Shelly 未发布官方完整版 Rockchip 或 MediaTek 出厂恢复镜像。
- **V2 / X2i：** 连续 5 次在启动时断电**不会**触发恢复。
- **切勿在设备之间复制** `security` 或 `trust` 分区。

更多信息请参阅 [Shelly Wall Display 系列](/zh-hans/hardware/panels/shelly/)。

<a id="meta-portal-family"></a>

### Meta Portal 系列

**请勿将仍能使用的 Meta Portal 恢复出厂设置**，除非已确认 Meta 的登录服务器仍能激活你的账户。恢复出厂设置会清除设备配置，导致面板卡在 Meta 在线登录界面。

重启面板，或通过 USB-C ADB（`Settings → Debug → ADB enabled`）恢复。引导加载程序已锁定，因此无法刷写镜像。

更多信息请参阅 [Meta Portal](/zh-hans/hardware/panels/meta/)。

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View 和 Amazon Echo Show（LineageOS）

仅适用于已在运行 LineageOS 的设备。

1. 通电时按住**音量加键**（部分型号为**音量减键**），进入 LineageOS 恢复模式。
2. 选择**应用更新 → 从 ADB 应用更新**。
3. 运行 `adb -s "$TARGET" sideload lineage.zip`。这会在不清除数据的情况下修复系统。

更多信息请参阅 [Lenovo ThinkSmart View](/zh-hans/hardware/panels/lenovo/thinksmart-view/) 和 [Amazon Echo Show](/zh-hans/hardware/panels/amazon/echo-show-5-gen2/)。

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### 准备 Rockchip 工具（仅适用于 Rockchip 面板）

- **Windows**：安装 Rockchip `DriverAssitant_v5.1.1`（`DriverInstall.exe`），然后**重启 Windows**。打开 [`RKDevTool`](/zh-hans/hardware/tools/#rockchip-flashing-and-recovery)（`v3.30`），查看是否显示 `Found One LOADER Device` 或 `Found One MASKROM Device`。
- **Debian 或 Ubuntu**：运行 `sudo apt install rkdeveloptool`。
- **macOS**：按照[准备 rkdeveloptool](/zh-hans/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) 中的说明编译该工具。

在 macOS 和 Linux 上，面板连接成功后，`rkdeveloptool ld` 会输出 `Loader` 或 `Maskrom`。该工具无法安装完整的出厂镜像。要安装完整镜像，请在 Windows 上使用 `RKDevTool`。

写入任何单个分区前，请先阅读[固件备份与恢复](/zh-hans/hardware/guides/firmware-backup-and-restore/)。切勿擦除 `vendor_storage`、`misc`、`baseparameter`、`security`、`trust` 或 `updatekey`，也切勿刷入来自其他面板的这些分区镜像。

如果以上方法均无效，请参阅[更换损坏的面板](/zh-hans/manage/replace-a-panel/)。
