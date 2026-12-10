---
title: Meta Portal+（第二代）
description: Meta Portal+（第二代）的硬件规格。这款 2021 年推出的 14 英寸 Portal 运行 Panel Assistant 时的预期表现以第二代 10 英寸 Portal 的实测结果为依据。
vendor: Meta
model: Portal+ (2nd gen)
soc: 未公开
android: '10'
screen: 14 英寸，2160 × 1440
support: 未经测试
root: 无需 root 权限，预计开启 Meta 提供的 ADB 开关即可
webview_ships_with: '尚未确认此机型搭载的 WebView'
webview_can_reach: '此机型的情况尚未确认。原厂固件只允许使用 Meta 提供的 WebView，这一限制已在第二代 10 英寸 Portal 上得到验证。'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+（第二代）
  order: 3
---

<div lang="en">

:::note
**Untested.** No Portal+ (2nd gen) has been run with Panel Assistant yet, and the Android codename it reports has not been seen. The panel app gives it the Meta Portal family profile only if it reports `omni` or `aloha`; otherwise it runs on the Generic profile.
:::

The Portal+ (2nd gen) is the 2021 large-screen Portal: a 14 in landscape screen on a tilting stand, replacing the rotating 15.6 in [Portal+ (1st gen)](https://panel-assistant.io/hardware/panels/meta/portal-gen1/). Meta has not published its processor, but it runs the same Android 10 Portal software as the 10" (2nd gen), and the differences that matter for a panel are the larger, sharper screen and the camera.

</div>

|          | Portal+（第二代）                      | Portal 10 英寸（第二代，实测） |
| -------- | -------------------------------------- | ------------------------------ |
| 屏幕     | 14 英寸，2160×1440，横向，可调倾角支架 | 10.1 英寸，1280×800            |
| SoC      | 未公开                                 | Qualcomm QCS605                |
| 摄像头   | 12 MP，131° 视野                       | 13 MP 传感器                   |
| 隐私     | 摄像头和麦克风关闭按钮、内置摄像头遮盖 | 三档滑动开关                   |
| 网络     | 双频 Wi-Fi、Bluetooth 5.1              | Wi-Fi、Bluetooth LE            |
| Android  | 10                                     | 10                             |
| 发布年份 | 2021 年                                | 2019 年                        |

<div lang="en">

## Setup and use

Everything below was measured on the [Portal 10" (2nd gen)](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform. It has not been checked on this model. Read each section on that page:

- [Before you buy](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#before-you-buy): the Meta account that has to stay signed in, and ADB that does not survive a restart.
- [Enabling ADB](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#enabling-adb) and [installing Panel Assistant](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [What works](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#what-works) and [current limitations](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Updates](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#updates), [privacy](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#privacy) and the [factory reset](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

On first start the panel app picks the profile from what the Portal reports about itself; see [how the panel app recognises a Portal](https://panel-assistant.io/hardware/panels/meta/#how-to-tell-which-model-you-have). The device codename this model reports is the most useful thing an owner can [send in](https://github.com/panel-assistant/android/issues).

## Firmware

Community research reports Portal+ (2nd gen) on `cipher`, firmware `4051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

See the [Portal+ (2nd gen) firmware catalogue](https://panel-assistant.io/hardware/firmware/builds/meta-portal-plus-gen2/) for indexed builds, original Meta download URLs and Internet Archive copies.

## Sources

- [Reviewed hands-on review](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) and [Stuff review](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): screen, camera, privacy controls and radios.
- [Meta for Developers: Portal setup for Android apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android version and the ADB procedure.

</div>
