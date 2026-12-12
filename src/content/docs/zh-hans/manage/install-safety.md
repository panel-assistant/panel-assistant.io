---
title: 安装安全
description: Panel Assistant 更改面板前会检查什么，为什么中断的安装可以安全重试，以及更新前会备份哪些内容。
sourceCommit: 761d6a72fee28ab8639a6dca9fa60452d2cb5ff7
---

Panel Assistant 从 Home Assistant 安装和更新面板，其设计确保安装无论只运行一次，还是在中断后重新运行，都能得到相同结果。本页说明它会检查和保留哪些内容。

## 更改任何内容前先检查

两种安装程序都会在更改面板前检查面板。网络安装程序会检查面板上已有的内容，并要求你确认安装；已经运行面板应用的面板会直接接入，而非重新安装。USB 安装程序不会覆盖其他现有安装：如果已安装的恰好是所选构建，它会完成该构建的设置；如果已安装的是另一构建，它会将该构建重新连接到 Panel Assistant，而不安装更新。

发布版本来自你自己的 Home Assistant。Home Assistant 会先检查，再将其交给安装程序，因此任何未经 Home Assistant 验证的内容都不会到达面板。[通过 USB 安装](/zh-hans/install/install-over-usb/)和[添加面板](/zh-hans/install/installing-ha-paneld/)分别介绍这两种方式。

## 可以安全重试

安装中途停止后，可以重新运行。通过 USB 安装时，安装程序会在浏览器中保留进度，在执行其他操作之前先检查中断所在的步骤，再从该处继续，而不是从头开始。通过网络安装时，使用相同地址重新添加面板，会让 Home Assistant 在更改任何内容前再次检查面板；如果面板应用已经安装，Home Assistant 会将其连接，不会安装任何内容。

如果 Home Assistant 无法确定安装进行到了哪一步，它会停止，而不是猜测，并在消息中明确说明。[故障排查](/zh-hans/manage/troubleshooting/#网络安装中途停止)解释了各条消息以及接下来该怎么做。

<span id="backed-up-before-every-update"></span>
<span id="每次更新前先备份"></span>
<a id="backed-up-before-app-updates"></a>

## 更新应用前先备份

从 Home Assistant 更新面板应用之前，Panel Assistant 会验证面板设置的备份。Panel Assistant 1.0.3 为每台面板保留最多五份备份。Panel Assistant 1.1 根据备份的存放时间决定保留哪些备份，同时为每台面板另外保留最多五份最新的更新前快照。应用更新后，Panel Assistant 会检查面板是否恢复正常运行。

在进行没有把握的更改之前，请自行创建完整备份。每次移除应用或清除其数据之前也务必备份。在面板的网页界面中打开 **安装**，再在 **备份与恢复** 中选择 **下载备份**，并检查下载的备份文件不为空。输入密码会创建加密的 `.hpb` 文件。如果明确选择不加密的备份，就会得到一个 `.zip` 文件。备份包含设置、面板的持久状态和配置文件目录。如果 **包括 Home Assistant 配套应用登录**（1.1 显示为 **包含 Home Assistant 配套应用的登录状态**）选项可用且已勾选，也会包含该登录信息。两种格式都可能含有凭据，请妥善保管。已学习的实体目录、接近感应历史和环境光历史不会从备份恢复，面板会重新学习并积累这些数据。要恢复备份，请在 **安装** 的同一页面使用 **恢复**。

## Panel Assistant 不会改动什么

Panel Assistant 不会为面板重新刷机或获取 root 权限，也绝不会改动面板固件。在部分已 root 的面板上，固件级备份和恢复属于另一项手动操作，详见[固件备份与恢复](/zh-hans/hardware/guides/firmware-backup-and-restore/)。[更新与恢复](/zh-hans/manage/updates-and-recovery/)介绍了出问题时可以恢复哪些内容。
