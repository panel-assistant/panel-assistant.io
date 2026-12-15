---
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
title: 社区面板配置文件
description: 社区为应用未内置支持的面板提供的配置文件、安全导入方法，以及如何启用配置文件未声明的相机。
sidebar:
  label: 概览
  order: 0
---

这里列出社区提供、未内置于 ha-paneld 的配置文件。列入此处并不表示 ha-paneld 能在所述零售硬件的出厂状态下运行。每个配置文件可能描述某种特定刷机、固件修改或单个已报告安装环境，而非厂商原装软件。

社区配置文件不参与面板应用对内置配置文件的自动匹配。请下载单独的 YAML 文件，检查其来源、已测试固件和限制，然后按您所用版本的步骤操作。

保存之前，请确认检查或预览结果显示，至少一个完整匹配组中的每项条件都与面板不可变的设备事实一致。仅凭名称匹配并不足够。面板原生激活会严格核对设备标识并拒绝不安全的触摸屏独占，但不会事先检查每条实时特权途径。受控重启后，各功能驱动会在初始化或使用时探测其接口和权限；不可用的功能仍然不可用，启动健康检查决定候选配置保持激活还是回滚。切勿把检查、导入或激活成功视为所有已声明功能均可正常工作的证明。

## 安全试用社区配置文件

**已发布的 1.0 面板应用**

1. 打开 Home Assistant 中的面板设备页面，选择 **访问**，然后打开 **配置文件**。导出当前激活的修订版本，并创建最新的完整面板备份。如果直接连接，请使用面板报告的 HTTP 端口（默认端口下为 `http://<panel-ip>:8888/profiles`）。
2. 下载并检查 YAML。确认其具体固件和修改前提与您面前的面板一致。
3. 在 **配置文件** 页面使用 **导入**和 **验证 YAML**。如果身份匹配不完整、缺少所需的已编译驱动，或报告不安全的输入映射，请不要继续。验证无法证明实际硬件权限可用。
4. 使用 **保存修订版**保存未激活的本地修订版本。保存不会改变运行中的配置文件。
5. 按照[配置文件测试清单](/zh-hans/reference/profiles/testing/)操作。只有在有人能看到并触摸面板时，才能进行测试并使用 **激活**。激活与确切的配置文件 ID、修订版本和内容哈希绑定。
6. 重启后，检查实际功能结果，确认正在运行的修订版本、预期控件和 Home Assistant 实体。不可用的途径必须保持不可用，不能视为测试成功。在无人值守地依赖该配置文件之前，请试用 **回滚**。启动健康检查失败时，面板可以自动回到上次正常工作的修订版本。

在独立的 1.0 工作流程中，**使用自动匹配**让面板重新使用内置匹配结果或 Generic。

**Panel Assistant 1.1 开发版与兼容面板应用**

1. 创建最新的完整面板备份，并保留当前运行版本和候选版本的确切 YAML。在 Home Assistant 中打开 **所有面板**→ **配置文件**。在 **用于检查的面板**下选中目标面板，将检查过的 YAML 粘贴到编辑器中，再选择 **检查**。保存前同样要检查设备标识、兼容性和输入映射。
2. 选择 **保存配置**，在库中保存独立配置文件。若编辑的是共享配置文件，保存可能会更新已分配该配置文件的面板。
3. 确保有人在面板现场，再使用 **在 {panel} 上试用** 按钮（界面会显示测试面板名称）。应用恢复运行后，确认运行中的修订版本、功能和实体。
4. 在 **面板工具**下选择面板，再打开 **恢复**。中央分配或默认策略可以覆盖或阻止恢复操作。请在现场仍有人时确认恢复途径可用并进行测试，再考虑让配置文件无人值守运行。

## 在配置文件未声明相机的面板上启用相机

面板只要有相机，就会提供相机功能：可以是配置文件通过 `hardware.camera` 声明的相机，也可以是配置文件未说明、但 Android 枚举出的相机。因此，具备可用相机硬件的主板通常完全不需要配置文件条目，**设置** 中就会出现摄像头分组，无需任何人编辑 YAML。

仍有三种情况会使其不可用，此时 **设置** 中的摄像头卡片会说明具体原因，而不是直接消失：

