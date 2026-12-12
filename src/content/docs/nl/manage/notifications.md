---
title: Meldingen
description: Meldingen van Home Assistant op een paneel tonen als kaarten met afbeeldingen, knoppen en een afteller, using the same options as the Companion app.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Deze functie komt met Panel Assistant 1.1.

Stuur vanuit een Home Assistant-automatisering een melding naar een paneel. De melding verschijnt boven het dashboard als kaart in de stijl van het paneel: licht op een donker dashboard en donker op een licht dashboard. <span lang="en">The options are the ones the Home Assistant Companion app uses on a phone, so an automation you already wrote for your phone works on a panel by changing only the notify action.</span>

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Tijdgevoelige meldingskaart ‘Garagedeur staat open’ met de knoppen ‘Sluiten’, ‘Openlaten’ en ‘Verwijderen’ boven een donker dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Tijdgevoelige meldingskaart ‘Garagedeur staat open’ met de knoppen ‘Sluiten’, ‘Openlaten’ en ‘Verwijderen’ boven een licht dashboard">

<a id="turn-it-on"></a>

## Meldingen inschakelen

Open op de pagina **Configureren** van het paneel de geavanceerde instellingen en schakel **Paneelmeldingen** in onder **Systeem**. Het dashboard wordt één keer opnieuw geladen.

Elk paneel heeft een eigen meldingsactie in Home Assistant. De naam begint met `notify.panel_assistant_`, gevolgd door de paneelnaam en een code. Open **Hulpmiddelen → Acties** en typ `panel_assistant` om de actie te vinden. In de voorbeelden hieronder staat `notify.panel_assistant_living_room_panel`. Gebruik in plaats daarvan de actie van jouw paneel.

<a id="how-a-message-appears"></a>

## Hoe een bericht verschijnt

Elk bericht komt in de lijst **Notificaties** van Home Assistant (in oudere versies **Meldingen**). Daar kun je het later lezen of verwijderen. Alle dashboards delen deze lijst. Als je een bericht verwijdert, verdwijnt het van elk dashboard.

Net als op een telefoon bepaalt het urgentieniveau hoe opvallend het bericht verschijnt.

| Niveau                   | Op het paneel                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `passive` of geen niveau | Zonder knoppen verschijnt het bericht alleen in de lijst met meldingen                     |
| `active`                 | Een kleine melding gedurende 5 seconden, of een kaart als het bericht een afbeelding heeft |
| `time-sensitive`         | Een kaart gedurende 10 seconden                                                            |
| `critical`               | Een kaart met een rode rand gedurende 20 seconden                                          |

Een bericht met knoppen verschijnt altijd als kaart en blijft op het paneel staan totdat iemand het afhandelt. Meldingen zetten het scherm niet aan en laten geen led oplichten. Met versie 1.1 van zowel de paneelapp als de integratie kunnen panelen die meldingsgeluid ondersteunen een ingebouwde meldingstoon afspelen bij berichten met het niveau `time-sensitive` of `critical`. Met een geldige waarde voor `push.sound` kun je bij elk urgentieniveau dezelfde toon aanvragen. Daarbij gelden de audio-instellingen van het paneel.

**Sluiten** verbergt de kaart en laat het bericht in de lijst met meldingen staan. **Verwijderen** haalt het bericht uit Home Assistant. **Meldingen bekijken** opent de lijst.

<a id="buttons"></a>

## Actieknoppen

Voeg op dezelfde manier als in de Companion-app maximaal drie knoppen toe. <span lang="en">The card then stays until someone taps a button or Dismiss, its `timeout` passes, or the message is removed from Home Assistant.</span>

- Als je op een knop tikt, wordt de gebeurtenis `mobile_app_notification_action` geactiveerd. Automatiseringen die op de knoppen van een telefoon reageren, reageren dus ook op die van het paneel. Het bericht wordt daarna verwijderd, tenzij je `sticky: true` instelt.
- **Verwijderen** activeert `mobile_app_notification_cleared`.
- Een knop met `action: URI` opent een pagina van je Home Assistant, bijvoorbeeld `/lovelace/cameras`.
- Een nieuw bericht met dezelfde `tag` vervangt de kaart die op dat moment zichtbaar is.

Als de knoppen op een klein paneel niet naast elkaar passen, staan er twee per rij. Past het bericht dan nog steeds niet, dan wordt het ingekort tot hele regels die eindigen op een beletselteken. De volledige tekst blijft in de lijst met meldingen staan.

<a id="examples"></a>

## Voorbeelden van meldingen

<a id="garage-door-left-open"></a>

### Garagedeur staat open

Een tijdgevoelige kaart met twee knoppen. De eerste knop is de hoofdactie. Een tweede automatisering reageert erop door de deur te sluiten.

