---
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
title: Meta Portal（第一代）和 Portal+（第一代）
description: 介绍 2018 年发布的 Facebook Portal 和 Portal+ 的硬件资料、两款机型的差异，以及目前已知的 Panel Assistant 运行情况。第一代 Portal 使用 Meta 的 Android 9 平台。
vendor: Meta
model: Portal（第一代）、Portal+（第一代）
soc: 未公开
android: '9'
screen: 10.1 英寸，1280 × 800；Portal+ 为 15.6 英寸，1920 × 1080
support: 未测试
root: 无 root，预计使用 Meta 的 ADB 开关即可
webview_ships_with: '本型号尚未确认'
webview_can_reach: '本型号尚未确认；原厂系统仅限 Meta 自有 WebView 的限制已在 Portal 10 英寸（第二代）上验证'
released: '2018'
sold_as_note: '10.1 英寸横屏，1280×800，配备两个全频扬声器'
covers:
  - name: 'Portal+（第一代）'
    note: '15.6 英寸屏幕，1920×1080，可在横屏和竖屏之间旋转，配备两个高音单元和一个 4 英寸低音单元'
evidence: [documented]
sidebar:
  label: Portal（第一代）
  order: 5
---

:::note
**未经测试。** 目前还没有在第一代 Portal 上运行过 Panel Assistant。据设备所有者报告，两款机型均将自己标识为 Meta 的 Android 9 平台 `aloha`，因此面板应用会为它们选用 Meta Portal 系列配置文件。<span lang="en">Nothing measured on the [Portal 10" (2nd gen)](/zh-hans/hardware/panels/meta/portal-10-gen2/) can be assumed here: it is a different, older platform.</span>
:::

Facebook 于 2018 年 10 月同时推出 Portal 和 Portal+，这是该公司首批用于视频通话的智能显示器。两款机型最先在美国销售，售价分别为 199 美元和 349 美元。它们的摄像头、麦克风、隐私控制和基于 Android 的 Meta 软件相同，屏幕与音响配置有所不同。卖家常把各代机型都简称为“Portal”，建议购买前核对发布年份和屏幕。

<a id="how-the-two-differ"></a>

## 两款机型的差异

|          | Portal（第一代）                             | Portal+（第一代）                                     |
| -------- | -------------------------------------------- | ----------------------------------------------------- |
| 屏幕     | 10.1 英寸，1280×800（720p），横屏            | 15.6 英寸，1920×1080（1080p），可在横屏与竖屏之间旋转 |
| 扬声器   | 两个全频单元，10 W                           | 两个高音单元和一个 4 英寸低音单元                     |
| 摄像头   | 1200 万像素，140° 视野，自动取景和变焦       | 相同                                                  |
| 麦克风   | 四个                                         | 相同                                                  |
| 隐私     | 可断开摄像头和麦克风的按钮，以及卡扣式镜头盖 | 相同                                                  |
| 无线连接 | Wi-Fi 和蓝牙                                 | 相同                                                  |
| Android  | 9                                            | 9                                                     |
| 处理器   | 未公开                                       | 未公开                                                |
| 首发价格 | $199                                         | $349                                                  |

<a id="what-this-means-for-a-panel"></a>

## 用作面板时的注意事项

- **ADB。** Meta 开发者文档在介绍 **Settings › Debug › ADB Enabled** 开关时，将第一代机型和后续机型一并列出。Panel Assistant 安装面板应用时需要此开关。在第二代设备上实测的步骤见[启用 ADB](/zh-hans/hardware/panels/meta/portal-10-gen2/#启用-adb)。
- **Android 9** 高于 Panel Assistant 要求的最低版本 Android 8.0。
- **传感器。** 据设备所有者报告，这两款机型有环境光传感器，但没有运动传感器，因此预计无法像第二代机型上的 Meta 软件那样在检测到运动时唤醒。
- **Portal+ 底座。** Portal+ 的屏幕可在固定底座上转动，设计为摆放在桌面或架子上，不适合壁挂。
- **Meta 账号、重启后的 ADB 状态和恢复出厂设置**均取决于共用的 Meta 软件。相关行为已在 10 英寸（第二代）上实测，预计也适用于这里的机型，但尚未验证。请参阅[购买前](/zh-hans/hardware/panels/meta/portal-10-gen2/#购买前)。

如果您拥有其中一款，最有用的[反馈信息](https://github.com/panel-assistant/android/issues)是面板应用诊断信息中报告的设备代号和 Android 版本。

<a id="firmware"></a>

## 两款机型的固件

社区研究报告称，两款第一代机型在平台为 `aloha`、固件为 `1041515800015050`、内核为 `4.4.153+` 时，均是 CVE-2026-43499 的已测试目标。可能的益处、限制和来源请参阅[该系列的安全与配置说明](/zh-hans/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)。Panel Assistant 尚未独立测试此漏洞利用。

每款机型都有固件目录，其中列有已编入索引的构建版本、Meta 原始下载地址及 Internet Archive 副本。

- [Portal（第一代）固件](/zh-hans/hardware/firmware/builds/meta-portal-10-gen1/)。
- [Portal+（第一代）固件](/zh-hans/hardware/firmware/builds/meta-portal-plus-gen1/)。

<a id="sources"></a>

## 资料来源

- [TechCrunch，2018 年 10 月](https://techcrunch.com/2018/10/08/facebook-portal/)。发布、售价、摄像头、麦克风、Portal+ 的旋转屏幕和低音单元、隐私按钮和镜头盖，以及基于 Android 的平台。
- [GearBrain 评测](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)。屏幕尺寸与分辨率、摄像头、扬声器和蓝牙。
- [Meta 开发者文档：为 Android 应用配置 Portal](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)。ADB 步骤以及各机型的 Android 版本。
