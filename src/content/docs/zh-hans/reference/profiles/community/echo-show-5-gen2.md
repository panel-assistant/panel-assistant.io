---
title: Echo Show 5 Gen 2（LineageOS 用户报告）
description: 一位用户在运行 LineageOS 18.1 的 2021 年款 Echo Show 5 上观察到了什么、哪些功能仍未经验证，以及用于 Home Assistant 时可考虑哪些面板。
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
一位贡献者报告称，ha-paneld 在其刷入社区版 LineageOS 18.1 的 2021 年款 Echo Show 5（第二代，`cronos`）上运行良好。Panel Assistant 尚未用实机确认。原厂 Fire OS 不受支持。如果您打算购买用于显示 Home Assistant 仪表盘的设备，建议选择其他面板。[贡献者报告](https://github.com/panel-assistant/android/issues/28)。
:::

<a id="配置文件范围"></a>
<a id="profile-scope"></a>
<a id="限制"></a>
<a id="limits"></a>
<a id="if-you-already-own-one"></a>

## 如果您已经有一台

报告涉及一台已运行 LineageOS 18.1（Android 11）的设备。2026 年 7 月的报告显示，ha-paneld 曾使用 Generic 配置文件运行，后来一份初步的内置配置文件也识别出了该设备。报告没有验证 Home Assistant 连接、仪表盘和触控表现、调暗、休眠与唤醒、环境光读数或当前的配置文件草稿。其他 Echo Show 型号和儿童版也尚未确认。[首次报告](https://github.com/panel-assistant/android/issues/28)、[后续诊断](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919)、[原始观察记录](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989)。

如果面板已运行 LineageOS 18.1，您可以按照[手动导入流程](/zh-hans/reference/profiles/community/)试用 [YAML 草稿](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml)。该草稿要求设备代号 `cronos` 和型号字符串 `Amzn Echo Show 5 (2nd Generation)` 同时匹配。它声明使用通过调整 Android 亮度关屏、Android 环境光感应和 Android 风格的 `su` 途径。重启后，请检查已激活的配置文件、Home Assistant 连接和所需的各项显示功能，再考虑无人值守使用。应用会在当前运行的固件上探测 root 访问。

报告中的背光节点和数值不足以确定受支持的亮度驱动，也不足以确定安全的硬件限值。

如果设备运行原厂 Fire OS，请继续将它用作 Echo，或为 Home Assistant 另选一块面板。项目没有受支持的从原厂 Fire OS 迁移到 LineageOS 的途径，社区 ROM 的维护和设备恢复也不在项目支持范围内。

<a id="amazons-platform"></a>

## Amazon 的平台

<a id="verified-facts"></a>

### 已核实的事实

Amazon 列明 2021 年款 Echo Show 5 的安全更新至少持续到 2029 年 12 月 31 日，并将该型号列为支持 Matter 智能家居控制的设备。如果打算在仪表盘上放置较多内容，也要考虑报告设备的 5.5 英寸屏幕和 1 GB 内存。[Amazon 安全更新列表](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ)、[Amazon Matter 兼容性列表](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support)、[设备报告](https://github.com/panel-assistant/android/issues/28)。

Amazon 出售 Echo Show 主屏幕上的赞助广告位。其帮助页面说明，用户可以关闭广告个性化，但赞助广告仍可能出现。[Amazon Ads 公告](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen)、[Amazon 广告设置](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8)。

<a id="community-views"></a>

### 社区观点

有些 Echo 用户反对在已经购买的设备上看到付费广告，认为这是在持续从设备上获利。有些爱好者认为，限制 Echo 硬件改作他用会将用户锁定在原有平台。[Echo 用户讨论](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/)、[爱好者讨论](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/)。

<a id="panel-assistants-view"></a>

### Panel Assistant 的看法

我们倾向于选择有明确文档、允许用户自行安装和运行软件的设备。我们认为，购买后单方面更改条款以及大量收集家庭数据都超出了合理范围。选择用于显示 Home Assistant 仪表盘的设备时，我们更看重有文档的安装途径，以及实际可用固件上已经确认的表现。

<a id="better-options-for-a-home-assistant-dashboard"></a>

## 更适合显示 Home Assistant 仪表盘的选项

请查阅[面板指南](/zh-hans/install/supported-panels/)，比较各型号背后的证据。购买前确认准确的型号和固件。Echo 是桌面显示设备；壁挂面板可能需要合适的安装底盒、市电接线和安装人员。比较时请把这些费用也算进去。

以下英国商品信息核对于 2026 年 11 月 22 日。状况良好的二手 2021 年款 Echo Show 5 含运费为 **£44.98**；**全新** Echo Show 5 Gen 3 为 **£69.99**，标准配送取决于邮编。Gen 3 的商品信息仅供比价，与 Gen 2 的兼容性无关。下表中两块有报价的新壁挂面板均比二手 Echo 贵。[二手 Gen 2 商品信息](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681)、[全新 Gen 3 商品信息](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html)。

| 面板                                                                                                                                           | 何时值得考虑                                                                                                                               | 核对的价格                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/zh-hans/hardware/panels/sonoff/nspanel-pro-86p/)                                                                     | 适合放少量控件的紧凑型壁挂面板。请确认固件是否允许调试，并考虑其屏幕较小。这是初代 86P。                                                   | **全新 £75**，报价包含标准配送。[SONOFF 店铺](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)     |
| [Shelly Wall Display X2i](/zh-hans/hardware/panels/shelly/wall-display-x2i/)                                                                   | 较大的壁挂面板，特定固件上的无 root 安装途径经过测试。请确认您将收到的固件版本是否允许首次启用调试。X2i 在 Shelly 系列中有自己的测试证据。 | **全新 £159.99**，含增值税，按商家条款可享英国境内免运费配送。[Shelly 商店](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/zh-hans/hardware/panels/tuya/tpa10/)                                                                                             | 适合较大仪表盘的 10.1 英寸壁挂面板。下单前请确认已 root 固件和 WebView 的要求。                                                            | 未核实到英国有现货且包含配送费的报价。                                                                                                        |
| [Sonoff NSPanel Pro 120P](/zh-hans/hardware/panels/sonoff/nspanel-pro-120p/) 和 [Electron WF1589T](/zh-hans/hardware/panels/electron/wf1589t/) | 这是项目另外测试过的两个型号。请在各自的硬件页面比较外形规格和对应固件的安装途径。                                                         | 无报价。                                                                                                                                      |
