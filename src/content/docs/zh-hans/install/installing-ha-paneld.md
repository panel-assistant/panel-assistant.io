---
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
title: 添加面板
description: 在 Home Assistant 中通过网络或 USB 线添加面板。
---

要更换损坏的面板？请先阅读[更换损坏的面板](/zh-hans/manage/replace-a-panel/)。

请先[准备面板](/zh-hans/install/prepare-a-panel/)。如果使用的是全新的 Sonoff NSPanel Pro，还请在面板上至少打开一次内置的 eWeLink 应用。

如果面板还没拆箱，或厂商软件使网络访问不便，请[通过 USB 安装](/zh-hans/install/install-over-usb/)。

<a id="over-the-network"></a>

## 通过网络

1. 在 Home Assistant 中，前往 **设置**、**设备与服务**，添加 **Panel Assistant**。
2. 输入面板地址。您可以在路由器的已连接设备列表中找到它。
3. 如果面板询问是否允许调试，请勾选 **一律允许使用这台计算机进行调试**，然后点按 **允许**。
4. 在 Home Assistant 中确认安装。
5. 在面板屏幕上完成设置向导，或用手机扫描屏幕上的二维码，在手机上完成设置。您需要为面板命名并选择仪表盘。

随后，Home Assistant 会将面板添加为设备。

如果 Panel Assistant 提示面板仍在运行旧版应用，请[先替换旧版应用](/zh-hans/home-assistant/repairs/#old-app-needs-090)。如果安装中途停止，请参阅[故障排查](/zh-hans/manage/troubleshooting/#a-network-install-stopped-partway)。

接下来，[连接面板](/zh-hans/home-assistant/connect-a-panel/)，以便在 Home Assistant 中使用面板的硬件。

<a id="what-setup-changes"></a>

## 设置会带来哪些变化

<a id="on-the-panel"></a>

### 在面板上

Panel Assistant 仅在安装或更新期间，或在您确认执行修复以完成安装或更新时，才会进行这些更改。从 1.1 版起，可以[自动更新](/zh-hans/manage/updates-and-recovery/#automatic-updates)。

您改回的设置会保持原样，直到下次更新。无障碍服务和已获取 root 权限的面板上的网络调试属于例外，下文会具体说明。

- **主屏幕。** 除非您选择了其他仪表盘应用，否则每次安装或更新都会将此应用设为面板的主屏幕。
- **权限。** 您关闭的权限会保持关闭。应用会获得以下权限：
  - 访问面板配备的摄像头和麦克风。[摄像头视频流](/zh-hans/reference/security/#what-the-panel-opens)默认关闭
  - 在 Android 13 或更高版本上发送通知
  - 修改系统设置、在其他应用上层显示、安装自身更新和更改安全设置
- **语音助手。** 在许多配有麦克风的面板上，语音助手默认开启并监听唤醒词。要停止监听，请在面板 **配置** 页面的 **语音** 卡片上关闭 [**语音助手**](/zh-hans/manage/voice-assistant/#turn-it-on)。
- **网络调试。** Panel Assistant 通过端口 5555 上的 ADB 更新应用。通过 USB 全新安装时，安装程序会尝试开启网络调试。某些面板重启后，网络调试不会保持开启。
  - 从面板应用 1.0.5 版起，已获取 root 权限的面板会保留固件的网络调试设置。
  - 在支持此功能且已获取 root 权限的面板上，您可以在面板自身的设置中开启 **保持 ADB 关闭**。面板连接到 Home Assistant 期间，端口会保持关闭。此时，Panel Assistant 通过应用自身的连接工作。
- **设备管理员。** 如果面板可以使用 Android 的锁屏功能关闭屏幕，应用可能会获得锁屏权限。
- **无障碍服务。** 应用每次启动时都会开启此服务。如果您将其关闭，应用通常会在几秒内重新开启。应用通过此服务执行以下操作：
  - 将实体按键的按下事件发送给 Home Assistant
  - 在没有导航键的面板上显示“返回”和“最近使用的应用”
  - 在未获取 root 权限的面板上，通过面板页面截屏（仅限 Android 11 或更高版本）或执行点按操作
  - 在 Android 询问使用哪个应用作为主屏幕时选择自身
  - 在 Android 要求确认此应用自身的更新时点按“安装”
  - 在 Meta Portal 上关闭启动时 Meta 弹出的叠加层权限请求，并设置设备名称
- **浏览器引擎。** 在支持更新且有此需要的面板上，可能会更新用于显示仪表盘的 Android WebView。如果更新失败，您[仍可完成设置](/zh-hans/install/prepare-a-panel/#2-the-system-webview-is-current)。
- **显示大小和文字大小。** 仅在有此需要的机型上设置一次。
- **屏幕超时。** 首次启动时设为最长。要阻止此操作，请在应用设置中关闭 **防止空闲时调暗屏幕**。
- **开机提示音。** 在已获取 root 权限的面板上，应用首次启动时会将铃声和通知音量设为静音。要阻止此操作，请关闭 **将开机提示音静音**。
- **Meta Portal。**
  - Meta 的屏幕保护程序会被关闭。
  - Meta 控制中心不再在其他应用上方显示上滑操作栏。
  - Panel Assistant 会尝试关闭 Android 的软件包验证功能，以便应用自行更新。如果成功，Portal 在安装新应用前将不再验证它们是否由 Meta 签名。
- **Shelly Wall Display。** Shelly 启动器不再在其他应用上方显示屏幕角落的叠加层。

Home Assistant 还会自动执行以下操作：

- 已获取 root 权限的面板重启后，如果应用的 root 辅助程序已停止，Home Assistant 会重新启动它。
- 如果 Shelly 固件停止了 Wall Display X2i 上的应用，Home Assistant 会通过网络调试按下主屏幕键，重新打开应用。

撤销设置前，请阅读[移除 ha-paneld 之前](/zh-hans/manage/removal-risks/)。移除操作会删除应用及其设置。某些面板在移除后将无法再进入 Android 设置。

然后，在 Home Assistant 中打开面板的 **配置** 菜单，选择 **从此面板移除**。移除时会尝试恢复主屏幕、显示大小和文字大小，以及之前更改过的厂商设置。

移除操作不会关闭网络调试。从 1.1.0-rc2 起，移除操作还会撤销随 1.1.0-rc2 或更高版本的面板应用安装的浏览器引擎更新。其他浏览器引擎更新会保留。

<a id="on-your-network-and-online"></a>

### 在您的网络和互联网上

- **广播自身信息的设备。** 任何广播网络调试服务的 Android 设备都会作为面板供您选择。任何广播自身信息的 Shelly Wall Display 也是如此。
- **其他应用已知的面板。** 打开“添加面板”时，系统会查找 Fully Kiosk、Shelly、ESPHome 或 Companion 应用已知的面板，并短暂检查这些面板的网络调试端口和应用端口。
- **后台检查。** 从 1.1 版起，除非 Home Assistant 一直处于繁忙状态，否则在其启动至少 15 分钟后还会执行一次上述检查。找到的面板会显示在“已发现”下。
  - 要停止此检查，请从侧边栏进入 **所有面板**，打开 **设置**。在 _其他应用已知的面板_ 下，关闭 _在 Home Assistant 启动后查找这些面板_。
- **在线。**
  - USB 安装程序页面从 install.panel-assistant.io 加载。
  - Home Assistant 每六小时在 panel-assistant.io 上检查一次应用的新版本。如果检查失败，则改在 GitHub 上检查。
  - WebView 更新从 panel-assistant.io 下载。
