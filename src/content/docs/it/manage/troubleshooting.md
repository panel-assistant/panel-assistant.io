---
title: Risoluzione dei problemi
description: I problemi più comuni di un pannello a parete e dove cercare per prima cosa.
sourceCommit: 03a4ef94d2f13624feee19f2a8df41935d3bc2ac
---

Inizia dal dispositivo del pannello in Home Assistant, che ha un sensore di stato e consente di scaricare la diagnostica, e dalla pagina di stato del pannello stesso: usa **Visita** nella sua pagina del dispositivo in Home Assistant. Il suo rapporto `/diag` risponde alla maggior parte delle domande qui sotto senza dover fare supposizioni.

Quando devi vedere cosa sta facendo il pannello in tempo reale, la scheda **Registri** di quella pagina trasmette in diretta il registro dell'app del pannello, con token e password oscurati. In Panel Assistant 1.1, per vedere in un elenco le righe di tutti i pannelli connessi, apri **Tutti i pannelli** nella barra laterale di Panel Assistant e scegli **Registri**. Puoi filtrare per pannello, origine (App, Sistema o Console del browser) e livello minimo. Se la destinazione in **Impostazioni** sulla stessa pagina è impostata su Disattivato, la scheda mostra le righe in tempo reale solo finché resta aperta. La scheda conserva le righe solo in memoria, quindi un riavvio di Home Assistant le cancella. La destinazione che scegli può conservarne una propria copia.

![La scheda Registri dell'interfaccia web del pannello, che trasmette in diretta il registro dell'app del pannello con una casella di filtro e i comandi Segui e Pausa](/screenshots/ui-logs-dark.png)

## La plancia è vuota, disegnata solo in parte o piena di errori degli script

Controlla prima la WebView di sistema. È di gran lunga il problema più comune al primo avvio e una WebView vecchia produce esattamente questi sintomi, che sembrano un guasto dell'app del pannello. [Aggiornamento della WebView di sistema](/it/hardware/guides/update-the-webview/) indica quale percorso di aggiornamento è disponibile per ciascun pannello.

