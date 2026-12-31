---
title: 'Notifiche'
description: 'Mostra le notifiche di Home Assistant sul pannello sotto forma di schede con immagini, video in diretta dalle telecamere, pulsanti e un conto alla rovescia, usando le stesse opzioni dell’app Companion.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Sono necessari Panel Assistant 1.1, la versione 1.1 dell’app per il pannello e il [renderer integrato](/it/manage/built-in-renderer/).

1. Nella pagina **Configura** del pannello, apri le impostazioni avanzate e attiva **Notifiche del pannello** nella sezione Sistema.
2. In Home Assistant, apri **Strumenti → Azioni** e digita `panel_assistant`. Cerca l’azione del tuo pannello: `notify.panel_assistant_` seguito dal nome del pannello e da un codice.
3. Usa questa azione in un’automazione. Se hai già un’automazione per l’app Companion, puoi riutilizzarne il messaggio e le opzioni. Le opzioni non supportate, come un video, un allegato o un pulsante di risposta, impediscono la riuscita dell’azione.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Scheda di notifica urgente «Porta del garage aperta» con i pulsanti Chiudi, Lascia aperta e Ignora, sovrapposta a una plancia scura">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Scheda di notifica urgente «Porta del garage aperta» con i pulsanti Chiudi, Lascia aperta e Ignora, sovrapposta a una plancia chiara">

<a id="example-with-buttons"></a>

## Esempio con pulsanti

Sostituisci `notify.panel_assistant_living_room_panel` con l’azione del tuo pannello. La seconda automazione chiude la porta quando qualcuno tocca **Chiudi**.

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

## Scegli il livello di interruzione

Imposta `interruption-level` in `push`.

| Livello                                        | Sul pannello                                     |
| ---------------------------------------------- | ------------------------------------------------ |
| `passive`, `active` o nessun livello impostato | Una scheda                                       |
| `time-sensitive`                               | Una scheda con un segnale acustico               |
| `critical`                                     | Una scheda con bordo rosso e un segnale acustico |

Solo i messaggi `time-sensitive` e `critical` accendono lo schermo spento. Gli altri messaggi vengono visualizzati se lo schermo si accende entro il rispettivo `ttl`, che è di 60 secondi se non imposti un valore diverso.

La scheda rimane visibile finché qualcuno non gestisce la notifica, non scade il `timeout` o Home Assistant non rimuove il messaggio. Per un messaggio ordinario che deve scomparire da solo, imposta `timeout`.

Le notifiche non accendono alcun LED. Solo i pannelli che supportano l’audio delle notifiche possono riprodurre il segnale acustico.

<a id="show-a-live-doorbell-camera"></a>

## Mostrare la diretta della videocamera del campanello

È richiesta la versione 1.1.0-rc2 o successiva. Indica la videocamera con `entity_id` e la scheda ne riprodurrà la diretta.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Scheda di notifica urgente «C'è qualcuno alla porta» su una dashboard scura, con i pulsanti Sblocca e Ignora e un'immagine in diretta di un visitatore con un pacco in mano che occupa l'intera scheda">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Scheda di notifica urgente «C'è qualcuno alla porta» su una dashboard chiara, con i pulsanti Sblocca e Ignora e un'immagine in diretta di un visitatore con un pacco in mano che occupa l'intera scheda">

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

La diretta viene riprodotta senza audio per un massimo di due minuti e lo schermo resta acceso durante la riproduzione. Trascorso questo tempo, o se il pannello non riesce a riprodurre la diretta, la scheda mostra un'immagine statica che si aggiorna periodicamente, con la dicitura **Non in diretta**.

Se la videocamera può riprodurre audio e il pannello dispone di un microfono, la scheda include anche un pulsante **Parla** per conversare in vivavoce fino a 10 minuti.

<a id="options"></a>

## Opzioni

Aggiungi queste opzioni accanto a `tag` nell'esempio.

| Opzione        | Funzione                                                                                                                                                                                                                    |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Aggiunge fino a tre pulsanti. Toccando un pulsante si genera l'evento `mobile_app_notification_action`, quindi il messaggio viene rimosso. `action: URI` apre una pagina di Home Assistant, ad esempio `/lovelace/cameras`. |
| `sticky: true` | Mantiene il messaggio dopo il tocco di un pulsante.                                                                                                                                                                         |
| `timeout: 300` | Rimuove la scheda dopo 300 secondi, con un conto alla rovescia sul pulsante **Ignora**. Il messaggio resta nell'elenco Notifiche.                                                                                           |
| `tag`          | Un nuovo messaggio con lo stesso tag sostituisce la scheda.                                                                                                                                                                 |
| `entity_id`    | Riproduce sulla scheda la diretta di una videocamera, ad esempio `camera.front_door`.                                                                                                                                       |
| `image`        | Mostra un'immagine accanto al titolo, ad esempio `/api/image_proxy/image.north_camera_fox`.                                                                                                                                 |

L'immagine deve essere in formato JPEG o PNG e provenire dalla tua istanza di Home Assistant. Viene ignorata se supera i 1024 pixel di larghezza o altezza oppure i 2 MiB.

La scheda mostra il testo così com'è scritto, senza formattazione Markdown. I testi lunghi potrebbero essere abbreviati sulla scheda, ma non nell'elenco Notifiche.

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## Chiudere un messaggio

**Chiudi** rimuove il messaggio da tutte le plance. Se hai aggiunto pulsanti, genera anche l’evento `mobile_app_notification_cleared`.

Mentre era offline, il pannello potrebbe non aver ricevuto un messaggio presente nell'elenco.
