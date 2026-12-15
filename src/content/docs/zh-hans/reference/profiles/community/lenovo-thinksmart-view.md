---
title: Lenovo ThinkSmart View (LineageOS)
description: 社区配置文件的证据说明，涵盖一位贡献者重新刷入 LineageOS 15.1 (Android 8.1) 的 Lenovo ThinkSmart View。
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

:::caution
这是一个仅可通过导入使用的社区配置文件，依据是一位贡献者在 GitHub [#130](https://github.com/panel-assistant/android/issues/130) 中提供的诊断报告和有人在场的屏幕测试。它描述的是重新刷入 LineageOS 15.1 (Android 8.1) 的 Lenovo ThinkSmart View，而非运行 Lenovo 零售版固件的设备。本项目未捆绑提供、自动选择或验证此配置文件。
:::

报告中的面板是一台 Lenovo ThinkSmart View，其 Android 标识为 `lenovo starview` / `starfire`，运行具有 root 权限的社区 LineageOS 15.1 (Android 8.1) 镜像。授予**修改系统设置**权限后，Generic 配置文件可以调暗屏幕，但 Android 亮度为零时屏幕仍明显亮着，因为此固件未暴露任何 Linux 背光类设备。有人在场的测试确认，`KEYCODE_SLEEP` 会让 Android 完全进入休眠。

|                |                                                                                                                                                                                           |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 配置文件指纹   | 链接指向的 `0.3.0` 草稿匹配型号 `lenovo starview` 和设备 `starfire`；配置文件修订版 `0.4.0`（适用于面板应用 1.1.0+）还要求 `ro.lineage.device=starfire`，因此 Lenovo 原厂固件永远不会匹配 |
| SoC            | Qualcomm Snapdragon 624 / MSM8953，八个 Cortex-A53 核心（用户空间仅支持 32 位 `armeabi-v7a`）                                                                                             |
| Android        | LineageOS 15.1（Android 8.1，API 27），userdebug，SELinux 为 permissive 模式                                                                                                              |
| 报告中的固件   | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                   |
| 显示屏         | 1280×800，8.0 英寸（`ro.sf.lcd_density=260`），约 189 ppi                                                                                                                                 |
| RAM / 存储空间 | 报告中的面板为 1.8 GB / 7.8 GB                                                                                                                                                            |
| Root 权限      | 报告显示，应用可访问的 Android 风格 `su` 和 ha-paneld root 辅助程序均处于活动状态                                                                                                         |
| 传感器         | 导出的配置文件草稿中出现了 Android 环境光和接近传感器；Lenovo 也为此产品列出了这两种传感器                                                                                                |
| LED            | 没有受支持的面板 RGB LED。诊断报告中的 Linux LED 条目未被声明为面向用户的灯光                                                                                                             |
| 关闭屏幕       | `keyevent`；已证实 `KEYCODE_SLEEP` 能让 Android 真正进入休眠                                                                                                                              |

## 屏幕与唤醒行为

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) 配置文件将关闭屏幕的方式从 `brightness-zero` 改为 `keyevent`。这使 Home Assistant 的**屏幕**控件请求 Android 休眠，而不是将亮度调到固件仍然可见的最低值。 链接指向的 `0.3.0` 草稿匹配 `lenovo starview` / `starfire`，没有 LineageOS 属性检查条件；配置文件修订版 `0.4.0`（适用于面板应用 1.1.0+）增加 `ro.lineage.device=starfire`，因此 Lenovo 原厂固件永远不会匹配。

硬件测试确定了本地行为：触摸不会唤醒休眠中的面板，而任一实体音量按钮都可以。在使用此配置文件后，贡献者随后确认，Home Assistant 可以调暗面板、将屏幕完全关闭并再次唤醒（[#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)）。直接发送 `KEYCODE_WAKEUP` 命令未能唤醒此固件，但 ha-paneld 的 keyevent 唤醒路径并不只依赖该命令；它还会短暂获取无需特权的唤醒锁。

不得设置 PIN、图案或密码。keyevent 路径会拒绝让已设置锁屏凭据的面板进入休眠，改为调暗屏幕，因为唤醒后进入凭据输入界面可能使壁挂设备陷入无法继续操作的状态。

## 传感器与其他硬件

导出的设备草稿包含 Android 环境光和接近传感器的观测数据，Lenovo 的产品规格也列出了相同的传感器。因此，此配置文件声明使用普通 Android 传感器驱动程序，不包含任何设备专用阈值或校准。激活后，请确认这两个数值都会随实际变化而响应。

Lenovo 为 ThinkSmart View 的配置列出了摄像头和麦克风硬件，但这两条采集路径均未在此社区固件上得到证实。它们在此修订版中仍保持禁用。诊断报告中的 GPIO 和 Linux LED 名称也未作处理，因为尚未确定受支持的面向用户的 LED 控制路径。

## 首次激活

按照[社区目录流程](/zh-hans/reference/profiles/community/)导入 [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (链接指向的 `0.3.0` 草稿缺少 `ro.lineage.device=starfire` 检查条件，该条件在适用于面板应用 1.1.0+ 的配置文件修订版 `0.4.0` 中加入)，进行验证，并在有人位于面板前时激活。重启后：

1. 确认当前激活的配置文件为 `Unofficial Lenovo ThinkSmart View (LineageOS)`，且面板没有回退到 Generic。
2. 从 Home Assistant 关闭**屏幕**，并确认 Android 完全进入休眠。
3. 从 Home Assistant 打开**屏幕**，并确认直接返回仪表盘而不出现锁屏界面。如果失败，请使用实体音量按钮恢复。
4. 确认仅触摸不会唤醒面板，与原始硬件测试一致。
5. 检查环境光和接近传感器的数值是否会随物理变化而响应。
6. 请在面板现场仍有人时，按照社区目录流程测试恢复途径，再让配置文件无人值守运行。

贡献者的报告涵盖了在所报告固件上执行的步骤 2 和 3，这正是 `tested_firmware` 所记录的内容。
