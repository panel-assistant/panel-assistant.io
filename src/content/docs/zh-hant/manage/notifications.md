---
title: 通知
description: 在面板上以通知卡片顯示 Home Assistant 通知，支援圖片、按鈕及倒數計時，並沿用 Companion 應用程式的選項。
---

這項功能隨 Panel Assistant 1.1 提供。

Home Assistant 自動化發送通知給面板後，通知會以符合面板風格的卡片顯示在儀表板上。深色儀表板上的卡片採淺色，淺色儀表板上的卡片採深色。可用的選項與手機的 Home Assistant Companion 應用程式相同。原本為手機編寫的自動化，只要更換通知動作就能用在面板上。

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="標題為「Garage door open」的時效性通知卡片，帶有「Close it」、「Leave open」和「Dismiss」按鈕，顯示於深色儀表板上">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="標題為「Garage door open」的時效性通知卡片，帶有「Close it」、「Leave open」和「Dismiss」按鈕，顯示於淺色儀表板上">

<a id="turn-it-on"></a>

## 啟用面板通知

在面板的**設定**（**Configure**）頁面開啟進階設定，在**系統**（**System**）下啟用**面板通知**（**Panel notifications**）。儀表板會重新載入一次。

每部面板在 Home Assistant 中都有自己的通知動作。名稱以 `notify.panel_assistant_` 開頭，接著是面板名稱與代碼。若要找到這個動作，請開啟**設定 → 工具 → 操作**並輸入 `panel_assistant`。下方範例使用 `notify.panel_assistant_living_room_panel`，請換成你自己的面板通知動作。

<a id="how-a-message-appears"></a>

## 訊息的顯示方式

每則訊息都會加入 Home Assistant 的**通知提示**（**Notifications**）清單，可稍後閱讀或清除。清單是共用的。清除訊息後，所有儀表板上的這則通知都會消失。

和手機上的通知一樣，通知是否會打斷你目前的操作，取決於中斷層級。

| 層級               | 面板上的顯示方式                        |
| ------------------ | --------------------------------------- |
| `passive` 或未指定 | 沒有按鈕時，只會出現在通知清單          |
| `active`           | 顯示 5 秒的小型提示，有圖片時顯示為卡片 |
| `time-sensitive`   | 顯示 10 秒的卡片                        |
| `critical`         | 顯示 20 秒的紅框卡片                    |

有按鈕的訊息一定會以卡片顯示，並留在面板上直到有人處理。通知不會喚醒螢幕或點亮 LED。面板應用程式與整合都使用 1.1 版時，支援通知音效的面板可為 `time-sensitive` 和 `critical` 訊息播放內建提示音。有效的 `push.sound` 值可以在任何中斷層級要求播放同一種提示音，並沿用面板本身的音訊設定。

按**關閉**（**Close**）會收起卡片，訊息仍留在通知清單。按**清除**（**Dismiss**）會從 Home Assistant 移除訊息。按**查看通知**（**View notifications**）會開啟清單。

<a id="buttons"></a>

## 按鈕

可以用與 Companion 應用程式相同的方式加入最多三個按鈕。卡片會一直顯示，直到有人點選按鈕或**清除**、超過 `timeout` 設定的時間，或訊息從 Home Assistant 移除。

- 點選按鈕會觸發 `mobile_app_notification_action` 事件，所以原本回應手機通知按鈕的自動化也會回應面板的按鈕。點選後會移除訊息，除非已設定 `sticky: true`。
- **清除**會觸發 `mobile_app_notification_cleared`。
- 使用 `action: URI` 的按鈕會開啟自己的 Home Assistant 頁面，例如 `/lovelace/cameras`。
- 新訊息若有相同的 `tag`，會取代正在顯示的卡片。

小面板若無法將按鈕排在同一列，就會每列放兩個按鈕。如果訊息還是放不下，文字會以整行為單位截短並在末尾顯示省略號。完整內容仍可在通知清單查看。

<a id="examples"></a>

## 範例

<a id="garage-door-left-open"></a>

### 車庫門未關

這張有時效性的通知卡片有兩個按鈕。第一個是主要動作，另一個自動化會回應這個動作並關上車庫門。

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

<a id="water-leak"></a>

### 漏水

