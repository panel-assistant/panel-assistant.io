---
title: Shelly Wall Display X2i
description: Shelly Wall Display X2i 的实机硬件资料：6.9 英寸 RK3326-S 面板，运行 Android 11，代号 Jenna。
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6.9 英寸，1440 × 720
support: 完整
root: '无需 root；设置需要 USB 调试，其解锁方式取决于固件'
webview_ships_with: '固件 2.5.4 随附 Chromium 131.0.6778.200'
webview_can_reach: 'Chromium 131——在 2.8.5 之前的实测固件上仅能使用厂商版本，没有更新的 Shelly 签名提供程序。2.8.5 增加了用户可选择的 WebView；这些提供程序尚未在此 X2i 上验证。Chromium 131 已不再获得 Chromium 上游安全修复'
released: '2025-12（估计）'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[请停留在固件 2.8.5 或更早版本]
**在兼容性验证完成前，请勿将 Shelly Wall Display X2i 升级至固件 2.8.6 或 2.8.7。** 固件 2.8.6 和 2.8.7 移除了允许特定型号跳过设备所有者锁定的检查，并新增 `ACTION_PREFERRED_ACTIVITY_CHANGED` 监视机制。每当 Stargate 的主 Activity 运行或 HOME 应用发生变更，该机制都会以设备所有者权限，无条件将 Shelly 的 Stargate 启动器重新设为持久首选 HOME 应用。固件 2.8.6 还移除了 **Uninstall all updates**（卸载所有更新）选项，因此升级后无法通过设置回退。请参阅[系列固件公告](/zh-hans/hardware/panels/shelly/#当前固件与兼容性)。
:::

:::note
**这是唯一经过实机检查的 Shelly Wall Display。** 早期测量来自一台零售设备，先后运行出厂固件 2.5.4 和 2.7.4。在 1.0 版本开发期间，又在 2.8.2、2.8.3、2.8.4 和 2.8.5 上检查了部分操作；[固件部分](#firmware-and-why-the-shipped-version-matters)说明了验证范围。规格表综合了这些测量和 Shelly 的产品资料。从 X2i 了解到的 Shelly 固件行为也用于支持 [X1i](/zh-hans/hardware/panels/shelly/wall-display-x1i/) 和 [XL](/zh-hans/hardware/panels/shelly/wall-display-xl/)，详见[系列页面](/zh-hans/hardware/panels/shelly/#x2i-对系列其他型号的意义)；本页的硬件细节仅属于 X2i。
:::

Wall Display X2i 的固件代号为 **Jenna**，配备 6.9 英寸 1440×720 屏幕，搭载 Rockchip RK3326（四核 Cortex-A35），运行 Android 11，架构为 arm64-v8a。Shelly 的规格标注 RK3326-S 型号；芯片本身只报告 RK3326 系列，与此一致。它与 X1i、XL、Maverick 和 Dayna 一样，使用新款 **WallDisplayV2** OTA 更新分支，并可访问内置 AppStore。

Panel Assistant 作为普通 Android 应用运行。**实测的安装设置和日常控制均无需 root**：安装、授予所需权限、传感器、亮度、接管主屏幕，以及完全关闭屏幕并重新唤醒。[2.8.2 开发检查](#firmware-and-why-the-shipped-version-matters)仅覆盖其中列出的操作。root 仍可提供少数特权功能，详见[此固件不具备的功能](#what-this-firmware-does-not-have)。因此，X2i 是本网站记录的 Shelly Wall Display 中限制最少的一款，也是唯一已确认安装路径的型号。

<a id="also-sold-as"></a>

## 其他名称

Shelly Wall Display X2i，固件代号 Jenna。

| 项目    | 详情                                                                                                                                                                                                                                   |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Shelly 规格为 RK3326-S；芯片报告 RK3326 系列，四核 Cortex-A35                                                                                                                                                                          |
| 屏幕    | **1440×720**，6.9 英寸，240 dpi                                                                                                                                                                                                        |
| Android | 11（API 30），arm64-v8a，`user` 构建                                                                                                                                                                                                   |
| WebView | 随附 Chromium **131.0.6778.200**，高于 Panel Assistant 的最低要求；2.8.5 之前仅有厂商版本，没有更新的 Shelly 签名提供程序；Shelly 在 2.8.5 中增加的可选 WebView 实现尚未在此 X2i 上验证。Chromium 131 已不再获得 Chromium 上游安全修复 |
| 传感器  | 接近和环境光，均为无需权限的普通 Android 传感器；**没有温度或湿度传感器**                                                                                                                                                              |
| 麦克风  | 内置；靠近面板时唤醒词和语音命令可用，远距离拾音较弱                                                                                                                                                                                   |
| 继电器  | 可更换底座：标准为 1 路输出，可选 2 路输出底座。已确认无需 root 即可开关；从面板应用 1.0.1 起可由 Panel Assistant 直接控制，详见[继电器](#relays)                                                                                      |
| Root    | 无需 root。设置使用 USB 调试；参阅与固件有关的[开发者模式解锁](#unlocking-developer-mode)                                                                                                                                              |
| 上市    | 约 2025 年 12 月（估计）；Shelly 约于 2025 年 12 月 22 日在欧洲低调推出 X2i（[Notebookcheck 2025 年 12 月上市报道](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html)）          |

<a id="unlocking-developer-mode"></a>

## 解锁开发者模式

以下隐藏解锁操作已在运行较早固件（包括 2.5.4）的 X2i 上确认。能否使用取决于固件：[一位运行 2.8.4 的用户报告](https://github.com/RapierXbox/ShellyElevate/issues/125)，在“关于设备”页面按顺序点击已无法打开开发者模式。这不能证明该功能已永久移除，也不能说明所有型号的行为。如果无法使用，请先向 Shelly 索取适用于您的具体型号和固件的受支持开发者模式操作步骤，再尝试安装。

在已确认的固件上，打开 <span lang="en">**Settings → General → About Device**</span>（设置 → 常规 → 关于设备），按以下顺序点击这两行右侧的**值**：

> <span lang="en">**FW Version:**, **Hardware Revision:**, **FW Version:**, **FW Version:**, **Hardware Revision:**, **FW Version:**, **Hardware Revision:**, **Hardware Revision:**</span>

![X2i 的“关于设备”页面。上方硬件信息卡列出序列号、设备 ID、数字设备 ID 和硬件修订版；截图中前三项已隐去。下方软件信息卡列出固件版本、固件日期、WebView 和 WebView 版本。在上方卡片的 Hardware Revision 行和下方卡片的 FW Version 行中，右侧的值用实线框标出，左侧的标签用虚线框标出。卡片下方有崩溃报告开关和检查更新按钮。](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**请点击实线框中的两个值。如果没有打开任何界面，请按相同的顺序点击虚线框中的两个标签。** 我们解锁过两台 X2i，一台只对点击值有反应，另一台只对点击标签有反应。两台设备的固件版本都是 2.5.4，我们尚不清楚原因。

点击卡片标题 <span lang="en">“Hardware Information”</span>（硬件信息）和 <span lang="en">“Software Information”</span>（软件信息）不会有任何反应。即使点击目标正确，也不保证您的固件提供此解锁方式。

几秒不操作后，屏幕会返回主页面，因此请保持稳定的点击节奏，不要在两次点击之间停下来检查。

在实测的较早固件上，设置中随后出现了开发者选项和 USB 调试。USB-A 转 USB-C 数据线让面板连接到 adb，**屏幕上没有需要确认的授权提示**。这些观察不能证明较新固件也有相同的设置行为。

目前尚无已知方法可在不使用电脑的情况下开启 X2i 的网络 ADB。因此，USB 调试可用后，请通过 USB 使用[浏览器安装程序](/zh-hans/install/install-over-usb/)安装。

:::caution
USB-C 转 USB-C 数据线**无法为面板供电，也无法使其被识别**。该 USB 接口按旧式主机供电方式接线，因此 USB-C 电源不会启用供电。请按 Shelly 自己的文档使用 USB-A 转 USB-C 数据线。

**数据线类型并不是全部问题，也最容易让人白费半天。** 能正常给面板供电的数据线未必能传输数据，而两种情况下屏幕都会亮。实测时换了五条线才成功。详见系列页面的[将面板连接到电脑](/zh-hans/hardware/panels/shelly/#将面板连接到电脑)。

还请注意，**面板通过 USB 供电时继电器端子不工作**。只有通过电源底座接上市电，才能检查继电器行为。
:::

<a id="installing-panel-assistant"></a>

## 安装 Panel Assistant

[浏览器安装程序](/zh-hans/install/install-over-usb/)已在一台出厂状态的设备上通过 USB 完成安装，无需 root：它安装了应用并授予所有所需权限，包括无障碍、修改设置和悬浮窗权限。随后，Panel Assistant 1.0 会继续完成 X2i 的设置：

- **授予完全关闭屏幕所需的额外权限。** Shelly 固件会在面板有电时保持屏幕开启，应用需要权限才能在关闭屏幕时解除这一限制，并在之后恢复。Panel Assistant 会在设置时及每次更新后授予该权限。
- **设置适合此屏幕的显示大小和文字大小**，使仪表盘和面板自身页面从首次启动起就有合适的缩放比例。
- **关闭 Shelly 的角落悬浮控件**，即固件原本绘制在所有应用上方的小型 Shelly 控件，让仪表盘保持整洁。在导航栏显示、启动器设为 <span lang="en">**Auto**</span>（自动）时，打开 <span lang="en">**Launcher**</span>（启动器）；如果应用抽屉中出现 Shelly 应用，请选择它，实测 X2i 上就是如此。
- **引导您设置接近感应。** 在面板前做几次手势，让面板学会“靠近”和“无人遮挡”的状态，之后便能挥手唤醒屏幕。

开始前还需了解两点：

- **安装期间在面板上连接 Wi-Fi。** 刚拆箱的新面板尚未连网。安装完应用后，USB 安装程序会通过数据线在 X2i 上打开 Wi-Fi 设置并等待您在面板上连接，随后在同一浏览器标签页中直接继续设置。如果跳过这一步，稍后可以通过面板屏幕上的**网络设置**加入 Wi-Fi。
- **设置会尝试将 Panel Assistant 设为主屏幕应用，并检查结果。** 如仍有应用选择提示，请按提示操作。设置为主屏幕应用无需 root，之后可稳定保持；Shelly 的返回主屏幕看门狗不会将其夺回。

<a id="screen-off-and-waking"></a>

## 关闭屏幕与唤醒

从 Panel Assistant **1.0** 起，面板应用通过 Shelly 的本地 Stargate API 完全关闭 X2i 背光，无需 root，同时 Android 保持唤醒。首次唤醒手势会被消耗，不会同时操作下方的仪表盘。更早版本只能调暗屏幕。

**如果开启 Shelly 密码保护**，其屏幕 API 需要 Digest 身份验证。如果本地 API 无法关闭屏幕，面板应用会先尝试 Android 屏幕超时，再尝试可用的设备管理员锁屏。如果两者都不起作用，可以改为调暗屏幕。Android 休眠后，Home Assistant 可以请求开启屏幕。在[固件检查](#firmware-and-why-the-shipped-version-matters)中，移除 Shelly 密码保护后屏幕恢复了显示。

唤醒方式包括：

- **触摸。** 单次触摸即可唤醒面板，无需双击。
- **挥手或靠近。** Panel Assistant 监测接近传感器，在有人靠近时唤醒面板；需要先通过设置校准接近感应。
- **Home Assistant。** 手动或通过自动化开启面板屏幕。

接近感应校准后，还可在有人停留附近时让面板保持唤醒。这些能力由较早的测量确认；[2.8.2 开发检查](#firmware-and-why-the-shipped-version-matters)覆盖的是注入式唤醒和 Home Assistant 恢复，实际触摸及接近感应检查仍未完成。X2i 没有唤醒后还需操作的实体按键或锁屏。

<a id="sensors"></a>

## 传感器

接近和环境光都通过标准 Android 传感器 API 提供，无需权限。Panel Assistant 报告它通过 Sensortek 原始数据路径读取接近数据，而非 Android 传感器；诊断中该路径名为 `driver_raw16`，并报告连续范围信号，而非仅有近、远两个状态。无论使用哪条路径，都作为普通应用读取，不涉及特权。接近传感器被注册为唤醒传感器，屏幕完全关闭后仍继续报告，因此可通过挥手唤醒。这两个传感器都是 Sensortek STK3A5x 器件，位于同一 I²C 地址。

X2i **没有实体按键**。XL 的 F1–F4 前面板按键映射不适用于此型号。

X2i **没有温度或湿度传感器**，因此面板本身不能提供室内温湿度读数。

<a id="relays"></a>

## 继电器

X2i 电源底座提供 `/sys/class/strelay/relay1` 和 `relay2`，权限为所有用户可读写。在实测设备上，无特权写入确实让继电器触点发出了开关声。**从面板应用 1.0.1 起，可由 Panel Assistant 直接控制继电器**：所选配置文件声明此路径，且正在运行的应用可读写它时，应用便可作为普通应用使用这些文件。这不能证明每个 Shelly 型号都支持继电器控制。

此实测路径有两个条件：

- USB 供电时继电器不工作，需要通过电源底座接上市电。
- 实测固件采用 permissive 模式。如果固件更新启用了禁止访问的强制策略，即使文件权限看似不变，也可能阻止应用访问。

当面板配置文件和运行中的固件支持时，Home Assistant 中会显示继电器控制。

<a id="what-this-firmware-does-not-have"></a>

## 此固件不具备的功能

- **完全没有最近任务。** 固件忽略最近任务按键，Android 无障碍的最近任务操作也不起作用；已分别在普通应用和设置置于前台时测试。原因位于这两层之下：系统日志显示最近任务目录不存在，所以没有可用的任务切换路径。Panel Assistant 在此面板上提供返回和主屏幕，不提供最近任务控制。
- **没有摄像头。** 固件声明了没有实际硬件的摄像头功能，Android 也没有枚举出摄像头。配置文件同样未声明摄像头，因此 Panel Assistant 正确地不提供摄像头功能。
- **没有 root。** 原厂 shell 中没有 `su`，也没有受支持的提权为 root 的方式。设置面板和日常使用不需要 root，Panel Assistant 也可在无需 root 的情况下安装和更新应用。从面板应用重启仍需要 root。在实测固件上，可通过导航栏打开 Shelly 界面，详见[安装 Panel Assistant](#installing-panel-assistant)。Android 11 及以上版本还可通过已启用的无障碍服务，在无需 root 的情况下截图和点击。远程点击仍受安全设置约束。板载继电器已在上文说明。

<a id="firmware-and-why-the-shipped-version-matters"></a>

## 固件，以及出厂版本为何重要

实测设备出厂时为 **2.5.4**，后来先后升级到 **2.7.4**、**2.8.2** 和 **2.8.3**；以下检查来自这些版本。之后又检查了 2.8.4 和 2.8.5，记录在[系列页面](/zh-hans/hardware/panels/shelly/#影响第三方应用的固件版本)。观察到的 2.7.4 更新改变了设备所有权，但没有中断 Panel Assistant：

- 2.5.4 上**完全没有设备所有者，也没有设备管理员**。
- **2.7.4 将 Shelly 启动器设为设备所有者。** 在实测设备上，这没有削弱 Panel Assistant：它仍为主屏幕、持续运行，并在 Home Assistant 中保持在线；设备所有者没有对其他应用施加限制。从 2.7.4 起，Shelly 启动器为受保护的软件包，不能禁用；出厂 2.5.4 的行为不同，因此请勿依赖旧行为。
- **2.8.3 保留同一个设备所有者，仍没有限制。** 其所有权文件与 2.7.4 相同；Shelly 启动器不会阻止安装其他应用、使用 adb 或运行无障碍服务。**2026-10-15**，通过 Home Assistant 网络路径，在 2.8.3 上完成了一次 Panel Assistant 1.0 预览构建的全新安装，随后面板显示了 Home Assistant 仪表盘。
- **2.8.5 安全软件包**与标准 2.8.5 更新是不同的下载项，它在实测 X2i 上开启了 adb 密钥授权：adb 随后要求在屏幕上接受密钥。这不能代表标准软件包、旧固件或其他型号。

截至 **2026-10-12** 的检查，两条固件分支都提供**稳定版 2.8.3**，构建 `20261012-141904/2.8.3-48174502c`，没有测试版。**2026-10-13**，在运行 **2.8.3**、构建 `20261012-141904/2.8.3-48174502c` 的一台 X2i 上，使用 Panel Assistant **1.0** 开发期间的签名构建进行了检查。厂商固件更新保留了应用设置、主屏幕选择和 Home Assistant 连接。以下实测操作也在 2.8.2、构建 `20261008-101206/2.8.2-7bb488885` 上检查过：

- **恢复设置：** 恢复了 84 项受支持的设置；启动提示音抑制和网络 ADB 明确不可用，已跳过。没有报告恢复失败或回滚失败。厂商更新后，在 2.8.3 上也检查了一次实际恢复。
- **通过 Panel Assistant 更新，仅限 2.8.2：** 通过 Home Assistant 完成普通的原位更新，并确认了 Android 的安装提示。应用保留了设置，仍为主屏幕，Home Assistant 随后报告其状态正常。无需重启、重置或卸载。此路径尚未在 2.8.3 上完成验证。
- **启动和重启后的亮度：** 请求的亮度在启动和重启后保留。在 API 关闭屏幕及注入唤醒后，5 秒和 30 秒时亮度保持不变；亮度命令重叠时，最新命令生效。首个注入的手势被消耗，没有打开下方的仪表盘菜单。
- **屏幕控制：** 禁用 Shelly 身份验证时，API 关闭屏幕可用。开启密码保护后，Android 休眠提供了回退；移除密码保护后，Home Assistant 开启屏幕使面板恢复。在该测试中，注入的点击没有唤醒休眠面板；开启密码保护时的实际触摸唤醒仍未验证。

这些测试仅覆盖所列操作；屏幕控制修复已随 1.0 发布。它们不能证明与任一固件完全兼容。实际手指触摸，以及成对的远近接近感应和环境光测量仍待验证。接近感应驱动运行正常，但仍需校准。更新后报告问题时，请提供固件版本。

在 **2.8.0** 至 **2.8.5** 中，新型号提供 <span lang="en">**Uninstall all updates**</span>（卸载所有更新），可回到厂商应用的出厂版本。**固件 2.8.6 移除了此选项**，并在所有 WallDisplayV2 型号（`X2i`、`X1i`、`U1`、`D1` 和 `XL`）上加入设备所有者对 HOME 的无条件锁定，2.8.7 沿用这一机制。第一代 `WallDisplay` 使用空实现的 `DeviceAdminBridge` 存根。在 2.8.6 及更高版本完成兼容性验证前，请将 X2i 保留在 **2.8.5 或更早版本**。此设备出厂固件为 2.5.4，早于 2.6.2，因此 Shelly 表示该操作还会恢复出厂默认值。请先分别备份 Panel Assistant 和 Shelly 的设置，两份备份均不是完整的 Android 恢复镜像。该操作是否会保留 Panel Assistant 尚未验证。具体限制见[系列恢复说明](/zh-hans/hardware/panels/shelly/#恢复出厂时的版本)。

OTA 端点和固件版本历史见 [Wall Display 系列页面](/zh-hans/hardware/panels/shelly/)，更新分支为 `WallDisplayV2`。

<a id="lower-level-access"></a>

## 底层访问

以下内容用于补充说明，Panel Assistant 并不需要这些操作：

- `adb reboot loader` 会将面板重启至 Rockchip Loader 模式，此时可正常读取分区表。**32 MiB 回读陷阱：** 读取绝对 LBA `65536`（`32.0 MiB`）及其之后的扇区时，工具会静默返回填充字节 `0xCC`，却仍返回退出码 0。这会使 `boot` 镜像在 7 MiB 处截断，并损坏 `recovery`、`super`、`stback` 和 `userdata` 的转储，因而无法通过此途径获取可信的完整分区镜像。请验证魔数，勿仅凭退出码判断成功，并且绝不能在设备之间交叉写入 `security` 或 `trust`。
- Maskrom 模式拒绝未签名的引导程序：引导 ROM 会强制检查签名。
- 引导程序报告自身安全且已锁定。社区 root 方法会修改正在使用的启动分区，而在实测设备上，没有经过验证、可用于还原该分区的恢复镜像。Panel Assistant 不使用此类修改。

<a id="source"></a>

## 来源

[Shelly Wall Display X2i 知识库](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i)。