```yaml
automation:
  - alias: 'Garagedeur open gebleven'
    triggers:
      - trigger: state
        entity_id: cover.garage_door
        to: 'open'
        for: '00:15:00'
    actions:
      - action: notify.panel_assistant_living_room_panel
        data:
          title: 'Garagedeur staat open'
          message: 'De garagedeur staat al 15 minuten open.'
          data:
            tag: garage
            push:
              interruption-level: time-sensitive
            actions:
              - action: CLOSE_GARAGE
                title: 'Sluiten'
              - action: LEAVE_GARAGE
                title: 'Openlaten'

  - alias: 'Garagedeur sluiten vanaf het paneel'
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

### Waterlekkage

Een kritieke kaart heeft een rode rand. Met `sticky` blijft de kaart staan nadat je op een knop tikt. **Stil** verbergt een nog niet verholpen lek daardoor niet. **Verwijderen** verwijdert het bericht.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Kritieke meldingskaart ‘Waterlekkage’ met een rode rand en de knoppen ‘Water afsluiten’, ‘Stil’ en ‘Verwijderen’ boven een donker dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Kritieke meldingskaart ‘Waterlekkage’ met een rode rand en de knoppen ‘Water afsluiten’, ‘Stil’ en ‘Verwijderen’ boven een licht dashboard">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Waterlekkage'
      message: 'De sensor onder de gootsteen is nat.'
      data:
        tag: leak
        sticky: true
        push:
          interruption-level: critical
        actions:
          - action: WATER_OFF
            title: 'Water afsluiten'
          - action: LEAK_SILENCE
            title: 'Stil'
```

<a id="a-card-that-leaves-on-its-own"></a>

### Een kaart die vanzelf verdwijnt

Met `timeout` in seconden telt de knop **Verwijderen** af hoelang de kaart nog zichtbaar is. Bij nul verdwijnt de kaart van het paneel. Het bericht blijft in de lijst met meldingen staan.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Tijdgevoelige meldingskaart ‘Voordeur niet op slot’ met de knop ‘Op slot doen’ en de knop ‘Verwijderen’ die aftelt vanaf 4:59, boven een donker dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Tijdgevoelige meldingskaart ‘Voordeur niet op slot’ met de knop ‘Op slot doen’ en de knop ‘Verwijderen’ die aftelt vanaf 4:59, boven een licht dashboard">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Voordeur niet op slot'
      message: 'De voordeur is al 10 minuten niet op slot.'
      data:
        tag: front_door
        timeout: 300
        push:
          interruption-level: time-sensitive
        actions:
          - action: LOCK_DOOR
            title: 'Op slot doen'
```

<a id="a-camera-picture"></a>

### Een camerabeeld

De afbeelding staat als tegel naast de titel. Hier toont de tegel een momentopname van een cameradetectie.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Meldingskaart ‘Vos buiten’ met een camerabeeld van een vos naast de titel, boven een donker dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Meldingskaart ‘Vos buiten’ met een camerabeeld van een vos naast de titel, boven een licht dashboard">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Vos buiten'
      message: 'De camera aan de noordkant heeft een vos gezien.'
      data:
        image: /api/image_proxy/image.north_camera_fox
        push:
          interruption-level: active
```

De afbeelding moet uit je eigen Home Assistant komen. Ze mag aan elke zijde hoogstens 1024 pixels tellen en in totaal hoogstens 2 MiB groot zijn. Een grotere afbeelding, zoals een volledig beeld van een camera met hoge resolutie, wordt overgeslagen. Dan verschijnt alleen de tekst. Detectiebeelden zoals in het voorbeeld passen wel.

<a id="a-reminder-with-a-button"></a>

### Een herinnering met een knop

Net als bij de meeste telefoonautomatiseringen is er geen urgentieniveau ingesteld. De kaart verschijnt toch omdat ze een knop heeft. Ze blijft staan totdat iemand op **Klaar** of **Verwijderen** tikt.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Meldingskaart ‘Morgen wordt de container geleegd’ met de knoppen ‘Klaar’ en ‘Verwijderen’ boven een donker dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Meldingskaart ‘Morgen wordt de container geleegd’ met de knoppen ‘Klaar’ en ‘Verwijderen’ boven een licht dashboard">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Morgen wordt de container geleegd'
      message: 'Zet de groene container vanavond buiten.'
      data:
        tag: bins
        actions:
          - action: BINS_DONE
            title: 'Klaar'
```

<a id="plain-text"></a>

### Alleen tekst

Een actief bericht zonder afbeelding of knoppen verschijnt 5 seconden als kleine melding onderaan het scherm. Tik erop om de lijst met meldingen te openen.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="Kleine melding ‘Was klaar’ met een sluitknop onderaan het scherm, boven een donker dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="Kleine melding ‘Was klaar’ met een sluitknop onderaan het scherm, boven een licht dashboard">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Was klaar'
      message: 'De wasmachine is klaar.'
      data:
        push:
          interruption-level: active
```

<a id="on-a-larger-panel"></a>

## Op een groter paneel

Op een paneel van 10 inch houdt de kaart hetzelfde ontwerp en wordt deze maximaal 600 pixels breed.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Kaart ‘Waterlekkage’ op een paneel van 10 inch boven een donker dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Kaart ‘Waterlekkage’ op een paneel van 10 inch boven een licht dashboard">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Kaart ‘Voordeur niet op slot’ op een paneel van 10 inch boven een donker dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Kaart ‘Voordeur niet op slot’ op een paneel van 10 inch boven een licht dashboard">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Kaart ‘Vos buiten’ op een paneel van 10 inch boven een donker dashboard">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Kaart ‘Vos buiten’ op een paneel van 10 inch boven een licht dashboard">

<a id="what-a-panel-does-not-do"></a>

## Beperkingen van de weergave op het paneel

Een bericht kan in de lijst met meldingen terechtkomen terwijl het paneel offline is. Dat maakt het nog niet zichtbaar op het paneel. De kaart toont de tekst zoals geschreven, zonder Markdown-opmaak. <span lang="en">To have a panel speak a message, use [text-to-speech](/nl/manage/text-to-speech/).</span>
