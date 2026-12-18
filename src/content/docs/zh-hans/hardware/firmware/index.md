---
title: 固件
description: 按型号和版本浏览已编入索引的 Sonoff、Shelly 和 Meta Portal 固件构建版本，查看记录的可用性和存档链接。
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
sidebar:
  label: 概览
  order: 0
---

墙面板厂商几乎不公开固件信息。下载 URL 没有公开列表，可能在没有通知的情况下改变，并在新版发布后消失。发行说明也常常缺失。固件索引记录已发现的内容，方便定位和验证已知构建版本。已有存档的版本即使被厂商移除，也仍可从存档取回。

## 索引记录的内容

索引为每个固件对象记录型号、版本、下载 URL 和大小，并在有记录时提供可用性检查结果和 Wayback 存档快照。[按型号和版本浏览所有已编入索引的构建版本](/zh-hans/hardware/firmware/builds/)。[源数据文件](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index)结合了 Sonoff 和 Shelly 的目录数据，以及人工核对的 Meta Portal 软件包元数据。每日 URL 监测工具提供 Sonoff 和 Shelly 的可用性历史。

:::note
索引仅列出已找到的构建版本。缺少某条记录并不能确定厂商是否发布过该构建版本。
:::

## 按厂商浏览固件

:::danger[Shelly Wall Display：请停留在固件 2.8.5 或更早版本]
**在兼容性验证完成前，请勿将现代 Shelly Wall Display 型号（X2i、XL、X1i、U1 或 D1）升级至固件 2.8.6 或 2.8.7。** 在 WallDisplayV2 型号上，固件 2.8.6 移除了允许特定型号跳过设备所有者锁定的检查，并新增 `ACTION_PREFERRED_ACTIVITY_CHANGED` 监视机制，每当 Stargate 的主 Activity 运行或 HOME 应用发生变更，该机制都会无条件将 Shelly 的 Stargate 启动器重新设为持久首选 HOME 应用（第 1 代 `WallDisplay` 编译了一个无操作的 `DeviceAdminBridge` 存根，且省略了 `ShellyDeviceAdminReceiver` 和 `PreferredActivityReceiver`，因此不会强制执行此 HOME 锁定）。固件 2.8.6 还移除了 **Uninstall all updates**（卸载所有更新）选项。固件 2.8.7 保留了同样的锁定机制。请参阅[Shelly Wall Display 固件公告](/zh-hans/hardware/panels/shelly/#当前固件与兼容性)。
:::

- [Sonoff NSPanel Pro](/zh-hans/hardware/firmware/nspanel-pro/)页面介绍 CoolKit CDN 的 URL 规则、URL 的验证方法、更新路径，以及经实机验证的刷写流程。[86P 和 120P 的构建版本](/zh-hans/hardware/firmware/builds/)分开列出。
- [Shelly Wall Display 系列页面](/zh-hans/hardware/panels/shelly/#固件-ota-机制)介绍 Shelly Wall Display 的 OTA 通道、更新端点和文件格式。[构建版本索引](/zh-hans/hardware/firmware/builds/)将共享的 OTA 通道对应到各个已记录的型号。
- [Smatek S9E](/zh-hans/hardware/panels/smatek/s9e/#固件版本)页面介绍已分析的两个原厂固件镜像及其差异。
- [Meta Portal](/zh-hans/hardware/panels/meta/)：[构建版本索引](/zh-hans/hardware/firmware/builds/)列出人工核对的软件包元数据和厂商下载文件的存档链接。

更换任何面板的固件前，请先阅读[固件备份与恢复](/zh-hans/hardware/guides/firmware-backup-and-restore/)。

如果你想帮助 Panel Assistant 支持目前尚未覆盖的面板，请按[提交固件转储](/zh-hans/hardware/firmware/submit/)中的说明，通过 ADB 采集并分享经过隐私处理的只读转储。

<span id="firmware-updates-and-capabilities"></span>

## 固件更新与功能

Panel Assistant 在评估新的面板系列和厂商固件版本时，会同时考虑安全修复和对设备所有者有用的访问权限，包括可能的 [CVE-2026-43499 访问途径](https://panel-assistant.io/hardware/guides/root-access/#potential-routes-on-other-firmware)。索引中有下载记录并不表明该构建版本已经过评估。

如果确认某次更新会关闭 Panel Assistant 某项实用功能所依赖的访问途径，该型号的指南应列出访问途径仍然有效和受影响的确切构建版本、失去的功能、保留较旧版本的安全后果，以及可用的恢复途径。如果在该配置下保留功能的收益足以抵偿安全风险，就可以建议暂缓这一次更新。这不代表建议保留所有存在漏洞的固件或给面板降级。

做决定前，请根据指南核对你的确切型号和构建版本。上游 Linux 有修复不代表厂商已发布该修复。内核版本不变也不能证明缺少修复。在没有针对该构建版本的可靠验证证据时，应将功能能否保留和漏洞状态都视为未知。
