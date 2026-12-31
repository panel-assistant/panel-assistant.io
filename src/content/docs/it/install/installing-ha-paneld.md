---
title: Aggiungi un pannello
description: Aggiungere un pannello da Home Assistant, tramite la rete o un cavo USB.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Devi sostituire un pannello guasto? Leggi prima [Sostituisci un pannello guasto](/it/manage/replace-a-panel/).

Per prima cosa, [prepara il pannello](/it/install/prepare-a-panel/). Su un Sonoff NSPanel Pro nuovo, apri anche almeno una volta l'app eWeLink integrata nel pannello.

Se il pannello è ancora nella scatola o il software del produttore rende difficile l'accesso tramite rete, [installa tramite USB](/it/install/install-over-usb/).

<a id="over-the-network"></a>

## Tramite la rete

1. In Home Assistant, vai in **Impostazioni**, **Dispositivi e servizi** e aggiungi **Panel Assistant**.
2. Inserisci l'indirizzo del pannello. Lo trovi nell'elenco dei dispositivi connessi del router.
3. Se il pannello chiede di autorizzare il debug, seleziona **Consenti sempre da questo computer** e tocca **Consenti**.
4. Conferma l'installazione in Home Assistant.
5. Completa la procedura guidata di configurazione sullo schermo del pannello oppure scansiona il codice QR per completarla dal telefono. Assegna un nome al pannello e scegli la sua plancia.

Home Assistant aggiunge quindi il pannello come dispositivo.

