---
title: Risoluzione dei problemi
description: I problemi più comuni di un pannello a parete e dove cercare per prima cosa.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Se nessuna delle sezioni seguenti descrive il tuo problema, apri il rapporto del pannello:

1. In Home Assistant, apri **Impostazioni → Dispositivi e servizi → Panel Assistant**. Apri la pagina del dispositivo del pannello e controlla il sensore di stato.
2. Seleziona **Visita**.
3. Nella scheda **Funzionalità**, apri **Rapporto diagnostico** (`/diag`).

Se Home Assistant non riesce a raggiungere il pannello, controlla l'alimentazione e la connessione di rete del pannello. Poi apri `http://<panel-address>:8888/diag` in un browser.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## La plancia è vuota, visualizzata solo in parte o piena di errori di script

1. Controlla la WebView di sistema, che visualizza la plancia. Una versione obsoleta è la causa più comune. [Aggiornamento della WebView di sistema](/it/hardware/guides/update-the-webview/) spiega come aggiornarla sul tuo pannello.
2. Premi **Ricarica plancia** nella pagina del dispositivo del pannello.
3. In Panel Assistant 1.1, [abilita e premi **Riavvia l’app della plancia**](/it/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app) se la plancia integrata rimane bloccata. Il pulsante è disponibile solo sui pannelli supportati.

