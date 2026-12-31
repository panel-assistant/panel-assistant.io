---
title: 'Notifikationer'
description: 'Vis notifikationer fra Home Assistant på et panel som kort med billeder, livevideo fra kameraer, knapper og en nedtælling. Brug de samme indstillinger som i Companion-appen.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Dette kræver Panel Assistant 1.1, panelappen i version 1.1 og den [indbyggede gengivelsesmotor](/da/manage/built-in-renderer/).

1. Åbn de avancerede indstillinger på panelets side **Konfigurer**, og slå **Panelnotifikationer** til i afsnittet System.
2. Åbn **Værktøjer → Handlinger** i Home Assistant, og skriv `panel_assistant`. Find panelets handling: `notify.panel_assistant_` efterfulgt af panelets navn og en kode.
3. Brug handlingen i en automatisering med meddelelsen og indstillingerne fra en automatisering til Companion-appen, hvis du har en. Indstillinger, der ikke understøttes, f.eks. en video, en vedhæftet fil eller en svarknap, får handlingen til at mislykkes.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Et tidsfølsomt notifikationskort oven på et mørkt dashboard med teksten »Garageporten er åben« og knapperne »Luk porten«, »Lad den stå åben« og »Afvis«">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Et tidsfølsomt notifikationskort oven på et lyst dashboard med teksten »Garageporten er åben« og knapperne »Luk porten«, »Lad den stå åben« og »Afvis«">

<a id="example-with-buttons"></a>

## Eksempel med knapper

Erstat `notify.panel_assistant_living_room_panel` med panelets handling. Den anden automatisering lukker porten, når nogen trykker på **Luk porten**.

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

## Vælg, hvor meget notifikationen skal forstyrre

Angiv `interruption-level` under `push`.

| Niveau                                         | På panelet                                  |
| ---------------------------------------------- | ------------------------------------------- |
| `passive`, `active` eller intet niveau angivet | Et kort                                     |
| `time-sensitive`                               | Et kort med en notifikationslyd             |
| `critical`                                     | Et kort med rød kant og en notifikationslyd |

Kun meddelelser med niveauet `time-sensitive` eller `critical` tænder en slukket skærm. Andre meddelelser vises, hvis skærmen tændes, inden deres `ttl` udløber. Værdien er 60 sekunder, medmindre du angiver en anden værdi.

Kortet bliver stående, indtil nogen reagerer på det, dets `timeout` udløber, eller Home Assistant fjerner meddelelsen. Angiv `timeout` for en almindelig meddelelse, der skal forsvinde af sig selv.

Notifikationer tænder ikke en LED. Kun paneler, der understøtter notifikationslyd, kan afspille lyden.

<a id="show-a-live-doorbell-camera"></a>

## Vis livevideo fra et dørklokkekamera

Dette kræver 1.1.0-rc2 eller nyere. Angiv kameraet med `entity_id`, så afspiller kortet videoen.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Over et mørkt dashboard vises et kort med den tidsfølsomme notifikation »Nogen står ved døren« og knapperne Lås op og Afvis. Et livebillede fra kameraet fylder hele kortet og viser en besøgende med en pakke i hænderne.">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Over et lyst dashboard vises et kort med den tidsfølsomme notifikation »Nogen står ved døren« og knapperne Lås op og Afvis. Et livebillede fra kameraet fylder hele kortet og viser en besøgende med en pakke i hænderne.">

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

Videoen fra kameraet afspilles uden lyd i op til to minutter, og skærmen forbliver tændt imens. Derefter, eller hvis panelet ikke kan afspille videoen, viser kortet et stillbillede, der opdateres løbende og er mærket **Ikke live**.

Hvis kameraet kan afspille lyd, og panelet har en mikrofon, har kortet også en **Tal**-knap til en håndfri samtale på op til 10 minutter.

<a id="options"></a>

## Indstillinger

Tilføj disse på samme niveau som `tag` i eksemplet.

| Indstilling    | Funktion                                                                                                                                                                                        |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Tilføjer op til tre knapper. Et tryk udløser hændelsen `mobile_app_notification_action` og fjerner derefter beskeden. `action: URI` åbner en side i Home Assistant, f.eks. `/lovelace/cameras`. |
| `sticky: true` | Bevarer beskeden efter et tryk på en knap.                                                                                                                                                      |
| `timeout: 300` | Fjerner kortet efter 300 sekunder med en nedtælling på **Afvis**. Beskeden bliver på listen Notifikationer.                                                                                     |
| `tag`          | En ny besked med samme tag erstatter kortet.                                                                                                                                                    |
| `entity_id`    | Viser livevideo fra et kamera, f.eks. `camera.front_door`, på kortet.                                                                                                                           |
| `image`        | Viser et billede ved siden af titlen, f.eks. `/api/image_proxy/image.north_camera_fox`.                                                                                                         |

Billedet skal være en JPEG- eller PNG-fil fra din egen Home Assistant. Det springes over, hvis bredden eller højden overstiger 1024 pixels, eller filen er større end 2 MiB.

Kortet viser teksten, som den er skrevet, uden Markdown-formatering. Lang tekst kan blive forkortet på kortet, men ikke på listen Notifikationer.

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## Afvis en besked

**Afvis** fjerner beskeden fra alle betjeningspaneler. Hvis du har tilføjet knapper, udløses hændelsen `mobile_app_notification_cleared` også.

Panelet er muligvis gået glip af en besked på listen, mens det var offline.
