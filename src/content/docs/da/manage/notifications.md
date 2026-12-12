---
title: Notifikationer
description: Vis notifikationer fra Home Assistant på et panel som kort med billeder, knapper og nedtælling ved hjælp af de samme indstillinger som i Companion-appen.
---

Denne funktion kommer med Panel Assistant 1.1.

Send en notifikation fra en Home Assistant-automatisering til et panel. Den vises over betjeningspanelet som et kort i panelets eget design, lyst på et mørkt betjeningspanel og mørkt på et lyst. Indstillingerne er de samme som i Home Assistant Companion-appen på en telefon. Du kan derfor bruge en eksisterende telefonautomatisering på panelet ved blot at ændre notifikationshandlingen.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Et tidsfølsomt notifikationskort om en åben garageport, med knapper til at lukke porten, lade den stå åben eller afvise notifikationen på et mørkt betjeningspanel">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Et tidsfølsomt notifikationskort om en åben garageport, med knapper til at lukke porten, lade den stå åben eller afvise notifikationen på et lyst betjeningspanel">

<a id="turn-it-on"></a>

## Slå notifikationer til

Vælg **Avanceret** på panelets side **Konfigurér**, og slå **Panelnotifikationer** til under **System**. Betjeningspanelet genindlæses én gang.

Hvert panel har sin egen notifikationshandling i Home Assistant. Navnet starter med `notify.panel_assistant_`, efterfulgt af panelets navn og en kode. Find den under **Værktøjer → Handlinger** ved at skrive `panel_assistant`. Eksemplerne nedenfor bruger `notify.panel_assistant_living_room_panel`. Erstat den med handlingen for dit panel.

<a id="how-a-message-appears"></a>

## Sådan vises en meddelelse

Alle meddelelser vises i Home Assistants egen liste **Notifikationer**, hvor du kan læse eller afvise dem senere. Listen er fælles, så en meddelelse, du afviser, fjernes fra alle betjeningspaneler.

Hvor meget en meddelelse afbryder, afhænger af afbrydelsesniveauet, ligesom på en telefon.

| Niveau                       | På panelet                                                            |
| ---------------------------- | --------------------------------------------------------------------- |
| `passive` eller intet niveau | Vises kun på listen Notifikationer, hvis meddelelsen ikke har knapper |
| `active`                     | En lille besked i 5 sekunder, eller et kort, hvis den har et billede  |
| `time-sensitive`             | Et kort i 10 sekunder                                                 |
| `critical`                   | Et kort med rød kant i 20 sekunder                                    |

En meddelelse med knapper vises altid som et kort og bliver på panelet, indtil nogen håndterer den. Notifikationer vækker ikke skærmen og tænder ingen LED. Med version 1.1 af både panelappen og integrationen kan paneler, der understøtter notifikationslyd, afspille et indbygget lydsignal for meddelelser med `time-sensitive` eller `critical`. Med en gyldig værdi i `push.sound` kan du bede om det samme lydsignal på alle niveauer. Lyden følger panelets egne lydindstillinger.

**Luk** skjuler kortet og lader meddelelsen blive på listen Notifikationer. **Afvis** fjerner meddelelsen fra Home Assistant. **Vis notifikationer** åbner listen.

<a id="buttons"></a>

## Knapper

Tilføj op til tre knapper på samme måde som i Companion-appen. Kortet bliver stående, indtil nogen trykker på en knap eller **Afvis**, dets `timeout` udløber, eller meddelelsen fjernes fra Home Assistant.

- Et tryk udløser hændelsen `mobile_app_notification_action`. Derfor reagerer automatiseringer, der reagerer på telefonens knapper, også på panelets. Meddelelsen fjernes derefter, medmindre du angiver `sticky: true`.
- **Afvis** udløser `mobile_app_notification_cleared`.
- En knap med `action: URI` åbner en side i din Home Assistant, f.eks. `/lovelace/cameras`.
- En ny meddelelse med samme `tag` erstatter det viste kort.

Hvis knapperne ikke kan være ved siden af hinanden på et lille panel, vises de to pr. række. Hvis der stadig ikke er plads til meddelelsen, forkortes teksten til hele linjer og afsluttes med udeladelsesprikker. Den fulde tekst bliver på listen Notifikationer.

