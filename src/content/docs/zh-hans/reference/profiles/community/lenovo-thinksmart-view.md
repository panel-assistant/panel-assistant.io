---
title: Lenovo ThinkSmart View (LineageOS)
description: 为重新刷入 LineageOS 15.1（Android 8.1）的 Lenovo ThinkSmart View 设置社区配置文件。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

导入此社区配置文件后，Home Assistant 就能完全关闭屏幕并重新打开。仅将亮度调到零，屏幕仍会明显亮着。此配置文件仅适用于已运行 LineageOS 15.1（Android 8.1）的 ThinkSmart View，不适用于运行 Lenovo 零售版固件的设备。

本项目尚未验证此配置文件，面板应用也绝不会自动选择它。一位贡献者[提交了报告](https://github.com/panel-assistant/android/issues/130)，并[确认](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655) Home Assistant 可以调暗面板、完全关闭屏幕并唤醒面板。该贡献者使用的固件见[硬件详情](#hardware-details)。

<a id="first-activation"></a>

## 首次激活

请全程留在面板前。

1. 移除所有锁屏 PIN 码、图案或密码，以后也不要设置。只要设置了其中任何一项，关闭**屏幕**就只会调暗面板，因为面板唤醒后可能会卡在锁屏界面。
2. 如果使用面板应用 1.1.0-rc1 或更高版本，请下载 [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml)。如果使用面板应用 1.0，请下载[较早的 `0.3.0` 草稿](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml)，该草稿不会检查设备是否运行 LineageOS。
3. 按照[社区配置文件的操作步骤](/zh-hans/reference/profiles/community/#trying-a-community-profile-safely)导入、检查并激活该文件。
4. 重启后，确认当前激活的配置文件为 `Unofficial Lenovo ThinkSmart View (LineageOS)`，而非 Generic。只有面板应用获得[**修改系统设置**权限](/zh-hans/home-assistant/repairs/#panel-permissions)后，才能调暗屏幕。
5. 从 Home Assistant 关闭**屏幕**，并确认面板完全进入休眠。触摸屏幕应无法唤醒面板。
6. 打开**屏幕**，确认直接返回仪表盘而不出现锁屏界面。如果屏幕仍未亮起，请按任一音量按钮。
7. 检查环境光和接近传感器的数值是否会随实际情况变化。
8. 在让面板无人值守之前，先测试能否恢复到上一个配置文件。这是社区配置文件操作流程的最后一步。

<a id="which-firmware-matches"></a>

## 匹配哪些固件

链接中的配置文件适用于面板应用 1.1 或更高版本，只有在设置了 `ro.lineage.device=starfire` 时才会匹配 `lenovo starview` / `starfire`。Lenovo 原厂固件永远不会匹配。适用于面板应用 1.0 的早期 `0.3.0` 草稿没有这项检查。

要检查当前固件版本，请运行 `adb shell getprop ro.lineage.device`。输出必须为 `starfire`。

<a id="hardware-details"></a>

## 硬件详情

|                |                                                                                                                         |
| -------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Android 标识   | 型号 `lenovo starview`，设备 `starfire`                                                                                 |
| SoC            | Qualcomm Snapdragon 624 / MSM8953，八个 Cortex-A53 核心（用户空间仅支持 32 位 `armeabi-v7a`）                           |
| Android        | LineageOS 15.1（Android 8.1，API 27），userdebug，SELinux 为 permissive 模式                                            |
| 报告中的固件   | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                 |
| 显示屏         | 1280×800，8.0 英寸（`ro.sf.lcd_density=260`），约 189 ppi                                                               |
| RAM / 存储空间 | 报告中的面板为 1.8 GB / 7.8 GB                                                                                          |
| Root 权限      | 报告显示，应用可访问的 `su` 和 ha-paneld root 辅助程序均处于活动状态                                                    |
| 传感器         | 环境光和接近传感器，未针对设备进行校准或设置专用阈值，尚未确认能否响应实际变化                                          |
| LED            | 不支持任何 LED                                                                                                          |
| 关闭屏幕       | `keyevent`：`KEYCODE_SLEEP` 会让 Android 真正进入休眠。使用 `brightness-zero`（零亮度）时，屏幕仍会明显亮着             |
| 唤醒           | 可通过 Home Assistant 或任一音量按钮唤醒，触摸屏幕或单独发送 `KEYCODE_WAKEUP` 均无法唤醒                                |
| 摄像头和麦克风 | Lenovo 的产品规格中列出了这两项硬件，但此处尚未验证，配置文件也未包含它们。**摄像头**和**语音助手**设置（如有）默认关闭 |
