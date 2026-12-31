---
title: 'Aviseringar'
description: 'Visa aviseringar från Home Assistant som kort på en panel med bilder, direktsänd video från kameror, knappar och en nedräkning. Du kan använda samma alternativ som i Companion-appen.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Detta kräver Panel Assistant 1.1, version 1.1 av panelappen och den [inbyggda renderaren](/sv/manage/built-in-renderer/).

1. Öppna de avancerade inställningarna på panelens sida **Konfigurera** och aktivera **Panelaviseringar** i avsnittet System.
2. Öppna **Verktyg → Åtgärder** i Home Assistant och skriv `panel_assistant`. Leta upp åtgärden för din panel: `notify.panel_assistant_` följt av panelens namn och en kod.
3. Använd åtgärden i en automatisering. Om du har en automatisering för Companion-appen kan du använda meddelandet och alternativen från den. Alternativ som inte stöds, till exempel en video, en bilaga eller en svarsknapp, gör att åtgärden misslyckas.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Ett kort med den tidskänsliga aviseringen ”Garageporten är öppen” och knapparna ”Stäng porten”, ”Låt stå öppen” och ”Avvisa” ovanpå en mörk instrumentpanel">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Ett kort med den tidskänsliga aviseringen ”Garageporten är öppen” och knapparna ”Stäng porten”, ”Låt stå öppen” och ”Avvisa” ovanpå en ljus instrumentpanel">

<a id="example-with-buttons"></a>

## Exempel med knappar

Ersätt `notify.panel_assistant_living_room_panel` med åtgärden för din panel. Den andra automatiseringen stänger porten när någon trycker på **Stäng porten**.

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

## Välj hur mycket aviseringen får störa

Ange `interruption-level` under `push`.

| Nivå                                         | På panelen                             |
| -------------------------------------------- | -------------------------------------- |
| `passive`, `active` eller ingen angiven nivå | Ett kort                               |
| `time-sensitive`                             | Ett kort med en ljudsignal             |
| `critical`                                   | Ett kort med röd ram och en ljudsignal |

Endast meddelanden med nivån `time-sensitive` eller `critical` tänder en släckt skärm. Övriga meddelanden visas om skärmen tänds innan meddelandets `ttl` löper ut. Standardvärdet är 60 sekunder.

Kortet visas tills någon hanterar det, tiden som anges av `timeout` löper ut eller Home Assistant tar bort meddelandet. Ange `timeout` för vanliga meddelanden som ska försvinna av sig själva.

Aviseringar tänder ingen lysdiod. Endast paneler med stöd för aviseringsljud kan spela upp ljudsignalen.

<a id="show-a-live-doorbell-camera"></a>

## Visa livevideo från en dörrklockekamera

Det här kräver 1.1.0-rc2 eller senare. Ange kameran med `entity_id` så spelar kortet upp videon.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Ett kort för en tidskritisk avisering med texten Någon står vid dörren och knapparna Lås upp och Avvisa, ovanpå en mörk kontrollpanel. En livebild från kameran fyller kortet och visar en besökare som håller i ett paket.">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Ett kort för en tidskritisk avisering med texten Någon står vid dörren och knapparna Lås upp och Avvisa, ovanpå en ljus kontrollpanel. En livebild från kameran fyller kortet och visar en besökare som håller i ett paket.">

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

Videon från kameran spelas upp utan ljud i upp till två minuter och skärmen förblir på under tiden. Därefter, eller om panelen inte kan spela upp videon, visar kortet en stillbild som uppdateras och är märkt **Inte live**.

Om kameran kan spela upp ljud och panelen har en mikrofon har kortet även en **Prata**-knapp för handsfreesamtal på upp till 10 minuter.

<a id="options"></a>

## Alternativ

Lägg till de här alternativen på samma nivå som `tag` i exemplet.

| Alternativ     | Funktion                                                                                                                                                                                                        |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Lägger till upp till tre knappar. Ett tryck utlöser händelsen `mobile_app_notification_action` och tar sedan bort meddelandet. `action: URI` öppnar en sida i Home Assistant, till exempel `/lovelace/cameras`. |
| `sticky: true` | Behåller meddelandet efter ett knapptryck.                                                                                                                                                                      |
| `timeout: 300` | Tar bort kortet efter 300 sekunder med en nedräkning på knappen **Avvisa**. Meddelandet finns kvar i listan Aviseringar.                                                                                        |
| `tag`          | Ett nytt meddelande med samma tagg ersätter kortet.                                                                                                                                                             |
| `entity_id`    | Spelar upp video från en kamera på kortet, till exempel `camera.front_door`.                                                                                                                                    |
| `image`        | Visar en bild bredvid rubriken, till exempel `/api/image_proxy/image.north_camera_fox`.                                                                                                                         |

Bilden måste vara en JPEG- eller PNG-bild från din egen Home Assistant. Den utelämnas om bredden eller höjden överstiger 1024 pixlar eller om filen är större än 2 MiB.

Kortet visar texten som den är skriven, utan Markdown. Lång text kan kortas ned på kortet, men inte i listan Aviseringar.

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## Avfärda ett meddelande

**Avfärda** tar bort meddelandet från alla kontrollpaneler. Om du har lagt till knappar utlöses även händelsen `mobile_app_notification_cleared`.

Panelen kan ha missat ett meddelande i listan när den var offline.
