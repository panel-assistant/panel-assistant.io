---
title: 'Benachrichtigungen'
description: 'Zeige Benachrichtigungen von Home Assistant auf einem Panel als Karten mit Bildern, Live-Kamerabildern, Schaltflächen und einem Countdown an. Dafür stehen dir dieselben Optionen wie in der Companion-App zur Verfügung.'
sourceCommit: f6eac7abef67274b01beb3915459053418c53e8a
---

Dafür benötigst du Panel Assistant 1.1, die Panel-App in Version 1.1 und den [integrierten Renderer](/de/manage/built-in-renderer/).

1. Öffne auf der Seite **Konfigurieren** des Panels die erweiterten Einstellungen und aktiviere im Abschnitt „System“ die Option **Panel-Benachrichtigungen**.
2. Öffne in Home Assistant **Entwicklerwerkzeuge → Aktionen** und gib `panel_assistant` ein. Suche nach der Aktion deines Panels. Ihr Name beginnt mit `notify.panel_assistant_`, gefolgt vom Namen des Panels und einem Code.
3. Verwende diese Aktion in einer Automation. Falls du bereits eine Automation für die Companion-App hast, übernimm daraus die Nachricht und die Optionen. Nicht unterstützte Optionen wie ein Video, ein Anhang oder eine Schaltfläche zum Antworten führen dazu, dass die Aktion fehlschlägt.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Zeitkritische Benachrichtigungskarte „Garagentor offen“ mit den Schaltflächen „Schließen“, „Offen lassen“ und „Ausblenden“ über einem dunklen Dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Zeitkritische Benachrichtigungskarte „Garagentor offen“ mit den Schaltflächen „Schließen“, „Offen lassen“ und „Ausblenden“ über einem hellen Dashboard">

<a id="example-with-buttons"></a>

## Beispiel mit Schaltflächen

Ersetze `notify.panel_assistant_living_room_panel` durch die Aktion deines Panels. Die zweite Automation schließt das Tor, wenn jemand auf **Schließen** tippt.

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

## Festlegen, wie stark dich die Benachrichtigung unterbricht

Lege `interruption-level` unter `push` fest.

| Stufe                                           | Auf dem Panel                          |
| ----------------------------------------------- | -------------------------------------- |
| `passive`, `active` oder keine Stufe festgelegt | Eine Karte                             |
| `time-sensitive`                                | Eine Karte mit Signalton               |
| `critical`                                      | Eine rot umrandete Karte mit Signalton |

Nur Nachrichten der Stufen `time-sensitive` und `critical` schalten einen dunklen Bildschirm ein. Alle anderen Nachrichten werden angezeigt, wenn sich der Bildschirm innerhalb ihrer Gültigkeitsdauer (`ttl`) einschaltet. Diese beträgt standardmäßig 60 Sekunden.

Die Karte bleibt sichtbar, bis jemand darauf reagiert, ihr `timeout` abläuft oder Home Assistant die Nachricht entfernt. Lege für alltägliche Nachrichten, die von selbst verschwinden sollen, `timeout` fest.

Benachrichtigungen lassen keine LED aufleuchten. Nur Panels, die Benachrichtigungstöne unterstützen, können den Signalton wiedergeben.

<a id="show-a-live-doorbell-camera"></a>

## Livebild einer Türklingelkamera anzeigen

Dafür brauchst du 1.1.0-rc2 oder neuer. Gib die Kamera mit `entity_id` an, dann zeigt die Karte das Livebild.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Karte mit der zeitkritischen Benachrichtigung „Jemand steht vor der Tür“ über einem dunklen Dashboard. Das Livebild eines Besuchers mit einem Paket in der Hand füllt die Karte aus. Darauf sind die Schaltflächen „Entriegeln“ und „Verwerfen“ zu sehen.">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Karte mit der zeitkritischen Benachrichtigung „Jemand steht vor der Tür“ über einem hellen Dashboard. Das Livebild eines Besuchers mit einem Paket in der Hand füllt die Karte aus. Darauf sind die Schaltflächen „Entriegeln“ und „Verwerfen“ zu sehen.">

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

Das Livebild wird bis zu zwei Minuten lang ohne Ton wiedergegeben. Dabei bleibt der Bildschirm eingeschaltet. Danach oder wenn das Panel das Livebild nicht wiedergeben kann, zeigt die Karte ein regelmäßig aktualisiertes Standbild mit dem Hinweis **Nicht live**.

<a id="options"></a>

## Optionen

Füge diese Optionen im Beispiel auf derselben Ebene wie `tag` ein.

| Option         | Funktion                                                                                                                                                                                                                                              |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Fügt bis zu drei Schaltflächen hinzu. Wenn du eine davon antippst, wird das Ereignis `mobile_app_notification_action` ausgelöst und anschließend die Nachricht entfernt. `action: URI` öffnet eine Seite in Home Assistant, etwa `/lovelace/cameras`. |
| `sticky: true` | Behält die Nachricht bei, nachdem du eine Schaltfläche angetippt hast.                                                                                                                                                                                |
| `timeout: 300` | Entfernt die Karte nach 300 Sekunden. Auf der Schaltfläche **Verwerfen** läuft ein Countdown. Die Nachricht bleibt in der Liste „Benachrichtigungen“.                                                                                                 |
| `tag`          | Eine neue Nachricht mit demselben Tag ersetzt die Karte.                                                                                                                                                                                              |
| `entity_id`    | Zeigt auf der Karte das Livebild einer Kamera an, etwa `camera.front_door`.                                                                                                                                                                           |
| `image`        | Zeigt neben dem Titel ein Bild an, etwa `/api/image_proxy/image.north_camera_fox`.                                                                                                                                                                    |

Das Bild muss eine JPEG- oder PNG-Datei aus deiner eigenen Installation von Home Assistant sein. Es wird übersprungen, wenn es breiter oder höher als 1024 Pixel oder größer als 2 MiB ist.

Die Karte zeigt den Text wie eingegeben an, ohne Markdown-Formatierung. Langer Text wird auf der Karte möglicherweise gekürzt, in der Liste „Benachrichtigungen“ jedoch nicht.

<a id="close-or-dismiss-a-message"></a>

## Nachricht schließen oder verwerfen

- **Schließen** blendet die Karte aus. Die Nachricht bleibt in der Liste **Benachrichtigungen** in Home Assistant. Karten mit eigenen Schaltflächen haben keine Schaltfläche **Schließen**.
- **Verwerfen** entfernt die Nachricht von allen Dashboards. Wenn du Schaltflächen hinzugefügt hast, wird außerdem das Ereignis `mobile_app_notification_cleared` ausgelöst.

Möglicherweise hat das Panel eine Nachricht aus der Liste verpasst, während es offline war.
