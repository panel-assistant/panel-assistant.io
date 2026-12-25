---
title: 提交固件转储
description: 通过 ADB 以只读方式采集 Android 固件转储，并以私密方式上传，帮助添加对新墙面板的支持。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

如果 Panel Assistant 不支持你的 Android 面板，请将面板固件发给我们。如果缺少对传感器、继电器、按钮、LED 或亮度控制的支持，也请提交固件。

脚本只读取面板上的数据，不会对面板做任何更改。它会跳过你的个人文件、密码和账户，并移除能识别的序列号和网络地址。部分序列号和地址可能会遗漏，报告中也可能出现面板上当前打开的应用名称。

为保险起见，请[先检查文件](#check-the-file-before-you-upload)。

只有 Panel Assistant 开发者能打开你上传的文件。上传存储区会在 60 天后自动删除文件，但开发者可能会私下保留一份副本。

<a id="1-get-a-submission-key"></a>

## 1. 获取提交密钥

在 [Discord](https://panel-assistant.io/go/discord) 上私信 Panel Assistant 开发者，告知面板的品牌和型号。默认情况下，你收到的密钥有效期为 **7 天**，最多允许 **5 次上传尝试**。

<a id="2-connect-your-panel-over-adb"></a>

## 2. 通过 ADB 连接面板

[启用 ADB 调试](/zh-hans/install/prepare-a-panel/)，然后[通过 USB 或网络连接面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。

**拆开面板或插入 USB 线之前，请先断开为面板供电的市电断路器。** 切勿同时连接市电和电脑 USB 接口。如果使用的是 Sonoff NSPanel Pro 120P，请通过网络连接，因为使用 USB 可能会清除面板上的应用和设置。

在 macOS 或 Linux 上，请先[安装 `adb`](/zh-hans/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。

在 Windows 上，请先在 PowerShell 中运行以下命令：

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

然后从开始菜单打开 **Git Bash**，在其中运行下文的所有命令。请勿使用 PowerShell 或命令提示符。第 3 步中的脚本也可以在适用于 Linux 的 Windows 子系统（WSL）中运行。

确认设备列表中有你的面板：

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. 运行脚本

将 `<KEY>` 换成你的密钥。脚本会在运行命令的文件夹中保存一个 `.tar` 文件，显示文件的完整路径，然后上传文件：

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

文件大小可能在 500 MiB 至 2 GiB 之间。网速较慢时，可以只发送约 100–250 MiB 的精简版数据：

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

如果上传失败，请[重新上传已保存的文件](#upload-a-saved-file)。

<a id="check-the-file-before-you-upload"></a>

## 上传前检查文件

请先完成第 2 步。以下命令会在你的电脑上保存一个 `.tar` 文件，不会上传任何内容：

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

将示例文件名换成你的文件名，然后解压文件：

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

查看 `probe` 中的 `.txt` 文件，里面是从面板读取的详细信息。`probe` 和 `fs` 中的归档包含面板的硬件描述和系统文件。检查完毕后，[上传已保存的文件](#upload-a-saved-file)。

如果面板已有 root 权限，[脚本](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh)还会复制启动分区。

<a id="upload-a-saved-file"></a>

## 上传已保存的文件

请使用你自己的文件名和密钥：

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

这会重新开始上传，无需再次从面板复制数据。你可以使用同一个密钥，每次重试都会消耗一次上传机会。
