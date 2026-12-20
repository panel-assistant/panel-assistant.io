---
title: Aggiornamenti e ripristino
description: Mantenere aggiornata l'app su un pannello e cosa è possibile ripristinare quando qualcosa va storto.
sourceCommit: c767698ee466b6058bbede6cc7674de3040b2854
---

## Aggiornare un pannello

**Da Home Assistant.** Ogni pannello ha un'entità di aggiornamento. Quando viene pubblicata una versione più recente, l'entità la propone e basta premere un pulsante per installarla; Panel Assistant installa l'aggiornamento e conferma che il pannello sia tornato a funzionare correttamente. Questa è la procedura da usare. Le [note di rilascio](/it/release-notes/) indicano cosa è cambiato in ogni versione.

Un aggiornamento inizia quando Panel Assistant o tu lo richiedete esplicitamente. L'app del pannello non installa aggiornamenti pianificati. Installa gli aggiornamenti dell'app del pannello tramite Home Assistant. La scheda **Installa** del pannello non offre più un selettore separato della versione dell'app.

Un aggiornamento dell'app del pannello avviato da Home Assistant può anche installare un System WebView verificato e compatibile sui pannelli supportati. Se la fase relativa al motore del browser rimane incompleta, usa l'azione **Riprova** della Riparazione relativa all'aggiornamento. Controlla il lavoro esistente prima di richiedere un nuovo tentativo; non esiste alcun tentativo pianificato. Gli altri pannelli necessitano ancora del Play Store, del firmware del produttore o del percorso manuale descritto in [Aggiornare il WebView di sistema](/it/hardware/guides/update-the-webview/).

Dalla versione 1.0.5 dell’app del pannello, un pannello supportato con root lascia ADB di rete nello stato impostato dal firmware, e il proprietario può attivare **Keep ADB off** nella pagina delle impostazioni del pannello per mantenerlo disattivato, mentre in entrambi i casi Panel Assistant gestisce il pannello tramite la connessione autenticata dell’app. Gli aggiornamenti dell'app e la manutenzione supportata usano quella connessione e il programma di installazione privilegiato del pannello. Il servizio di ripristino locale può riaprire ADB di rete se la connessione dell'app smette di essere rinnovata o il ripristino lo richiede.

### Pannelli che necessitano di ADB

Quando installi un aggiornamento da Home Assistant, Panel Assistant usa automaticamente ADB per i pannelli che non possono installare l'aggiornamento da soli. Se il pannello accetta la connessione senza un tocco sullo schermo, il tuo consenso iniziale a installare Panel Assistant comprende anche la creazione e la memorizzazione di una chiave ADB per gli aggiornamenti futuri. Se il pannello richiede l'approvazione sul suo schermo, Home Assistant crea una Riparazione che indica il pannello e avvia l'autorizzazione. Segui la Riparazione per approvare la richiesta su quel pannello.

### Un pannello che non può essere aggiornato

Alcuni pannelli possono essere aggiornati solo tramite ADB, perché non hanno modo di installare un'app da soli. Su questi pannelli, ADB non è una comodità: è l'unica via per aggiornarli e, se smette di funzionare, il pannello continua a funzionare normalmente rimanendo silenziosamente alla versione attuale. Quando accade, Home Assistant mostra una Riparazione che indica il pannello.

La causa abituale è una modifica effettuata sul pannello, anziché in Home Assistant. Un aggiornamento del firmware del produttore, un ripristino alle impostazioni di fabbrica o un'opzione del produttore che ripristina il software originale possono tutti disattivare le opzioni sviluppatore di Android, disattivando così anche ADB. Nulla ti avvisa in quel momento, perché dal punto di vista del pannello non c'è alcun problema.

