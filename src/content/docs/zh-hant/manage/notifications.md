---
title: '通知'
description: '使用與 Companion 應用程式相同的選項，在面板上以卡片顯示 Home Assistant 通知，卡片可包含圖片、攝影機即時畫面、按鈕和倒數計時。'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

此功能需要 Panel Assistant 1.1、1.1 版面板應用程式及[內建算繪器](/zh-hant/manage/built-in-renderer/)。

1. 在面板的**設定**頁面上，開啟進階設定，在「系統」區段啟用**面板通知**。
2. 在 Home Assistant 中，開啟**工具 → 動作**並輸入 `panel_assistant`。找出您面板的動作名稱，開頭為 `notify.panel_assistant_`，後面接著面板名稱和一組代碼。
3. 在自動化中使用該動作。如果您已有 Companion 應用程式的自動化，可沿用其中的訊息和選項。使用不支援的選項，例如影片、附件或回覆按鈕，會導致動作失敗。

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="深色儀表板上方顯示「車庫門已開啟」時效性通知卡片，附有「關門」、「保持開啟」和「關閉通知」按鈕">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="淺色儀表板上方顯示「車庫門已開啟」時效性通知卡片，附有「關門」、「保持開啟」和「關閉通知」按鈕">

<a id="example-with-buttons"></a>

## 含按鈕的範例

將 `notify.panel_assistant_living_room_panel` 換成您面板的動作。有人輕觸**關門**時，第二項自動化就會關上車庫門。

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

## 選擇通知的干擾程度

在 `push` 下設定 `interruption-level`。

| 等級                         | 面板上的呈現方式         |
| ---------------------------- | ------------------------ |
| `passive`、`active` 或未設定 | 顯示卡片                 |
| `time-sensitive`             | 顯示卡片並播放提示音     |
| `critical`                   | 顯示紅框卡片並播放提示音 |

只有 `time-sensitive` 和 `critical` 訊息會讓已熄滅的螢幕亮起。其他訊息則會在螢幕於訊息的 `ttl` 期限內亮起時顯示。若未另行設定，期限為 60 秒。

卡片會持續顯示，直到有人處理、`timeout` 到期，或 Home Assistant 移除訊息。若希望日常訊息自動消失，請設定 `timeout`。

通知不會點亮 LED。只有支援通知音效的面板才能播放提示音。

<a id="show-a-live-doorbell-camera"></a>

## 顯示門鈴攝影機即時畫面

需要 1.1.0-rc2 或更新版本。用 `entity_id` 指定攝影機，卡片就會播放即時畫面。

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="深色儀表板上方顯示「有人在門口」時效性通知卡片，卡片中滿版顯示攝影機拍到的訪客手持包裹的即時畫面，並附有「解鎖」和「清除」按鈕">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="淺色儀表板上方顯示「有人在門口」時效性通知卡片，卡片中滿版顯示攝影機拍到的訪客手持包裹的即時畫面，並附有「解鎖」和「清除」按鈕">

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

攝影機畫面會靜音播放，最長兩分鐘，播放期間螢幕會保持亮起。兩分鐘後，或面板無法播放時，卡片會顯示定期更新的靜態影像，並標示**非即時畫面**。

如果攝影機能播放聲音，且面板有麥克風，卡片上還會有**對講**按鈕，可進行最長 10 分鐘的免持通話。

<a id="options"></a>

## 選項

將這些選項加到範例中，與 `tag` 同一層級。

| 選項           | 功能                                                                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `actions`      | 最多可新增三個按鈕。輕觸按鈕會觸發 `mobile_app_notification_action` 事件，接著移除訊息。`action: URI` 會開啟 Home Assistant 頁面，例如 `/lovelace/cameras`。 |
| `sticky: true` | 輕觸按鈕後保留訊息。                                                                                                                                         |
| `timeout: 300` | 300 秒後移除卡片，並在**清除**按鈕上顯示倒數計時。訊息會保留在通知清單中。                                                                                   |
| `tag`          | 標籤相同的新訊息會取代這張卡片。                                                                                                                             |
| `entity_id`    | 在卡片上播放指定攝影機的畫面，例如 `camera.front_door`。                                                                                                     |
| `image`        | 在標題旁顯示圖片，例如 `/api/image_proxy/image.north_camera_fox`。                                                                                           |

圖片必須來自您自己的 Home Assistant，且格式必須為 JPEG 或 PNG。若寬度或高度超過 1024 像素，或檔案大小超過 2 MiB，就會略過該圖片。

卡片會原樣顯示文字，不套用 Markdown 格式。過長的文字在卡片上可能會截短，但在通知清單中會完整顯示。

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## 清除訊息

**清除**會從所有儀表板移除該訊息。如果你新增了按鈕，還會觸發 `mobile_app_notification_cleared` 事件。

面板離線時，可能錯過了清單中的某則訊息。
