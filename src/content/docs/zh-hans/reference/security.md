---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: 安全机制
description: 如何限制对面板的访问、面板应用在网络上开放哪些服务，以及各部分有哪些保护措施。
---

请将面板接入可信网络，并通过路由器或防火墙[限制哪些设备可以访问面板](/zh-hans/manage/panel-security/#put-the-panel-on-a-separate-network)。

面板的 Web 服务使用未加密的 HTTP。网络上的设备无需登录即可访问。

然后检查以下设置：

- **[旧版 REST API](/zh-hans/reference/api/#the-rest-api-is-deprecated)**：使用 1.1 版面板应用且面板由 Panel Assistant 1.1 管理时，默认关闭。
- **允许在此面板上安装 APK**：默认开启。取消勾选即可禁用**安装 APK**。
- **网络 ADB**：此设置默认关闭，但通过 USB 全新安装时会尝试在端口 5555 上开放 ADB。面板自身固件开放的 ADB 会保持开放。
- **[语音助手](/zh-hans/manage/voice-assistant/#turn-it-on)**：在许多配有麦克风的面板上，语音助手初始处于开启状态，会监听唤醒词。
- **保持 ADB 关闭**：适用于受支持且已取得 root 权限的面板，默认关闭。启用后，面板连接到 Home Assistant 期间会关闭 ADB。如果连接中断，ADB 可能会重新开放。

<a id="who-the-panel-trusts"></a>

## 面板信任谁

- **Panel Assistant**：请求通过面板已认证的 Home Assistant 连接发送，并且需要 Home Assistant 管理员权限。
- **你的局域网**：Web 服务没有 API 令牌，也没有设备允许列表。Home Assistant 的 IP 允许列表和 `ip_ban` 不适用于此服务。
- **面板上的软件**：面板信任已安装的应用。防范已取得 root 权限或文件访问权限的攻击者，以及加密已存储的凭据，都不在保护范围内。

<a id="what-the-panel-opens"></a>

## 面板开放的服务和功能

| 攻击面                                                   | 暴露范围                                                            | 限制                                                                                                                                                                                            |
| -------------------------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Web 服务**（默认 `:8888`）                             | 所有网络接口（`::`，IPv4 和 IPv6），无需身份验证，使用未加密的 HTTP | 请参阅[浏览器检查](#browser-checks)。                                                                                                                                                           |
| **WebView 远程调试**（DevTools 中继，CDP）`:9222`        | 从面板页面启动前保持关闭，启动后绑定 `0.0.0.0`，无需身份验证        | 运行期间可完全访问仪表盘会话。                                                                                                                                                                  |
| **摄像头 RTSP** `:8554`                                  | 默认关闭，启用时绑定所有网络接口，无需身份验证                      | 提供 H.264 视频，获准访问麦克风时还可选择采集房间内的声音。采集时必须显示摄像头正在使用的指示标志。启用 Home Assistant 摄像头实体时，面板会提示你批准此操作。也可以单独通过**配置**启用摄像头。 |
| **网络 ADB** `5555`                                      | 设置默认关闭，但通过 USB 全新安装时会尝试开放。开启时向局域网开放   | Android 还可能通过动态 TLS 端口开放已配对的无线调试。                                                                                                                                           |
| **Root 辅助进程**（抽象 UNIX 套接字 `@hapaneld-helper`） | 仅限 ha-paneld 应用和 root                                          | 请参阅 [Root 辅助进程](#root-helper)。                                                                                                                                                          |
| **无障碍服务**                                           | 应用每次启动时都会开启                                              | 读取窗口内容、捕获按键并执行点击。在 Android 11 及以上版本中可截图。在有限的情况下处理 HOME 应用选择，并处理应用自身的更新确认。                                                                |
| **`su` 调用**                                            | 应用内部                                                            | 按模式检查 CPU 调频策略，按允许列表检查 Zigbee 角色。                                                                                                                                           |

<a id="what-the-web-service-can-do"></a>

## Web 服务能做什么

关闭 **REST API** 时，从其他设备访问的网页为只读。

- **更改 Home Assistant 地址**：除非在同一次保存时提供新凭据，否则会清除已存储的凭据。更改地址可能导致连接中断。
- **播放媒体**：可播放任意 HTTP 或 HTTPS URL 的媒体。HTTPS 使用平台信任存储和标准主机名检查。使用 Panel Assistant 1.1 和 1.1 版面板应用时，面板还会信任你自己的 Home Assistant 证书。
- **更改配置文件**：保存、激活或回退配置文件后，硬件驱动和可用功能可能会在服务重启后发生变化。
- **报告诊断信息**：`GET /diag` 返回设备和功能信息。
- **查看和控制屏幕**：通过 root、辅助进程或无障碍服务实现。通过无障碍服务截图需要 Android 11 或更高版本。
- **安装组件**：安装签名者已固定的 ha-paneld 或精简版 Home Assistant 移动应用。
- **安装 APK**：通过上传的文件或 `https` 链接安装其他应用。需要 root 权限或辅助进程。这些应用未固定签名者，请在安装前核对显示的签名者。
- **备份和恢复**：完整备份可能包含配置中的机密信息。如果有 root 权限或辅助进程，还可选择将 Home Assistant 移动应用的登录信息纳入备份。请使用加密的 `.hpb` 格式。

<a id="browser-checks"></a>

## 浏览器检查

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) 可防范跨站请求伪造（CSRF）和 DNS 重绑定。

- **更改状态的请求**（`POST`、`PUT`、`PATCH`、`DELETE`）：非空白的 `Origin`（或作为后备的 `Referer`）必须与请求的 `Host` 匹配。如果发送了其中任一标头，但缺少 `Host` 或无法解析来源，请求会被拒绝。两种标头都不带的请求可以通过，例如 curl 和 Home Assistant `rest_command` 发出的请求。
- **Host 检查**：适用于所有 HTTP 方法。没有 `Host` 标头的请求以及使用以下名称的请求可以通过。其他名称会被拒绝，请改用面板的 IP 地址。
  - IP 地址、`localhost` 和 `*.local`（mDNS）。
  - 面板自身的主机名和设备名，可单独使用，也可附加网络的搜索域。
  - `http_allowed_hosts` 中列出的名称。
- **主动 `GET` 请求**（启动采集、子进程、采样或网络刷新）：如果 `Sec-Fetch-Site` 为 `cross-site` 或 `same-site`，请求会被拒绝。
  - 其他情况下，如果提供了 `Origin` 或 `Referer`，则必须与请求的主机匹配。
  - 具有浏览器特征但不带上述任何标头的请求会被拒绝。不带这些标头的自动化请求可以通过。
- **普通 `GET` 请求**：仅执行 Host 检查。

<a id="root-helper"></a>

## Root 辅助进程

- **调用方**：双方都会检查用户 ID（`SO_PEERCRED`）。服务器必须是 root，客户端必须是 ha-paneld 或 root。普通 ADB shell 的请求会被拒绝。
- **命令**：普通命令受允许列表限制，并会经过字符清理。另有一条管理命令仅对上述调用方开放，可在时间和输出限制内以 root 身份运行任意程序。
- **Home Assistant 移动应用登录信息**：备份和恢复仅限于允许列表中的软件包和指定的固定文件。

<a id="downloads"></a>

## 下载

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) 仅通过 HTTPS 下载 APK，每次重定向也必须使用 HTTPS。下载后会检查签名者和包名，阻止安装被替换的 APK，但**安装 APK** 功能除外。

对于 WebView 更新，HTTPS URL、版本、校验和及签名者哈希均编译在应用中。只有已安装的提供程序、签名者、Android 版本、ABI 和安装途径均兼容时，你启动的更新才会执行。

<a id="profiles"></a>

## 配置文件

配置文件被视为不可信数据，只能选择已编译进 ha-paneld 的驱动。配置文件不能授予权限，也不能包含 shell 命令、辅助进程操作指令、原生代码或脚本。

- **Panel Assistant 1.1**：**检查**会验证文件，但不会就有风险的设置发出警告。保存前请[检查这些设置](/zh-hans/reference/profiles/architecture/#before-you-save-or-activate)，因为保存可能会更新所有跟随此配置文件的面板。
- **1.0 版配置文件页面**：预览会突出显示有风险的声明。保存的 YAML 必须与预览时完全一致，并会存储为不可更改的修订版本。随后激活的必须是该修订版本及其对应的哈希值。
- **启动**：应用会回退到最近一次确认可用的修订版本。
- **硬件**：每个驱动都会验证自身涉及安全的参数。声明永远不能替代对 root 权限、辅助进程或硬件的实时检查。

请参阅[配置文件架构](/zh-hans/reference/profiles/architecture/)。
