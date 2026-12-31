---
title: Prepara il pannello
description: Attiva il debug prima di aggiungere un pannello e verifica che il WebView possa visualizzare la plancia.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Consulta prima la [pagina hardware](/it/hardware/) del pannello. I passaggi dipendono dal modello e dal firmware.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Opzioni sviluppatore e debug sono attivi

1. Sulla maggior parte dei pannelli, apri **Impostazioni**, poi **Informazioni**. Tocca **Numero build** sette volte finché il pannello non indica che sei uno sviluppatore.
2. In Impostazioni, apri **Opzioni sviluppatore**.
3. Per installare con un cavo (il [percorso USB](/it/install/install-over-usb/)), attiva **Debug USB**. Per installare tramite la rete, attiva **ADB di rete sulla porta TCP 5555**.
4. Se sullo schermo del pannello ti viene chiesto di autorizzare la connessione, seleziona **Consenti sempre da questo computer**, poi tocca **Consenti**. In questo modo Home Assistant può installare e aggiornare l’app del pannello.

Alcuni produttori nascondono o rinominano queste impostazioni. Con alcune versioni del firmware di Sonoff NSPanel Pro, devi prima usare [l’app eWeLink sul telefono o un computer con adb](/it/hardware/panels/sonoff/#gaining-adb-and-root-access).

La pagina hardware del tuo modello indica se è presente un interruttore per ADB di rete. Se l’accesso tramite rete non è disponibile, usa il percorso USB. Se la pagina indica che anche l’accesso USB non è verificato, chiedi istruzioni al fornitore prima dell’installazione.

Su Sonoff NSPanel Pro 120P, l’uso di USB può cancellare le app e le impostazioni del pannello, quindi [prova prima tramite la rete](/it/hardware/panels/sonoff/#gaining-adb-and-root-access).

La funzione Debug wireless di Android con associazione è un metodo di connessione diverso e non è supportata da questo programma di installazione.

Per l’installazione non servono né l’accesso root né un indirizzo fisso. Panel Assistant segue il pannello quando cambia indirizzo.

<a id="withdraw-the-approval"></a>

### Revoca l’autorizzazione

Il pannello conserva l’autorizzazione anche se rimuovi l’app. Le versioni più recenti di Android possono revocarla dopo sette giorni di inutilizzo. Se Home Assistant ha di nuovo bisogno dell’autorizzazione, te la chiederà.

Per revocarla sulla maggior parte dei pannelli, apri **Opzioni sviluppatore** e seleziona **Revoca autorizzazioni debug USB**. Questa operazione revoca l’autorizzazione di tutti i computer.

<a id="2-the-system-webview-is-current"></a>

## 2. Il WebView di sistema è aggiornato

Il WebView di sistema visualizza la plancia. Se è obsoleto, la plancia può rimanere vuota o essere visualizzata solo in parte. La procedura guidata di configurazione ti avvisa se il WebView è troppo vecchio.

Sia il programma di installazione di rete sia quello USB possono richiedere un aggiornamento verificato e compatibile sui pannelli supportati. Se l’aggiornamento non si completa, puoi comunque terminare la procedura guidata del pannello. Home Assistant attende quindi che il pannello sia in grado di mostrare la tua plancia. Per riprovare, in Home Assistant vai in **Impostazioni**, **Sistema**, **Riparazioni**, apri la riparazione relativa all’aggiornamento del pannello e scegli **Riprova**.

Se non è possibile installare l’aggiornamento, segui [Aggiornare il WebView di sistema](/it/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Prima di ottenere l’accesso root o reinstallare il firmware di un pannello

Panel Assistant non ottiene l’accesso root né reinstalla il firmware dei pannelli. Se esegui queste operazioni manualmente, alcune modifiche sono irreversibili. Leggi prima [Backup e ripristino del firmware](/it/hardware/guides/firmware-backup-and-restore/) e [Cosa puoi salvare in un backup](/it/manage/updates-and-recovery/).
