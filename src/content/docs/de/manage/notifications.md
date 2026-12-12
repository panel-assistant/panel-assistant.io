---
title: Benachrichtigungen
description: Benachrichtigungen aus Home Assistant auf einem Panel als Karten mit Bildern, Schaltflächen und Countdown anzeigen, using the same options as the Companion app.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Diese Funktion kommt mit Panel Assistant 1.1.

Wenn du aus einer Home-Assistant-Automatisierung eine Benachrichtigung an ein Panel sendest, erscheint über dem Dashboard eine Karte im Design des Panels: hell auf einem dunklen Dashboard und dunkel auf einem hellen. <span lang="en">The options are the ones the Home Assistant Companion app uses on a phone, so an automation you already wrote for your phone works on a panel by changing only the notify action.</span>

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Zeitkritische Benachrichtigungskarte „Garagentor offen“ mit den Schaltflächen „Schließen“, „Offen lassen“ und „Entfernen“ über einem dunklen Dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Zeitkritische Benachrichtigungskarte „Garagentor offen“ mit den Schaltflächen „Schließen“, „Offen lassen“ und „Entfernen“ über einem hellen Dashboard">

<a id="turn-it-on"></a>

## Benachrichtigungen einschalten

Öffne auf der Seite **Konfiguration** des Panels die erweiterten Einstellungen und aktiviere im Abschnitt **System** die Option **Panel-Benachrichtigungen**. Das Dashboard wird einmal neu geladen.

Jedes Panel hat in Home Assistant eine eigene Benachrichtigungsaktion. Ihr Name beginnt mit `notify.panel_assistant_`, gefolgt vom Panelnamen und einem Code. Öffne **Werkzeuge → Aktionen** und gib `panel_assistant` ein, um sie zu finden. Die Beispiele unten verwenden `notify.panel_assistant_living_room_panel`. Setze dort die Aktion deines Panels ein.

<a id="how-a-message-appears"></a>

## Wie eine Nachricht erscheint

Jede Nachricht landet in der Liste **Benachrichtigungen** von Home Assistant. Dort kannst du sie später lesen oder verwerfen. Alle Dashboards teilen sich diese Liste. Wenn du eine Nachricht verwirfst, verschwindet sie auf allen Dashboards.

Wie stark eine Nachricht unterbricht, hängt wie beim Smartphone von ihrer Dringlichkeitsstufe ab.

| Stufe                      | Auf dem Panel                                                                     |
| -------------------------- | --------------------------------------------------------------------------------- |
| `passive` oder keine Stufe | Nachrichten ohne Schaltflächen erscheinen nur in der Liste der Benachrichtigungen |
| `active`                   | Ein kleiner Hinweis für 5 Sekunden, mit Bild eine Karte                           |
| `time-sensitive`           | Eine Karte für 10 Sekunden                                                        |
| `critical`                 | Eine Karte mit rotem Rand für 20 Sekunden                                         |

Eine Nachricht mit Schaltflächen wird immer als Karte angezeigt und bleibt auf dem Panel, bis jemand darauf reagiert. Benachrichtigungen schalten weder den Bildschirm ein noch lassen sie eine LED aufleuchten. Mit Version 1.1 der Panel-App und der Integration können Panels, die Benachrichtigungstöne unterstützen, bei Nachrichten der Stufen `time-sensitive` und `critical` ihren integrierten Signalton abspielen. Ein gültiger Wert für `push.sound` kann denselben Signalton bei jeder Unterbrechungsstufe anfordern. Dabei gelten die Audioeinstellungen des Panels.

**Schließen** blendet die Karte aus und lässt die Nachricht in der Liste der Benachrichtigungen. **Entfernen** entfernt die Nachricht aus Home Assistant. **Benachrichtigungen anzeigen** öffnet die Liste.

<a id="buttons"></a>

## Schaltflächen

Füge wie in der Companion-App bis zu drei Schaltflächen hinzu. <span lang="en">The card then stays until someone taps a button or Dismiss, its `timeout` passes, or the message is removed from Home Assistant.</span>