Se Panel Assistant segnala che sul pannello è ancora in esecuzione la vecchia app, [sostituiscila prima](/it/home-assistant/repairs/#old-app-needs-090). Se l'installazione si interrompe a metà, vedi [Risoluzione dei problemi](/it/manage/troubleshooting/#a-network-install-stopped-partway).

Poi [connetti il pannello](/it/home-assistant/connect-a-panel/) per usarne l'hardware in Home Assistant.

<a id="what-setup-changes"></a>

## Cosa cambia con la configurazione

<a id="on-the-panel"></a>

### Sul pannello

Panel Assistant applica le modifiche solo durante un'installazione o un aggiornamento, oppure quando confermi un intervento in Riparazioni per completare l'operazione. Dalla versione 1.1, gli aggiornamenti possono essere [automatici](/it/manage/updates-and-recovery/#automatic-updates).

Se ripristini un'impostazione, resta come l'hai lasciata fino al prossimo aggiornamento. Fanno eccezione il servizio di accessibilità e il debug di rete sui pannelli con accesso root, descritti di seguito.

- **Schermata Home.** Ogni installazione o aggiornamento imposta l'app come schermata Home del pannello, a meno che tu non abbia scelto un'altra app per la plancia.
- **Autorizzazioni.** Se hai disattivato un'autorizzazione, rimane disattivata. L'app ottiene queste autorizzazioni:
  - accesso alla fotocamera e al microfono, se presenti sul pannello. Il [flusso video della fotocamera](/it/reference/security/#what-the-panel-opens) è disattivato per impostazione predefinita
  - invio di notifiche, da Android 13 in poi
  - modifica delle impostazioni di sistema, visualizzazione sopra altre app, installazione dei propri aggiornamenti e modifica delle impostazioni protette
- **Assistente vocale.** Su molti pannelli con microfono è attivo fin dall'avvio e resta in ascolto di una parola di attivazione. Per fermarlo, disattiva [**Assistente vocale**](/it/manage/voice-assistant/#turn-it-on) nella scheda **Voce** della pagina **Configura** del pannello.
- **Debug di rete.** Panel Assistant aggiorna l'app tramite ADB sulla porta 5555 e durante una nuova installazione tramite USB prova ad attivare il debug di rete. Su alcuni pannelli il debug non rimane attivo dopo un riavvio.
  - Dalla versione 1.0.5 dell'app del pannello, un pannello con accesso root lascia il debug di rete nello stato impostato dal firmware.
  - Sui pannelli supportati con accesso root, puoi attivare **Mantieni ADB disattivato** nelle impostazioni del pannello stesso. La porta resta chiusa mentre il pannello è connesso a Home Assistant. Panel Assistant usa quindi la connessione dell'app stessa.
- **Amministratore del dispositivo.** Se il blocco schermo di Android può spegnere lo schermo, l'app può ricevere l'autorizzazione a bloccarlo.
- **Servizio di accessibilità.** L'app lo attiva a ogni avvio e, se lo disattivi, di solito lo riattiva entro pochi secondi. L'app lo usa per:
  - inviare a Home Assistant le pressioni dei pulsanti fisici
  - mostrare Indietro e App recenti sui pannelli senza tasti di navigazione
  - acquisire schermate (da Android 11 in poi) e simulare tocchi dalla pagina del pannello sui pannelli senza accesso root
  - selezionare sé stessa quando Android chiede quale app usare come schermata Home
  - premere Installa quando Android chiede di confermare un aggiornamento dell'app stessa
  - su un Meta Portal, chiudere all'avvio la richiesta di Meta di mostrarsi sopra altre app e impostare il nome del dispositivo
- **Motore del browser.** Sui pannelli supportati che ne hanno bisogno, è possibile che venga aggiornato WebView, il motore di Android che visualizza la tua plancia. Se l'aggiornamento non riesce, puoi [comunque completare la configurazione](/it/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Dimensioni di visualizzazione e del testo.** Vengono impostate una sola volta sui modelli che ne hanno bisogno.
- **Timeout dello schermo.** Al primo avvio viene impostato al valore massimo. Per evitarlo, disattiva **Impedisci l'oscuramento per inattività** nelle impostazioni dell'app.
- **Segnale acustico di avvio.** Sui pannelli con accesso root, al primo avvio l'app azzera il volume della suoneria e delle notifiche. Per evitarlo, disattiva **Silenzia il segnale acustico di avvio**.
- **Meta Portal.**
  - Il salvaschermo di Meta viene disattivato.
  - Il centro di controllo di Meta smette di mostrare sopra le altre app la sua barra per lo scorrimento verso l'alto.
  - Panel Assistant prova a disattivare il verificatore di pacchetti di Android per consentire all'app di aggiornarsi da sola. Se ci riesce, il Portal smette di verificare che le nuove app siano firmate da Meta prima di installarle.
- **Shelly Wall Display.** Il launcher di Shelly smette di mostrare il suo elemento in sovrimpressione nell'angolo sopra le altre app.

Anche Home Assistant esegue alcune operazioni in autonomia:

- Dopo il riavvio di un pannello con accesso root, riavvia l'helper root dell'app se si è arrestato.
- Se il firmware di Shelly arresta l'app su un Wall Display X2i, la riapre premendo Home tramite il debug di rete.

Prima di annullare la configurazione, leggi [Prima di rimuovere ha-paneld](/it/manage/removal-risks/). La rimozione elimina l'app e le sue impostazioni. Su alcuni pannelli non è più possibile accedere alle Impostazioni di Android.

Poi apri il menu **Configura** del pannello in Home Assistant e scegli **Rimuovi da questo pannello**. Panel Assistant prova a ripristinare la schermata Home, le dimensioni di visualizzazione e del testo e le impostazioni del produttore che ha modificato.

La rimozione non disattiva il debug di rete. Dalla versione 1.1.0-rc2, annulla anche l’eventuale aggiornamento del motore del browser installato con la versione 1.1.0-rc2 o successiva dell’app del pannello. Gli altri aggiornamenti rimangono installati.

<a id="on-your-network-and-online"></a>

### Sulla tua rete e online

- **Dispositivi che annunciano la propria presenza.** Ogni dispositivo Android che annuncia il debug di rete viene proposto come pannello. Lo stesso vale per ogni Shelly Wall Display che annuncia la propria presenza.
- **Pannelli noti ad altre app.** Quando apri Aggiungi un pannello, Panel Assistant cerca i pannelli già noti a Fully Kiosk, Shelly, ESPHome o all'app Companion. Controlla brevemente le porte di debug di rete e quelle dell'app.
- **Controllo in background.** Dalla versione 1.1, questo controllo viene eseguito anche dopo che sono trascorsi almeno 15 minuti dall’avvio di Home Assistant, a meno che Home Assistant non rimanga occupato. I pannelli trovati appaiono in Rilevati.
  - Per disattivarlo, apri **Tutti i pannelli**, **Impostazioni** nella barra laterale. Sotto _Pannelli noti ad altre app_, disattiva _Cercali dopo l’avvio di Home Assistant_.
- **Online.**
  - La pagina di installazione tramite USB viene caricata da install.panel-assistant.io.
  - Ogni sei ore Home Assistant controlla su panel-assistant.io se ci sono nuove versioni dell'app. Se il controllo non riesce, consulta GitHub.
  - Gli aggiornamenti di WebView vengono scaricati da panel-assistant.io.
