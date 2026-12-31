---
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
title: 控制与 Home Assistant 参考
description: 用于面板自动化的 Home Assistant 实体与服务、面板自带的页面以及 REST API 的弃用说明。
---

使用面板的 Home Assistant 实体与服务实现面板自动化并监控面板。[REST API 已弃用](#the-rest-api-is-deprecated)。

<a id="automating-a-panel-from-home-assistant"></a>

## 通过 Home Assistant 实现面板自动化

- **播放音频或播报。** 对媒体播放器实体调用 `media_player.play_media`，提供 URL 或媒体源。设置 `announce: true` 可在播放其他内容的同时进行播报。
- **控制播放。** 使用 `media_player.media_pause`、`media_player.media_play`、`media_player.media_stop` 和 `media_player.volume_mute`。
- **设置音量。** 有扬声器的面板使用 `media_player.volume_set`。无扬声器的面板则对音量数值实体调用 `number.set_value`。
- **控制屏幕和仪表盘。** 使用屏幕灯光实体、导航和主仪表盘文本实体，以及重新加载仪表盘按钮。要打开仪表盘，请对导航实体调用 `text.set_value`，提供仪表盘路径，例如 `/lovelace/cameras`。
- **监控面板。** 观察状态传感器和[诊断传感器](#diagnostic-sensors)，无需通过脚本轮询面板。

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

要在多个面板上播放，请在 `entity_id` 下列出各个媒体播放器实体。

HTTPS 音频地址需要与该地址匹配且受面板上 Android 信任的证书。面板会拒绝自签名证书，除非已在面板上安装其证书颁发机构（CA）的证书。对于您自己网络中的可信来源，可以使用明文 HTTP。

使用 Panel Assistant 1.1 和 1.1 版面板应用时，面板还会信任您自己的 Home Assistant 证书。

<a id="home-assistant-entities"></a>

## Home Assistant 实体

如果设备配置文件声明面板缺少某项硬件，面板就不会提供对应的实体。

大多数设置实体在创建时处于禁用状态。请在 Home Assistant 的面板设备页面启用所需的实体。您可以在面板的设置页面共享或隐藏多种传感器的读数。

以下 ID 适用于英文版 Home Assistant，其中 `<panel>` 是面板在 Home Assistant 中的名称。如果面板属于某个区域，区域名称会排在前面。先前添加的实体会保留原有 ID，请在使用前核对。

| 实体                                                               | 功能                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | 使用 Home Assistant 的 JSON 灯光模式控制屏幕开关和亮度（`0` 到 `255`）。根据配置文件，关闭屏幕时会关闭背光、让 Android 休眠（如 Meta Portal）或调暗屏幕。设置了 PIN 码、图案或密码的面板从休眠中唤醒后可能需要解锁。使用 `keyevent` 途径的配置文件会改为调暗这类面板的屏幕。 |
| `light.<panel>_led`                                                | 面板 LED，支持 RGB 或仅支持亮度调节。部分面板还支持灯光效果。                                                                                                                                                                                                                |
| `light.<panel>_button_backlight`                                   | 配置文件声明支持时，提供可调亮度的按钮背光。                                                                                                                                                                                                                                 |
| `light.<panel>_button_led_1` 至 `button_led_4`                     | 配置文件声明支持时，提供按钮 LED。                                                                                                                                                                                                                                           |
| `switch.<panel>_relay_1` 至 `relay_4`                              | 配置文件声明支持时，提供继电器。                                                                                                                                                                                                                                             |
| `text.<panel>_navigate`                                            | 将仪表盘路径发送给当前渲染器。渲染器可以是内置渲染器，也可以是独立的仪表盘应用，后者以深层链接的形式接收路径。                                                                                                                                                               |
| `text.<panel>_home_dashboard`                                      | 返回仪表盘操作使用的路径。                                                                                                                                                                                                                                                   |
| `number.<panel>_volume`                                            | Android 音乐音频流的播报音量，范围为 `0`% 到 `100`%，仅无扬声器的面板提供。                                                                                                                                                                                                  |
| `event.<panel>_button`                                             | 启用 Android 无障碍按键捕获，或配置文件声明有已验证的按键途径时，提供硬件按钮事件。                                                                                                                                                                                          |
| `sensor.<panel>_illuminance`                                       | 标准 Android 光传感器提供的环境照度，单位为勒克斯（lux）。                                                                                                                                                                                                                   |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Android 提供的传感器测得的温湿度读数。                                                                                                                                                                                                                                       |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | 如果配置文件声明有内置温湿度传感器，这两个实体会取代上面的两个实体。                                                                                                                                                                                                         |
| `binary_sensor.<panel>_proximity`                                  | 根据校准后的远近距离判断占用状态。在面板的校准结果可靠之前，状态为未知。                                                                                                                                                                                                     |
| `sensor.<panel>_proximity_level`                                   | 接近程度，从 `0`（校准的远距离）到 `100`（校准的近距离）。                                                                                                                                                                                                                   |
| `sensor.<panel>_zigbee_gateway_health`                             | 支持 Zigbee 的面板提供的网关健康状态和已脱敏的诊断属性。                                                                                                                                                                                                                     |
| `sensor.<panel>_storage_health`                                    | 存储和 SQLite 健康状态，属性包括可用空间、数据库增长情况和完整性。                                                                                                                                                                                                           |
| `camera.<panel>_camera`                                            | 通过 RTSP 提供实时画面和静态图像。默认关闭。从 Home Assistant 开启时需要在面板上批准，关闭时无需批准。需要 Android 摄像头权限和可正常工作的摄像头使用指示器。                                                                                                                |
| `button.<panel>_reload_dashboard`                                  | 重新加载内置渲染器或重启所选的仪表盘应用。                                                                                                                                                                                                                                   |
| `button.<panel>_reboot`                                            | 应用有可用的特权途径时，可重启面板。如果面板设置了 PIN 码、图案或密码，应用会拒绝重启，因为必须有人解锁面板后，应用才能重新启动。                                                                                                                                            |
| `media_player.<panel>_media_player`                                | 面板扬声器，支持播放、播报、暂停、继续、停止、设置音量和静音。                                                                                                                                                                                                               |
| `sensor.<panel>_status`                                            | 面板状态，取值见下文。属性包括 `reachable`、`connected`、`build`、`config_hash` 和 `home_assistant_state`。                                                                                                                                                                  |
| `assist_satellite.<panel>`                                         | 配有麦克风的面板上的[语音助手](/zh-hans/manage/voice-assistant/)。语音助手关闭时，此实体处于禁用状态。面板已连接时，启用此实体会开启语音助手。如果您手动禁用此实体，它会保持禁用，直到您重新启用。                                                                           |

<a id="status-values"></a>

### 状态值

- `online`
- `connected`：会话已建立，但已保存的面板地址没有响应。
- `restarting_update`、`restarting_settings`、`restarting_recovery`、`restarting_reboot`
- `another_home_assistant`：已登录另一个 Home Assistant。
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`：从 Panel Assistant 1.1 起，表示面板不信任 Home Assistant 的证书。

<a id="diagnostic-sensors"></a>

### 诊断传感器

这些传感器在创建时处于禁用状态。请在 Home Assistant 的面板设备页面启用所需的传感器，然后在面板的设置页面选择该传感器旁的图标，共享其读数。

包括以下传感器：

- 上次启动时间
- CPU 使用率、内存使用率和 SoC 温度
- IP 地址、Wi-Fi 网络、Wi-Fi 信号强度和 Wi-Fi 中断次数（24 小时）

Panel Assistant 1.1 搭配 1.1 版面板应用时会再增加两项。显示高级设置后，可在设置页面的 **诊断** 下找到它们的图标。

- **应用启动时间** 会在每次面板应用启动时更新。如果 **上次启动时间** 未变，说明 Android 一直在运行。
- **应用上次退出原因** 需要 Android 11 或更高版本。可能显示 **崩溃**、**内存不足** 或 **无响应**，在 Android 14 或更高版本上还可能显示 **应用更新**。**未知** 表示记录缺失、含义不明确或无法匹配。

<a id="added-in-panel-assistant-11"></a>

### Panel Assistant 1.1 新增的实体

这些实体还需要 1.1 版面板应用。

| 实体                                                       | 功能                                                                                                                                                                                                                                           |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **麦克风静音**                                             | 配有麦克风的面板默认发布此开关。参阅[语音助手](/zh-hans/manage/voice-assistant/#settings)。                                                                                                                                                    |
| **室内噪声水平**                                           | 此传感器默认发布，仅在**室内噪声传感器**开启时报告读数。                                                                                                                                                                                       |
| **室内噪声传感器**、**自适应语音音量**                     | 开关，创建时处于禁用状态。                                                                                                                                                                                                                     |
| **安静房间中的自适应音量**                                 | 数值实体，创建时处于禁用状态。                                                                                                                                                                                                                 |
| **电池电量**、**电池状态**、**电池温度**、**电池健康状况** | 传感器，仅在面板确实装有电池时提供。                                                                                                                                                                                                           |
| **外部电源已连接**                                         | 二元传感器，仅在面板确实装有电池时提供。                                                                                                                                                                                                       |
| **面板可用存储空间**                                       | 此诊断传感器报告面板数据存储区的剩余空间，属性中列出各项占用情况。                                                                                                                                                                             |
| **每日存储写入量**                                         | 此诊断传感器显示面板在过去一天内向存储设备写入的数据量，单位为 MiB。该传感器会在一天后出现，且仅适用于能上报此数据的面板。请参阅[面板存储写入量](/zh-hans/home-assistant/repairs/#panel-storage-writes)。                                      |
| **识别**                                                   | 按下此按钮后，面板会短暂全屏显示其名称，同时 LED 闪烁。触摸面板即可停止。                                                                                                                                                                      |
| **手势**                                                   | 此事件实体报告由 Home Assistant 执行操作的手势。参阅[内置渲染器](/zh-hans/manage/built-in-renderer/)。                                                                                                                                         |
| **蓝牙代理**                                               | 此开关在创建时处于禁用状态，默认关闭，也可在设置页面找到。它将面板收到的蓝牙广播转发给 Home Assistant 的蓝牙集成。从 1.1.0-rc2 起，Home Assistant 还可以连接面板附近的设备，但必须先配对的设备除外。关闭此开关或移除面板后，扫描器也会被移除。 |
| **隐藏 Android 系统栏**                                    | 配置开关，创建时处于禁用状态。                                                                                                                                                                                                                 |
| **触摸空闲延迟**                                           | 以秒为单位的配置数值实体，创建时处于禁用状态。                                                                                                                                                                                                 |
| **屏幕截图**、**当前页面**                                 | 从 1.1.0-rc2 起，分别提供显示面板屏幕截图的摄像头和显示当前打开的仪表盘页面的传感器。创建时均处于禁用状态。任何能查看“屏幕截图”的人都能看到面板屏幕上的内容。                                                                                  |
| **仪表盘缩放比例**、**自动亮度上限**                       | 从 1.1.0-rc2 起，提供以百分比表示的数值配置项，创建时均处于禁用状态。自动亮度需要根据光线传感器的读数调节，亮度上限设置才会生效。                                                                                                              |
| **重启仪表盘应用**                                         | 从 1.1.0-rc2 起提供此按钮，创建时处于禁用状态。请参阅[使用条件](/zh-hans/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app)。                                                                                         |

<a id="the-panels-own-pages-and-endpoints"></a>

## 面板自身页面与端点

在 Home Assistant 的面板设备页面选择**访问**，即可在侧边栏中打开面板。如果 Home Assistant 无法访问面板，**访问**链接会指向面板自身的地址。

您也可以在浏览器中输入面板地址，例如 `http://<panel>:8888/`。默认端口为 `8888`。

| 路径                          | 用途                                                                                                                                                                                                                         |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | 面板状态、能力、诊断和仪表盘预览。仅当 Home Assistant 无法访问面板时，设备的 `configuration_url` 才会指向此页面。                                                                                                            |
| `/setup`                      | 首次运行和重置后的引导流程，用于设置身份、连接、渲染器、主仪表盘和实体筛选。                                                                                                                                                 |
| `/configure`                  | 渲染器和面板行为设置。                                                                                                                                                                                                       |
| `/profiles`                   | 在 1.0 版面板应用中，用于选择和查看设备配置文件以及编写 YAML。在 1.1 版面板应用中，直接发往此页面的请求在到达该页面后会收到 `404` 响应。使用 Panel Assistant 1.1 时，请在 Home Assistant 中选择**所有面板** → **配置文件**。 |
| `/entities`                   | 内置渲染器的实体学习、策略和覆盖设置。由 Panel Assistant 1.1 管理筛选器时，此路径返回 `410`，请在 Home Assistant 中选择**所有面板** → **实体筛选**。                                                                         |
| `/install`                    | 软件、备份、恢复和维护操作。                                                                                                                                                                                                 |
| `/logs`                       | 在 1.0 版面板应用中，提供已脱敏的实时应用日志。使用 Panel Assistant 1.1 时，请在 Home Assistant 中选择**所有面板** → **日志**。                                                                                              |
| `/health` 和 `/api/v1/health` | 单行[健康报告](#the-health-line)。                                                                                                                                                                                           |
| `/diag` 和 `/api/v1/diag`     | 纯文本诊断报告。分享前请先检查。                                                                                                                                                                                             |
| `/ui`                         | 面板自身页面使用的套接字。它不是脚本接口，可能随版本变化。                                                                                                                                                                   |

请将面板的 HTTP 服务置于可信网络中，切勿将其直接暴露到互联网。参阅[安全参考](/zh-hans/reference/security/)。

在浏览器的隐私窗口中打开设置页面上的登录链接，即可避免在面板上输入 Home Assistant 凭据。登录流程必须在十分钟内返回同一面板地址。

<a id="the-health-line"></a>

### 健康状态行

| 字段                                 | 含义                                                                                                                                                                    |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`、`shutting_down`、`starting`、`back_online` 或 `connection_lost`。`connection_lost` 表示未收到关闭通知便断开连接。                                             |
| `ha_reason=<reason>`                 | 始终与 `ha` 一同发送，取值为 `restart`、`host_reboot`、`core_update` 或 `unknown`。                                                                                     |
| `ha_net=<verdict>`                   | 与 Home Assistant 连接的实测状况，分为正常、警告或严重。应用启动后的前三分钟只报告 `ha_net=settling`。                                                                  |
| `ha_resp=<healthy\|warning\|severe>` | Home Assistant 的响应速度。超过 5% 的响应耗时超过 250 毫秒，且这样的响应至少有两次时，判定为警告。严重等级采用相同规则，但阈值为 1,000 毫秒。此字段绝不会触发面板警告。 |
| `ha_net_p95=<ms>`                    | WebSocket 探测往返时间的第 95 百分位数，尚无探测收到响应时为 `-1`。                                                                                                     |
| `ha_net_n=<count>`                   | 时间窗口内的探测次数。                                                                                                                                                  |
| `ha_net_miss=<count>`                | 未收到响应的探测次数。                                                                                                                                                  |
| `ha_net_age=<ms>`                    | 距上次探测收到响应的时间，从未收到响应时为 `-1`。                                                                                                                       |

面板登录 Home Assistant 后，`ha_net` 和 `ha_resp` 字段就会出现，重新连接期间也会保留。当面板上没有任何功能需要该连接，或面板已放弃连接时，这两个字段会消失。

`ha_net` 使用最近六组 ICMP 回显（ping）探测结果，包括延迟和丢包情况。如果不支持 ping 或从未收到 ping 响应，则改用五分钟内的 WebSocket 探测结果：

- **警告：** 未响应比例超过 5%，且至少有两次未响应。
- **严重：** 连续两次未响应。

由 Home Assistant 自身引起的故障，例如重启或服务器繁忙，不计为丢包。

<a id="network-lines-in-the-diagnostics-report"></a>

### 诊断报告中的网络信息行

| 行                                            | 含义                                                                                                                                   |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                | `ha_net` 和 `ha_resp` 的判定结果，不包含 Home Assistant 地址、网络名称或单次测量样本。                                                 |
| `[ha-path-probe]`                             | ping 探测结果。`state=unsupported` 表示 Android 不允许应用执行 ping。`state=unproven` 表示尚未收到任何 ping 响应，这种情况不计为丢包。 |
| `family=ipv4`、`family=ipv6` 或 `family=none` | `[ha-path-probe]` 的一部分，表示连接 Home Assistant 所用的地址族。`none` 表示未知。                                                    |

<a id="the-rest-api-is-deprecated"></a>

## REST API 已弃用

`/api/v1` 下的 REST API 已弃用。如果脚本通过这些地址调用面板，请改用面板的 [Home Assistant 实体与服务](#automating-a-panel-from-home-assistant)。

| 响应  | JSON `error`   | 返回条件                  |
| ----- | -------------- | ------------------------- |
| `410` | `gone`         | 该路径已停用。            |
| `403` | `rest_api_off` | **REST API** 设置已关闭。 |

使用 1.1 版面板应用且面板由 Panel Assistant 1.1 接管后，**REST API** 默认关闭。健康状态和诊断仍可访问，但需通过各自的检查。来自面板自身的请求和 Panel Assistant 获准执行的读取操作也一样。

**REST API** 关闭时，从其他设备访问内置页面只能查看内容。请在面板本身或 Panel Assistant 侧边栏中进行更改。

从备份恢复时，如果恢复未完成，面板会开启 **REST API**。恢复完成后，当前设置保持不变。参阅[如果恢复未完成](/zh-hans/manage/updates-and-recovery/#if-a-restore-does-not-complete)。

<a id="pairing-and-discovery"></a>

## 配对与发现

面板在您的网络上广播 `_ha-paneld._tcp.local.` 服务，并附带版本、功能、路由和友好名称。如果广播消失且重试失败，诊断会发出警告。