- Beim Antippen wird das Ereignis `mobile_app_notification_action` ausgelöst. Automatisierungen, die auf die Schaltflächen am Smartphone reagieren, reagieren dadurch auch auf die am Panel. Die Nachricht wird anschließend entfernt, außer du setzt `sticky: true`.
- Über **Entfernen** wird `mobile_app_notification_cleared` ausgelöst.
- Eine Schaltfläche mit `action: URI` öffnet eine Seite deines Home Assistant, zum Beispiel `/lovelace/cameras`.
- Eine neue Nachricht mit demselben `tag` ersetzt die gerade angezeigte Karte.

Passen die Schaltflächen auf einem kleinen Panel nicht nebeneinander, werden sie zu zweit pro Zeile angeordnet. Passt die Nachricht dann immer noch nicht, wird sie auf ganze Zeilen gekürzt und endet mit Auslassungspunkten. In der Liste der Benachrichtigungen bleibt der vollständige Text erhalten.

<a id="examples"></a>

## Beispiele für Benachrichtigungen

<a id="garage-door-left-open"></a>

### Offenes Garagentor

Eine zeitkritische Karte mit zwei Schaltflächen. Die erste ist die Hauptaktion. Eine zweite Automatisierung reagiert darauf und schließt das Tor.

```yaml
automation:
  - alias: 'Garagentor offen geblieben'
    triggers:
      - trigger: state
        entity_id: cover.garage_door
        to: 'open'
        for: '00:15:00'
    actions:
      - action: notify.panel_assistant_living_room_panel
        data:
          title: 'Garagentor offen'
          message: 'Das Garagentor ist seit 15 Minuten offen.'
          data:
            tag: garage
            push:
              interruption-level: time-sensitive
            actions:
              - action: CLOSE_GARAGE
                title: 'Schließen'
              - action: LEAVE_GARAGE
                title: 'Offen lassen'

  - alias: 'Garagentor vom Panel aus schließen'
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

### Wasseraustritt

Eine kritische Karte hat einen roten Rand. Mit `sticky` bleibt sie nach dem Antippen einer Schaltfläche sichtbar. **Stumm schalten** blendet einen noch nicht behobenen Wasseraustritt dadurch nicht aus. **Entfernen** entfernt die Nachricht.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Kritische Benachrichtigungskarte „Wasseraustritt“ mit rotem Rand und den Schaltflächen „Wasser abstellen“, „Stumm schalten“ und „Entfernen“ über einem dunklen Dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Kritische Benachrichtigungskarte „Wasseraustritt“ mit rotem Rand und den Schaltflächen „Wasser abstellen“, „Stumm schalten“ und „Entfernen“ über einem hellen Dashboard">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Wasseraustritt'
      message: 'Der Sensor unter der Küchenspüle ist nass.'
      data:
        tag: leak
        sticky: true
        push:
          interruption-level: critical
        actions:
          - action: WATER_OFF
            title: 'Wasser abstellen'
          - action: LEAK_SILENCE
            title: 'Stumm schalten'
```

<a id="a-card-that-leaves-on-its-own"></a>

### Eine Karte, die sich von selbst schließt

Mit `timeout` in Sekunden zählt die Schaltfläche **Entfernen** die verbleibende Anzeigedauer herunter. Bei null verschwindet die Karte vom Panel. Die Nachricht bleibt in der Liste der Benachrichtigungen.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Zeitkritische Benachrichtigungskarte „Haustür nicht abgeschlossen“ mit der Schaltfläche „Abschließen“ und der Schaltfläche „Entfernen“, die ab 4:59 herunterzählt, über einem dunklen Dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Zeitkritische Benachrichtigungskarte „Haustür nicht abgeschlossen“ mit der Schaltfläche „Abschließen“ und der Schaltfläche „Entfernen“, die ab 4:59 herunterzählt, über einem hellen Dashboard">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Haustür nicht abgeschlossen'
      message: 'Die Haustür ist seit 10 Minuten nicht abgeschlossen.'
      data:
        tag: front_door
        timeout: 300
        push:
          interruption-level: time-sensitive
        actions:
          - action: LOCK_DOOR
            title: 'Abschließen'
