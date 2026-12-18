---
title: 提交固件转储
description: 通过 ADB 采集经过隐私处理的只读 Android 固件转储，并以私密方式上传，帮助添加对新墙面板的支持。
---

如果你的 Android 墙面板尚未得到 Panel Assistant 的完整支持，或者它的传感器、继电器、按钮、LED 或亮度控制尚未映射，可以分享一份只读固件转储。这样我们无需拿到你的实体面板，就能添加硬件配置或驱动程序。

转储脚本以 Apache-2.0 许可证开源，以只读方式访问面板，排除个人存储和设备特有的分区。只有显式传入上传密钥或 URL，脚本才会上传。脚本存放在公开的 Android 仓库中，`https://panel-assistant.io/go/dump-firmware` 会直接跳转到 GitHub 上的脚本。运行前可在 GitHub 上逐行查看 [tools/dump-android-firmware.sh](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh)，也可先以本地模式运行，再自行检查 `.tar` 归档。

## 隐私与采集范围

脚本仅通过 ADB 读取面板信息，不会写入面板、安装软件、更改设置或重启设备。

### 采集的数据

- **诊断探测（`probe/`）**：采集内核、SoC、sysfs、`/dev`、输入、音频和存储拓扑信息，`pm list packages -s`（仅系统软件包）、`pm list features` 和 `cmd overlay list` 的输出，经隐私处理的 `getprop`、`/proc/cmdline` 和 `/proc/cpuinfo`，经筛选的 `/sys/firmware/devicetree/base`，以及 `sensorservice`、`display`、`audio`、`media.camera`、`power`、`battery`、`input` 和 `webviewupdate` 的原始 `dumpsys` 输出。原始 `dumpsys` 输出（尤其是 `dumpsys input` 和 `dumpsys display`）反映实时系统状态，可能含有当前获得焦点的应用包名或窗口名称。
- **固件目录树及分区（`fs/`、`raw_partitions/`）**：以只读方式采集严格许可列表中的系统固件目录树（`/system`、`/vendor`、`/product`、`/system_ext`、`/odm`、`/oem`，其中包含 HAL 库、框架文件和核心系统 APK）。如果面板已经提供 root 访问（`uid=0` 或 `su`），还会采集严格许可列表内的启动链分区（`boot`、`init_boot`、`vendor_boot`、`dtbo`、`dtb`、`vbmeta`、`vbmeta_system`、`vbmeta_vendor`、`recovery`、`lk`、`uboot`、`tee`、`tee1`、`trust` 及这些分区的 `_a` 槽位变体，另有 `resource` 和 `logo`。只有显式传入 `--include-super` 才会读取原始 `super` 分区）。没有 root 时，采集范围仅限标准 ADB `shell`（`uid=2000`）可读取的内容。脚本始终不会调用 `adb root`。

### 排除的存储及隐私处理

- **排除的存储和分区**：采集固件时仅会读取上述许可列表内的系统目录树和启动链分区（仅在传入 `--include-super` 时额外读取 `super`）。脚本不会从存储中读取 `/data`、`/sdcard`、`/storage`、`/cache`、用户应用 APK 和应用数据、账户、Wi-Fi 密码、Home Assistant 凭据，以及厂商的设备特有、DRM 或校准分区，例如 `userdata`、`idme`、`nvram`、`nvdata`、`modemst1`/`modemst2`、`efs`、`proinfo`、`persist`、`frp`、`sec1`、`seccfg`、`vendor_storage`、`misc` 和 `metadata`。如上文诊断探测所述，实时 `dumpsys` 文本仍可能包含当前获得焦点的应用或窗口名称。
- **隐去的标识符**：打包前，脚本会将 `getprop` 和 `/proc/cmdline` 中的序列号（`ro.serialno`、`dsn`、`usid`、`imei`、`meid`）、MAC 地址以及 IP、网关和 DNS 地址替换为占位符。`/proc/cpuinfo` 中的 `Serial` 值会替换成 `<REDACTED>`，这一行仍会保留。采集设备树时会跳过文件名匹配 `serial-number`、`bootargs`、`*serial*`/`*SERIAL*`、`*imei*`/`*IMEI*`、`*meid*`/`*MEID*`、`*dsn*`/`*DSN*`、`*mac*`/`*MAC*` 或 `*ethaddr*`/`*ETHADDR*` 的文件。
- **私有暂存和归档保留**：上传的归档会进入仅 Panel Assistant 开发者可以访问的私有暂存区，60 天后自动从暂存区删除。为维护你的面板的硬件支持，项目可能会将归档保留在私有固件档案库中。
- **默认不上传**：未传入 `--upload-key` 或 `--upload-url` 时，脚本只在你的电脑上写入本地 `.tar` 文件。