Riattivare le opzioni sviluppatore e il debug USB ripristina la possibilità di aggiornamento sulla maggior parte dei pannelli e i passaggi sono gli stessi usati durante la preparazione iniziale del pannello: vedi [prepara un pannello](/it/install/prepare-a-panel/#1-opzioni-sviluppatore-e-debug-sono-attivi). I pannelli differiscono nel modo di raggiungere queste impostazioni e alcuni produttori le nascondono dietro una sequenza di tocchi in una schermata Informazioni.

Se la Riparazione rimane, o il pannello disattiva autonomamente il debug di rete, come un Meta Portal dopo un riavvio o un Shelly Wall Display dopo un ripristino, collega il pannello al computer tramite USB e avvia il programma di installazione USB da Home Assistant, come descritto in [installare tramite USB](/it/install/install-over-usb/#si-comincia-dentro-home-assistant). Non occorre rimuovere nulla: su un pannello che ha già l’app, il programma di installazione non installa nulla. Se il pannello lo chiede, seleziona **Consenti sempre da questo computer** e tocca **Consenti**; il programma di installazione riattiva quindi il debug di rete e indica che Panel Assistant può nuovamente raggiungere il pannello. Da lì Home Assistant propone l’aggiornamento del pannello, che conserva impostazioni e cronologia.

Se Home Assistant mostra anche **Consenti aggiornamenti su …** per il pannello, questo è raggiungibile ma non ha ancora accettato questo Home Assistant. Apri quella Riparazione, oppure vai su **Impostazioni**, **Dispositivi e servizi**, **Panel Assistant**, seleziona **Configura** per il pannello e scegli **Consenti aggiornamenti**, poi tocca **Consenti** sul pannello quando lo chiede.

## Cosa protegge un aggiornamento

Panel Assistant controlla il pannello prima di apportare modifiche. Prima di aggiornare l’app del pannello da Home Assistant, Panel Assistant verifica una copia di backup delle impostazioni del pannello. Panel Assistant 1.0.3 conserva fino a cinque backup per pannello. Panel Assistant 1.1 conserva i backup in base a quanto sono recenti e mantiene anche fino a cinque delle istantanee più recenti acquisite prima degli aggiornamenti per ciascun pannello.

Prima di una modifica di cui non sei sicuro, crea tu stesso un backup. Nell’interfaccia web del pannello, apri **Installa**, poi scegli **Scarica backup** in **Backup e ripristino**. Conserva il file scaricato. Con una passphrase viene creato un file `.hpb` cifrato. Se scegli esplicitamente un backup non cifrato, ottieni un file `.zip`.

In Panel Assistant 1.1, se un ripristino non viene completato, sul pannello si attiva **REST API**. Il pannello resta così raggiungibile tramite la rete mentre controlli l’esito del ripristino e riprovi. Questo vale se il ripristino non riesce o se viene ripristinata solo una parte del backup. Se il ripristino si interrompe, l’app del pannello attiva l’impostazione al successivo avvio. Per disattivarla di nuovo, apri le impostazioni del pannello e vai a **Configura** → **Sistema** → **REST API**. Un ripristino completato mantiene l’impostazione corrente dell’API REST. Se il pannello non riesce a salvare la modifica, l’esito del ripristino lo segnala e l’app del pannello riprova al successivo avvio.

## Ripristino

Una plancia che non si carica dopo un aggiornamento dipende solitamente dalla WebView di sistema o dalla plancia stessa e il pannello ha un proprio comportamento di [avvio e ripristino](/it/manage/built-in-renderer/#avvio-e-recupero) per questo caso. [Risoluzione dei problemi](/it/manage/troubleshooting/) descrive le cause abituali.

Se un pannello da parete senza pulsanti è bloccato su uno schermo nero, un launcher che non risponde o un ciclo di riavvii, parti da [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/), che descrive i controlli di sicurezza, i rimedi che preservano i dati e le procedure di ripristino del produttore per ciascun pannello.

Il ripristino a un livello inferiore all'app è un'altra questione. Panel Assistant non interviene mai sul firmware di un pannello, ma su alcuni pannelli con root è possibile eseguire manualmente il backup e il ripristino delle partizioni del firmware, come descritto in [backup e ripristino del firmware](/it/hardware/guides/firmware-backup-and-restore/).

:::danger
Il ripristino del firmware è sperimentale e non è stato testato su un dispositivo reso inutilizzabile. Considera il lavoro sulle partizioni di un pannello come qualcosa che può renderlo inutilizzabile e leggi quel documento per intero prima di iniziare.
:::
