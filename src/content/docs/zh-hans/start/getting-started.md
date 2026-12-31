---
title: 入门
description: 只需几分钟，就能让尚未配置的 Android 墙面面板显示 Home Assistant 仪表盘，每一步都有 Home Assistant 引导。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

你需要 Home Assistant 2026.8.3 或更新版本，以及一台运行 Android 8.0 或更新版本、可进行调试的 ARM 墙面面板。请先在[面板指南](/zh-hans/install/supported-panels/)中查看你的型号。

<a id="1-install-the-integration"></a>

## 1. 安装集成

- **2026.11 或更新版本：** 依次打开**设置**、**应用市场**，安装 Panel Assistant。如果提示重启，请按提示操作。
- **2026.8.3 至 2026.10：**[通过 HACS 安装](/zh-hans/home-assistant/custom-integration/)，然后重启 Home Assistant。

<a id="2-switch-on-debugging"></a>

## 2. 开启调试

1. 在大多数面板上，依次打开**设置**、**关于**，然后连续点按**版本号**七次。
2. 在**设置**中打开**开发者选项**。
3. 如果通过 USB 安装，请开启 **USB 调试**。如果通过网络安装，请改为开启 **TCP 端口 5555 上的网络 ADB**。
4. 如果使用全新的 Sonoff NSPanel Pro，请在安装前至少打开一次面板内置的 eWeLink 应用。

并非所有面板都有网络 ADB 开关，请在对应型号的[硬件页面](/zh-hans/hardware/)查看其他方法。如果无法通过网络访问，请在确认该型号支持 USB 调试且配有 USB 数据端口后使用 USB。参见[准备面板](/zh-hans/install/prepare-a-panel/)。

<a id="3-add-the-panel"></a>

## 3. 添加面板

在 Home Assistant 中，依次打开**设置**、**设备与服务**、**添加集成**，然后选择 **Panel Assistant**。

<a id="over-usb"></a>

### 通过 USB

全新面板可以在上墙之前完成设置。如果面板已接入市电，请先断开断路器，再从墙上取下面板。面板连接到计算机期间，务必让断路器保持断开状态。

请准备一台装有 Chrome、Edge 或其他基于 Chromium 的浏览器的计算机，以及一根 USB 数据线。对于 Sonoff NSPanel Pro 120P，通过 USB 安装可能会清除面板上的应用和设置，请[先尝试通过网络安装](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)。

安装前或安装后，请在面板的“设置”应用中连接 Wi-Fi。如需帮助，请参见[通过 USB 安装](/zh-hans/install/install-over-usb/)。

选择**在这台计算机上通过 USB 安装**，然后选择**打开 USB 安装程序**。保留推荐版本，按下**继续**。

<div class="pa-steps" role="region" aria-label="通过 USB 安装的详细步骤" tabindex="0">
<figure>
<figcaption><span>1</span> 选择“通过 USB 安装”</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Home Assistant 的“设置面板”步骤，可选择“添加网络中的面板”或“在这台计算机上通过 USB 安装”">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Home Assistant 的“设置面板”步骤，可选择“添加网络中的面板”或“在这台计算机上通过 USB 安装”">
</figure>
<figure>
<figcaption><span>2</span> 连接面板，按下“查找我的面板”，然后从浏览器的列表中选择面板</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="USB 安装程序要求连接面板并按下“查找我的面板”">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="USB 安装程序要求连接面板并按下“查找我的面板”">
</figure>
<figure>
<figcaption><span>3</span> 如有提示，请在面板上允许调试</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="USB 安装程序等待你在面板屏幕上点按“允许”">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="USB 安装程序等待你在面板屏幕上点按“允许”">
</figure>
<figure>
<figcaption><span>4</span> 按下“安装”</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="USB 安装程序已准备好安装，只有一个“安装”按钮">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="USB 安装程序已准备好安装，只有一个“安装”按钮">
</figure>
<figure>
<figcaption><span>5</span> 完成</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="USB 安装程序确认安装完成，并打开面板设置">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="USB 安装程序确认安装完成，并打开面板设置">
</figure>
</div>

