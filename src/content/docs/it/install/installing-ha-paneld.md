---
title: Aggiungi un pannello
description: Aggiungere un pannello da Home Assistant, tramite la rete o un cavo USB.
sourceCommit: 47e7db24fbacaf766f2c303f2d5152f90ee6afff
---

L'aggiunta di un pannello si esegue da Home Assistant, senza riga di comando. Ci sono due percorsi, ed entrambi terminano con il pannello che appare come dispositivo.

Qualunque percorso tu scelga, segui prima [Prepara il pannello](/it/install/prepare-a-panel/).

Su un Sonoff NSPanel Pro nuovo, apri almeno una volta l'app eWeLink integrata nel pannello prima di avviare uno dei due programmi di installazione.

## Tramite la rete

Per un pannello già presente sulla tua rete. Vai in **Impostazioni**, **Dispositivi e servizi**, aggiungi **Panel Assistant** e inserisci l'indirizzo del pannello. L'integrazione controlla cosa è presente sul pannello, ti chiede di approvare una richiesta di debug sullo schermo del pannello stesso se necessario, chiede conferma dell'installazione, installa l'app del pannello, la avvia e solo allora crea il dispositivo. Se il pannello esegue già l'app, la adotta invece di reinstallarla, ed è più veloce.

## Tramite USB

Per un pannello ancora nella scatola, o il cui software del produttore rende difficile l'accesso tramite rete. Collegalo al portatile e installa dal browser tramite il cavo USB. Il browser rimane connesso a Home Assistant, che fornisce la versione verificata; il pannello non necessita di ADB di rete. Avvia da **Impostazioni**, **Dispositivi e servizi**, **Aggiungi integrazione**, **Panel Assistant**, **Installa tramite USB su questo computer**; serve un browser basato su Chromium. Vedi [Installa tramite USB](/it/install/install-over-usb/).

Entrambi i programmi di installazione possono anche richiedere un aggiornamento verificato e compatibile del motore del browser sui pannelli supportati. Un aggiornamento che non riesce a completarsi non impedisce la configurazione o l'associazione; per il ripristino, vedi [Prepara il pannello](/it/install/prepare-a-panel/).

## Cosa protegge il programma di installazione

Entrambi i percorsi controllano il pannello prima di modificare qualsiasi cosa. Il percorso di rete adotta un’app esistente invece di reinstallarla. L’installazione tramite USB non sovrascrive un’installazione esistente diversa. Se è già installata esattamente la build selezionata, il programma ne completa la configurazione. Il programma di installazione tramite USB può riprendere dal punto salvato per lo stesso pannello e la stessa versione, se i controlli vanno a buon fine. Per i backup prima di un aggiornamento dell’app, vedi [Aggiornamenti e ripristino](/it/manage/updates-and-recovery/).

## Cosa cambia con la configurazione

### Sul pannello

Panel Assistant applica queste modifiche solo durante un'installazione o un aggiornamento che avvii tu, oppure quando confermi la segnalazione in Riparazioni che completa l'operazione. Il controllo periodico del pannello da parte di Home Assistant, una riconnessione o un riavvio applicano di nuovo queste modifiche solo per completare un'installazione che hai avviato. Se ripristini un'impostazione sul pannello, resta quindi come l'hai lasciata fino al prossimo aggiornamento. Fanno eccezione il servizio di accessibilità e il debug di rete sui pannelli con accesso root, descritti di seguito.

- **Schermata Home.** L'app diventa la schermata Home del pannello. Ogni installazione o aggiornamento la imposta di nuovo come schermata Home.
- **Autorizzazioni.** Accesso alla fotocamera e al microfono, se presenti sul pannello, notifiche da Android 13 in poi e autorizzazioni per modificare le impostazioni di sistema, mostrarsi sopra altre app, installare i propri aggiornamenti e modificare le impostazioni protette. Se hai disattivato un'autorizzazione, rimane disattivata.
- **Debug di rete.** Panel Assistant aggiorna l’app tramite il debug di rete (ADB sulla porta 5555). Durante una nuova installazione tramite USB il programma di installazione prova ad attivarlo. Che il debug di rete rimanga attivo dopo il riavvio dipende dal firmware del pannello e da come è stato attivato. Dalla versione 1.0.5 dell’app del pannello, un pannello con accesso root lascia il debug di rete nello stato impostato dal firmware. Se attivi l’impostazione **Mantieni ADB disattivato** sul pannello stesso (disattivata per impostazione predefinita), la porta si chiude quando il pannello si collega a Home Assistant e resta chiusa perché Panel Assistant usa la connessione dell’app stessa.
- **Amministratore del dispositivo.** Dopo la configurazione, Panel Assistant può autorizzare l’app del pannello a bloccare lo schermo. L’app ha bisogno di questa autorizzazione solo se il pannello può usare il blocco schermo di Android per spegnere lo schermo, anche solo come soluzione di riserva.
- **Servizio di accessibilità.** Viene attivato e riattivato ogni volta che si avvia l'app. L'app lo usa per queste funzioni:
  - inviare a Home Assistant le pressioni dei pulsanti fisici
  - mostrare Indietro e App recenti sui pannelli senza tasti di navigazione
  - acquisire schermate (da Android 11 in poi) e simulare tocchi dalla pagina del pannello sui pannelli senza accesso root
  - selezionare sé stessa quando Android chiede quale app usare come schermata Home
  - premere Installa quando Android chiede di confermare un aggiornamento dell'app stessa
  - su un Meta Portal, chiudere all'avvio la richiesta di Meta di mostrarsi sopra altre app e impostare il nome del dispositivo
