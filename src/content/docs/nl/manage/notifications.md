---
title: 'Meldingen'
description: 'Toon meldingen van Home Assistant op een paneel als kaarten met afbeeldingen, live camerabeelden, knoppen en een afteltimer, met dezelfde opties als in de Companion-app.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Hiervoor heb je Panel Assistant 1.1, versie 1.1 van de paneelapp en de [ingebouwde renderer](/nl/manage/built-in-renderer/) nodig.

1. Open op de pagina **Configureren** van het paneel de geavanceerde instellingen en schakel onder Systeem **Paneelmeldingen** in.
2. Open in Home Assistant **Hulpmiddelen → Acties** en typ `panel_assistant`. Zoek de actie van je paneel: `notify.panel_assistant_`, gevolgd door de naam van het paneel en een code.
3. Gebruik die actie in een automatisering. Heb je al een automatisering voor de Companion-app, dan kun je het bericht en de opties daarvan gebruiken. Niet-ondersteunde opties, zoals een video, een bijlage of een antwoordknop, zorgen ervoor dat de actie mislukt.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Een tijdgevoelige meldingskaart met de tekst Garagedeur open en de knoppen Sluiten, Openlaten en Negeren over een donker dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Een tijdgevoelige meldingskaart met de tekst Garagedeur open en de knoppen Sluiten, Openlaten en Negeren over een licht dashboard">

<a id="example-with-buttons"></a>

## Voorbeeld met knoppen

Vervang `notify.panel_assistant_living_room_panel` door de actie van je paneel. De tweede automatisering sluit de deur als iemand op **Sluiten** tikt.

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

## Kies hoeveel aandacht de melding vraagt

Stel `interruption-level` in onder `push`.

| Niveau                                 | Op het paneel                                     |
| -------------------------------------- | ------------------------------------------------- |
| `passive`, `active` of niets ingesteld | Een kaart                                         |
| `time-sensitive`                       | Een kaart met een geluidssignaal                  |
| `critical`                             | Een kaart met een rode rand en een geluidssignaal |

Alleen berichten met `time-sensitive` of `critical` laten een donker scherm oplichten. Andere berichten verschijnen als het scherm aangaat binnen de `ttl` van het bericht. Die is standaard 60 seconden, tenzij je zelf een andere waarde instelt.

De kaart blijft staan totdat iemand de melding afhandelt, de `timeout` verstrijkt of Home Assistant het bericht verwijdert. Stel voor een alledaags bericht dat vanzelf moet verdwijnen een `timeout` in.

Bij meldingen gaat er geen led branden. Alleen panelen die meldingsgeluiden ondersteunen, kunnen het geluidssignaal afspelen.

<a id="show-a-live-doorbell-camera"></a>

## Livebeelden van een deurbelcamera tonen

Hiervoor heb je 1.1.0-rc2 of hoger nodig. Geef de camera op met `entity_id` en de kaart speelt de beelden af.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Een tijdgevoelige meldingskaart met de tekst ‘Er staat iemand voor de deur’, een kaartvullend livebeeld van een bezoeker met een pakketje in de hand en de knoppen Ontgrendelen en Wissen, op een donker dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Een tijdgevoelige meldingskaart met de tekst ‘Er staat iemand voor de deur’, een kaartvullend livebeeld van een bezoeker met een pakketje in de hand en de knoppen Ontgrendelen en Wissen, op een licht dashboard">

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

De camerabeelden worden maximaal twee minuten zonder geluid afgespeeld. Zolang de beelden worden afgespeeld, blijft het scherm aan. Daarna, of als het paneel de beelden niet kan afspelen, toont de kaart een stilstaand beeld dat regelmatig wordt vernieuwd, met het label **Niet live**.

Als de camera geluid kan afspelen en het paneel een microfoon heeft, heeft de kaart ook een knop **Praten** voor een handsfree gesprek van maximaal 10 minuten.

<a id="options"></a>

## Opties

Zet deze opties in het voorbeeld op hetzelfde niveau als `tag`.

| Optie          | Functie                                                                                                                                                                                                                                              |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Voegt maximaal drie knoppen toe. Als je op een knop tikt, wordt de gebeurtenis `mobile_app_notification_action` geactiveerd en wordt het bericht vervolgens verwijderd. `action: URI` opent een pagina in Home Assistant, zoals `/lovelace/cameras`. |
| `sticky: true` | Behoudt het bericht nadat je op een knop hebt getikt.                                                                                                                                                                                                |
| `timeout: 300` | Verwijdert de kaart na 300 seconden. De knop **Wissen** toont de resterende tijd. Het bericht blijft in de lijst Meldingen staan.                                                                                                                    |
| `tag`          | Een nieuw bericht met dezelfde tag vervangt de kaart.                                                                                                                                                                                                |
| `entity_id`    | Speelt op de kaart beelden af van een camera, zoals `camera.front_door`.                                                                                                                                                                             |
| `image`        | Toont naast de titel een afbeelding, zoals `/api/image_proxy/image.north_camera_fox`.                                                                                                                                                                |

De afbeelding moet een JPEG of PNG uit je eigen Home Assistant zijn. De afbeelding wordt overgeslagen als de breedte of hoogte meer dan 1024 pixels is of als het bestand groter is dan 2 MiB.

De kaart toont de tekst zoals je die hebt geschreven, zonder Markdown-opmaak. Lange tekst kan op de kaart worden ingekort, maar niet in de lijst Meldingen.

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## Een bericht sluiten

Met **Sluiten** verwijder je het bericht van alle dashboards. Als je knoppen hebt toegevoegd, wordt ook de gebeurtenis `mobile_app_notification_cleared` geactiveerd.

Het paneel heeft mogelijk een bericht uit de lijst gemist toen het offline was.
