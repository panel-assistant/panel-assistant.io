---
title: Aggiungi un pannello
description: Aggiungere un pannello da Home Assistant, tramite la rete o un cavo USB.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

L'aggiunta di un pannello si esegue da Home Assistant, senza riga di comando. Ci sono due percorsi, ed entrambi terminano con il pannello che appare come dispositivo.

Qualunque percorso tu scelga, segui prima [Prepara il pannello](/it/install/prepare-a-panel/).

## Tramite la rete

Per un pannello già presente sulla tua rete. Vai in **Impostazioni**, **Dispositivi e servizi**, aggiungi **Panel Assistant** e inserisci l'indirizzo del pannello. L'integrazione controlla cosa è presente sul pannello, ti chiede di approvare una richiesta di debug sullo schermo del pannello stesso se necessario, chiede conferma dell'installazione, installa l'app del pannello, la avvia e solo allora crea il dispositivo. Se il pannello esegue già l'app, la adotta invece di reinstallarla, ed è più veloce.

## Tramite USB

Per un pannello ancora nella scatola, o il cui software del produttore rende difficile l'accesso tramite rete. Collegalo al portatile e installa dal browser tramite il cavo USB. Il browser rimane connesso a Home Assistant, che fornisce la versione verificata; il pannello non necessita di ADB di rete. Avvia da **Impostazioni**, **Dispositivi e servizi**, **Aggiungi integrazione**, **Panel Assistant**, **Installa tramite USB su questo computer**; serve un browser basato su Chromium. Vedi [Installa tramite USB](/it/install/install-over-usb/).

Entrambi i programmi di installazione possono anche richiedere un aggiornamento verificato e compatibile del motore del browser sui pannelli supportati. Un aggiornamento che non riesce a completarsi non impedisce la configurazione o l'associazione; per il ripristino, vedi [Prepara il pannello](/it/install/prepare-a-panel/).

## Cosa protegge il programma di installazione

Entrambi i percorsi controllano il pannello prima di modificare qualsiasi cosa. Il percorso di rete adotta un'app esistente invece di reinstallarla. USB non sovrascrive un'installazione esistente diversa; se è già installata esattamente la build selezionata, ne completa la configurazione. Un'installazione USB interrotta può essere ritentata con la stessa versione, controllando cosa è stato completato prima di proseguire. Per i backup prima di un aggiornamento dell'app, vedi [Aggiornamenti e ripristino](/it/manage/updates-and-recovery/).

## Cosa cambia con la configurazione

### Sul pannello

- **Debug di rete.** Panel Assistant aggiorna l'app tramite il debug di rete (ADB sulla porta 5555). Un'installazione tramite USB lo attiva e, sui pannelli con accesso root, l'installazione lo mantiene attivo anche dopo i riavvii. Dalla versione 1.0.5 dell'app del pannello, un pannello con accesso root lascia il debug di rete nello stato impostato dal firmware. Se attivi l'impostazione **Mantieni ADB disattivato** sul pannello stesso (disattivata per impostazione predefinita), la porta si chiude quando il pannello si collega a Home Assistant e resta chiusa perché Panel Assistant usa la connessione dell'app stessa.
- **Amministratore del dispositivo.** Al termine della procedura guidata di configurazione del pannello, l'app ottiene il ruolo di amministratore del dispositivo. Lo usa solo per bloccare lo schermo quando il timeout dello schermo di Android non lo spegne.
- **Motore del browser.** Sui pannelli che ne hanno bisogno, l'installazione o l'aggiornamento può aggiornare anche WebView, il motore di Android che visualizza la tua plancia, come descritto sopra.

### Sulla tua rete e online

- **Pannelli noti ad altre app.** Panel Assistant cerca i pannelli già noti a Fully Kiosk, Shelly, ESPHome o all'app Companion solo quando apri la procedura per aggiungere un pannello. Controlla brevemente le porte di debug di rete e quelle dell'app.
  - In **Panel Assistant 1.1** puoi anche attivare _Cercali dopo l'avvio di Home Assistant_ (nella barra laterale, **Tutti i pannelli**, **Impostazioni**, sotto _Pannelli noti ad altre app_). L'opzione è disattivata per impostazione predefinita. Panel Assistant esegue quindi lo stesso controllo una sola volta in background.
    - Attende almeno 15 minuti dall'avvio di Home Assistant ed esegue il controllo solo quando Home Assistant è inattivo. Se rimane occupato per l'ora che segue quei 15 minuti, il controllo viene saltato fino al prossimo avvio.
    - Controlla quattro dispositivi alla volta, per un massimo di sette secondi ciascuno.
    - Non contatta mai un indirizzo che hai già aggiunto.
    - Mostra ogni pannello trovato in **Rilevati** e si ferma quando Home Assistant si arresta o quando disattivi l'opzione.

## Dopo l'installazione

Il pannello appare come dispositivo con un sensore di stato e diagnostica, e nella pagina Panel Assistant nella barra laterale. Poi completi la procedura guidata di configurazione del pannello, assegnandogli un nome e scegliendo la sua plancia. Finché la configurazione non è terminata, lo schermo del pannello mostra un codice QR e un pulsante **Configura**, così puoi completarla anche da un telefono o dal pannello stesso. Per cambiare plancia in seguito, apri la pagina del dispositivo del pannello in Home Assistant e seleziona **Visita**. Se apri direttamente l'indirizzo del pannello, usa la porta HTTP indicata; quella predefinita è 8888.

Prosegui con [Connetti un pannello](/it/home-assistant/connect-a-panel/).