層級為 `critical` 的通知卡片有紅色邊框。`sticky` 會讓卡片在按下按鈕後繼續顯示。因此，按 **Silence** 後，尚未處理的漏水通知仍在畫面上。按**清除**才會移除。

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="標題為「Water leak」的緊急通知卡片，帶有紅色邊框，以及「Shut off water」、「Silence」和「Dismiss」按鈕，顯示於深色儀表板上">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="標題為「Water leak」的緊急通知卡片，帶有紅色邊框，以及「Shut off water」、「Silence」和「Dismiss」按鈕，顯示於淺色儀表板上">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Water leak'
      message: 'The sensor under the kitchen sink is wet.'
      data:
        tag: leak
        sticky: true
        push:
          interruption-level: critical
        actions:
          - action: WATER_OFF
            title: 'Shut off water'
          - action: LEAK_SILENCE
            title: 'Silence'
```

<a id="a-card-that-leaves-on-its-own"></a>

### 自動收起的卡片

設定 `timeout` 秒數後，**清除**按鈕會倒數卡片剩餘的時間。歸零時，卡片會從面板消失，訊息仍留在通知清單。

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="標題為「Front door unlocked」的時效性通知卡片，帶有「Lock it」按鈕，以及從 4:59 開始倒數的「Dismiss」按鈕，顯示於深色儀表板上">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="標題為「Front door unlocked」的時效性通知卡片，帶有「Lock it」按鈕，以及從 4:59 開始倒數的「Dismiss」按鈕，顯示於淺色儀表板上">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Front door unlocked'
      message: 'The front door has been unlocked for 10 minutes.'
      data:
        tag: front_door
        timeout: 300
        push:
          interruption-level: time-sensitive
        actions:
          - action: LOCK_DOOR
            title: 'Lock it'
```

<a id="a-camera-picture"></a>

### 攝影機圖片

圖片會以方塊顯示在標題旁。這裡使用的是攝影機偵測時擷取的快照。

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="標題為「Fox outside」的通知卡片，標題旁有攝影機拍到的狐狸照片，顯示於深色儀表板上">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="標題為「Fox outside」的通知卡片，標題旁有攝影機拍到的狐狸照片，顯示於淺色儀表板上">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Fox outside'
      message: 'The north camera saw a fox.'
      data:
        image: /api/image_proxy/image.north_camera_fox
        push:
          interruption-level: active
```

圖片必須來自你自己的 Home Assistant，每邊不可超過 1024 像素，檔案最多 2 MiB。像高解析度攝影機的完整畫格若超過限制，面板會略過圖片，只顯示文字。上方範例所用的偵測快照符合限制。

<a id="a-reminder-with-a-button"></a>

### 有按鈕的提醒

和多數手機自動化一樣，這個範例沒有指定中斷層級。卡片會顯示是因為它有按鈕，直到按下 **Done** 或**清除**才會收起。

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="標題為「Bin day tomorrow」的通知卡片，帶有「Done」和「Dismiss」按鈕，顯示於深色儀表板上">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="標題為「Bin day tomorrow」的通知卡片，帶有「Done」和「Dismiss」按鈕，顯示於淺色儀表板上">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Bin day tomorrow'
      message: 'Put the green bin out tonight.'
      data:
        tag: bins
        actions:
          - action: BINS_DONE
            title: 'Done'
```

<a id="plain-text"></a>

### 純文字

層級為 `active` 且沒有圖片或按鈕的通知會以小型提示顯示在螢幕底部 5 秒。點一下提示即可開啟通知清單。

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="畫面底部標題為「Laundry ready」的小型提示，帶有關閉按鈕，顯示於深色儀表板上">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="畫面底部標題為「Laundry ready」的小型提示，帶有關閉按鈕，顯示於淺色儀表板上">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Laundry ready'
      message: 'The washing machine has finished.'
      data:
        push:
          interruption-level: active
```

<a id="on-a-larger-panel"></a>

## 使用較大的面板

在 10 吋面板上，卡片會維持相同設計，最寬為 600 像素。

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="10 吋面板上的「Water leak」卡片，顯示於深色儀表板上">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="10 吋面板上的「Water leak」卡片，顯示於淺色儀表板上">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="10 吋面板上的「Front door unlocked」卡片，顯示於深色儀表板上">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="10 吋面板上的「Front door unlocked」卡片，顯示於淺色儀表板上">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="10 吋面板上的「Fox outside」卡片，顯示於深色儀表板上">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="10 吋面板上的「Fox outside」卡片，顯示於淺色儀表板上">

<a id="what-a-panel-does-not-do"></a>

## 面板通知的限制

面板離線時，訊息仍可能加入通知清單，但面板不一定有顯示。卡片會照原樣顯示文字，不會解析 Markdown。想讓面板朗讀訊息，請使用[文字轉語音](/zh-hant/manage/text-to-speech/)。
