---
title: 安装安全
description: 如何备份面板、更新前会备份哪些内容，以及安装中途停止时该怎么办。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## 更新应用前先备份

移除应用或清除其数据之前，务必创建完整备份。更新应用之前也请创建完整备份，因为自动备份可能会失败。

1. 在 Home Assistant 中，从 Panel Assistant 侧边栏选择面板。
2. 打开 **安装**，在 **备份与恢复** 下选择 **下载备份**。
3. 设置密码即可获取加密的 `.hpb` 文件。密码丢失后无法找回。未加密的备份是 `.zip` 文件。
4. 确认下载的文件不为空，并妥善保管。两种格式都可能含有凭据。

要恢复备份，请打开 **安装**，再选择 **恢复**。恢复结果会显示在同一张卡片中。

在 Panel Assistant 1.1 中，你还可以从侧边栏的 **所有面板 → 备份** 恢复自动备份。

备份包含设置、已保存的面板状态和配置文件目录。如果 **包含 Home Assistant Companion 登录信息** 选项可用且已勾选，备份也会包含该登录信息。恢复后，面板会重新学习实体目录，并重新积累接近感应和环境光的历史数据。

每次从 Home Assistant 更新应用前，Panel Assistant 都会尝试备份设置。如果备份失败：

- **Panel Assistant 1.0** 会停止更新。每台面板最多保留五份备份。
- **Panel Assistant 1.1** 会在面板持续忙碌时停止更新。在其他大多数情况下，即使没有新备份，它也会继续更新，并显示 **更新前备份失败** 通知。它会根据备份的存放时间决定保留哪些备份，同时为每台面板另外保留最多五份最新的更新前快照。

<a id="if-an-install-stops-part-way"></a>

## 如果安装中途停止

可以重新运行安装，但请先查看是否有提示消息。

- **通过网络安装：** 如果 Home Assistant 显示了消息，请[在故障排查中找到该消息](/zh-hans/manage/troubleshooting/#a-network-install-stopped-partway)，然后按说明操作。如果没有消息，请使用相同地址重新添加面板。Home Assistant 会在更改任何内容前检查面板。
- **通过 USB 安装：** 请按照安装程序显示的说明操作。如果已关闭安装程序，请在同一浏览器中从 Home Assistant 重新打开。安装程序会先检查中断的步骤，再继续安装。

<a id="if-the-panel-app-is-already-installed"></a>

## 如果已安装面板应用

- **通过网络安装：** Home Assistant 会连接面板，不会安装任何内容。
- **通过 USB 安装：** 如果面板上的版本与你选择的版本完全一致，安装程序会完成设置。如果是其他版本，安装程序会重新连接面板，不会[更新应用](/zh-hans/manage/updates-and-recovery/)。

<a id="what-panel-assistant-leaves-alone"></a>

## Panel Assistant 不会改动什么

安装时会将应用设为面板的主屏幕，并更改部分 Android 设置。开始前，请先了解[安装会更改哪些内容](/zh-hans/install/installing-ha-paneld/#on-the-panel)。

Panel Assistant 绝不会为面板获取 root 权限，也不会改动面板固件。在部分已 root 的面板上，你可以[自行备份固件](/zh-hans/hardware/guides/firmware-backup-and-restore/)。
