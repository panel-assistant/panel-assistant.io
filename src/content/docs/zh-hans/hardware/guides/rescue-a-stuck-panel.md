---
title: 恢复卡住的面板
description: 适用于没有恢复组合键的 Android 壁挂面板的简明恢复步骤。从用电安全和不清除数据的修复方法开始，再介绍厂商提供的恢复方式。
sidebar:
  label: 恢复卡住的面板
  order: 4
---

大多数 Android 恢复指南都从“按住音量减键和电源键”开始。壁挂面板很少有这两个键。遇到黑屏、启动器卡死或更新卡住时，很容易以为硬件坏了。

多数情况下，硬件还能正常工作。先完成下面的安全检查，再尝试不清除数据的修复方法。只有其他方式都无法访问面板时，才考虑会删除数据的应用卸载操作或厂商提供的恢复方式。

:::caution
本指南介绍机主如何使用标准 Android 工具、USB 键盘和厂商自带的恢复模式修复面板。这里不涉及解锁引导加载程序、获取 root 权限或绕过厂商的安全保护。
:::

## 先检查用电安全和数据线

使用任何恢复工具之前，先检查供电安全和 USB 数据线。

:::danger
打开后盖或将 USB 数据线插入电脑前，**务必关闭市电断路器**，并将面板从墙壁底盒上取下。如果 USB 接口位于接入市电的背板后方，切勿让面板同时接入市电和电脑的 USB 接口。
:::

- **使用支持数据传输的 USB 线。** 仅支持充电的线是电脑完全检测不到面板的最常见原因。如果不确定，先用手机测试，看能否传输数据。
- **使用 OTG 接口。** 许多壁挂面板有一个只用于连接外设的 USB 主机接口，以及一个用于连接电脑的独立 **OTG** 接口（通常为 USB-C 或内凹的 micro-USB）。请将电脑连接到 OTG 接口。

## 第 1 阶段：保留数据的恢复方法

壁挂面板卡住通常是软件问题，例如第三方启动器卡死、WebView 更新出错、主屏幕应用被禁用或显示尺寸设置不当。Android 往往仍在运行，先尝试下面这些可撤销的操作，无需删除应用数据或刷写固件。

### 方法 A：插入 USB 键盘（无需电脑）

如果触摸屏无响应，或 ADB 处于关闭状态，请将标准 USB 键盘插入面板的 USB 或 OTG 接口（如有需要，可使用 USB-A 转 USB-C 转接头）。

- **`Win + I`**：直接打开 Android 设置（Android 10 及以上版本）。
- **`Win + N`**：下拉通知栏，可点击齿轮图标打开设置。
- **`Alt + Tab`**：从卡住的前台应用切换出去。
- **`Esc`** 和 **`Win + Enter`**：分别执行返回和回到主屏幕。
- **在 Android 恢复模式下**：面板没有音量键或电源键时，可用**上、下方向键**和 **Enter** 在菜单中选择。

### 方法 B：从电脑通过 ADB 恢复

在电脑上安装 Google 提供的免费 Android Platform Tools（`adb`）。

