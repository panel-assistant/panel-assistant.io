---
title: 'Varsler'
description: 'Vis varsler fra Home Assistant som kort på et panel med bilder, direktesendte kamerabilder, knapper og nedtelling. Du kan bruke de samme innstillingene som i Companion-appen.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Dette krever Panel Assistant 1.1, panelappen i versjon 1.1 og [den innebygde visningsmotoren](/nb/manage/built-in-renderer/).

1. På panelets **Konfigurer**-side åpner du de avanserte innstillingene og slår på **Panelvarsler** under System.
2. I Home Assistant åpner du **Verktøy → Handlinger** og skriver `panel_assistant`. Finn handlingen for panelet ditt: `notify.panel_assistant_` etterfulgt av panelets navn og en kode.
3. Bruk handlingen i en automatisering. Hvis du har en automatisering for Companion-appen, bruker du meldingen og innstillingene fra den. Alternativer som ikke støttes, for eksempel en video, et vedlegg eller en svarknapp, fører til at handlingen mislykkes.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Et tidskritisk varselkort over et mørkt dashbord med teksten «Garasjeporten er åpen» og knappene «Lukk porten», «La stå åpen» og «Avvis»">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Et tidskritisk varselkort over et lyst dashbord med teksten «Garasjeporten er åpen» og knappene «Lukk porten», «La stå åpen» og «Avvis»">

<a id="example-with-buttons"></a>

## Eksempel med knapper

Erstatt `notify.panel_assistant_living_room_panel` med handlingen for panelet ditt. Den andre automatiseringen lukker porten når noen trykker på **Lukk porten**.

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

## Velg hvor påtrengende varselet skal være

Angi `interruption-level` under `push`.

| Nivå                                  | På panelet                        |
| ------------------------------------- | --------------------------------- |
| `passive`, `active` eller ikke angitt | Et kort                           |
| `time-sensitive`                      | Et kort med varsellyd             |
| `critical`                            | Et kort med rød kant og varsellyd |

Bare meldinger med nivået `time-sensitive` eller `critical` slår på skjermen når den er av. Andre meldinger vises hvis skjermen slås på før meldingens `ttl` utløper. Standardverdien er 60 sekunder.

Kortet blir stående til noen håndterer det, `timeout` utløper eller Home Assistant fjerner meldingen. Angi `timeout` for vanlige meldinger som skal forsvinne av seg selv.

Varsler får ingen LED-indikator til å lyse. Bare paneler som støtter varsellyd, kan spille av lyden.

<a id="show-a-live-doorbell-camera"></a>

## Vis direktesendt video fra ringeklokkekameraet

Dette krever 1.1.0-rc2 eller nyere. Angi kameraet med `entity_id`, så spiller kortet av videoen.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Et tidskritisk varslingskort med teksten «Noen står ved døren» og knappene «Lås opp» og «Avvis» over et mørkt dashbord. Et direktebilde av en besøkende som holder en pakke, fyller kortet.">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Et tidskritisk varslingskort med teksten «Noen står ved døren» og knappene «Lås opp» og «Avvis» over et lyst dashbord. Et direktebilde av en besøkende som holder en pakke, fyller kortet.">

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

Videoen fra kameraet spilles av uten lyd i opptil to minutter, og skjermen forblir på under avspillingen. Etter det, eller hvis panelet ikke kan spille av videoen, viser kortet et stillbilde som oppdateres og er merket **Ikke direkte**.

Hvis kameraet kan spille av lyd og panelet har mikrofon, har kortet også en **Snakk**-knapp for håndfrie samtaler på opptil 10 minutter.

<a id="options"></a>

## Alternativer

Legg disse på samme nivå som `tag` i eksemplet.

| Alternativ     | Funksjon                                                                                                                                                                                                  |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Legger til opptil tre knapper. Et trykk utløser hendelsen `mobile_app_notification_action` og fjerner deretter meldingen. `action: URI` åpner en side i Home Assistant, for eksempel `/lovelace/cameras`. |
| `sticky: true` | Beholder meldingen etter et trykk på en knapp.                                                                                                                                                            |
| `timeout: 300` | Fjerner kortet etter 300 sekunder, med nedtelling på **Avvis**. Meldingen blir værende i listen Varsler.                                                                                                  |
| `tag`          | En ny melding med samme tagg erstatter kortet.                                                                                                                                                            |
| `entity_id`    | Viser video fra et kamera på kortet, for eksempel `camera.front_door`.                                                                                                                                    |
| `image`        | Viser et bilde ved siden av tittelen, for eksempel `/api/image_proxy/image.north_camera_fox`.                                                                                                             |

Bildet må være i JPEG- eller PNG-format og komme fra din egen Home Assistant-instans. Det vises ikke hvis bredden eller høyden overstiger 1024 piksler, eller hvis filen er større enn 2 MiB.

Kortet viser teksten slik den er skrevet, uten Markdown. Lang tekst kan bli forkortet på kortet, men ikke i listen Varsler.

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## Avvis en melding

**Avvis** fjerner meldingen fra alle dashbord. Hvis du har lagt til knapper, utløses også hendelsen `mobile_app_notification_cleared`.

Panelet kan ha gått glipp av en melding i listen mens det var frakoblet.