<a id="on-your-network"></a>

### 在你的网络中

如果面板已经挂在墙上，请使用这种方式。在面板的“设置”应用中连接你的网络。如果应用中显示面板地址，可直接在那里查看，也可以在路由器的已连接设备列表中查找。

<div class="pa-steps" role="region" aria-label="添加网络中的面板的详细步骤" tabindex="0">
<figure>
<figcaption><span>1</span> 选择“添加网络中的面板”</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Home Assistant 的“设置面板”步骤，可选择“添加网络中的面板”或“在这台计算机上通过 USB 安装”">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Home Assistant 的“设置面板”步骤，可选择“添加网络中的面板”或“在这台计算机上通过 USB 安装”">
</figure>
<figure>
<figcaption><span>2</span> 输入面板地址</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="“添加面板”步骤，已输入面板的 IP 地址">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="“添加面板”步骤，已输入面板的 IP 地址">
</figure>
<figure>
<figcaption><span>3</span> 如有提示，请选择版本</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="“选择版本”步骤，最新版本位于列表顶部">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="“选择版本”步骤，最新版本位于列表顶部">
</figure>
<figure>
<figcaption><span>4</span> 如有提示，请在面板上允许调试</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant 等待你在面板上勾选“始终允许使用这台计算机进行调试”并点按“允许”，随后会自动继续">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant 等待你在面板上勾选“始终允许使用这台计算机进行调试”并点按“允许”，随后会自动继续">
</figure>
</div>

如果面板询问是否允许调试，请勾选**始终允许使用这台计算机进行调试**，并点按**允许**。然后确认安装。

<a id="4-finish-the-setup-wizard"></a>

## 4. 完成设置向导

通过网络安装后，可以在面板上完成设置，也可以打开 Home Assistant 提供的设置链接。请使用与面板处于同一网络的设备上的浏览器打开链接。如果 Home Assistant 要求再次检查，请在完成设置后回到 Home Assistant 选择**提交**。

通过 USB 安装后，请按照安装程序窗口中的指引操作。

面板会以你登录的 Home Assistant 账户连接。如果浏览器已登录你的账户，面板也可能使用你的账户连接。如果希望面板使用独立账户，请改用该账户登录。

<div class="pa-steps pa-steps--panel" role="region" aria-label="面板设置向导的详细步骤" tabindex="0">
<figure>
<figcaption><span>1</span> 为面板命名</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="662" alt="“为此面板命名”步骤，包含面板 ID 和友好名称字段以及实体 ID 示例">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="662" alt="“为此面板命名”步骤，包含面板 ID 和友好名称字段以及实体 ID 示例">
</figure>
<figure>
<figcaption><span>2</span> 登录 Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="向导让你选择在此浏览器或面板上登录面板应使用的 Home Assistant 账户">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="向导让你选择在此浏览器或面板上登录面板应使用的 Home Assistant 账户">
</figure>
<figure>
<figcaption><span>3</span> 选择仪表盘和区域</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="向导中已为面板选择仪表盘和 Home Assistant 区域">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="向导中已为面板选择仪表盘和 Home Assistant 区域">
</figure>
<figure>
<figcaption><span>4</span> 如有提示，请开启实体筛选器</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="向导推荐为此面板开启实体筛选器，并显示 Home Assistant 实体数量">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="向导推荐为此面板开启实体筛选器，并显示 Home Assistant 实体数量">
</figure>
<figure>
<figcaption><span>5</span> 全部就绪</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="向导确认面板设置完成，并显示仪表盘">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="向导确认面板设置完成，并显示仪表盘">
</figure>
</div>

如果向导针对面板的浏览器引擎发出警告，请按照 [WebView 指南](/zh-hans/hardware/guides/update-the-webview/)操作。你仍可完成向导，但 Home Assistant 会等待面板能够显示你的仪表盘。
