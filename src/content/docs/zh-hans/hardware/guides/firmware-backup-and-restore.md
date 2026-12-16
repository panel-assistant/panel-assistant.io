---
title: 固件备份与恢复
description: 通过网络备份已获取 root 权限的 Rockchip 壁挂面板的每个分区，并使用 rkdeveloptool 在 Loader 模式下恢复分区。
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
sidebar:
  label: 固件备份与恢复
  order: 3
---

Tuya TPA10 和 Electron WF1589T 没有常见的 Android 音量键与电源键组合恢复方式。因此，以“按住音量减和电源键”开头的常规指南并不适用：这些面板使用的是 Rockchip 的 Loader 协议。如果面板出现黑屏、应用卡死或反复重启，请先尝试[恢复卡住的面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/)中的方法，再进行分区级操作。

分区备份只读取数据，但体积可能很大。备份通过网络进行，不切换模式，需要 root 权限，并将每个镜像临时存放在面板的共享存储中（[立即备份](#back-up-now)）。开始前，请确认面板的可用空间足以容纳最大的分区。恢复过程更复杂，需要 USB 数据线和笔记本电脑；在备用设备上证明能够完成一次端到端恢复之前，恢复仍属于实验性操作。

常规的 Loader 模式流程使用开源、跨平台的 `rkdeveloptool`。旧版厂商工具（`RKDevTool` 和 `AndroidTool`）是仅支持 Windows 的图形界面程序；`rkdeveloptool` 可运行于 Linux、macOS，或通过 WSL2 运行于 Windows。Sonoff NSPanel Pro 使用单独的型号专用工具，详见[各面板说明](#per-panel-notes)。

:::note
以下命令仅适用于[各面板说明](#per-panel-notes)中记录的、具有 root 权限的 TPA10 和 WF1589T 分区布局。请勿用于没有 root 权限的 ZHICAI SMT1019 或 ZX-SMT156、Shelly Wall Display，或硬件情况尚未查明的 Generic 配置。恢复步骤尚未经过变砖恢复测试；由于还没有经过验证的型号专用引导程序文件，本指南不提供 Maskrom 恢复说明。
:::

<a id="back-up-now"></a>

## 立即备份

通过网络直接读取正在运行的面板上的每个分区。这些命令不会写入分区，也不会改变启动模式。开始前，请通过已记录的 `su 0` 方式验证 root 权限，并确认能使用 [adb](https://developer.android.com/tools/adb) 连接面板地址的 TCP 5555 端口。固件或面板的 **保持 ADB 关闭**（<span lang="en">**Keep ADB off**</span>）设置可能使网络 ADB 处于禁用状态。满足这些前提后，备份无需 USB 连接。

```bash
IP=192.168.1.50         # replace with your panel's IP address
DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
mkdir "$DIR" && cd "$DIR" || exit 1
adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
  || { echo "could not list partitions; stop"; exit 1; }
tr -d '\r' < partitions.txt > inventory.txt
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
echo "all $(wc -l < inventory.txt | tr -d ' ') partitions backed up and size-checked in $DIR"
```

请妥善保存该文件夹。然后读取 eMMC 的前 8 MiB，作为额外的启动布局证据。这段原始闪存头部**不是** Rockchip MiniLoader 文件，绝不能传给 `rkdeveloptool db`：

```bash
DISK=/dev/block/mmcblk2   # mmcblk2 on TPA10; mmcblk1 on WF1589T
adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/idb_head.img && dd if=$DISK of=/sdcard/idb_head.img bs=1M count=8 2>/dev/null'" \
  && adb -s "$IP:5555" pull /sdcard/idb_head.img ./idb_head.img.part \
  && [ "$(wc -c < ./idb_head.img.part | tr -d ' ')" = 8388608 ] \
  && mv ./idb_head.img.part ./idb_head.img \
  || { rm -f ./idb_head.img.part; echo "eMMC head capture failed; the panel copy, if any, is kept"; false; } \
  && { adb -s "$IP:5555" shell "rm /sdcard/idb_head.img" \
       || echo "note: could not delete /sdcard/idb_head.img on the panel; idb_head.img here is complete"; }
```

:::note
**刚才保存了什么。** 所有已命名分区，每个分区都已与 `blockdev --getsize64` 报告的大小核对：引导程序（`uboot`、`trust`、`security`）、系统（`boot`、`recovery`、`super` 等）以及你的数据（`userdata`，可能非常大）。每次运行都会写入一个带日期的新文件夹，绝不修改之前的备份。脚本会拒绝不完整或无法解析到实际设备的分区列表，并在首次无法读取、复制或核对分区大小时停止；只有大小一致后，镜像才会获得最终文件名。失败分区的副本会保留在面板上，因此在处理完故障后，请将其从 `/sdcard` 删除。只有脚本输出最后一行时，备份才算完成。这些命令需要 TPA10 或 WF1589T 上已验证的 `su 0` 方式；仅凭 SoC 系列不能推断存在 root 权限。NSPanel Pro 使用[型号专用工具](#per-panel-notes)。
:::

<a id="stop-unwanted-updates"></a>

## 停止不需要的更新

请参考[固件安全与功能指南](/zh-hans/hardware/firmware/#firmware-updates-and-capabilities)，决定是否推迟厂商更新。仅有备份不能证明可以降级或恢复访问权限。如果你选择暂停 **WF1589T** 的自动更新，以下命令会禁用其更新程序；`pm enable` 可将其重新启用：

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
各面板的更新程序不同。**WF1589T** 使用 `com.elclcd.otaupdater`；**TPA10** 没有专用更新程序，因此要留意 Tuya 推送。详见[各面板说明](#per-panel-notes)。
:::

<a id="if-you-ever-need-to-restore"></a>

## 如果以后需要恢复

恢复会向面板写入数据，因此与备份不同，它需要**连接电脑的 USB 数据线**和 `rkdeveloptool` 程序。请将笔记本电脑带到面板旁边；可能需要将面板从墙上拆下才能接触 USB 端口。一次性准备步骤见[设置 rkdeveloptool](#setting-up-rkdeveloptool)。请检查面板型号、备份，以及 Android 是否仍能启动并提供可用的网络 ADB 连接。

1. **哪款面板？** NSPanel Pro 86P 或 120P 请使用[型号专用工具](#per-panel-notes)；这些型号不使用 `rkdeveloptool` 这条路径。TPA10 或 WF1589T 请继续。
2. **是否有经过验证的备份**，且每个文件的大小都与 `blockdev --getsize64` 核对过？如果没有，请停止并先制作备份。按照上面的只读备份步骤操作。
3. **Android 还能启动吗？** 如果能启动，且可以通过网络 ADB 连接，请使用下面支持的 Loader 模式路径：执行 `adb reboot loader`，用 `rkdeveloptool ld` 确认模式为 `Loader`，用 `wlx` 按分区名恢复，再用 `rd` 重启。
4. **如果 Android 无法启动**，请停止。TPA10 或 WF1589T 的硬件进入 Maskrom 方法尚未验证，因此本指南不提供进入步骤。已经处于 Maskrom 的设备会显示在 `rkdeveloptool ld` 中，但从 Maskrom 写入需要经过验证、与型号及内存匹配的 MiniLoader。这里记录的面板都还没有这样的文件。Maskrom 仅用于观察：运行 `ld` 确认模式，不要运行 `db`、`wl`、`wlx`、`gpt`、`ul` 或 `ef`。即便某个引导程序已在备用设备上验证，从 Maskrom 写入的流程仍不在本指南的记录范围内。

**Android 可以启动，且能通过网络 ADB 连接。** 通过该连接切换至 Loader 模式，然后通过 USB 写回分区。

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

除非 `ld` 恰好列出一台设备、该设备就是这块面板，且模式为 `Loader`，否则请在此停止。还要确认分区名，以及该镜像确实是这块面板自身对应分区的已验证备份。只有确认后，才可写入并重启：

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**面板无法启动。** 请在此停止。TPA10 或 WF1589T 的进入 Maskrom 方法尚未验证。如果面板已经处于 Maskrom，`rkdeveloptool ld` 会列出它，但从 Maskrom 写入首先需要一个有效且与型号及内存匹配的 MiniLoader，而这些面板的此类文件尚未找到，也未经过恢复测试：

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
备份时读取的原始 `idb_head.img` 不能替代 Rockchip MiniLoader。不要将其重命名为 `loader.bin`，也不要传给 `rkdeveloptool db`。在提取或获取引导程序、验证其真实性并在备用设备上证明可用之前，本指南只记录上面通过软件进入 Loader 模式的恢复路径。
:::

<a id="reference"></a>

## 参考资料

以下内容是背景和查阅资料；制作备份并不需要这些内容。

<a id="setting-up-rkdeveloptool"></a>

### 设置 rkdeveloptool

仅[恢复](#if-you-ever-need-to-restore)时需要。`rkdeveloptool` 是旧版 Windows 专用 Rockchip 工具的开源替代品。它通过 [libusb](https://libusb.info) 经 USB 与面板通信，因此可以运行在你现有的笔记本电脑上：

| 你的电脑          | 是否可用？                                                       | 方法                                                                                                                                                      |
| ----------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS             | 可以                                                             | `brew install automake autoconf libusb`，然后按下文编译                                                                                                   |
| Windows           | 可以，通过 [WSL2](https://learn.microsoft.com/windows/wsl/about) | 安装 [`usbipd-win`](https://github.com/dorssel/usbipd-win)，然后使用 `usbipd bind` 和 `usbipd attach --wsl` 将 USB 设备交给 Linux，并在 WSL2 中按下文编译 |
| Linux             | 可以，原生运行                                                   | 按下文编译；udev 规则 `99-rk-rockusb.rules` 授予 USB 访问权限                                                                                             |
| Windows，原生运行 | 仅旧版工具                                                       | 旧版 `RKDevTool.exe` 图形界面和专用驱动。请避免使用，改用 WSL2                                                                                            |

在所有平台上使用相同的命令编译：

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<a id="docker-on-a-linux-host"></a>

#### 在 Linux 主机上使用 Docker

在 Linux 主机上，可以从容器运行，无需自行编译：

```dockerfile
# Dockerfile
FROM debian:stable-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
      build-essential autoconf automake pkg-config libusb-1.0-0-dev git ca-certificates \
 && git clone https://github.com/rockchip-linux/rkdeveloptool /src \
 && cd /src && autoreconf -i && ./configure && make && cp rkdeveloptool /usr/local/bin/ \
 && apt-get purge -y build-essential git && apt-get autoremove -y && rm -rf /var/lib/apt/lists/* /src
ENTRYPOINT ["rkdeveloptool"]
```

```bash
docker build -t rkdeveloptool .
docker run --rm -it --privileged -v /dev/bus/usb:/dev/bus/usb rkdeveloptool ld
```

macOS 和 Windows 上的 Docker Desktop 运行在虚拟机中，无法访问 USB，因此容器方案仅适用于 Linux。

:::note
只要 TCP 5555 端口的网络 ADB 连接可用，就能在不连接 USB 的情况下备份有 root 权限的面板，并切换至 Loader 模式。`rkdeveloptool` 步骤需要 USB 连接，以及面板旁的笔记本电脑。
:::

<a id="rkdeveloptool-commands"></a>

### rkdeveloptool 命令

以下内容来自工具自带帮助；运行 `rkdeveloptool -h` 确认你的版本：

| 命令                               | 用途                                                                                          |
| ---------------------------------- | --------------------------------------------------------------------------------------------- |
| `ld`                               | 列出连接的设备，以及各设备处于 `Loader` 还是 `Maskrom` 模式                                   |
| `rfi` / `rid` / `rcb`              | 读取闪存信息、闪存 ID、容量                                                                   |
| `ppt`                              | 输出分区表（名称、起始 [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) 和大小） |
| `rl <BeginSec> <SectorLen> <File>` | 将一个 LBA 范围**读取**到文件（主机端备份）                                                   |
| `wl <BeginSec> <File>`             | 将文件写入原始 LBA 位置（高级操作）                                                           |
| `wlx <PartitionName> <File>`       | 将文件**写入**已命名分区（恢复，较安全的选择）                                                |
| `db <Loader>`                      | 将引导程序加载到 **Maskrom** 设备                                                             |
| `ul <Loader>`                      | 更新闪存中的引导程序                                                                          |
| `gpt <table>`                      | 写入 [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table) 分区表                         |
| `ef`                               | 擦除闪存                                                                                      |
| `rd [subcode]`                     | 复位（重启）设备                                                                              |

<a id="why-these-panels-need-special-steps"></a>

### 为什么这些面板需要特殊步骤

TPA10 和 WF1589T 使用 [Rockchip](https://en.wikipedia.org/wiki/Rockchip) SoC（rk3566 和 rk3576），从 [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC) 启动。并非每款受支持的面板都是如此。对于这两款型号，常见的 Android 建议不适用，原因如下：

- **没有按钮。** “按住音量减和电源键进入 [fastboot](https://en.wikipedia.org/wiki/Fastboot) 或恢复模式”的指南无法适用。
- **不是 fastboot。** Rockchip 使用自己的 USB 协议 _rockusb_，具有两种[刷写模式](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools)：
  - **Loader**：通过软件执行 `adb reboot loader` 进入，不需要按钮。常规恢复使用此模式。
  - **Maskrom**：芯片 ROM 中的救援模式，即使引导程序已被擦除仍能运行。此模式启动时尚未设置 RAM，因此访问分区前需要一个有效的型号专用 MiniLoader。原始 eMMC 头部并不是这种引导程序，本指南不提供从 Maskrom 写入的流程。

各模式的关系：

- **Android 正在运行。** 有 root 权限且网络 ADB 连接可用时，可以在不切换模式的情况下以只读方式备份分区。通过该连接执行 `adb reboot loader`，可将面板切换至 Loader 模式。
- **Loader 模式。** `rkdeveloptool ld` 报告 `Loader`。`wlx` 恢复一个已命名分区，`rkdeveloptool rd` 返回 Android。
- **Maskrom 模式。** 只能通过硬件进入：TPA10 的针孔只是候选位置，WF1589T 的测试点尚未找到。`ld` 只报告模式，不写入任何内容。每项写入操作（`db`、`wl`、`wlx`、`gpt`、`ul`、`ef`）都需要经过验证的型号专用 MiniLoader；由于尚未找到，因此这里没有记录相关操作。

**Loader 是本指南唯一提供恢复流程的模式。** 已记录的软件进入方式要求 Android 能启动，且网络 ADB 连接可用。请在面板仍在运行、你仍有访问权限时制作备份。Maskrom 恢复仍缺少经过验证的引导程序文件。

<a id="per-panel-notes"></a>

### 各面板说明

分区表读取自实际运行的设备。

**Tuya TPA10**（rk3566、Android 11、7.28 GB eMMC `mmcblk2`）。通过 `su 0` 获取 root。USB-C 端口。分区：`security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`。ADB 不可用时，将面板从墙上底板取下，按住**右下角实体按键**，**仅通过 USB-C 供电**，即可进入供 `rkdeveloptool` 使用的 Rockchip Loader 模式。如果 USB 端口供电不足，设备可能进入黑屏的 Maskrom 模式。请勿依赖内凹针孔。在通过**墙上底板**上电时按住**右下角实体按键**，即可进入 Android Recovery，再用 `adb reboot fastboot` 进入 fastboot。绝不能擦除 `vendor_storage`，其中保存 `tuya.uuid`、`tuya.key`、`tuya.fwkey` 和 `tuya.cmiit`。切勿跨 TPA10 硬件修订版（如 M2E 和 M3）刷入不匹配的 `boot`、`dtbo` 和 `vbmeta` 组合。

**Smatek S9E**（rk3566、Android 11）。`S9_Android_1.0.2` 和 `S9_Android_1.1.0` 均在启动时启用 TCP 5555 端口上的网络 ADB，请先试用 `adb connect <ip>:5555`，再考虑通过 USB 恢复。`1.0.2` 的 U-Boot 保留了由 `smatekrepair`/`user_reboot_count` 实现的连续中断 5 次启动后进入恢复的机制，**`1.1.0` 的 U-Boot 已移除 `smatekrepair`**。在 `1.1.0` 上，如果 `/data` 的可用空间一直低于 100 MB，且未能在 180 秒内完成启动，`/system/bin/storage_detection.sh` 会将 `--wipe_data` 写入 `/cache/recovery/command` 后重启进入恢复模式，请留足可用空间。连接 USB-OTG 前请断开市电，切勿擦除 `vendor_storage`（其中的 `ralaysave` 保存继电器状态）、`security`、`trust` 或 `baseparameter`。

**Shelly Wall Display V2**（`Jenna` X2i、`Cally` X1i、`Blake` XL、`Maverick`、`Dayna`；Rockchip PX30/RK3326-S/RK3566，Android 11）。Shelly 未发布官方完整 Rockchip 恢复镜像。X2i/V2 的 U-Boot 没有反复断电 5 次触发 `smatekrepair` 的恢复机制。**Loader 回读陷阱（32 MiB）：**通过 USB 在 Rockchip Loader 模式回读时，X2i（`Jenna`）对于从绝对 LBA `65536`（`32.0 MiB`）开始的所有扇区，都会悄悄返回填充字节 `0xCC`，却仍返回退出码 0。这会使从 LBA `51200` 开始的 `boot` 镜像只有前 7 MiB 有效，并破坏 `recovery`、`super`、`stback` 和 `userdata` 的转储。请始终检查魔数和结构，且切勿在设备之间交叉写入 `security` 或 `trust`。

**Electron WF1589T**（rk3576、Android 14、58.24 GB eMMC `mmcblk1`）。通过 `su 0` 获取 root。更新程序为 `com.elclcd.otaupdater`。Maskrom 测试点尚未找到。分区：`security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`。

**Sonoff NSPanel Pro 86P**（PX30）、**120P**（rk3326-S）和 **Gen2 86**（RK3326-S、Android 11）。请使用 seaky 已有的工具：[nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) 和包含固件恢复功能的 [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk)。请避免使用 `rkdeveloptool`。以下要点来自固件检查和 seaky 的问题讨论：

- **切勿擦除身份标识或校准分区：**请保留 `STSN`、`keypart`、`smatek`、`security`、`trust`、`misc` 及 Rockchip `vendor_storage`（`/dev/vendor_storage`）。`vendor_storage` 的槽位 **7** 存放许可证字符串（条目 4 和 5 为两个 MAC 地址），槽位 **8** 存放产品 ID（`SN-RKPX30-NSP-01`），槽位 **11** 存放第二代的继电器上电恢复状态，槽位 **15** 存放 `smatekrepair` 的 5 次启动计数器。擦除后面板会启动到中文出厂二维码界面。切勿通过 `adb shell dd` 的标准输出转储分区。PTY 将 `\n` 转换为 `\r\n` 会损坏镜像，请始终用 `dd` 写入文件，再用 `adb pull` 取回。切勿将第一代 EFR32MG21 的 `.gbl` 文件刷入第二代 EFR32MG24 无线芯片。［[roottool 问题 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1)］
- **使用 `uncrypt` 在墙上经局域网执行 OTA 更新：**由于 `/data` 未加密，已获取 root 的面板无需连接 USB，即可通过网络 ADB 安装原厂 OTA ZIP。执行 `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`，将 `--update_package=@/cache/recovery/block.map` 写入 `/cache/recovery/command`，再执行 `reboot recovery`。从 `3.x` 经 `4.0.12` 升至 `4.9.x` 可保留 `/data`、ADB 和 Panel Assistant。参阅 [NSPanel Pro 固件指南](/zh-hans/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440)。
- **无需重新刷写即可从二维码界面恢复：**通过 adb 侧载一个启动器，连接 Wi-Fi，重新打开 eWeLink 面板应用，并点击几次 **激活**（<span lang="en">**Activate**</span>）。许可证会在线重新配置，面板随后恢复。（[roottool 问题 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9)）
- **五次断电重启**（在 Sonoff 启动标志出现时断电，重复五次）会将面板恢复出厂设置，并使用其 _恢复分区_ 中的固件，通常是出厂时的版本。例如，2.3 的设备会恢复到 1.7，因为 OTA 更新不会写入恢复分区。（[roottool 问题 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) 和 [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8)）
- **不能降级**（Android OTA 的限制）。**开发者模式和 root 权限是永久的**，恢复出厂设置后仍会保留；已注册到 eWeLink 的 root 设备也会永久失去部分云端功能。（[roottool 问题 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1)）
- **eMMC 损坏的迹象：**背光先亮后灭、恢复模式无响应的启动循环，或刷写已知正常文件时验证失败。两者都指向 eMMC 故障（或系统证书被删除），通常无法恢复。（[roottool 问题 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) 和 [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12)）
- 原始重新刷写通过 USB 在 Maskrom 模式下使用 **RKDumper 和 Rockchip AndroidTool**；PX30 需要调整 USB 驱动。在恢复模式下，adb 将面板识别为 `product/model/device = px30_evb`，显示为 `rockchipplatform … recovery`。（[roottool 问题 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2)、[tools 问题 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87)）
- **NSPanel Pro 86 PW 的恢复循环。** 一位机主报告，面板似乎在自动更新后进入循环。面板通过 USB 在 `adb devices -l` 中显示为 `recovery` 时，该机主称先运行 `adb reboot sideload`，再运行 `adb sideload nspanel-pro-tools-2.1.0-release.apk`，解决了卡住的问题。恢复模式是否实际安装了 APK 尚不清楚。（[机主的恢复报告](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356)）
- **使用完全对应型号的固件。** 一位机主报告，120P 更新在其 NSPanel Pro 上通过了验证，但其设备似乎是 86P。恢复模式在安装期间回滚了该更新。Seaky 还警告，Sonoff 更新可能无法安装，或使另一种 T6E 变体无法启动。（[120P 更新回滚报告](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048)、[T6E 固件讨论](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643)）

<a id="safety-notes"></a>

### 安全说明

- 按分区**名称**（`wlx`）恢复，而不是使用原始扇区，以免手动填写偏移量时出错。写入前，请确认准确的分区名、镜像和面板型号。
- 避免原始整盘写入（在扇区 0 使用 `wl`）。这会遇到 rockusb 的 `0x2000` 扇区偏移特性；请坚持使用针对单个分区的 `wlx` 和 `rl`。
- 如果没有经过验证的备份、已验证真实性的型号专用 MiniLoader，以及已在备用设备上证明可行的恢复计划，请勿写入 `uboot`、`trust`、引导程序或分区表。
- 如果条件允许，请先在备用设备上演练恢复，再对安装在墙上的面板操作。

<a id="open-gaps"></a>

### 尚待解决的问题

希望有人帮助完成：

- 确认各面板的 **Maskrom 入口**：TPA10 的针孔是复位还是 Maskrom，以及 WF1589T 的测试点在哪里。
- 记录如何获取或提取各面板的**引导程序文件**，这是 Maskrom 救援的一项必要前提。
- 在备用设备上完成一次端到端**变砖与恢复测试**，以验证恢复步骤。
