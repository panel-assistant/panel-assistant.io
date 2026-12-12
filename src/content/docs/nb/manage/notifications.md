---
title: Varsler
description: Vis varsler fra Home Assistant på panelet som kort med bilder, knapper og nedtelling ved hjelp av de samme valgene som i Companion-appen.
---

Denne funksjonen følger med Panel Assistant 1.1.

Når en Home Assistant-automasjon sender et varsel til et panel, vises det over dashbordet som et kort i panelets egen utforming. Kortet er lyst på et mørkt dashbord og mørkt på et lyst. Valgene er de samme som i Home Assistant Companion-appen på en telefon. Du kan derfor bruke en eksisterende telefonautomasjon på panelet ved bare å endre varslingshandlingen.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Et tidssensitivt varselkort om en åpen garasjeport, med knapper for å lukke porten, la den stå åpen eller avvise varselet på et mørkt dashbord">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Et tidssensitivt varselkort om en åpen garasjeport, med knapper for å lukke porten, la den stå åpen eller avvise varselet på et lyst dashbord">

<a id="turn-it-on"></a>

## Slå på varsler

Velg **Avansert** på panelets side **Konfigurer**, og slå på **Panelvarsler** under **System**. Dashbordet lastes inn på nytt én gang.

Hvert panel har sin egen varslingshandling i Home Assistant. Navnet begynner med `notify.panel_assistant_`, etterfulgt av panelnavnet og en kode. Du finner handlingen ved å åpne **Verktøy → Handlinger** (i Home Assistant 2026.8.3: <span lang="en">**Tools → Actions**</span>) og skrive `panel_assistant`. Eksemplene nedenfor bruker `notify.panel_assistant_living_room_panel`. Bytt den ut med handlingen for ditt panel.

<a id="how-a-message-appears"></a>

## Slik vises et varsel

Alle meldinger legges til i Home Assistants egen liste **Varsler**, der du kan lese eller avvise dem senere. Listen er felles, så hvis du avviser en melding, fjernes den fra alle dashbord.

Avbruddsnivået avgjør hvor mye et varsel avbryter, som på en telefon.

| Nivå                        | På panelet                                                            |
| --------------------------- | --------------------------------------------------------------------- |
| `passive` eller ikke angitt | Vises bare i listen Varsler hvis meldingen ikke har knapper           |
| `active`                    | En liten melding i 5 sekunder, eller et kort hvis meldingen har bilde |
| `time-sensitive`            | Et kort i 10 sekunder                                                 |
| `critical`                  | Et kort med rød kant i 20 sekunder                                    |

En melding med knapper vises alltid som et kort og blir på panelet til noen håndterer den. Varsler vekker ikke skjermen og tenner ingen LED. Med versjon 1.1 av både panelappen og integrasjonen kan paneler som støtter varslingslyd, spille av en innebygd lyd for meldinger med `time-sensitive` eller `critical`. En gyldig verdi i `push.sound` kan be om samme lyd på alle avbruddsnivåer. Lyden følger panelets egne lydinnstillinger.

**Lukk** skjuler kortet og lar meldingen bli i listen Varsler. **Avvis** fjerner meldingen fra Home Assistant. **Vis varsler** åpner listen.

<a id="buttons"></a>

## Knapper

Legg til opptil tre knapper på samme måte som i Companion-appen. Kortet blir stående til noen trykker på en knapp eller **Avvis**, kortets `timeout` utløper, eller meldingen fjernes fra Home Assistant.

- Et trykk utløser hendelsen `mobile_app_notification_action`, slik at automasjoner som reagerer på telefonens knapper, også reagerer på panelets. Meldingen fjernes deretter, med mindre du har satt `sticky: true`.
- **Avvis** utløser `mobile_app_notification_cleared`.
- En knapp med `action: URI` åpner en side i Home Assistant, for eksempel `/lovelace/cameras`.
- En ny melding med samme `tag` erstatter kortet som vises.

Hvis knappene ikke får plass på én rad på et lite panel, legges de to på hver rad. Hvis meldingen fremdeles ikke får plass, forkortes den til hele linjer og avsluttes med tre prikker. Hele teksten blir værende i listen Varsler.

