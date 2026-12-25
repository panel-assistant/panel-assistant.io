---
title: 固件备份与恢复
description: 通过网络备份已获取 root 权限的 Tuya TPA10 或 Electron WF1589T 上除 userdata 外的所有分区，并使用 rkdeveloptool 恢复分区。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: 固件备份与恢复
  order: 3
---

通过网络备份已获取 root 权限的 **Tuya TPA10** 或 **Electron WF1589T**，无需 USB 数据线。请勿在其他任何面板上使用这些命令。

本页不提供其他面板的完整备份步骤。[各面板说明](#per-panel-notes)列出了 NSPanel Pro、Smatek S9E 和 Shelly 的已知信息。如果面板卡住，请先尝试[恢复卡住的面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/)。

<a id="back-up-now"></a>

## 立即备份

备份不包含 `userdata` 分区。你的应用、设置和文件都保存在该分区中。

1. [安装 adb 并连接面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)，通过网络使用 TCP 5555 端口连接。固件或面板的**保持 ADB 关闭**设置可能会阻止连接。
2. 运行 `adb shell su 0 id`。输出必须包含 `uid=0`，表示你拥有 root 权限。如果没有，请参阅 [TPA10](/zh-hans/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) 或 [WF1589T](/zh-hans/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access) 页面。
3. 确认面板的可用空间足以容纳除 `userdata` 外最大的分区。
4. 在第一行填入面板的地址。然后在 Linux 或 macOS 上用 `bash` 运行脚本（在 Mac 上先输入 `bash`）。尚未在 Windows 上测试：

   ```bash
   IP=192.168.1.50         # replace with your panel's IP address
   DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
   mkdir "$DIR" && cd "$DIR" || exit 1
   adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
     || { echo "could not list partitions; stop"; exit 1; }
   # userdata holds /sdcard itself, so it cannot be copied this way
   tr -d '\r' < partitions.txt | grep -v '^userdata ' > inventory.txt
   [ -s inventory.txt ] || { echo "the partition list is empty; stop"; exit 1; }
   while read -r name dev extra; do
     case "$name" in ''|*[!A-Za-z0-9_.-]*) echo "bad partition name '$name'; stop"; exit 1 ;; esac
     case "$dev" in /dev/block/by-name/*|'') echo "$name did not resolve to a block device; stop"; exit 1 ;; esac
     case "$dev" in /dev/block/*) ;; *) echo "$name resolved to '$dev'; stop"; exit 1 ;; esac
     [ -z "$extra" ] || { echo "unexpected line for $name; stop"; exit 1; }
   done < inventory.txt || exit 1
   while read -r name dev; do
     echo "backing up $name ($dev)"
     size=$(adb -s "$IP:5555" shell "su 0 blockdev --getsize64 $dev" </dev/null) \
       || { echo "could not read the size of $name; stop"; exit 1; }
     size=$(printf '%s' "$size" | tr -d '\r\n')
     case "$size" in ''|*[!0-9]*) echo "could not read the size of $name; stop"; exit 1 ;; esac
     adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/$name.img && dd if=$dev of=/sdcard/$name.img bs=1M 2>/dev/null'" </dev/null \
       || { echo "reading $name failed; stop"; exit 1; }
     adb -s "$IP:5555" pull "/sdcard/$name.img" "./$name.img.part" </dev/null \
       || { rm -f "./$name.img.part"; echo "copying $name failed; the panel copy is kept; stop"; exit 1; }
     [ "$(wc -c < "./$name.img.part" | tr -d ' ')" = "$size" ] \
       || { rm -f "./$name.img.part"; echo "$name was not $size bytes; the panel copy is kept; stop"; exit 1; }
     mv "./$name.img.part" "./$name.img" || exit 1
     adb -s "$IP:5555" shell "rm /sdcard/$name.img" </dev/null \
       || echo "note: could not delete /sdcard/$name.img on the panel; $name.img here is complete"
   done < inventory.txt || exit 1
   echo "all $(wc -l < inventory.txt | tr -d ' ') partitions except userdata backed up and size-checked in $DIR"
   ```

5. 等待脚本输出以 `all` 开头的最后一行。如果没有这一行，备份就未完成。
6. 请妥善保存该文件夹。

如果脚本停止运行，请查看最后一条消息。复制失败后，面板的 `/sdcard` 中可能会留下一个 `.img` 文件。解决问题后，请将其删除。

<a id="stop-unwanted-updates"></a>

## 停止不需要的更新

暂停更新也会错过更新中的安全修复。请[权衡这些安全修复与可能失去的访问权限](/zh-hans/hardware/firmware/#firmware-updates-and-capabilities)。仅有备份不能证明可以降级或恢复访问权限。

要暂停 **WF1589T** 的更新，请先[安装 adb 并连接面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。然后禁用更新程序：

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

要重新启用更新程序，如果打开了新的终端窗口，请先重新设置 `IP`，然后运行：

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

**TPA10** 通过 `com.smartos.xinch.hardware` 和 `com.smartos.xinch.setting` 接收更新。这两个程序还负责面板的其他功能，包括实体按键。除非 adb 连接可靠且你已有[实体按键的替代方案](/zh-hans/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)，否则请保持两者启用。禁用它们可能导致你无法再访问面板。

如果 **NSPanel Pro 86P 或 120P** 运行的是 `4.0.12`，请在面板上选择**设置 → 关于 → 阻止固件更新**。

本站不提供暂停 NSPanel Pro Gen2 86、Smatek S9E 或 Shelly Wall Display 更新的步骤。

<a id="if-you-ever-need-to-restore"></a>

## 如果以后需要恢复

以下步骤仅适用于 TPA10 或 WF1589T。你需要一台笔记本电脑和一根 USB 数据线。

:::danger
恢复仍属于实验性操作，尚未有人在备用面板上验证过完整的恢复流程。如果条件允许，请先在备用面板上尝试。切勿写入 `uboot`、`trust`、引导程序或分区表，即使它们来自你自己的备份。
:::

1. 确认你有这块面板自身的完整备份。如果没有完整备份，但 Android 仍能启动，请先[制作备份](#back-up-now)。如果没有完整备份且 Android 无法启动，请停止。
2. 在笔记本电脑上[设置 rkdeveloptool](#setting-up-rkdeveloptool)。
3. 将面板切换至 Loader 模式：
   - **Android 能启动且网络 ADB 可用：** 运行以下命令。如果打开了新的终端窗口，请先将 `IP` 设为面板的地址。

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **TPA10 无法启动，或网络 ADB 不可用：** 将面板从墙上底板取下。按住**右下角实体按键**，同时**仅接入 USB-C 电源**，不要按针孔内的按键。如果 USB 端口供电不足，面板可能会进入 Maskrom 模式，屏幕一片漆黑。
   - **WF1589T 无法启动，或网络 ADB 不可用：** 请在此停止。本指南无法帮你将其切换至 Loader 模式。

4. 通过 USB 将面板连接到笔记本电脑，然后检查模式：

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   只有当输出仅列出这块面板，且模式为 `Loader` 时，才能继续。如果显示 `Maskrom`，请勿运行 `db`、`wl`、`wlx`、`gpt`、`ul` 或 `ef`。在该模式下写入需要引导程序文件，目前尚未找到并测试过适用于这些面板的文件。

5. 阅读你的面板对应的[说明](#per-panel-notes)。核对分区名，并确认镜像是这块面板自身对应分区的备份。

   以下示例在备份文件夹中运行，用于恢复 `boot`：

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   如果写入失败，请勿重启面板。务必使用 `wlx` 按分区名写入。请勿使用 `wl` 写入整盘，否则可能会将数据写到错误的位置。

<a id="reference"></a>

## 参考资料

<a id="setting-up-rkdeveloptool"></a>

### 设置 rkdeveloptool

1. 准备电脑：
   - **macOS：** 运行 `brew install automake autoconf pkgconf libusb`。
   - **Linux（Debian 或 Ubuntu）：** 运行 `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`。
   - **Windows：** 安装 [WSL2](https://learn.microsoft.com/windows/wsl/about) 和 [`usbipd-win`](https://github.com/dorssel/usbipd-win)。依次运行 `usbipd bind` 和 `usbipd attach --wsl`，将面板的 USB 连接转给 Linux。在 WSL2 中运行上面的 Linux 命令。
2. 编译工具：

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### 各面板说明

**Tuya TPA10**（rk3566、Android 11、7.28 GB eMMC `mmcblk2`）

- 通过**墙上底板**上电时按住**右下角实体按键**，即可进入 Android Recovery。
- 切勿擦除 `vendor_storage`。其中保存着 `tuya.uuid`、`tuya.key`、`tuya.fwkey` 和 `tuya.cmiit`。
- 切勿混用不同硬件修订版（如 M2E 和 M3）的 `boot`、`dtbo` 和 `vbmeta` 镜像。

**Electron WF1589T**（rk3576、Android 14、58.24 GB eMMC `mmcblk1`）

- 尚未找到 Maskrom 测试点。

**Smatek S9E**（rk3566、Android 11）

- 连接 USB 前，请先尝试 `adb connect <ip>:5555`。`S9_Android_1.0.2` 和 `S9_Android_1.1.0` 均在启动时启用网络 ADB。
- 在 `1.0.2` 上，中断启动 5 次即可进入恢复模式。`1.1.0` 已移除此功能。
- 在 `1.1.0` 上，请确保 `/data` 的可用空间超过 100 MB。如果可用空间低于 100 MB，且面板未能在 180 秒内完成启动，面板就会擦除 `/data`。
- 连接 USB 前请断开市电。
- 切勿擦除 `vendor_storage`、`security`、`trust` 或 `baseparameter`。`vendor_storage` 中保存着继电器状态。

**Shelly Wall Display V2**（X2i、X1i、XL、U1 和 D1，Android 11）

- Shelly 未发布完整恢复镜像。X2i 断电重启 5 次也不会进入恢复模式。
- 不要依赖在 Loader 模式下通过 USB 读取的 X2i 备份。前 32 MiB 之后读到的全是填充数据，且不会报错。
- 切勿写入其他面板的 `security` 或 `trust`。

**Sonoff NSPanel Pro 86P**（PX30）、**120P**（rk3326-S）和 **Gen2 86**（RK3326-S、Android 11）

请勿使用 `rkdeveloptool`。如果 86P 或 120P 仍能启动 Android，可使用 seaky 的 [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) 安装 Sonoff 官方更新。其文档未说明如何用它恢复备份，也未说明如何在 Gen2 86 上使用。

- **通过网络更新：** 对于已获取 root 权限的面板，请按照[刷写面板](/zh-hans/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440)中的步骤操作。该方法已在 120P 上测试至 `4.4.0` 版本。更新到更高版本前，请先在一块你能恢复的面板上试用。
- **使用与型号完全匹配的固件。** 一位机主的 120P 更新包在一块似乎是 86P 的面板上通过了验证，随后[更新被回滚](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048)。Seaky 警告，Sonoff 更新可能无法安装，或导致[另一种 T6E 变体](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643)无法启动。
- **切勿从 3.5.0 或更高版本降级到 3.0.0 以下。** Seaky [明确警告切勿这样做](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)。不要指望面板会拒绝旧版更新包。
- **切勿擦除** `STSN`、`keypart`、`smatek`、`security`、`trust`、`misc` 或 `vendor_storage`。这些分区保存着身份标识和校准数据。擦除 `vendor_storage` 会导致面板[停留在中文出厂二维码界面](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1)。
- **切勿将第一代 EFR32MG21 的 `.gbl` 文件刷入**第二代 EFR32MG24 无线芯片。
- **复制分区：** 先用 `dd` 将分区写入面板上的文件，再用 `adb pull` 取回。直接通过 `adb shell` 传输 `dd` 的输出会损坏镜像。
- **开发者模式和 root 权限是永久的**，恢复出厂设置后仍会保留。已注册到 eWeLink 且已获取 root 权限的面板还会[永久失去部分云端功能](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1)。
- **卡在二维码界面：** 通过 adb 安装一个启动器，连接 Wi-Fi。重新打开 eWeLink 面板应用，并[点击几次**激活**](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9)。
- **在 Sonoff 标志出现时断电 5 次，面板就会恢复出厂设置。** 面板会还原到恢复固件，通常是出厂时的版本。（roottool 问题 [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) 和 [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8)）
- **86 PW 反复进入恢复模式：** 一位机主通过 USB 先运行 `adb reboot sideload`，再运行 `adb sideload nspanel-pro-tools-2.1.0-release.apk`。该机主[报告说这样解决了面板卡住的问题](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356)。恢复模式是否实际安装了该应用尚不清楚。
- **更新验证失败：** 检查可用空间，并确认复制的文件正确且完整。如果文件无误仍无法通过验证，可能是[系统证书被删除或存储设备出现故障](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12)。
- **面板反复重启，背光先亮后灭，恢复模式无响应：** 存储设备很可能已损坏。这种情况[通常无法恢复](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8)。
- **重新刷写原始数据：** 在 Maskrom 模式下通过 USB 使用 RKDumper 和 Rockchip AndroidTool。PX30 需要更换 USB 驱动程序。（[roottool 问题 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2)、[tools 问题 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87)）
