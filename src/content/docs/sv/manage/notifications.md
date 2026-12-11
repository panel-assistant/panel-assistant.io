---
title: Aviseringar
description: Visa aviseringar från Home Assistant på panelen som kort med bilder, knappar och nedräkning. Använd samma alternativ som i Companion-appen.
---

Den här funktionen ingår i Panel Assistant 1.1.

Skicka en avisering från en Home Assistant-automation till en panel så visas den som ett kort ovanpå kontrollpanelen, med panelens eget utseende. Kortet är ljust på en mörk kontrollpanel och mörkt på en ljus. Alternativen är desamma som i Home Assistant Companion-appen på telefonen. För att använda en befintlig telefonautomation på panelen räcker det att byta aviseringsåtgärd.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Ett tidskänsligt kort om en öppen garageport, med knappar för att stänga porten, lämna den öppen eller avfärda aviseringen, på en mörk kontrollpanel.">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Ett tidskänsligt kort om en öppen garageport, med knappar för att stänga porten, lämna den öppen eller avfärda aviseringen, på en ljus kontrollpanel.">

<a id="turn-it-on"></a>

## Slå på aviseringar

Öppna **Avancerat** på panelens sida **Konfigurera** och slå på **Panelaviseringar** under **System**. Kontrollpanelen laddas om en gång.

Varje panel har en egen aviseringsåtgärd i Home Assistant. Namnet börjar med `notify.panel_assistant_` och följs av panelens namn och en kod. Öppna **Verktyg → Åtgärder** och skriv `panel_assistant` för att hitta den. Exemplen nedan använder `notify.panel_assistant_living_room_panel`. Byt ut den mot din panels åtgärd.

<a id="how-a-message-appears"></a>

## Så visas ett meddelande

Alla meddelanden hamnar i Home Assistants egen lista **Aviseringar**, där du kan läsa eller avfärda dem senare. Listan är gemensam. När du avfärdar ett meddelande försvinner det från alla kontrollpaneler.

Avbrottsnivån avgör hur mycket ett meddelande märks, precis som på en telefon.

| Nivå                       | På panelen                                                         |
| -------------------------- | ------------------------------------------------------------------ |
| `passive` eller ej angiven | Utan knappar visas meddelandet bara i aviseringslistan             |
| `active`                   | En liten avisering i 5 sekunder, eller ett kort om den har en bild |
| `time-sensitive`           | Ett kort i 10 sekunder                                             |
| `critical`                 | Ett kort med röd kant i 20 sekunder                                |

Ett meddelande med knappar visas alltid som ett kort och stannar på panelen tills någon hanterar det. Aviseringar väcker inte skärmen och tänder ingen lysdiod. Med version 1.1 av både panelappen och integrationen kan paneler med stöd för aviseringsljud spela upp en inbyggd ljudsignal för `time-sensitive` och `critical`. Ett giltigt värde för `push.sound` kan begära samma ljudsignal oavsett avbrottsnivå. Panelens egna ljudinställningar används.

**Stäng** lägger undan kortet och behåller meddelandet i aviseringslistan. **Avfärda** tar bort meddelandet från Home Assistant. **Visa aviseringar** öppnar listan.

<a id="buttons"></a>

## Knappar

Du kan lägga till upp till tre knappar på samma sätt som i Companion-appen. Kortet finns då kvar tills någon trycker på en knapp eller på **Avfärda**, tiden i `timeout` löper ut eller meddelandet tas bort från Home Assistant.

- Ett knapptryck utlöser händelsen `mobile_app_notification_action`, så automationer som reagerar på telefonens knappar fungerar också med panelens. Därefter tas meddelandet bort om du inte har angett `sticky: true`.
- **Avfärda** utlöser `mobile_app_notification_cleared`.
- En knapp med `action: URI` öppnar en sida i din Home Assistant, exempelvis `/lovelace/cameras`.
- Ett nytt meddelande med samma `tag` ersätter det kort som visas.

Om knapparna inte får plats bredvid varandra på en liten panel visas två per rad. Om meddelandet ändå inte får plats kortas det till hela rader och avslutas med tre punkter. Hela texten finns kvar i aviseringslistan.

<a id="examples"></a>

## Exempel

<a id="garage-door-left-open"></a>

### Garageporten lämnades öppen

