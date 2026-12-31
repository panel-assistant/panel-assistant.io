---
title: '通知'
description: '使用与 Companion 应用相同的选项，在面板上以卡片形式显示 Home Assistant 通知，卡片可包含图片、摄像头实时画面、按钮和倒计时。'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

此功能需要 Panel Assistant 1.1、1.1 版面板应用和[内置渲染器](/zh-hans/manage/built-in-renderer/)。

1. 在面板的**配置**页面上，打开高级设置，在“系统”部分开启**面板通知**。
2. 在 Home Assistant 中，打开**工具 → 动作**，输入 `panel_assistant`。找到你的面板对应的动作，其名称以 `notify.panel_assistant_` 开头，后接面板名称和一段代码。
3. 在自动化中使用该动作。如果已有 Companion 应用的自动化，可以沿用其中的消息和选项。使用不支持的选项（如视频、附件或回复按钮）会导致动作执行失败。

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="深色仪表盘上方显示一张“车库门已打开”的时效性通知卡片，带有“关门”“保持开启”和“忽略”按钮">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="浅色仪表盘上方显示一张“车库门已打开”的时效性通知卡片，带有“关门”“保持开启”和“忽略”按钮">

<a id="example-with-buttons"></a>

## 带按钮的示例

将 `notify.panel_assistant_living_room_panel` 替换为你的面板对应的动作。当有人轻点**关门**时，第二个自动化会关闭车库门。

```yaml
automation:
  - alias: 'Garage left open'
    triggers:
      - trigger: state
        entity_id: cover.garage_door
        to: 'open'
        for: '00:15:00'
    actions:
      - action: notify.panel_assistant_living_room_panel
        data:
          title: 'Garage door open'
          message: 'The garage door has been open for 15 minutes.'
          data:
            tag: garage
            push:
              interruption-level: time-sensitive
            actions:
              - action: CLOSE_GARAGE
                title: 'Close it'
              - action: LEAVE_GARAGE
                title: 'Leave open'

  - alias: 'Close the garage from the panel'
    triggers:
      - trigger: event
        event_type: mobile_app_notification_action
        event_data:
          action: CLOSE_GARAGE
    actions:
      - action: cover.close_cover
        target:
          entity_id: cover.garage_door
```

<a id="choose-how-much-it-interrupts"></a>

## 选择通知的打扰程度

在 `push` 下设置 `interruption-level`。

| 级别                         | 面板上的表现                     |
| ---------------------------- | -------------------------------- |
| `passive`、`active` 或未设置 | 显示卡片                         |
| `time-sensitive`             | 显示卡片并播放提示音             |
| `critical`                   | 显示带红色边框的卡片并播放提示音 |

只有 `time-sensitive` 和 `critical` 消息会点亮已熄灭的屏幕。对于其他消息，如果屏幕在消息的 `ttl` 有效期内亮起，就会显示该消息。有效期默认为 60 秒。

卡片会一直显示，直到有人处理它、达到 `timeout` 指定的时限，或 Home Assistant 移除该消息。对于需要自动消失的日常消息，请设置 `timeout`。

通知不会点亮 LED。只有支持通知音频的面板才能播放提示音。

<a id="show-a-live-doorbell-camera"></a>

## 显示门铃摄像头的实时画面

需要 1.1.0-rc2 或更高版本。用 `entity_id` 指定摄像头，卡片就会播放该摄像头的实时画面。

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="深色仪表盘上方显示一张标题为“有人在门口”的时效性通知卡片，访客手持包裹的实时画面铺满整张卡片，卡片上有“解锁”和“清除”按钮">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="浅色仪表盘上方显示一张标题为“有人在门口”的时效性通知卡片，访客手持包裹的实时画面铺满整张卡片，卡片上有“解锁”和“清除”按钮">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Someone is at the door'
      message: 'The doorbell rang.'
      data:
        entity_id: camera.front_door
        tag: doorbell
        timeout: 180
        push:
          interruption-level: time-sensitive
        actions:
          - action: UNLOCK_DOOR
            title: 'Unlock'
```

摄像头画面静音播放，最长两分钟，播放期间屏幕保持常亮。播放结束后，或面板无法播放时，卡片会显示一张定期刷新的静态图片，并标注**非实时**。

如果摄像头能播放声音且面板配有麦克风，卡片上还会显示**对讲**按钮，可进行最长 10 分钟的免提通话。

<a id="options"></a>

## 选项

将这些选项与示例中的 `tag` 放在同一层级。

| 选项           | 作用                                                                                                                                                       |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | 最多添加三个按钮。点按按钮会触发 `mobile_app_notification_action` 事件，然后移除消息。`action: URI` 会打开 Home Assistant 页面，例如 `/lovelace/cameras`。 |
| `sticky: true` | 点按按钮后保留消息。                                                                                                                                       |
| `timeout: 300` | 300 秒后移除卡片，**清除**按钮上显示倒计时。消息仍保留在通知列表中。                                                                                       |
| `tag`          | 带有相同标签的新消息会替换当前卡片。                                                                                                                       |
| `entity_id`    | 在卡片上播放摄像头画面，例如 `camera.front_door`。                                                                                                         |
| `image`        | 在标题旁显示图片，例如 `/api/image_proxy/image.north_camera_fox`。                                                                                         |

图片必须是来自你自己的 Home Assistant 的 JPEG 或 PNG 文件。如果图片任一边超过 1024 像素或文件大小超过 2 MiB，则会跳过该图片。

卡片按原文显示文本，不解析 Markdown。较长的文本在卡片上可能会被截短，但在通知列表中会完整显示。

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## 清除消息

选择**清除**会从所有仪表盘移除该消息。如果你添加了按钮，还会触发 `mobile_app_notification_cleared` 事件。

面板离线期间可能漏收了列表中的消息。