## 1. 获取提交密钥

要直接上传并避开文件共享服务的大小限制，请在 [Discord](https://panel-assistant.io/go/discord) 上私信 Panel Assistant 开发者，告知面板的品牌和型号。你会收到一枚临时提交密钥，例如 `PA-XXXX-XXXX`。

- 每枚密钥有效期为 **7 天**，最多允许 **5 次上传尝试**。连接中断时，可用同一枚密钥重试。
- 脚本会先生成本地 `.tar` 归档并计算哈希值，再请求上传 URL。ADB 连接失败不会消耗密钥的尝试次数。

## 2. 通过 ADB 连接面板

确认面板已启用 ADB 调试，并且 `adb devices` 能列出面板。可通过 USB 或网络 ADB 连接。若你以前未启用过调试，请参阅[准备面板](/zh-hans/install/prepare-a-panel/)。

## 3. 运行转储脚本

### Linux、macOS 和 Windows（Git Bash）

运行以下命令，将 `<KEY>` 换成你在 Discord 上收到的密钥。

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### 网速较慢时（`--lite`）

完整的固件转储大小视面板而定，约为 500 MiB 至 2 GiB。网速较慢时，可传入 `--lite`，采集大小约为 100–250 MiB 的子集，包含硬件探测、属性、`etc/`、`framework/`、HAL、WebView 和核心系统 APK。

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### 上传前在本地检查

若要先在自己的电脑上检查归档，请不要传入上传参数，并指定 `--split-mb 0`。这样脚本会写入单个 `.tar` 文件，不会将大型归档拆分。

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

外层 `.tar` 包含 `probe/*.txt` 和嵌套归档（`probe/devicetree.tar.gz`，以及 `fs/*.tar.gz` 或 `fs/*.tar.zst`），因此对外层归档运行 `tar -tf` 时，只会显示这些顶层路径。上传前，请先将归档解压到空目录，再查看 `probe/*.txt`（包括 `dumpsys_*.txt`）并列出嵌套归档内的文件。

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

确认内容后，上传这份 `.tar` 即可，无需再次转储面板，也无需 `adb`。

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

如果上次传输失败，同一个 `--retry-upload` 命令可以重新上传现有的本地归档，无需再次转储面板。每次重试都会占用密钥 5 次尝试中的一次。

## Windows 设置（Git Bash）

请不要直接在 Windows PowerShell 或命令提示符（`cmd.exe`）中运行 `curl ... | bash` 命令。Windows PowerShell 将 `curl` 设为 `Invoke-WebRequest` 的别名，并且不提供 `bash`。

1. 在 PowerShell 或终端窗口中安装 **Git for Windows**（包含 Git Bash 和 `curl`）及 **Android Platform-Tools**（`adb`）。

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. 从开始菜单打开 **Git Bash**。请勿打开 PowerShell 或 `cmd.exe`。
3. 确认 `adb devices` 可以列出你的面板，然后运行上面的 Linux、macOS 和 Git Bash 通用命令。

也可以使用适用于 Linux 的 Windows 子系统（WSL）。如果 WSL 内未安装 `adb`，脚本会自动改用 Windows 的 `adb.exe`。