Ett tidskänsligt kort med två knappar. Den första är huvudåtgärden. En andra automation reagerar på den och stänger porten.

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

### Vattenläcka

Ett kritiskt kort har röd kant. Med `sticky` visas kortet även efter ett knapptryck. Därför döljer knappen <span lang="en">**Silence**</span> inte en läcka som fortfarande behöver åtgärdas. **Avfärda** tar bort aviseringen.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Ett kritiskt kort om en vattenläcka, med röd kant och knappar för att stänga av vattnet, tysta larmet eller avfärda aviseringen, på en mörk kontrollpanel.">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Ett kritiskt kort om en vattenläcka, med röd kant och knappar för att stänga av vattnet, tysta larmet eller avfärda aviseringen, på en ljus kontrollpanel.">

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

### Ett kort som försvinner automatiskt

Med `timeout` i sekunder visar knappen **Avfärda** hur länge kortet finns kvar. Vid noll försvinner kortet från panelen och meddelandet ligger kvar i aviseringslistan.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Ett tidskänsligt kort om en olåst ytterdörr, med en knapp för att låsa dörren och en knapp för att avfärda aviseringen som räknar ned från 4:59, på en mörk kontrollpanel.">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Ett tidskänsligt kort om en olåst ytterdörr, med en knapp för att låsa dörren och en knapp för att avfärda aviseringen som räknar ned från 4:59, på en ljus kontrollpanel.">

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

### En kamerabild

Bilden visas som en ruta bredvid rubriken. Här är den en ögonblicksbild som kameran tog vid en upptäckt.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Ett aviseringskort om en räv utanför huset, med en kamerabild av räven bredvid rubriken, på en mörk kontrollpanel.">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Ett aviseringskort om en räv utanför huset, med en kamerabild av räven bredvid rubriken, på en ljus kontrollpanel.">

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

Bilden måste komma från din egen Home Assistant och vara högst 1024 pixlar på varje sida och 2 MiB stor. Om den är större, till exempel en hel bildruta från en högupplöst kamera, visas texten utan bild. Ögonblicksbilder från kamerans detektering, som den ovan, ryms.

<a id="a-reminder-with-a-button"></a>

### En påminnelse med en knapp

Ingen avbrottsnivå anges, precis som i de flesta telefonautomationer. Kortet visas ändå eftersom det har en knapp. Det finns kvar tills du trycker på <span lang="en">**Done**</span> eller **Avfärda**.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="En påminnelse om morgondagens sophämtning, med knappar för att markera som klart eller avfärda aviseringen, på en mörk kontrollpanel.">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="En påminnelse om morgondagens sophämtning, med knappar för att markera som klart eller avfärda aviseringen, på en ljus kontrollpanel.">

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

### Vanlig text

Ett aktivt meddelande utan bild eller knappar visas som en liten avisering längst ned på skärmen i 5 sekunder. Tryck på den för att öppna aviseringslistan.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="En liten avisering längst ned på en mörk kontrollpanel som säger att tvätten är klar, med en stängningsknapp.">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="En liten avisering längst ned på en ljus kontrollpanel som säger att tvätten är klar, med en stängningsknapp.">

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

## På en större panel

På en 10-tumspanel har kortet samma utseende och är högst 600 pixlar brett.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Kortet om en vattenläcka på en 10-tumspanel, över en mörk kontrollpanel.">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Kortet om en vattenläcka på en 10-tumspanel, över en ljus kontrollpanel.">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Kortet om en olåst ytterdörr på en 10-tumspanel, över en mörk kontrollpanel.">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Kortet om en olåst ytterdörr på en 10-tumspanel, över en ljus kontrollpanel.">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Kortet om en räv utanför huset på en 10-tumspanel, över en mörk kontrollpanel.">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Kortet om en räv utanför huset på en 10-tumspanel, över en ljus kontrollpanel.">

<a id="what-a-panel-does-not-do"></a>

## Begränsningar på panelen

Ett meddelande kan läggas till i aviseringslistan medan panelen är frånkopplad. Det betyder inte att det har visats på panelen. Kortet visar texten som den är skriven, utan Markdown-formatering. Använd [talsyntes](/sv/manage/text-to-speech/) om du vill att panelen ska läsa upp ett meddelande.