- **配置文件抑制了它。** `hardware.camera: false` 是有意设置的第三种状态，不等同于省略该键：它表示枚举出的设备不是可用的房间相机，例如 HDMI 采集输入。删除该行或设为 `true`，即可提供相机。
- **Android 未枚举到相机。** 如果面板确实有相机，请在配置文件中声明 `hardware.camera: true`。声明优先于空的枚举结果，因此相机服务存在但枚举不可靠时，也可以这样修复。
- **枚举尚未返回。** 这并不说明硬件情况。请等待几秒后重新加载设置页面，无需编辑任何内容。

声明主板未提供的相机是安全的，不会造成损害。轻量运行时探测会读取 Android 的相机标识符列表以报告功能；已声明的相机仍会提供，而没有相机的主板会以归类的 `no_camera_id` 故障拒绝打开，操作提示会说明配置文件有误。不会影响面板稳定性。

这一标志伴随一项要求：除非面板能向房间中的人指示相机已开启，否则会拒绝使用相机；屏幕关闭时，这意味着需要屏幕以外的指示途径。如需在屏幕关闭时采集，请提供可用的 LED 指示途径。屏幕点亮时，屏幕上的指示器可以满足要求，无需 LED。设置 `hardware.camera_lens_offset_px`，让指示器位于镜头下方，而不是旁边。

该标志不会改变相机的其他行为：启用之前保持关闭，不会建议默认开启该开关，而且通过 Home Assistant 相机实体开启时，都需要在面板自身屏幕上批准。“设置”中的摄像头设置是单独的所有者配置途径。

## 目录

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) （以及 1.1.0+ 上适用于 `checkers`、`cronos`、`crown` 和 `rook` 的 `community-amazon-echo-show-lineageos18.yaml`）：适用于机主已安装 LineageOS 18.1 的 MT8163 Echo Show 5 / 8 和 Echo Spot 的草稿。不支持原厂 Fire OS。链接指向的 1.0 `cronos` 草稿使用 `brightness-zero` 关屏，早于 1.1.0 的 LineageOS 检查条件；1.1.0+ 中的两个草稿均要求 `ro.product.system.device` 加 LineageOS 构建标识（因此原厂 Fire OS 永远不会匹配），由于 MediaTek LED 类背光没有 `bl_power` 而改用 `KEYCODE_SLEEP` 关屏，并保持摄像头隐私遮挡开关只读。解锁、刷机和 ROM 维护均不在项目范围内。请参阅[配置文件的专属证据说明](/zh-hans/reference/profiles/community/echo-show-5-gen2/)。
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml)：适用于机主已在 Lenovo ThinkSmart View 上安装 LineageOS 15.1（Android 8.1）的草稿。链接指向的 `0.3.0` 草稿匹配 `lenovo starview` / `starfire`，由于亮度为零时屏幕仍明显亮着，选择通过 `KEYCODE_SLEEP` 使 Android 休眠；配置文件修订版 `0.4.0`（适用于面板应用 1.1.0+）增加了 `ro.lineage.device=starfire` 检查条件，因此 Lenovo 原厂固件永远不会匹配。草稿记录了触摸不能唤醒面板、音量键可以唤醒，以及贡献者确认 Home Assistant 能调暗、完全关闭并再次唤醒面板。请参阅[配置文件的专属证据说明](/zh-hans/reference/profiles/community/lenovo-thinksmart-view/)。
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml)：为一位贡献者使用 Portworld P76S01 主板的 5.5 英寸 Sunworld YC-SM55P 编写的草稿。配置文件记录了由固件佐证的 RK3576S 身份和保守的 Android 控制途径，但在实物测试之前保持可选传感器和相机硬件禁用。其通用 Rockchip 构建身份不足以安全地用于自动选择。参阅[此配置文件的证据说明](/zh-hans/reference/profiles/community/sunworld-yc-sm55p/)。

配置文件格式、信任边界和贡献要求请参阅[运行时配置文件指南](/zh-hans/reference/profiles/)、[格式参考](/zh-hans/reference/profiles/format/)、[测试清单](/zh-hans/reference/profiles/testing/)和[分享指南](/zh-hans/reference/profiles/sharing/)。
