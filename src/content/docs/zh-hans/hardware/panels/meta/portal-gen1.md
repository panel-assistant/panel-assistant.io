---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: Meta Portal（第一代）和 Portal+（第一代）
description: 介绍 2018 年发布、运行 Android 9 的 Facebook Portal 和 Portal+、两款机型的差异，以及如何试用 Panel Assistant。
vendor: Meta
model: Portal（第一代）、Portal+（第一代）
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10.1 英寸，1280 × 800；Portal+ 为 15.6 英寸，1920 × 1080
support: 未测试
root: 尚无获取 root 权限的记录；Meta 文档介绍了 ADB 开关，安装尚未测试
webview_ships_with: '本型号尚未确认'
webview_can_reach: '仅限厂商版本：固件仅接受 Meta 的 WebView。这一结论来自固件分析，尚未在实机上验证。Meta 为本型号提供的最新版本尚未确认'
released: '2018'
sold_as_note: '10.1 英寸横屏，1280×800，配备两个全频扬声器'
covers:
  - name: 'Portal+ (1st gen)'
    note: '15.6 英寸屏幕，1920×1080，可在横屏和竖屏之间旋转，配备两个高音单元和一个 4 英寸低音单元'
evidence: [documented]
sidebar:
  label: Portal（第一代）
  order: 5
---

**未经测试。** 目前还没有人在第一代（2018 年）Portal 或 Portal+ 上运行过 Panel Assistant。安装和硬件控制仍需测试。

<a id="if-you-want-to-try-one"></a>

## 如果您想试用其中一款

1. 购买前，请核对[发布年份和屏幕](/zh-hans/hardware/panels/meta/#models-and-support)。10 英寸（第二代）机型的屏幕尺寸相同，但标签上标有 **WD50JM**，并配有三档隐私滑动开关。
2. 阅读[购买前](/zh-hans/hardware/panels/meta/portal-10-gen2/#before-you-buy)中的 Meta 账号和重启后 ADB 的相关说明，以及[恢复出厂设置](/zh-hans/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset)的步骤。这些说明针对硬件不同的 10 英寸（第二代）机型，请在您的设备上逐项核实。
3. 要允许电脑安装应用，请打开 **设置 › 调试 › 启用 ADB**。Meta 文档为两款机型都列出了此开关。请按照已在第二代设备上验证的[启用 ADB 步骤](/zh-hans/hardware/panels/meta/portal-10-gen2/#enabling-adb)操作。
4. 尝试[通过 USB 安装](/zh-hans/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant)。此方法尚未在这两款机型上测试。
5. [提交硬件报告](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md)，附上面板应用诊断信息中的设备代号和 Android 版本。

<a id="how-the-two-differ"></a>

## 两款机型的差异

|          | Portal（第一代）                             | Portal+（第一代）                            |
| -------- | -------------------------------------------- | -------------------------------------------- |
| 屏幕     | 10.1 英寸，1280×800，横屏                    | 15.6 英寸，1920×1080，可在横屏与竖屏之间旋转 |
| 扬声器   | 两个全频单元，10 W                           | 两个高音单元和一个 4 英寸低音单元            |
| 摄像头   | 1200 万像素，140° 视野                       | 相同                                         |
| 麦克风   | 四个                                         | 相同                                         |
| 隐私     | 可断开摄像头和麦克风的按钮，以及卡扣式镜头盖 | 相同                                         |
| 无线连接 | Wi-Fi 和蓝牙                                 | 相同                                         |
| 处理器   | Qualcomm Snapdragon 835 (MSM8998)            | 相同                                         |

Portal+ 采用固定底座，适合摆放在桌面或架子上，不适合壁挂。

<a id="what-to-expect"></a>

## 使用须知

- **Android。** 两款机型均运行 Android 9，高于 Panel Assistant 要求的最低版本 8.0。
- **传感器。** 据设备所有者报告，两款机型有环境光传感器，但没有运动传感器，因此不要指望设备能感应动作自动唤醒。
- **配置文件。** Panel Assistant 1.1 为两款机型分别提供了配置文件，尚未在实机上验证。据设备所有者报告，两款机型的设备标识均为 `aloha`，因此面板应用还会检查硬件名称：

| Android 报告的信息               | 配置文件          |
| -------------------------------- | ----------------- |
| 硬件标识为 `ohana`               | Portal（第一代）  |
| 设备和硬件标识均为 `aloha`       | Portal+（第一代） |
| 第一代 Portal 不符合上述任一条件 | Meta Portal 系列  |

<a id="firmware"></a>

## 固件

各机型的构建版本和下载链接：

- [Portal（第一代）](/zh-hans/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+（第一代）](/zh-hans/hardware/firmware/builds/meta-portal-plus-gen1/)

据社区研究报告，研究人员已在运行固件 `1041515800015050` 的两款机型上测试了 CVE-2026-43499 漏洞利用方法。Panel Assistant 不需要也不使用此方法，且尚未对其进行测试。请参阅[构建版本、风险和来源](/zh-hans/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。

<a id="sources"></a>

## 资料来源

- [TechCrunch，2018 年 10 月](https://techcrunch.com/2018/10/08/facebook-portal/)
- [GearBrain 评测](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta：为 Android 应用配置 Portal](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
