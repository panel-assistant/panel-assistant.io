---
title: 通过 USB 安装
description: 在面板上墙前，通过浏览器和 USB 数据线安装面板应用。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

通过浏览器和 USB 数据线安装面板应用。无需在面板上开启网络调试 (ADB)。

如果面板直接接入市电，请先断开对应的断路器，再从墙上取下面板。面板与电脑连接期间，务必让断路器保持断开状态。

在 Sonoff NSPanel Pro 120P 上，通过 USB 安装可能会清除面板上的应用和设置，因此请[先尝试通过网络安装](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)。

<a id="what-you-need"></a>

## 你需要准备什么

- [Panel Assistant 集成](/zh-hans/home-assistant/custom-integration/)和一个 Home Assistant 管理员账户。
- Chrome、Edge 或其他基于 Chromium 的浏览器。Firefox 和 Safari 无法使用。
- 一根能传输数据的 USB 线。有些线只能供电。
- 在面板的开发者选项中[开启**USB 调试**](/zh-hans/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)。
- 确保能接触到 USB 端口。端口可能位于外壳内部。请查看你所用型号的[硬件页面](/zh-hans/hardware/)，或询问卖家。如果页面注明 USB 访问尚未验证，请在安装前向供应商咨询操作方法。

<a id="it-starts-inside-home-assistant"></a>

## 从 Home Assistant 中开始

1. 如果面板直接接入市电，请确认断路器已断开。将面板连接到运行浏览器的电脑，请勿连接到 Home Assistant 服务器。
2. 在 Home Assistant 中，依次打开**设置**、**设备与服务**、**添加集成**，选择 **Panel Assistant**。
3. 选择**在这台计算机上通过 USB 安装**，再选择**打开 USB 安装程序**。
4. 保留推荐版本，按下**继续**。
5. 安装程序会在新窗口中打开。请保持窗口打开、数据线连接，并确保能访问 Home Assistant，直到安装程序报告安装完成。
6. 按下**查找我的面板**，从列表中选择面板。
7. 如果面板询问是否允许 USB 调试，请勾选**始终允许使用这台计算机进行调试**，并批准请求。
8. 出现提示时，确认安装。
9. 如果面板尚未连接 Wi-Fi，请在安装程序中选择你的网络。如果安装程序打开了面板的 Wi-Fi 设置，请在那里连接。你可以跳过此步，稍后再连接，但完成设置需要连接 Wi-Fi。

电脑与面板处于同一网络时，安装程序会自动打开面板的设置向导。如果安装程序停止，或提示面板已登录到另一个 Home Assistant 实例，请按安装程序的指引操作。如果安装程序要求在面板屏幕上完成设置，请按提示操作。

<a id="if-something-goes-wrong"></a>

## 遇到问题时

- **列表中没有面板：** 请检查是否已开启 USB 调试，然后换一根线试试。再次按下**查找我的面板**。
  - 在 Windows 上，缺少 USB 驱动程序也可能导致面板不出现在列表中。Mac 和 Linux 电脑通常无需另装驱动程序。
- **数据线脱落：** 请重新插好，等待面板启动。如果提示重试，请先按**重试**，再按**查找我的面板**。
- **安装程序窗口已关闭：** 请在同一个浏览器中从 Home Assistant 重新打开安装程序，并选择同一版本。检查通过后，安装程序会从保存的进度继续安装。

<a id="afterwards"></a>

## 安装完成后

如果跳过了 Wi-Fi 设置，请在面板屏幕上打开**网络设置**，或打开面板自带的设置应用，连接到你的网络。

如果面板完成设置后仍未出现在 Home Assistant 中，请再次选择**添加集成**和 **Panel Assistant**。然后选择**添加网络中的面板**，并输入[面板地址](/zh-hans/install/installing-ha-paneld/#over-the-network)。

即使面板已安装该应用，也可以再次运行 USB 安装程序，但它不会更新应用。更新方法请参阅[更新与恢复](/zh-hans/manage/updates-and-recovery/)。
