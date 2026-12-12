---
title: Notifiche
description: Visualizzazione delle notifiche di Home Assistant sul pannello come schede con immagini, pulsanti e conto alla rovescia, using the same options as the Companion app.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Questa funzionalità è disponibile con Panel Assistant 1.1.

Quando un'automazione di Home Assistant invia una notifica al pannello, la notifica appare sopra la plancia come una scheda nello stile del pannello, chiara su una plancia scura e scura su una plancia chiara. <span lang="en">The options are the ones the Home Assistant Companion app uses on a phone, so an automation you already wrote for your phone works on a panel by changing only the notify action.</span>

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Una scheda di notifica urgente con il titolo Porta del garage aperta e i pulsanti Chiudila, Lascia aperta ed Elimina, sopra una plancia scura">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Una scheda di notifica urgente con il titolo Porta del garage aperta e i pulsanti Chiudila, Lascia aperta ed Elimina, sopra una plancia chiara">

<a id="turn-it-on"></a>

## Attivare le notifiche

Nella pagina **Configura** del pannello, apri le impostazioni avanzate e attiva **Notifiche del pannello** nella sezione Sistema. La plancia si ricarica una volta.

Ogni pannello ha una propria azione di notifica in Home Assistant. Il nome inizia con `notify.panel_assistant_`, seguito dal nome del pannello e da un codice. Per trovarla, apri **Strumenti → Azioni** e digita `panel_assistant`. Gli esempi qui sotto usano `notify.panel_assistant_living_room_panel`. Sostituiscila con l'azione del tuo pannello.

<a id="how-a-message-appears"></a>

## Come appare un messaggio

Ogni messaggio viene inserito nell'elenco **Notifiche** di Home Assistant, dove puoi leggerlo o eliminarlo in seguito. L'elenco è condiviso. Eliminare un messaggio lo rimuove da tutte le plance.

Il livello di interruzione determina quanto il messaggio richiama l'attenzione, come sul telefono.

| Livello                    | Sul pannello                                                          |
| -------------------------- | --------------------------------------------------------------------- |
| `passive` o nessun livello | Senza pulsanti, il messaggio appare solo nell'elenco Notifiche        |
| `active`                   | Un piccolo avviso per 5 secondi, o una scheda se contiene un'immagine |
| `time-sensitive`           | Una scheda per 10 secondi                                             |
| `critical`                 | Una scheda con bordo rosso per 20 secondi                             |

Un messaggio con pulsanti viene sempre mostrato come scheda e rimane sul pannello finché qualcuno non se ne occupa. Le notifiche non accendono lo schermo e non fanno accendere alcun LED. Con la versione 1.1 sia dell'app del pannello sia dell'integrazione, i pannelli che supportano i suoni di notifica possono riprodurre un suono integrato per i messaggi `time-sensitive` e `critical`. Un valore valido per `push.sound` consente di richiedere lo stesso suono a qualsiasi livello di interruzione. La riproduzione segue le impostazioni audio del pannello.

**Chiudi** nasconde la scheda e lascia il messaggio nell'elenco Notifiche. **Elimina** rimuove il messaggio da Home Assistant. **Mostra notifiche** apre l'elenco.

<a id="buttons"></a>

## Pulsanti

Aggiungi fino a tre pulsanti come nell'app Companion. <span lang="en">The card then stays until someone taps a button or Dismiss, its `timeout` passes, or the message is removed from Home Assistant.</span>

- Toccando un pulsante viene emesso l'evento `mobile_app_notification_action`, così le automazioni che rispondono ai pulsanti del telefono rispondono anche a quelli del pannello. Il messaggio viene poi eliminato, salvo che tu abbia impostato `sticky: true`.
- Elimina emette l'evento `mobile_app_notification_cleared`.
- Un pulsante con `action: URI` apre una pagina del tuo Home Assistant, ad esempio `/lovelace/cameras`.
- Un nuovo messaggio con lo stesso `tag` sostituisce la scheda visualizzata.

Se su un pannello piccolo i pulsanti non entrano tutti affiancati, vengono disposti due per riga. Se anche così il messaggio non entra, viene troncato dopo l'ultima riga intera con i puntini di sospensione. Il testo completo rimane nell'elenco Notifiche.

<a id="examples"></a>

## Esempi

<a id="garage-door-left-open"></a>

### Porta del garage lasciata aperta

Una scheda urgente con due pulsanti. Il primo è l'azione principale. Una seconda automazione risponde chiudendo la porta del garage.

```yaml
automation:
  - alias: 'Garage lasciato aperto'
    triggers:
      - trigger: state
        entity_id: cover.garage_door
        to: 'open'
        for: '00:15:00'
    actions:
      - action: notify.panel_assistant_living_room_panel
        data:
          title: 'Porta del garage aperta'
          message: 'La porta del garage è aperta da 15 minuti.'
          data:
            tag: garage
            push:
              interruption-level: time-sensitive
            actions:
              - action: CLOSE_GARAGE
                title: 'Chiudila'
              - action: LEAVE_GARAGE
                title: 'Lascia aperta'

  - alias: 'Chiudi la porta del garage dal pannello'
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

### Perdita d'acqua

Una scheda critica ha un bordo rosso. `sticky` la mantiene visibile anche dopo la pressione di un pulsante. Silenzia quindi non nasconde una perdita ancora da gestire. Elimina rimuove la scheda.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Una scheda di notifica critica con bordo rosso e il titolo Perdita d'acqua, con i pulsanti Chiudi l'acqua, Silenzia ed Elimina, sopra una plancia scura">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Una scheda di notifica critica con bordo rosso e il titolo Perdita d'acqua, con i pulsanti Chiudi l'acqua, Silenzia ed Elimina, sopra una plancia chiara">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: "Perdita d'acqua"
      message: 'Il sensore sotto il lavello della cucina è bagnato.'
      data:
        tag: leak
        sticky: true
        push:
          interruption-level: critical
        actions:
          - action: WATER_OFF
            title: "Chiudi l'acqua"
          - action: LEAK_SILENCE
            title: 'Silenzia'
```

