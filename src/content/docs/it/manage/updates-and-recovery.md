---
title: Aggiornamenti e ripristino
description: Come mantenere aggiornata l'app del pannello e cosa puoi ripristinare se qualcosa va storto.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## Aggiornare un pannello

1. Per assicurarti di avere un backup, [creane uno](#make-a-backup) prima di iniziare.
2. In Home Assistant, apri **Impostazioni → Sistema → Aggiornamenti** e cerca l'entità di aggiornamento del pannello.
3. Se propone una versione più recente, installala. Panel Assistant conferma che il pannello è tornato a funzionare correttamente.

Sui pannelli supportati, l'aggiornamento può anche installare una versione compatibile di System WebView, il componente che visualizza la plancia. Se questa fase rimane incompleta, usa **Riprova** nella [Riparazione](/it/home-assistant/repairs/) relativa all'aggiornamento del pannello. Per gli altri pannelli, vedi [Aggiornare il WebView di sistema](/it/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Aggiornamenti automatici

Panel Assistant 1.0 aggiorna un pannello solo quando lo richiedi. In Panel Assistant 1.1, apri **Tutti i pannelli → Impostazioni** e cerca **Aggiorna automaticamente i pannelli** in **Sistema**.

- **Attivato:** quando aggiorni Panel Assistant, viene installata anche la versione corrispondente dell'app su tutti i pannelli, uno alla volta. Se un pannello è spento, riceve l'aggiornamento quando si riaccende.
- **Disattivato:** gli aggiornamenti si avviano solo quando lo richiedi.

Per le nuove installazioni, l'opzione è attivata per impostazione predefinita. Se avevi già dei pannelli prima della versione 1.1, è disattivata.

<a id="panels-that-need-adb"></a>

### Pannelli che necessitano di ADB

Alcuni pannelli non possono installare autonomamente gli aggiornamenti dell'app. Panel Assistant li aggiorna tramite ADB, la connessione di debug di Android.

Se un pannello richiede l'autorizzazione, Home Assistant mostra una Riparazione che indica il nome del pannello. Segui le istruzioni della Riparazione e approva la richiesta su quel pannello.

Puoi [revocare l'autorizzazione](/it/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) in seguito.

<a id="a-panel-that-cannot-be-updated"></a>

### Un pannello che non può essere aggiornato

Se ADB smette di funzionare su un pannello che ne ha bisogno, il pannello continua a usare la versione attuale. Quando Home Assistant rileva il problema, mostra una Riparazione che indica il nome del pannello. In Panel Assistant 1.1, se il pannello è connesso, di solito il problema viene rilevato dopo un aggiornamento non riuscito.

Un aggiornamento del firmware del produttore, un ripristino alle impostazioni di fabbrica o un'opzione del produttore che ripristina il software originale possono disattivare ADB. Sulla maggior parte dei pannelli, basta riattivare le opzioni sviluppatore e il debug USB per poterli aggiornare di nuovo. Vedi [Preparare un pannello](/it/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Usa un cavo USB se la Riparazione rimane visibile o se il pannello disattiva da solo il debug di rete. Può succedere, ad esempio, su un Meta Portal dopo un riavvio o su uno Shelly Wall Display dopo un ripristino.

Su un Sonoff NSPanel Pro 120P, la connessione USB può cancellare le app e le impostazioni del pannello, quindi [prova prima tramite la rete](/it/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Se il pannello è collegato direttamente alla rete elettrica, disattiva l'interruttore automatico prima di staccarlo dalla parete. Lascialo disattivato finché il pannello è collegato a un computer.
2. Collega il pannello al computer tramite USB.
3. Avvia il programma di installazione USB da Home Assistant, come descritto in [Installare tramite USB](/it/install/install-over-usb/#it-starts-inside-home-assistant). Non occorre rimuovere prima l'app.
4. Se il pannello lo chiede, seleziona **Consenti sempre da questo computer** e tocca **Consenti**. Attendi che il programma di installazione indichi che Panel Assistant può nuovamente raggiungere il pannello.
5. Installa l'aggiornamento del pannello da Home Assistant. Le impostazioni e la cronologia vengono conservate.

Se Home Assistant mostra anche **Consenti aggiornamenti su …**, il pannello non ha ancora autorizzato questa istanza di Home Assistant:

1. Apri quella Riparazione. In alternativa, vai su **Impostazioni**, **Dispositivi e servizi**, **Panel Assistant**, seleziona **Configura** per il pannello e scegli **Consenti aggiornamenti**.
2. Quando il pannello lo chiede, seleziona **Consenti sempre da questo computer** e tocca **Consenti**.

<a id="what-an-update-protects"></a>

## Cosa protegge un aggiornamento

Prima di aggiornare l'app del pannello da Home Assistant, Panel Assistant prova a creare e verificare un backup delle impostazioni del pannello. Se il backup non riesce:

- **Panel Assistant 1.0** interrompe l'aggiornamento.
- **Panel Assistant 1.1** interrompe l'aggiornamento se il pannello rimane occupato. Nella maggior parte degli altri casi, procede senza un nuovo backup e mostra la notifica **Backup prima dell'aggiornamento non riuscito**.

Vedi [cosa contengono i backup e come ripristinarne uno](/it/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Creare un backup

Fallo prima di qualsiasi modifica di cui non sei sicuro.

1. Nella barra laterale di Panel Assistant, scegli il pannello e apri **Installa**.
2. In **Backup e ripristino**, scegli **Scarica backup**. Inserisci una passphrase per ottenere un file `.hpb` cifrato oppure scegli un file `.zip` non cifrato. Conserva il file scaricato.

Per usare un backup su un altro pannello, vedi [Sostituire un pannello guasto](/it/manage/replace-a-panel/).

<a id="if-a-restore-does-not-complete"></a>

### Se un ripristino non viene completato

In Panel Assistant 1.1, se un ripristino non riesce, è parziale o si interrompe, sul pannello si attiva l'impostazione **REST API**. Puoi così continuare a raggiungere il pannello tramite la rete per riprovare.

Dopo un'interruzione, l'impostazione si attiva al successivo avvio dell'app. Se il pannello non riesce a salvare la modifica, l'esito del ripristino lo segnala. L'app riprova al successivo avvio.

Per disattivarla, apri **Configura** sul pannello o nella sua pagina nella barra laterale di Panel Assistant. Trovi **REST API** in **Sistema**, nelle impostazioni avanzate. Non puoi modificarla da una pagina aperta all'indirizzo del pannello su un altro dispositivo.

<a id="recovery"></a>

## Ripristino

- **La plancia non si carica dopo un aggiornamento:** vedi [Risoluzione dei problemi](/it/manage/troubleshooting/).
- **Schermo nero, launcher bloccato o ciclo di riavvii su un pannello da parete senza pulsanti:** vedi [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/).
- **Firmware:** Panel Assistant non interviene mai sul firmware. Su alcuni pannelli con root puoi [eseguire il backup e il ripristino del firmware](/it/hardware/guides/firmware-backup-and-restore/) manualmente.

:::danger
Il ripristino del firmware è sperimentale e non è stato testato su un dispositivo reso inutilizzabile. Qualsiasi intervento sulle partizioni può rendere inutilizzabile il pannello. Leggi la guida per intero prima di iniziare.
:::
