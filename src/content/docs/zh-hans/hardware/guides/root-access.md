---
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
title: 获取 adb 和 root 访问权限
description: 本文档涵盖的各款壁挂面板如何获取 adb 和 root 权限，以及面板应用在哪些功能上需要 root 权限。
sidebar:
  label: adb 和 root 访问权限
  order: 1
---

面板应用无需 root 即可安装和运行。root 权限让您能完全控制 Android，普通应用没有这项权限。如需使用[依赖 root 的附加功能](#what-root-is-for)，请先检查以下事项，再按照[您所用面板的页面](#routes-by-panel)中的说明操作。

<a id="before-you-change-anything"></a>

## 更改之前

:::caution
禁用厂商的主屏幕（启动器）、设置或其他任何应用之前，请确保 adb 能可靠工作。否则，您可能无法再访问面板。
:::

- **为您电脑的 adb 密钥授权**，最好通过网络连接 adb。
- **保留导航方式。** 如果面板没有按钮，请使用面板应用中的“返回”和“最近任务”导航操作。
- **修改固件前先备份。** Tuya TPA10 或 Electron WF1589T 获取 root 权限后，请[备份固件](/zh-hans/hardware/guides/firmware-backup-and-restore/)。如果使用的是 NSPanel Pro、Smatek S9E 或 Shelly，请改为阅读[各面板的注意事项](/zh-hans/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。
- **了解如何恢复。** 如果面板卡住，请按[解救卡住的面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/)中的说明操作。
- **如果面板设有 PIN，请在面板前操作。** 某些途径需要执行 `adb disable-verity`，这会重启面板。有人输入 PIN 后，面板上的应用才能启动。
- **安装[厂商更新](/zh-hans/hardware/firmware/#firmware-updates-and-capabilities)或[暂停更新](/zh-hans/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates)前，请先查看更新内容。** 更新可能会撤销对访问权限的更改，也能修复安全漏洞。

<a id="routes-by-panel"></a>

## 各款面板获取权限的方法

- **[Sonoff NSPanel Pro](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)**：adb 无需密码，`userdebug` 构建允许使用 `adb root`。进入开发者模式的方式随 eWeLink 固件而异。
- **[Tuya TPA10](/zh-hans/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**：adb 受密码保护。在已测试的 `2.6.8-beta.33` 版本上，通过 USB 使用面板自带的诊断应用，系统已具备 root 权限（`su`）。据设备用户反馈，`2.9.604`、`3.0.605` 和 `3.6.023` 均没有 `su`。
- **[Electron WF1589T](/zh-hans/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**：`userdebug` 构建允许使用 `adb root`。应用无需 root 即可控制 LED。
- **[Electron WF2489T (ZHICAI SMT1019)](/zh-hans/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**：零售设备的正式版固件没有 root 权限，供应商提供的 `userdebug` 版固件则有。
- **[SMT156](/zh-hans/hardware/panels/electron/smt156/)**：据报告，该设备上没有可供应用使用的 `su`。通过 USB 使用 `adb root`、厂商工程模式和持久解锁均尚未测试。
- **[Smatek S9E](/zh-hans/hardware/panels/smatek/s9e/)**：部分设备出厂时已解锁开发者模式。有用户报告固件 1.1.0 提供应用级 `su`，但访问权限因设备和固件而异。
- **[Shelly Wall Display X2i](/zh-hans/hardware/panels/shelly/wall-display-x2i/)**：在已测试的出厂固件 2.5.4 上，可以从“设置”应用解锁 USB 调试，但没有 root。完全关闭屏幕和控制继电器都无需 root。
- **[其他 Shelly Wall Display 型号](/zh-hans/hardware/panels/shelly/)**：尚未测试。旧版固件以 `userdebug` 为基础构建，如果能连接 adb，就有可能使用 `adb root`。

<a id="what-root-is-for"></a>

## root 的用途

仪表盘、标准传感器、亮度调节及受支持的导航功能都无需 root。根据面板型号，root 可提供以下附加功能：

- **控制 LED 和按钮背光，以及读取环境传感器数据**，适用于 Android 不允许普通应用访问这些硬件的情况。
- **完全关闭背光。** 没有 root 时，部分面板只能将亮度调至零。
- **从应用重启面板和更改 CPU 调速器。** 没有 root 时，这两项功能都无法使用。
- **将 Android 锁定在仪表盘界面**，这是“配置”中的一项设置。
- **控制继电器和 GPIO 线路**，适用于仅向 root 开放这些硬件的面板。

没有 root 时，部分控件可能仍会显示，但操作可能会失败。

<a id="potential-routes-on-other-firmware"></a>

## 其他固件上可能的权限获取方法

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) 是一个 Linux 内核漏洞，目前仅作为潜在的研究对象。Panel Assistant 不使用此漏洞。

仅凭内核版本无法判断此漏洞在您的固件上是否可利用。[Meta Portal 研究](/zh-hans/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)列出了已有报告的构建版本和相关限制。尚未证实此漏洞可用于 Shelly 面板或厂商已打补丁的构建。