<a id="a-card-that-leaves-on-its-own"></a>

### Una scheda che scompare da sola

Con `timeout`, espresso in secondi, il pulsante Elimina mostra il tempo residuo della scheda. Allo zero, la scheda scompare dal pannello e il messaggio resta nell'elenco Notifiche.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Una scheda di notifica urgente con il titolo Porta d'ingresso sbloccata, il pulsante Blocca e il pulsante Elimina con conto alla rovescia da 4:59, sopra una plancia scura">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Una scheda di notifica urgente con il titolo Porta d'ingresso sbloccata, il pulsante Blocca e il pulsante Elimina con conto alla rovescia da 4:59, sopra una plancia chiara">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: "Porta d'ingresso sbloccata"
      message: "La porta d'ingresso è sbloccata da 10 minuti."
      data:
        tag: front_door
        timeout: 300
        push:
          interruption-level: time-sensitive
        actions:
          - action: LOCK_DOOR
            title: 'Blocca'
```

<a id="a-camera-picture"></a>

### Un'immagine della telecamera

L'immagine appare in un riquadro accanto al titolo. In questo esempio è un'istantanea acquisita quando una telecamera ha rilevato qualcosa.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Una scheda di notifica con il titolo Volpe all'esterno, con un'immagine della volpe accanto al titolo, sopra una plancia scura">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Una scheda di notifica con il titolo Volpe all'esterno, con un'immagine della volpe accanto al titolo, sopra una plancia chiara">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: "Volpe all'esterno"
      message: 'La telecamera a nord ha rilevato una volpe.'
      data:
        image: /api/image_proxy/image.north_camera_fox
        push:
          interruption-level: active
```

L'immagine deve provenire dal tuo Home Assistant e non superare i 1024 pixel per lato e i 2 MiB. Se è più grande, come un fotogramma intero di una telecamera ad alta risoluzione, appare solo il testo. Le istantanee dei rilevamenti come quella qui sopra rientrano nei limiti.

<a id="a-reminder-with-a-button"></a>

### Un promemoria con un pulsante

Come nella maggior parte delle automazioni per il telefono, non è impostato alcun livello di interruzione. La scheda appare comunque perché ha un pulsante. Resta visibile fino a quando tocchi Fatto o Elimina.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Una scheda di notifica con il titolo Domani ritirano i rifiuti, con i pulsanti Fatto ed Elimina, sopra una plancia scura">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Una scheda di notifica con il titolo Domani ritirano i rifiuti, con i pulsanti Fatto ed Elimina, sopra una plancia chiara">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Domani ritirano i rifiuti'
      message: 'Metti fuori il bidone verde stasera.'
      data:
        tag: bins
        actions:
          - action: BINS_DONE
            title: 'Fatto'
```

<a id="plain-text"></a>

### Solo testo

Un messaggio attivo senza immagine né pulsanti appare come un piccolo avviso in fondo allo schermo per 5 secondi. Toccalo per aprire l'elenco Notifiche.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="Un piccolo avviso in fondo allo schermo con il titolo Bucato pronto e un pulsante di chiusura, sopra una plancia scura">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="Un piccolo avviso in fondo allo schermo con il titolo Bucato pronto e un pulsante di chiusura, sopra una plancia chiara">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Bucato pronto'
      message: 'La lavatrice ha terminato il lavaggio.'
      data:
        push:
          interruption-level: active
```

<a id="on-a-larger-panel"></a>

## Su un pannello più grande

Su un pannello da 10 pollici la scheda mantiene lo stesso aspetto e arriva a una larghezza massima di 600 pixel.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="La scheda Perdita d'acqua su un pannello da 10 pollici, sopra una plancia scura">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="La scheda Perdita d'acqua su un pannello da 10 pollici, sopra una plancia chiara">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="La scheda Porta d'ingresso sbloccata su un pannello da 10 pollici, sopra una plancia scura">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="La scheda Porta d'ingresso sbloccata su un pannello da 10 pollici, sopra una plancia chiara">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="La scheda Volpe all'esterno su un pannello da 10 pollici, sopra una plancia scura">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="La scheda Volpe all'esterno su un pannello da 10 pollici, sopra una plancia chiara">

<a id="what-a-panel-does-not-do"></a>

## Limiti sul pannello

Un messaggio può essere aggiunto all'elenco Notifiche mentre il pannello è offline, anche se non appare sul pannello. Il testo della scheda appare così com'è scritto, senza formattazione Markdown. <span lang="en">To have a panel speak a message, use [text-to-speech](/it/manage/text-to-speech/).</span>
