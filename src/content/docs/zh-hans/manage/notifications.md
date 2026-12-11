---
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
title: 通知
description: 在面板上以卡片形式显示 Home Assistant 通知，支持图片、按钮和倒计时。 using the same options as the Companion app.
---

此功能随 Panel Assistant 1.1 提供。

Home Assistant 自动化向面板发送通知后，通知会以符合面板自身样式的卡片叠加在仪表盘上。深色仪表盘显示浅色卡片，浅色仪表盘显示深色卡片。 <span lang="en">The options are the ones the Home Assistant Companion app uses on a phone, so an automation you already wrote for your phone works on a panel by changing only the notify action.</span>

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="深色仪表盘上显示一张标题为“车库门开着”的时效性通知卡片，带有“关门”“保持打开”和“清除”按钮">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="浅色仪表盘上显示一张标题为“车库门开着”的时效性通知卡片，带有“关门”“保持打开”和“清除”按钮">

<a id="turn-it-on"></a>

## 启用通知

在面板的**设置**页面打开高级设置，然后在“系统”部分启用**面板通知**。仪表盘会重新加载一次。

每台面板在 Home Assistant 中都有自己的通知操作。名称以 `notify.panel_assistant_` 开头，后接面板名称和一段代码。要查找此操作，请打开**开发者工具 → 操作**，然后输入 `panel_assistant`。以下示例使用 `notify.panel_assistant_living_room_panel`，请将其换成您自己面板的操作。

<a id="how-a-message-appears"></a>

## 消息如何显示

每条消息都会进入 Home Assistant 自身的**通知**列表，您可以稍后阅读或清除。各仪表盘共用此列表，清除消息会将其从所有仪表盘中删除。

与手机上一样，消息的打扰程度取决于其中断级别。

| 级别               | 面板上的表现                        |
| ------------------ | ----------------------------------- |
| `passive` 或未指定 | 仅保留在通知列表中，不打扰用户      |
| `active`           | 显示小提示 5 秒，有图片时显示为卡片 |
| `time-sensitive`   | 显示卡片 10 秒                      |
| `critical`         | 显示带红色边框的卡片 20 秒          |

<span lang="en">A message with buttons is always a card, and it stays on the panel until someone deals with it.</span> <span lang="en">Nothing on this page wakes the screen, plays a sound or lights an LED.</span>

**关闭**会收起卡片，消息继续保留在通知列表中。**清除**会从 Home Assistant 删除消息。**查看通知**会打开列表。

<a id="buttons"></a>

## 按钮

您最多可以添加三个按钮，添加方式与 Companion 应用相同。 <span lang="en">The card then stays until someone taps a button or Dismiss, its `timeout` passes, or the message is removed from Home Assistant.</span>

- 点按按钮会触发 `mobile_app_notification_action` 事件，因此响应手机通知按钮的自动化也能响应面板上的按钮。之后消息会被删除，除非设置了 `sticky: true`。
- 清除通知会触发 `mobile_app_notification_cleared`。
- 设置了 `action: URI` 的按钮会打开您的 Home Assistant 中的页面，例如 `/lovelace/cameras`。
- 带有同一 `tag` 的新消息会替换当前显示的卡片。

如果小面板无法将按钮排在同一行，按钮会改为每行两个。如果消息仍然放不下，文本会在最后一个完整行处截断，并以省略号结尾。完整文本仍保留在通知列表中。

<a id="examples"></a>

## 示例

<a id="garage-door-left-open"></a>

### 车库门一直开着

这是一张带有两个按钮的时效性通知卡片。第一个按钮是主要操作，另一条自动化会在点按它后关闭车库门。

```yaml
automation:
  - alias: '车库门忘了关'
    triggers:
      - trigger: state
        entity_id: cover.garage_door
        to: 'open'
        for: '00:15:00'
    actions:
      - action: notify.panel_assistant_living_room_panel
        data:
          title: '车库门开着'
          message: '车库门已经打开 15 分钟。'
          data:
            tag: garage
            push:
              interruption-level: time-sensitive
            actions:
              - action: CLOSE_GARAGE
                title: '关门'
              - action: LEAVE_GARAGE
                title: '保持打开'

  - alias: '从面板关闭车库门'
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

<a id="water-leak"></a>

### 漏水

严重级别的通知卡片带有红色边框。`sticky` 使卡片在按下按钮后仍保留，因此点按“静音”不会隐藏尚未处理的漏水通知。点按“清除”则会删除该通知。

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="深色仪表盘上显示一张标题为“漏水”的严重通知卡片，带有红色边框及“关水”“静音”和“清除”按钮">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="浅色仪表盘上显示一张标题为“漏水”的严重通知卡片，带有红色边框及“关水”“静音”和“清除”按钮">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: '漏水'
      message: '厨房水槽下的传感器检测到有水。'
      data:
        tag: leak
        sticky: true
        push:
          interruption-level: critical
        actions:
          - action: WATER_OFF
            title: '关水'
          - action: LEAK_SILENCE
            title: '静音'
```