<a id="examples"></a>

## Eksempler

<a id="garage-door-left-open"></a>

### Garageporten står åben

Et tidsfølsomt kort med to knapper. Den første er hovedhandlingen, og en anden automatisering reagerer ved at lukke porten.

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

### Vandlækage

Et kritisk kort har rød kant. `sticky` holder kortet på skærmen efter et tryk på en knap, så knappen “Silence” ikke skjuler en lækage, der endnu ikke er håndteret. **Afvis** fjerner meddelelsen.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Et kritisk notifikationskort med rød kant om en vandlækage, med knapper til at afbryde vandet, slå lyden fra eller afvise notifikationen på et mørkt betjeningspanel">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Et kritisk notifikationskort med rød kant om en vandlækage, med knapper til at afbryde vandet, slå lyden fra eller afvise notifikationen på et lyst betjeningspanel">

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

### Et kort, der forsvinder af sig selv

Med `timeout`, angivet i sekunder, viser knappen **Afvis**, hvor længe kortet bliver stående. Ved nul forsvinder kortet fra panelet, mens meddelelsen bliver på listen Notifikationer.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Et tidsfølsomt notifikationskort om en ulåst hoveddør, med en knap til at låse døren og en knap til afvisning, der tæller ned fra 4:59 på et mørkt betjeningspanel">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Et tidsfølsomt notifikationskort om en ulåst hoveddør, med en knap til at låse døren og en knap til afvisning, der tæller ned fra 4:59 på et lyst betjeningspanel">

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

### Et kamerabillede

Billedet vises ved siden af overskriften. Her er det et øjebliksbillede fra et kameras registrering.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Et notifikationskort om en ræv udenfor, med et kamerabillede af ræven ved siden af overskriften på et mørkt betjeningspanel">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Et notifikationskort om en ræv udenfor, med et kamerabillede af ræven ved siden af overskriften på et lyst betjeningspanel">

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

Billedet skal komme fra din egen Home Assistant, være højst 1024 pixels på hver led og fylde højst 2 MiB. Et større billede, f.eks. et fuldt billede fra et kamera med høj opløsning, springes over, og kun teksten vises. Øjebliksbilleder som det ovenfor kan være der.

<a id="a-reminder-with-a-button"></a>

### En påmindelse med en knap

Der er ikke angivet et afbrydelsesniveau, ligesom i de fleste telefonautomatiseringer. Alligevel vises kortet, fordi det har en knap. Det bliver stående, indtil du vælger “Done” eller **Afvis**.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Et notifikationskort om affaldsafhentning i morgen, med knapper til at markere påmindelsen som færdig eller afvise den på et mørkt betjeningspanel">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Et notifikationskort om affaldsafhentning i morgen, med knapper til at markere påmindelsen som færdig eller afvise den på et lyst betjeningspanel">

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

### Almindelig tekst

En aktiv meddelelse uden billede eller knapper vises som en lille besked nederst på skærmen i 5 sekunder. Tryk på den for at åbne listen Notifikationer.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="En lille notifikation nederst på skærmen om færdig vask, med en lukkeknap på et mørkt betjeningspanel">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="En lille notifikation nederst på skærmen om færdig vask, med en lukkeknap på et lyst betjeningspanel">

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

## På et større panel

På et panel på 10 tommer har kortet samme design og bliver højst 600 pixels bredt.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Kortet om vandlækagen på et panel på 10 tommer på et mørkt betjeningspanel">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Kortet om vandlækagen på et panel på 10 tommer på et lyst betjeningspanel">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Kortet om den ulåste hoveddør på et panel på 10 tommer på et mørkt betjeningspanel">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Kortet om den ulåste hoveddør på et panel på 10 tommer på et lyst betjeningspanel">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Kortet om ræven på et panel på 10 tommer på et mørkt betjeningspanel">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Kortet om ræven på et panel på 10 tommer på et lyst betjeningspanel">

<a id="what-a-panel-does-not-do"></a>

## Begrænsninger

En meddelelse kan komme på listen Notifikationer, mens panelet er offline. Det betyder ikke, at den blev vist på panelet. Teksten på kortet vises som skrevet, uden Markdown. Hvis panelet skal læse en meddelelse op, kan du bruge [tekst til tale](/da/manage/text-to-speech/).