- **Windows**：下载官方 [Android SDK Platform Tools ZIP 压缩包](https://developer.android.com/tools/releases/platform-tools)，解压到 `C:\platform-tools` 之类的简单路径，然后在该文件夹中打开 **PowerShell**。
- **macOS**：在终端中运行 `brew install --cask android-platform-tools`。
- **Linux（Debian/Ubuntu）**：运行 `sudo apt install adb fastboot`。

接着连接面板，将面板的确切目标标识保存到 `TARGET`（PowerShell 中为 `$TARGET`）。这样即使还连接了其他 Android 设备，每条命令也只会发往这台面板。根据电脑和连接方式，**只选用**对应的网络或 USB-OTG 命令块。

**macOS 和 Linux（终端），通过网络连接**（Smatek S9E、运行 Android 14 V0.02 的 Sunworld YC-SM55P、ZHICAI SMT1019 V2.0 以及已开启开发者模式的 Sonoff NSPanel Pro 均会在开机时开启网络 ADB）：

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS 和 Linux（终端），通过 USB-OTG 连接**（先运行 `adb devices` 查看面板的 USB 序列号，再设置 `TARGET`）：

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows（在 `C:\platform-tools` 中打开的 PowerShell），通过网络连接：**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows（在 `C:\platform-tools` 中打开的 PowerShell），通过 USB-OTG 连接**（先运行 `.\adb.exe devices` 查看面板的 USB 序列号，再设置 `$TARGET`）：

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

确认目标在列表中显示为 `device`，而不是 `unauthorized`。如果显示 `unauthorized`，请查看面板屏幕并点按 **允许**。如果列表为空，请重新检查数据线和 OTG 接口。

面板有响应后，只运行与你遇到的症状相符的可撤销命令。使用 Windows PowerShell 时，请分别用 `.\adb.exe -s $TARGET` 和 `$VAR = "value"` 替换 `adb -s "$TARGET"` 和 `VAR=value`。下列命令都不会清除应用数据：

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3
HOME_ACTIVITY=com.android.launcher3/.Launcher
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## 卸载出错的应用或单独安装的 WebView 更新（会删除该应用的数据）

:::caution
`adb uninstall` 会**永久删除该应用的本地设置和数据**。请先尝试上面的 `pm disable-user`。仅在出错的第三方应用或单独安装的 WebView 更新无需保留数据时，才使用卸载命令。要移除 Panel Assistant 本身，请在 Home Assistant 中使用 **从此面板移除**（参阅[移除 ha-paneld 之前](/zh-hans/manage/removal-risks/)）。
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## 第 2 阶段：厂商提供的恢复方式

只有第 1 阶段无法访问面板时，才使用这些方法。恢复出厂设置或刷写完整镜像会清除面板上的用户数据。

### 准备 Rockchip 工具（仅适用于 Rockchip 面板）

下列壁挂面板多数使用 Rockchip 处理器。只有 ADB 无法访问面板，而且你要通过 USB-OTG 恢复官方出厂固件镜像时，才需要这些工具。

- **Windows**：安装 Rockchip `DriverAssitant_v5.1.1`（`DriverInstall.exe`），然后**重启 Windows**。重启后，Windows 才能可靠地为 Rockchip USB 设备加载驱动程序。重启后打开 `RKDevTool`（`v3.30`），查看底部状态栏是否显示 `Found One LOADER Device`（或 `Found One MASKROM Device`）。
- **macOS 和 Linux**：安装 `rkdeveloptool`（`brew install rkdeveloptool` 或 `sudo apt install rkdeveloptool`），并运行 `rkdeveloptool ld` 检查是否检测到设备。连接成功后会显示 `Loader` 或 `Maskrom`。

固件恢复完成后，请等待 **3 到 5 分钟**，让 Android 完成首次启动，期间切勿断电。首次启动时断电，可能使 Sonoff 和 Smatek 主板再次陷入恢复循环。将面板装回墙壁底盒前，请先拔掉连接电脑的 USB 数据线。

### 各面板恢复方式

| 面板系列                                                                                                                                                             | 按钮或开关                                       | 无需常规组合键的恢复入口                                                                                                                                                              | 引导加载程序或出厂恢复                                                                                                                                                                                                                          | 重要警告                                                                                                                                                                                                                                                                   |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P、120P 和 Gen2 86](/zh-hans/hardware/panels/sonoff/)**                                                                                      | 正面边框没有按钮                                 | **连续中断 5 次启动：** 显示开机标志、Android 尚未加载完成时关掉电源，等待 5 秒后重新通电。重复 5 次即可进入恢复模式。                                                                | 如果 ADB 有响应，运行 `adb -s "$TARGET" reboot recovery` 或 `adb -s "$TARGET" reboot loader`。否则请断开市电、连接 USB-OTG，使用 Rockchip 工具或参阅[各面板的固件说明](/zh-hans/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。 | 切勿擦除 `STSN`、`keypart`、`smatek`、`security`、`trust`、`vendor_storage` 或 `misc`（其中存有序列号、密钥、MAC 地址及 Gen2 继电器的持久化数据）。切勿将第一代 MG21 的 `.gbl` 无线模块文件刷入使用 MG24 的 Gen2 面板。                                                    |
| **[Smatek S9E](/zh-hans/hardware/panels/smatek/s9e/)**                                                                                                               | 正面有四个功能键（没有音量键和电源键的恢复组合） | `1.0.2` 和 `1.1.0` **每次开机都会开启网络 ADB（`:5555`）**，请先试用 `adb connect "$TARGET"`。`1.0.2` 还保留了中断 5 次启动后进入恢复模式的机制，**`1.1.0` 已移除此机制**。           | 如果 ADB 有响应，运行 `adb -s "$TARGET" reboot recovery` 或 `adb -s "$TARGET" reboot loader`。否则请断开市电，再使用 `RKDevTool` 或 `rkdeveloptool` 通过 USB-OTG 恢复出厂 `.img` 镜像。                                                         | 确认你的设备是市电版（`100–240 V`）还是 PoE/DC 版（`S9PE-NZ`），连接 USB-OTG 前请先断开市电。使用 `1.1.0` 时，请确保 `/data` 至少有 100 MB 可用空间，以免 `storage_detection.sh` 触发自动清除 `/data`。切勿擦除 `vendor_storage`、`security`、`trust` 或 `baseparameter`。 |
| **[ZHICAI SMT1019、Electron WF2489T 和 SMT156](/zh-hans/hardware/panels/electron/wf2489t/)**                                                                         | 内凹的**针孔升级按钮**                           | 用取卡针或回形针按住针孔内的按钮，同时将 USB-OTG 连接到电脑，直到 `RKDevTool` 显示 `Found One LOADER Device`（或 `rkdeveloptool ld` 显示 `Loader`），然后松开按钮。                   | 在 Loader 模式下，用 `RKDevTool`（`Upgrade Firmware`）或 `rkdeveloptool` 刷写完整的出厂 `.img` 镜像。如果 ADB 仍有响应，可点击 `RKDevTool` 中的 **Switch**，或运行 `adb -s "$TARGET" reboot loader`。                                           | **切勿擦除或格式化 `updatekey` 分区。** 此处存有出厂接近传感器校准数据和麦克风 DSP 授权文件。Windows 安装 `DriverAssitant_v5.1.1` 后须重启。                                                                                                                               |
| **[Sunworld / Portworld YC-SM55P](/zh-hans/hardware/panels/sunworld/yc-sm55p/)**                                                                                     | 内部电路板开关（`RECOVERY`、`MASKROM`、`RESET`） | Android 14 `V0.02` **开机时会开启 USB ADB 和网络 ADB（`:5555`）**，请先尝试第 1 阶段。                                                                                                | 断开电源并打开后盖。按住电路板上的 `RECOVERY` 开关，同时通过 USB-OTG 供电，进入 Loader 或恢复模式（也可按住 `MASKROM` 进入 Rockchip 底层救援模式）。                                                                                            | Android 14 `V0.02` 是纯 64 位系统（仅 `arm64-v8a`）。无法安装 32 位 APK 属于正常情况，并不表示面板变砖。                                                                                                                                                                   |
| **[Tuya TPA10](/zh-hans/hardware/panels/tuya/tpa10/)**                                                                                                               | 侧面边缘有音量加键（`vol-up`）及电源键           | 按住**右下角的实体按键**，同时通过**墙壁背板**通电，即可进入 Android 恢复模式。将面板从墙壁背板取下后，按住同一按键并**仅通过 USB-C 供电**，即可进入 Rockchip Loader 模式。           | 如果 ADB 有响应，运行 `adb -s "$TARGET" reboot recovery` 或 `adb -s "$TARGET" reboot loader`。也可通过 USB-C OTG 使用 `RKDevTool` 或 `rkdeveloptool`。                                                                                          | 切勿擦除 `vendor_storage`，也不要混用不同硬件修订版的 `boot`、`dtbo` 和 `vbmeta` 镜像。厂商的 `2.9.604` 和 `3.x` 更新会替换 `2.6.8` 构建。接受厂商更新前请查看 [TPA10 页面](/zh-hans/hardware/panels/tuya/tpa10/)。                                                        |
| **[Shelly Wall Display 系列](/zh-hans/hardware/panels/shelly/)**                                                                                                     | 无（XL 除外，侧面有 4 个按钮）                   | 如果能通过网络访问面板，请使用 Shelly 面板自带的重置功能或本地 HTTP `POST /rpc/Shelly.FactoryReset`。如果 ADB 有响应，可以禁用或卸载出错的应用，再重新启用 `com.shelly.walldisplay`。 | Shelly 未发布官方完整版 Rockchip 或 MediaTek 出厂恢复镜像。V2 / X2i 固件**没有**中断 5 次启动触发恢复的机制。                                                                                                                                   | **固件 `2.8.6` 和 `2.8.7` 警告：** 已移除 `Shelly.UninstallAllUpdates`，恢复出厂设置**不会**将 `/system/priv-app` 降回 `2.8.5`。切勿在设备之间复制 `security` 或 `trust` 分区。                                                                                            |
| **[Meta Portal 系列](/zh-hans/hardware/panels/meta/)**                                                                                                               | 实体音量加、音量减及电源／静音键                 | 软件卡住时，可通过 USB-C ADB（`Settings → Debug → ADB enabled`，即设置 → 调试 → 启用 ADB）或使用实体按键重启来恢复。                                                                  | 引导加载程序已锁定，没有可供机主使用的镜像刷写方式。                                                                                                                                                                                            | **请勿将仍能使用的 Meta Portal 恢复出厂设置**，除非已确认 Meta 的在线登录服务器仍能激活你的账户。恢复出厂设置会清除设备配置，导致面板卡在 Meta 在线登录界面。                                                                                                              |
| **[Lenovo ThinkSmart View](/zh-hans/hardware/panels/lenovo/thinksmart-view/) 和 [Amazon Echo Show](/zh-hans/hardware/panels/amazon/echo-show-5-gen2/)（LineageOS）** | 实体音量加和音量减键                             | 通电时按住**音量加键**（部分型号为**音量减键**），进入 LineageOS 恢复模式。                                                                                                           | 选择 **Apply update → Apply from ADB**，运行 `adb -s "$TARGET" sideload lineage.zip`，即可在不清除数据的情况下修复系统。                                                                                                                        | 仅适用于已在运行机主自行准备的 LineageOS 的设备，不适用于锁定的原厂固件。                                                                                                                                                                                                  |

## 分区级备份与恢复

如果你打算在一台能够启动且受支持的 Rockchip 面板上备份或恢复单个分区，请先阅读[固件备份与恢复](/zh-hans/hardware/guides/firmware-backup-and-restore/)。逐个恢复分区时，切勿擦除 `vendor_storage`、`misc`、`baseparameter`、`security`、`trust` 或 `updatekey`，也切勿将这些分区的镜像刷入另一台设备。
