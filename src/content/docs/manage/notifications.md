---
title: Notifications
description: Show Home Assistant notifications on a panel as cards with pictures, buttons and a countdown, using the same options as the Companion app.
---

This needs Panel Assistant 1.1, the 1.1 panel app and the [built-in renderer](/manage/built-in-renderer/).

1. On the panel's **Configure** page, open the advanced settings and turn on **Panel notifications** in the System section.
2. In Home Assistant, open **Tools → Actions** and type `panel_assistant`. Find your panel's action: `notify.panel_assistant_`, then the panel's name and a code.
3. Use that action in an automation, with the message and options from a Companion app automation if you have one. Unsupported options, such as a video, an attachment or a reply button, make the action fail.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="A time-sensitive notification card, Garage door open, with Close it, Leave open and Dismiss buttons, over a dark dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="A time-sensitive notification card, Garage door open, with Close it, Leave open and Dismiss buttons, over a light dashboard">

## Example with buttons

Replace `notify.panel_assistant_living_room_panel` with your panel's action. The second automation closes the door when someone taps **Close it**.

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

## Choose how much it interrupts

Set `interruption-level` under `push`.

| Level                           | On the panel                      |
| ------------------------------- | --------------------------------- |
| `passive`, `active` or none set | A card                            |
| `time-sensitive`                | A card, with a chime              |
| `critical`                      | A card edged in red, with a chime |

Every message lights a dark screen. The card stays until someone deals with it, its `timeout` passes or Home Assistant removes the message. For an everyday message that should leave by itself, set `timeout`.

Notifications do not light an LED. Only panels that support notification audio can play the chime.

## Options

Put these beside `tag` in the example.

| Option         | What it does                                                                                                                                                                        |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Adds up to three buttons. A tap fires the `mobile_app_notification_action` event, then removes the message. `action: URI` opens a Home Assistant page, such as `/lovelace/cameras`. |
| `sticky: true` | Keeps the message after a button tap.                                                                                                                                               |
| `timeout: 300` | Removes the card after 300 seconds, with a countdown on **Dismiss**. The message stays in the Notifications list.                                                                   |
| `tag`          | A new message with the same tag replaces the card.                                                                                                                                  |
| `image`        | Shows a picture beside the title, such as `/api/image_proxy/image.north_camera_fox`.                                                                                                |

The picture must be a JPEG or PNG from your own Home Assistant. It is skipped if it is over 1024 pixels on either side or over 2 MiB.

The card shows text as written, without Markdown. Long text may be shortened on the card, but not in the Notifications list.

## Close or dismiss a message

- **Close** puts the card away and leaves the message in Home Assistant's **Notifications** list. A card with your own buttons has no **Close**.
- **Dismiss** removes the message from every dashboard. If you added buttons, it also fires the `mobile_app_notification_cleared` event.

The panel may have missed a listed message while offline.
