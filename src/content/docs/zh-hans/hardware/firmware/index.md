---
title: 固件
description: 按型号和版本浏览已编入索引的 Sonoff、Shelly 和 Meta Portal 固件构建版本，查看记录的可用性和存档链接。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: 概览
  order: 0
---

[按型号和版本查找固件构建版本](/zh-hans/hardware/firmware/builds/)。如果厂商的链接已失效，可使用索引中记录的存档副本（如有）。更换任何面板的固件前，请先阅读[固件备份与恢复](/zh-hans/hardware/guides/firmware-backup-and-restore/)。

:::danger[Shelly Wall Display：请继续使用固件 2.8.5 或更早版本]
**暂时请勿将 X2i、XL、X1i、U1 或 D1 升级至固件 2.8.6 或 2.8.7。** 在这两个版本中，每当 Shelly 自带的主屏幕应用运行或默认主屏幕应用发生变化时，Shelly 自带的主屏幕都会取代你选择的主屏幕。由于 2.8.6 版移除了**卸载所有更新**选项，升级到这两个版本中的任何一个后，都无法通过 Shelly 的设置菜单撤销升级。

初代 Wall Display 和 X2（第 1 代，`WallDisplay`）没有这个主屏幕问题。请参阅 [Shelly 固件公告](/zh-hans/hardware/panels/shelly/#current-firmware-and-compatibility)。
:::

<a id="firmware-by-vendor"></a>

## 按厂商浏览固件

- **Sonoff NSPanel Pro：**[下载地址、更新路径和刷写步骤](/zh-hans/hardware/firmware/nspanel-pro/)。构建版本索引分别列出 86P 和 120P。
- **Shelly Wall Display：**[选择并安装构建版本](/zh-hans/hardware/panels/shelly/#firmware-ota-mechanism)。构建版本索引列出了每个已收录型号使用的更新文件。
- **Meta Portal：**[各型号的构建版本](/zh-hans/hardware/panels/meta/#firmware)，附厂商下载文件的存档链接。
- **Smatek S9E：**[我们分析过的两个原厂固件版本](/zh-hans/hardware/panels/smatek/s9e/#firmware-versions)。原下载链接已失效。

如果你的面板尚未收录，请[向我们提交一份固件副本](/zh-hans/hardware/firmware/submit/)，帮助我们添加支持。

索引仅列出已找到的构建版本，因此未列出的构建版本仍可能存在。列入索引并不代表我们已评估过该构建版本。

<a id="firmware-updates-and-capabilities"></a>

## 固件更新与功能

一次更新可能会修复安全漏洞，同时也会关闭 Panel Assistant 某些功能所需的访问途径。更新前，请在[对应的面板页面](/zh-hans/hardware/#panels)核对你的确切型号和构建版本。暂缓更新也意味着暂时无法获得其中的安全修复，请权衡这些修复与失去相关访问途径的影响。

建议暂缓某次更新，并不代表建议降级或保留所有旧版固件。

如果面板页面未涵盖你的构建版本，请将可能失去的访问途径和安全漏洞的修复情况都视为未知。[仅凭内核版本](/zh-hans/hardware/guides/root-access/#potential-routes-on-other-firmware)无法判断漏洞是否已修复。