Se la WebView è aggiornata, la sezione [avvio e ripristino](/it/manage/built-in-renderer/#avvio-e-recupero) spiega cosa fa il pannello quando una plancia non si carica e come scoprirne il motivo.

## La plancia è lenta

In parte dipende dal pannello e in parte dalla plancia. [Prestazioni](/it/manage/performance/) spiega cosa può misurare la pagina di stato del pannello e cosa tende ad aiutare, mentre il [riferimento hardware](/it/hardware/) classifica i pannelli supportati per capire se stai chiedendo troppo all'hardware.

<a id="https-and-lets-encrypt-certificate-errors"></a>

## Errori dei certificati HTTPS e Let’s Encrypt

Se Home Assistant si apre tramite HTTPS in un browser per computer ma un pannello a parete segnala un certificato non attendibile, controlla quale catena di Let’s Encrypt serve il reverse proxy e confrontala con le radici qui sotto. In Panel Assistant 1.1, la riga `[tls-trust]` del rapporto `/diag` mostra quali di queste radici sono attendibili per il pannello.

- **ISRG Root X1 (`6187b673.0`):** è presente nell’archivio CA di sistema Android di tutti i pannelli a parete con ROM completa archiviata. Le catene RSA standard di Let’s Encrypt e i certificati ECDSA predefiniti con catena X1 si convalidano senza configurazione su questi pannelli.
- **ISRG Root X2 (`8794b4e3.0`):** tra i pannelli a parete con ROM completa archiviata, è presente nell’archivio di sistema solo sui pannelli Android 14 (come Sunworld P76S01 e ZHICAI SMT1019) e sugli Shelly Wall Display con firmware 2.8.5 e successivi. È assente su tutti gli altri pannelli archiviati con Android 8.1, 9, 10 e 11.

Se un pannello privo di `ISRG Root X2` non riesce a convalidare via TLS un reverse proxy con Let’s Encrypt, mentre i browser per computer ci riescono, verifica se il proxy serve una catena solo ECDSA di `ISRG Root X2` senza la firma incrociata di `ISRG Root X1`. Configura il reverse proxy o il client ACME perché serva il certificato predefinito con catena `ISRG Root X1`, così tutti i pannelli potranno convalidare la catena senza indebolire la verifica TLS.

## Il programma di installazione non riesce a raggiungere il pannello

Via rete: conferma l'indirizzo del pannello e che il debug di rete (ADB di rete sulla porta TCP 5555) sia ancora attivo nelle Impostazioni del pannello stesso, perché alcuni pannelli lo disattivano dopo un riavvio. Se il pannello mostra una richiesta di autorizzazione, accettala sul suo schermo. Via USB: assicurati di usare un browser basato su Chromium, che il cavo sia collegato al computer su cui è in esecuzione il browser e che il debug USB sia attivo. Il modo per raggiungere le opzioni sviluppatore e attivare il debug varia a seconda del modello ed è descritto in [Prepara il pannello](/it/install/prepare-a-panel/) e nelle [pagine hardware](/it/hardware/). Se il pannello non accetta proprio una connessione di rete, [installa via USB](/it/install/install-over-usb/): il pannello non necessita di ADB di rete, mentre il browser rimane connesso a Home Assistant per ottenere la versione verificata.

## Un’installazione di rete si è interrotta

Quando Home Assistant interrompe un’installazione di rete, il messaggio indica fino a che punto è arrivata. Trova qui sotto la frase che corrisponde al tuo caso. In ogni caso, non disinstallare Panel Assistant, non cancellarne i dati e non ripristinare il pannello: lo stato del pannello permette di capire dove si è fermata l’installazione.

Dove i passaggi sotto indicano di aggiungere nuovamente l’integrazione, se il pannello è già aggiunto e questo messaggio è comparso mentre consentivi gli aggiornamenti in **Configura** o in una Riparazione, riprova lì e non aggiungere nuovamente l’integrazione.

### Nessun APK è stato installato

Se il messaggio dice che non è stato installato alcun APK o che non è stata apportata alcuna modifica al pannello, l’installazione si è fermata prima di cambiare qualcosa. Controlla che il pannello sia acceso e connesso alla tua rete allo stesso indirizzo, poi aggiungi nuovamente l’integrazione Panel Assistant e inserisci lo stesso indirizzo. Home Assistant controlla nuovamente il pannello prima di modificare qualsiasi cosa. Se l’installazione si ferma nello stesso punto una seconda volta, guarda il pannello e segui la sezione successiva se Panel Assistant è presente.

### Installato ma non avviato o verificato

Se il messaggio dice che l’APK è installato ma Panel Assistant non si è avviato o non ha superato il controllo, l’app è sul pannello e manca solo l’ultimo passaggio. Apri Panel Assistant dall’elenco delle app del pannello e attendi la schermata di configurazione. Poi aggiungi nuovamente l’integrazione Panel Assistant con lo stesso indirizzo: quando l’app risponde, Home Assistant propone di connetterla ("Panel Assistant è installato ma non connesso") e non installa nulla. Se Home Assistant dice che l’app installata non è la versione che hai scelto, scegli la versione installata, che trovi nelle Impostazioni Android del pannello in App › Panel Assistant. Se Panel Assistant non si apre o la schermata di configurazione non appare mai, non riprovare l’installazione automatica: chiedi aiuto come descritto nella sezione successiva.

### L’installazione potrebbe aver modificato il pannello

Se il messaggio dice che l’installatore si è "interrotto con un risultato non riconosciuto", che l’installazione potrebbe aver modificato il pannello, che Home Assistant non ha potuto verificare il risultato o che non può accertare che sia sicuro continuare, Home Assistant non ha potuto stabilire fino a che punto è arrivato il pannello, quindi si ferma anziché fare supposizioni. Non riprovare ancora l’installazione automatica. Guarda prima il pannello: se appare la schermata di configurazione o la plancia di Panel Assistant, oppure se l’app si apre dall’elenco delle app del pannello, segui la sezione precedente per connetterla. Se Panel Assistant non è sul pannello, chiedi nelle [segnalazioni dell’integrazione](https://github.com/panel-assistant/ha-integration/issues) e includi il modello del pannello, la versione che hai scelto, il messaggio completo e le righe del registro di Home Assistant relative all’installazione (cerca `panel_assistant` nel registro).

## L'hardware del pannello non appare in Home Assistant

Se alcune entità appaiono e altre no, di solito la causa è il profilo hardware del modello, anziché un problema di connessione. Le [pagine hardware](/it/hardware/) indicano cosa espone ciascun pannello.

## Il pannello è bloccato su uno schermo nero o un’app che non risponde

La maggior parte dei pannelli da parete è priva di tasti fisici di volume o accensione, quindi le procedure standard per il ripristino di Android non si applicano. [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/) parte dalla sicurezza elettrica e dai rimedi che preservano i dati, poi elenca le procedure di ripristino del produttore per ciascun pannello.

## L'ora o il fuso orario del pannello è errato

In Panel Assistant 1.1, con l'app del pannello 1.1, **Usa l'ora e il fuso orario di Home Assistant** è attivo per impostazione predefinita. Ogni cinque minuti il pannello controlla l'ora di Home Assistant tramite la connessione esistente e applica le modifiche all'ora e al fuso orario se il pannello lo consente. Se non riesce a correggere un forte scarto dell'orologio o una differenza di fuso orario, mostra un avviso. Le impostazioni automatiche dell'ora di Android e l'eventuale server NTP che hai impostato vengono mantenuti. Disattiva l'impostazione per lasciare la gestione dell'ora ad Android. Se l'orologio è troppo fuori sincronia per stabilire una connessione sicura, potresti doverlo correggere a mano.

## Un altro problema

Se la risposta non si trova in questo sito o nella documentazione di riferimento a cui rimanda, chiedi nelle [segnalazioni dell'integrazione](https://github.com/panel-assistant/ha-integration/issues) o, per qualsiasi questione relativa all'app del pannello, nelle [segnalazioni di ha-paneld](https://github.com/panel-assistant/android/issues). Includi il modello del pannello, la versione riportata nella pagina del dispositivo del pannello e il file di diagnostica scaricato, perché qualsiasi risposta partirà da questi tre elementi. La diagnostica è già oscurata, ma leggila per intero prima di pubblicarla e rimuovi qualsiasi informazione residua che identifichi il pannello, la tua rete o la tua configurazione di Home Assistant.