<a id="a-card-that-leaves-on-its-own"></a>

### 自动消失的卡片

设置以秒为单位的 `timeout` 后，“清除”按钮会倒计时显示卡片的剩余时间。倒计时归零时，卡片会从面板上消失，消息仍保留在通知列表中。

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="深色仪表盘上显示一张标题为“入户门未上锁”的时效性通知卡片，带有“锁门”按钮和从 4:59 开始倒计时的“清除”按钮">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="浅色仪表盘上显示一张标题为“入户门未上锁”的时效性通知卡片，带有“锁门”按钮和从 4:59 开始倒计时的“清除”按钮">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: '入户门未上锁'
      message: '入户门已有 10 分钟未上锁。'
      data:
        tag: front_door
        timeout: 300
        push:
          interruption-level: time-sensitive
        actions:
          - action: LOCK_DOOR
            title: '锁门'
```

<a id="a-camera-picture"></a>

### 摄像头图片

图片以小图块的形式显示在标题旁。这里的图片是摄像头检测到目标时拍摄的快照。

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="深色仪表盘上显示一张标题为“外面有只狐狸”的通知卡片，标题旁有摄像头拍到的狐狸照片">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="浅色仪表盘上显示一张标题为“外面有只狐狸”的通知卡片，标题旁有摄像头拍到的狐狸照片">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: '外面有只狐狸'
      message: '北侧摄像头拍到了一只狐狸。'
      data:
        image: /api/image_proxy/image.north_camera_fox
        push:
          interruption-level: active
```

图片必须来自您自己的 Home Assistant，任一边长不得超过 1024 像素，文件大小不得超过 2 MiB。更大的图片（如高分辨率摄像头的完整画面）会被跳过，仅显示文字。上例中的此类检测快照符合大小要求。

<a id="a-reminder-with-a-button"></a>

### 带按钮的提醒

与大多数手机自动化一样，此例没有设置中断级别。由于消息带有按钮，卡片仍会显示，直到有人点按“完成”或“清除”。

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="深色仪表盘上显示一张标题为“明天收垃圾”的通知卡片，带有“完成”和“清除”按钮">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="浅色仪表盘上显示一张标题为“明天收垃圾”的通知卡片，带有“完成”和“清除”按钮">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: '明天收垃圾'
      message: '今晚把绿色垃圾桶放到外面。'
      data:
        tag: bins
        actions:
          - action: BINS_DONE
            title: '完成'
```

<a id="plain-text"></a>

### 纯文本

没有图片或按钮的 `active` 消息会在屏幕底部显示为小提示，持续 5 秒。点按提示可打开通知列表。

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="深色仪表盘底部显示一条标题为“衣服洗好了”的小提示，带有关闭按钮">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="浅色仪表盘底部显示一条标题为“衣服洗好了”的小提示，带有关闭按钮">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: '衣服洗好了'
      message: '洗衣机已完成洗涤。'
      data:
        push:
          interruption-level: active
```

<a id="on-a-larger-panel"></a>

## 在尺寸较大的面板上

在 10 英寸面板上，卡片样式保持一致，最大宽度为 600 像素。

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="10 英寸面板的深色仪表盘上显示“漏水”卡片">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="10 英寸面板的浅色仪表盘上显示“漏水”卡片">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="10 英寸面板的深色仪表盘上显示“入户门未上锁”卡片">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="10 英寸面板的浅色仪表盘上显示“入户门未上锁”卡片">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="10 英寸面板的深色仪表盘上显示“外面有只狐狸”卡片">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="10 英寸面板的浅色仪表盘上显示“外面有只狐狸”卡片">

<a id="what-a-panel-does-not-do"></a>

## 面板显示的限制

面板离线时，消息仍可进入通知列表，但未必在面板上显示。卡片会按原文显示文本，不应用 Markdown 格式。 <span lang="en">To have a panel speak a message, use [text-to-speech](/zh-hans/manage/text-to-speech/).</span>
