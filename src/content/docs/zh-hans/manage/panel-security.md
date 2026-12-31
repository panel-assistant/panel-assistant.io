---
title: 面板账户与网络安全
description: 选择面板使用的 Home Assistant 账户，并规划其网络访问。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

若希望面板可以使用仪表盘，但无法访问 Home Assistant 设置，请让面板以非管理员用户身份登录。如有需要，请先[创建该用户](https://www.home-assistant.io/docs/configuration/user-configuration/)。隐藏某个侧边栏项目不会限制对它的访问。

<a id="change-the-panels-sign-in"></a>

## 更改面板的登录账户

1. 在 Home Assistant 中打开 **Panel Assistant**，选择面板，然后打开其**配置**标签页。
2. 在 **Home Assistant 连接** 下依次选择 **重新连接** 和 **复制链接**。
3. 在浏览器隐私窗口中打开该链接。
4. 以你希望面板使用的现有 Home Assistant 用户身份登录。让浏览器返回面板。
5. 如果**设置 → 系统 → 修复**中显示**确认 &lt;panel&gt; 的 Home Assistant 用户**，请选择**查看并确认**。仅当所列用户是你选择的用户时才提交。

如果浏览器无法访问面板，请连接到面板所在的网络。如果面板尚未连接到 Home Assistant，请直接在面板屏幕上登录。先打开**设置**，再打开 **Home Assistant 连接**。

<a id="which-account-a-new-panel-uses"></a>

## 新面板使用哪个账户

新面板通常会先使用电脑上已登录的 Home Assistant 账户，并拥有该账户的权限。通过 USB 安装的面板和使用 HTTP 的面板会保留设置时使用的登录账户。现有面板会保留当前的登录账户，直到你更改它。

如果满足以下所有条件，新面板可以切换到仅限本地使用的共享 Panel Assistant 非管理员账户：

- 你使用 Panel Assistant 1.1 和兼容的面板应用通过网络安装；
- 你以 Home Assistant 管理员身份进行设置；
- 面板通过受信任的 HTTPS 连接到 Home Assistant。

<a id="give-the-panel-its-own-dashboard"></a>

## 为面板设置专用仪表盘

Home Assistant 会为每个用户保存默认仪表盘和主题。如果面板有自己的用户，你可以更改这些设置，而不影响手机上的设置。

使用[内置渲染器](/zh-hans/manage/built-in-renderer/)时，你还可以在面板的**配置**标签页中为该面板单独设置这两项：

- **主仪表盘**：选择一个仪表盘，或选择**自动**以使用面板用户的默认仪表盘。
- **仪表盘主题**：选择**浅色**、**深色**或**跟随 Home Assistant**。只有一种模式的主题[会保留该模式](/zh-hans/manage/built-in-renderer/#theming)。

<a id="put-the-panel-on-a-separate-network"></a>

## 将面板放在单独的网络中

面板可以使用无法访问互联网的 VLAN，前提是防火墙仍允许：

- 面板与 Home Assistant 相互访问；
- 你所在网络中的浏览器访问面板以完成登录；
- Home Assistant 访问更新来源。

安全参考列出了[面板可以开放的端口](/zh-hans/reference/security/#what-the-panel-opens)。

具备这些访问权限后，Panel Assistant 可以向面板发送面板应用更新，还可以向受支持的面板发送 WebView 更新。

首次通过网络安装时，或 Home Assistant [无法提供 WebView](/zh-hans/hardware/guides/update-the-webview/) 时，面板需要访问互联网才能下载 WebView。

使用单独的网络不会降低面板账户的权限。面板的网页界面和常规控制以[可信的本地网络](/zh-hans/reference/security/)为前提。