Se la WebView è aggiornata, consulta [avvio e ripristino](/it/manage/built-in-renderer/#startup-and-recovery).

<a id="the-dashboard-is-slow"></a>

## La plancia è lenta

Consulta [Prestazioni](/it/manage/performance/) per sapere cosa misurare e quali interventi sono di solito utili.

<a id="the-installer-cannot-reach-the-panel"></a>

## Il programma di installazione non riesce a raggiungere il pannello

Via rete:

1. Controlla l'indirizzo del pannello nell'elenco dei dispositivi del router.
2. Nelle Impostazioni del pannello, controlla che il debug di rete (ADB di rete sulla porta TCP 5555) sia ancora attivo. Alcuni pannelli lo disattivano dopo un riavvio.
3. Se il pannello chiede di autorizzare la connessione, accetta.

Via USB:

1. Usa Chrome, Edge o un altro browser basato su Chromium sul computer a cui è collegato il cavo.
2. Controlla che il debug USB sia attivo, poi prova un altro cavo.

[Prepara il pannello](/it/install/prepare-a-panel/) e le [pagine hardware](/it/hardware/) spiegano come attivare il debug. Se il pannello non accetta una connessione di rete, [installa via USB](/it/install/install-over-usb/).

<a id="uninstallazione-di-rete-si-è-interrotta"></a>

<a id="a-network-install-stopped-partway"></a>

## L’installazione via rete si è interrotta prima del termine

Non disinstallare Panel Assistant, non cancellarne i dati e non ripristinare il pannello.

Trova il tuo messaggio qui sotto e segui i passaggi indicati.

Hai già aggiunto il pannello e stavi autorizzando gli aggiornamenti in **Configura** o in una Riparazione? In questo caso, riprova da lì. Non aggiungere di nuovo l’integrazione, anche se un passaggio indica di farlo.

<a id="no-apk-was-installed"></a>

### Nessun APK è stato installato

Il messaggio dice che non è stato installato nulla, che non è stata installata l’app o che non è stato installato l’APK (il file di installazione dell’app). Oppure dice che non è stata apportata alcuna modifica al pannello.

1. Controlla che il pannello sia acceso e connesso alla tua rete allo stesso indirizzo.
2. Aggiungi di nuovo l’integrazione Panel Assistant e inserisci quell’indirizzo.
3. Se l’installazione si interrompe di nuovo nello stesso punto e Panel Assistant è sul pannello, segui la sezione successiva. In caso contrario, [chiedi aiuto](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### Installato ma non avviato o verificato

Il messaggio dice che Panel Assistant è installato, ma Home Assistant non è riuscito ad avviarlo, a raggiungerlo o a completarne la verifica.

1. Apri Panel Assistant dall’elenco delle app del pannello e attendi che appaia la schermata di configurazione o la plancia. Se non appare nessuna delle due, non riprovare l’installazione automatica: [chiedi aiuto](#the-install-may-have-changed-the-panel).
2. Aggiungi di nuovo l’integrazione Panel Assistant con lo stesso indirizzo. Quando l’app risponde, Home Assistant non installa nulla.
3. Se vedi "Completa la configurazione di questo pannello", scegli **Apri la configurazione guidata** e completala.
4. Se vedi "Panel Assistant è installato ma non connesso", scegli **Connetti a Home Assistant**.

Home Assistant potrebbe segnalare che sul pannello è già installata una build diversa. In questo caso, apri l’app sul pannello, chiudi la finestra di dialogo e aggiungi di nuovo il pannello.

<a id="the-install-may-have-changed-the-panel"></a>

### L’installazione potrebbe aver modificato il pannello

Il messaggio indica che l’installazione si è interrotta a metà, che potrebbe non essere stata completata o che non è stato possibile confermarne il completamento. Nelle versioni precedenti, il programma di installazione si è "interrotto con un risultato non riconosciuto" o non può accertare che sia sicuro continuare.

Per ora non ritentare l'installazione automatica. Nella schermata della riparazione, scegli **Riprova** solo dopo aver controllato il pannello e il [rapporto di supporto](/it/home-assistant/support-report/). Osserva il pannello:

- **Panel Assistant è visibile o si apre dall’elenco delle app:** segui [la sezione precedente](#installed-but-not-started-or-checked) per connetterlo.
- **Panel Assistant non è sul pannello:** chiedi aiuto nelle [segnalazioni dell’integrazione](https://github.com/panel-assistant/ha-integration/issues). Includi il modello del pannello, la versione che hai scelto, il messaggio completo e le righe del registro di Home Assistant che contengono `panel_assistant`.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## L'hardware del pannello non appare in Home Assistant

Le [pagine hardware](/it/hardware/) indicano cosa espone ciascun pannello.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Il pannello è bloccato su una schermata nera o su un’app che non risponde

Segui le istruzioni in [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/). Leggi prima le indicazioni sulla sicurezza elettrica. Se non riesci a recuperare il pannello, consulta [Sostituire un pannello guasto](/it/manage/replace-a-panel/).

<a id="https-and-lets-encrypt-certificate-errors"></a>

## Errori dei certificati HTTPS e Let’s Encrypt

Queste indicazioni valgono se solo il pannello segnala un certificato non attendibile. Controlla se il reverse proxy presenta una catena di certificati esclusivamente ECDSA con radice `ISRG Root X2`, senza la firma incrociata di `ISRG Root X1`. In tal caso, configura il proxy o il client ACME per presentare il certificato predefinito con catena che risale a `ISRG Root X1`.

I pannelli a parete con ROM completa archiviata hanno questi certificati radice:

- **ISRG Root X1 (`6187b673.0`):** presente su tutti i pannelli.
- **ISRG Root X2 (`8794b4e3.0`):** presente sui pannelli con Android 14, come Sunworld P76S01 e ZHICAI SMT1019. Presente anche su Shelly Wall Display con firmware 2.8.5 e successivi. Assente su tutti gli altri pannelli archiviati con Android 8.1, 9, 10 e 11.

In Panel Assistant 1.1, la riga `[tls-trust]` del rapporto `/diag` del pannello mostra quali di questi certificati radice sono attendibili per il pannello.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## L'ora o il fuso orario del pannello è errato

In Panel Assistant 1.1, con l'app del pannello 1.1, controlla che l'opzione **Usa l'ora e il fuso orario di Home Assistant** sia attiva. Il pannello controlla l'ora di Home Assistant ogni cinque minuti.

Se lo scarto dell'orologio è troppo grande per stabilire una connessione sicura, potresti dover regolare l'ora a mano.

<a id="see-the-panels-live-log"></a>

## Consultare il registro del pannello in tempo reale

- **Panel Assistant 1.1:** apri **Tutti i pannelli** nella barra laterale di Panel Assistant e scegli **Registri**.
- **Panel Assistant 1.0:** usa la scheda **Registri** nella pagina del pannello stesso.

Nella versione 1.1, tieni aperta la scheda: se non imposti una destinazione per i registri, la scheda mostra le righe solo finché resta aperta. Un riavvio di Home Assistant le cancella.

<a id="something-else"></a>

## Un altro problema

Chiedi aiuto nelle [segnalazioni dell'integrazione](https://github.com/panel-assistant/ha-integration/issues) o, per l'app del pannello, nelle [segnalazioni di ha-paneld](https://github.com/panel-assistant/android/issues). Includi il modello del pannello, la versione indicata nella pagina del dispositivo del pannello e il file di diagnostica scaricato da quella pagina.

Leggi la diagnostica prima di pubblicarla. Rimuovi qualsiasi informazione che identifichi il pannello, la tua rete o la tua configurazione di Home Assistant.