```

<a id="a-camera-picture"></a>

### Ein Kamerabild

Das Bild erscheint als Kachel neben dem Titel. Hier zeigt es eine Momentaufnahme einer Kameraerkennung.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Benachrichtigungskarte „Fuchs draußen“ mit einem Kamerabild des Fuchses neben dem Titel über einem dunklen Dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Benachrichtigungskarte „Fuchs draußen“ mit einem Kamerabild des Fuchses neben dem Titel über einem hellen Dashboard">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Fuchs draußen'
      message: 'Die Kamera an der Nordseite hat einen Fuchs erkannt.'
      data:
        image: /api/image_proxy/image.north_camera_fox
        push:
          interruption-level: active
```

Das Bild muss aus deinem eigenen Home Assistant stammen und darf in Breite und Höhe jeweils höchstens 1024 Pixel und insgesamt höchstens 2 MiB haben. Ein größeres Bild, etwa ein vollständiges Bild einer hochauflösenden Kamera, wird übersprungen. Dann erscheint nur der Text. Momentaufnahmen einer Erkennung wie im Beispiel passen.

<a id="a-reminder-with-a-button"></a>

### Eine Erinnerung mit Schaltfläche

Wie bei den meisten Smartphone-Automatisierungen ist keine Dringlichkeitsstufe festgelegt. Die Karte erscheint wegen ihrer Schaltfläche trotzdem. Sie bleibt, bis jemand **Erledigt** oder **Entfernen** antippt.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Benachrichtigungskarte „Morgen Müllabfuhr“ mit den Schaltflächen „Erledigt“ und „Entfernen“ über einem dunklen Dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Benachrichtigungskarte „Morgen Müllabfuhr“ mit den Schaltflächen „Erledigt“ und „Entfernen“ über einem hellen Dashboard">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Morgen Müllabfuhr'
      message: 'Stell heute Abend die grüne Tonne raus.'
      data:
        tag: bins
        actions:
          - action: BINS_DONE
            title: 'Erledigt'
```

<a id="plain-text"></a>

### Nur Text

Eine aktive Nachricht ohne Bild oder Schaltflächen erscheint für 5 Sekunden als kleiner Hinweis am unteren Bildschirmrand. Tippe ihn an, um die Liste der Benachrichtigungen zu öffnen.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="Kleiner Hinweis „Wäsche fertig“ mit Schließen-Schaltfläche am unteren Bildschirmrand über einem dunklen Dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="Kleiner Hinweis „Wäsche fertig“ mit Schließen-Schaltfläche am unteren Bildschirmrand über einem hellen Dashboard">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Wäsche fertig'
      message: 'Die Waschmaschine ist fertig.'
      data:
        push:
          interruption-level: active
```

<a id="on-a-larger-panel"></a>

## Auf einem größeren Panel

Auf einem 10-Zoll-Panel behält die Karte ihr Design und wird höchstens 600 Pixel breit.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Karte „Wasseraustritt“ auf einem 10-Zoll-Panel über einem dunklen Dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Karte „Wasseraustritt“ auf einem 10-Zoll-Panel über einem hellen Dashboard">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Karte „Haustür nicht abgeschlossen“ auf einem 10-Zoll-Panel über einem dunklen Dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Karte „Haustür nicht abgeschlossen“ auf einem 10-Zoll-Panel über einem hellen Dashboard">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Karte „Fuchs draußen“ auf einem 10-Zoll-Panel über einem dunklen Dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Karte „Fuchs draußen“ auf einem 10-Zoll-Panel über einem hellen Dashboard">

<a id="what-a-panel-does-not-do"></a>

## Anzeigegrenzen auf dem Panel

Eine Nachricht kann in der Liste der Benachrichtigungen landen, während das Panel offline ist. Daraus folgt nicht, dass sie auf dem Panel erschienen ist. Die Karte zeigt den Text wie geschrieben, ohne Markdown-Formatierung. <span lang="en">To have a panel speak a message, use [text-to-speech](/de/manage/text-to-speech/).</span>