<a id="examples"></a>

## Eksempler

<a id="garage-door-left-open"></a>

### Garasjeporten står åpen

Et tidssensitivt kort med to knapper. Den første er hovedhandlingen, og en annen automasjon svarer ved å lukke porten.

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

### Vannlekkasje

Et kritisk kort har rød kant. `sticky` holder kortet synlig etter et knappetrykk, slik at «Silence» ikke skjuler en lekkasje som fortsatt må håndteres. **Avvis** fjerner meldingen.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Et kritisk varselkort med rød kant om en vannlekkasje, med knapper for å stenge vannet, slå av lyden eller avvise varselet på et mørkt dashbord">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Et kritisk varselkort med rød kant om en vannlekkasje, med knapper for å stenge vannet, slå av lyden eller avvise varselet på et lyst dashbord">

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

### Et kort som forsvinner av seg selv

Med `timeout`, angitt i sekunder, viser **Avvis** hvor lenge kortet blir stående. Ved null forsvinner kortet fra panelet. Meldingen blir værende i listen Varsler.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Et tidssensitivt varselkort om en ulåst ytterdør, med en knapp for å låse døren og en knapp for å avvise varselet som teller ned fra 4:59 på et mørkt dashbord">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Et tidssensitivt varselkort om en ulåst ytterdør, med en knapp for å låse døren og en knapp for å avvise varselet som teller ned fra 4:59 på et lyst dashbord">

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

### Et kamerabilde

Bildet vises ved siden av overskriften. Her er det et øyeblikksbilde fra en registrering på kameraet.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Et varselkort om en rev utenfor, med et kamerabilde av reven ved siden av overskriften på et mørkt dashbord">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Et varselkort om en rev utenfor, med et kamerabilde av reven ved siden av overskriften på et lyst dashbord">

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

Bildet må komme fra din egen Home Assistant, være høyst 1024 piksler på hver side og ikke være større enn 2 MiB. Et større bilde, for eksempel et helt bilde fra et kamera med høy oppløsning, hoppes over. Da vises bare teksten. Øyeblikksbilder som eksemplet ovenfor får plass.

<a id="a-reminder-with-a-button"></a>

### En påminnelse med en knapp

Som i de fleste telefonautomasjoner er avbruddsnivået ikke angitt. Kortet vises likevel fordi det har en knapp. Det blir stående til du velger «Done» eller **Avvis**.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Et varselkort om søppelhenting i morgen, med knapper for å markere påminnelsen som fullført eller avvise den på et mørkt dashbord">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Et varselkort om søppelhenting i morgen, med knapper for å markere påminnelsen som fullført eller avvise den på et lyst dashbord">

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

### Ren tekst

En aktiv melding uten bilde eller knapper vises som en liten melding nederst på skjermen i 5 sekunder. Trykk på den for å åpne listen Varsler.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="Et lite varsel nederst på skjermen om at klesvasken er ferdig, med en lukkeknapp på et mørkt dashbord">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="Et lite varsel nederst på skjermen om at klesvasken er ferdig, med en lukkeknapp på et lyst dashbord">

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

På et panel på 10 tommer har kortet samme utforming og blir maksimalt 600 piksler bredt.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Kortet om vannlekkasjen på et panel på 10 tommer på et mørkt dashbord">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Kortet om vannlekkasjen på et panel på 10 tommer på et lyst dashbord">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Kortet om den ulåste ytterdøren på et panel på 10 tommer på et mørkt dashbord">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Kortet om den ulåste ytterdøren på et panel på 10 tommer på et lyst dashbord">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Kortet om reven på et panel på 10 tommer på et mørkt dashbord">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Kortet om reven på et panel på 10 tommer på et lyst dashbord">

<a id="what-a-panel-does-not-do"></a>

## Begrensninger

En melding kan legges til i listen Varsler selv om panelet er frakoblet. Det betyr ikke at meldingen ble vist på panelet. Teksten på kortet vises slik den er skrevet, uten Markdown. Bruk [tekst til tale](/nb/manage/text-to-speech/) hvis panelet skal lese opp en melding.