- **Motore del browser.** Sui pannelli che ne hanno bisogno, l'installazione o l'aggiornamento può aggiornare anche WebView, il motore di Android che visualizza la tua plancia, come descritto sopra.
- **Dimensioni di visualizzazione e del testo.** Vengono impostate una sola volta sui modelli che ne hanno bisogno.
- **Meta Portal.** Il salvaschermo di Meta viene disattivato. Il centro di controllo di Meta smette di mostrare sopra le altre app la sua barra per lo scorrimento verso l'alto. Il verificatore di pacchetti di Android viene disattivato per consentire all'app di aggiornarsi da sola. Quest'ultima modifica riguarda la sicurezza. Il Portal smette di verificare che le nuove app siano firmate da Meta prima di installarle.
- **Shelly Wall Display.** Il launcher di Shelly smette di mostrare il suo elemento in sovrimpressione nell'angolo sopra le altre app.

Due operazioni avvengono automaticamente. Dopo il riavvio di un pannello con accesso root, Home Assistant riavvia l'helper root dell'app se si è arrestato. L'helper si occupa del debug di rete. Ogni volta che uno Shelly Wall Display si riconnette, Home Assistant controlla il pannello tramite il debug di rete. Se il firmware di Shelly ha arrestato l'app, Home Assistant preme Home una volta per riportarla sullo schermo.

Al primo avvio, l'app disattiva anche il suono della suoneria e delle notifiche, rendendo silenzioso il segnale acustico di avvio, e imposta il timeout dello schermo di Android al valore massimo affinché il firmware non abbassi la luminosità dello schermo. Puoi disattivare entrambe le modifiche nelle impostazioni dell'app.

Per annullare la configurazione, scegli **Rimuovi da questo pannello** nelle opzioni di Panel Assistant per il pannello. Vengono ripristinate la schermata Home, le dimensioni di visualizzazione e del testo e le impostazioni del produttore modificate durante la configurazione. Il debug di rete e il motore del browser aggiornato restano come sono.

### Sulla tua rete e online

- **Dispositivi che annunciano il debug di rete.** Ogni dispositivo Android che lo annuncia viene proposto come pannello su cui puoi installare l'app.
- **Pannelli noti ad altre app.** Panel Assistant cerca i pannelli già noti a Fully Kiosk, Shelly, ESPHome o all'app Companion solo quando apri la procedura per aggiungere un pannello. Controlla brevemente le porte di debug di rete e quelle dell'app.
  - In **Panel Assistant 1.1** puoi anche attivare _Cercali dopo l'avvio di Home Assistant_ (nella barra laterale, **Tutti i pannelli**, **Impostazioni**, sotto _Pannelli noti ad altre app_). L'opzione è disattivata per impostazione predefinita. Panel Assistant esegue quindi lo stesso controllo una sola volta in background.
    - Attende almeno 15 minuti dall'avvio di Home Assistant ed esegue il controllo solo quando Home Assistant è inattivo. Se rimane occupato per l'ora che segue quei 15 minuti, il controllo viene saltato fino al prossimo avvio.
    - Controlla quattro dispositivi alla volta, per un massimo di sette secondi ciascuno.
    - Non contatta mai un indirizzo che hai già aggiunto.
    - Mostra ogni pannello trovato in **Rilevati** e si ferma quando Home Assistant si arresta o quando disattivi l'opzione.
- **Online.** La pagina di installazione tramite USB viene caricata da install.panel-assistant.io. Ogni sei ore Home Assistant controlla su panel-assistant.io se ci sono nuove versioni dell'app del pannello. Se l'elenco non è disponibile, consulta GitHub. Gli aggiornamenti di WebView vengono scaricati da panel-assistant.io.

## Dopo l'installazione

Il pannello appare come dispositivo con un sensore di stato e diagnostica, e nella pagina Panel Assistant nella barra laterale. Poi completi la procedura guidata di configurazione del pannello, assegnandogli un nome e scegliendo la sua plancia. Finché la configurazione non è terminata, lo schermo del pannello mostra un codice QR e un pulsante **Configura**, così puoi completarla anche da un telefono o dal pannello stesso. Per cambiare plancia in seguito, apri la pagina del dispositivo del pannello in Home Assistant e seleziona **Visita**. Se apri direttamente l'indirizzo del pannello, usa la porta HTTP indicata; quella predefinita è 8888.

Prosegui con [Connetti un pannello](/it/home-assistant/connect-a-panel/).
