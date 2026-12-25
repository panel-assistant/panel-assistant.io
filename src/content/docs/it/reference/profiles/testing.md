---
title: Test dei profili e risoluzione dei problemi
description: Come provare un profilo del pannello su hardware reale, cosa annotare e come ripristinare il funzionamento in caso di problemi.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Prova il profilo per fasi, su un pannello che puoi vedere e toccare. La convalida verifica solo che il file possa essere letto in sicurezza, non che descriva correttamente il pannello.

<a id="before-activation"></a>

## Prima dell'attivazione

Durante i test del profilo su un pannello remoto, non riavviare il pannello, non disinstallare l'app e non eseguire il flashing. Dopo un riavvio, un pannello bloccato da PIN potrebbe non avviare ha-paneld finché qualcuno non lo sblocca.

1. Apri i comandi del profilo per la tua versione:
   - **App del pannello 1.0:** apri la pagina **Profilo** del pannello.
   - **Panel Assistant 1.1 con l'app del pannello 1.1:** apri **Tutti i pannelli** → **Profili**. Scegli il pannello in **Strumenti del pannello**, poi apri **Ripristino**.
2. Verifica che il profilo attuale funzioni e controlla a quale profilo puoi tornare.
3. Conserva copie esatte dei file YAML della revisione attiva e di quella nuova.
4. Verifica di poter aprire la [pagina locale del pannello](/it/home-assistant/connect-a-panel/#open-the-status-page) e che sia configurata una plancia normale.

<a id="staged-test-sequence"></a>

## Sequenza di test per fasi

<a id="stage-1-identity-and-matching-only"></a>

### Fase 1. Solo identità e corrispondenza

1. Inizia con i metadati, i requisiti e le [regole di corrispondenza](/it/reference/profiles/format/#match-rules) esatte. Ometti l'hardware opzionale.
2. Verifica lo YAML senza attivarlo.
   - **1.0:** importalo e convalidalo.
   - **1.1:** scegli il pannello in **Verifica su** e seleziona **Verifica**.
3. Verifica che il profilo corrisponda al tuo pannello ed escluda quelli simili, soprattutto se condividono un modello di riferimento Rockchip. Assegna a ogni gruppo di fallback più ampio una priorità di ramo più bassa e verifica che la regola esatta di un altro prodotto prevalga su quel gruppo.
4. Salva il profilo, poi usalo.
   - **1.0:** salva una revisione locale inattiva, poi attivala.
   - **1.1:** salva un profilo indipendente, poi assegnalo al pannello di prova. Salvare le modifiche a un profilo condiviso può aggiornare tutti i pannelli che lo seguono.
5. Verifica che la revisione desiderata sia in esecuzione e che le funzionalità di base continuino a funzionare.
6. Prova a tornare al profilo precedente e verifica che il ripristino riesca.
   - **1.0:** usa **Ripristina versione precedente**.
   - **1.1:** trova il pannello in **I tuoi pannelli** e scegli il profilo precedente oppure **Automatico**.

Nella versione 1.1, **Ripristina l'ultimo profilo funzionante** non è disponibile finché al pannello o al tipo di pannello è assegnato un profilo. Segui invece il passaggio 6.

<a id="stage-2-standard-android-capabilities"></a>

### Fase 2. Funzionalità standard di Android

Aggiungi i dati sullo schermo e sui sensori e le normali funzionalità di Android. Verifica la luminosità, l'audio, la navigazione, la plancia, i sensori di luce e di prossimità e il rapporto sulle funzionalità.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Fase 3. Candidati passivi e riscontri in sola lettura

Aggiungi i percorsi candidati o le varianti del firmware per cui hai riscontri dalla diagnostica passiva. Confronta i risultati dichiarati con quelli osservati sul pannello. Un nome trovato nel firmware non basta come prova. Il pannello deve esporre l'elemento corrispondente e consentirne l'uso.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Fase 4. Un comando hardware visibile all'utente alla volta

Prova un solo LED, pulsante, relè o comando dello schermo per revisione. Assicurati di poter eseguire il ripristino senza usare il nuovo comando.

- **Spegnimento dello schermo:** verifica prima che il tocco o un pulsante fisico riattivi il pannello. Non basta poterlo riattivare da Home Assistant o tramite il sensore di prossimità.
- **Pulsanti e altri input:** verifica il nodo degli eventi, il tipo, il codice e il comportamento alla pressione e al rilascio. Controlla se l'acquisizione esclusiva dell'input impedisce un'azione essenziale di Android. Non acquisire mai in esclusiva un input di accensione o di navigazione basandoti solo sul numero dell'evento.
- **Relè e hardware collegato alla rete elettrica:** resta accanto al pannello e usa un carico di prova elettricamente sicuro. Verifica sia l'accensione sia lo spegnimento. Non dare mai per scontata la presenza di un relè basandoti solo sui nodi sysfs.

<a id="stage-5-authority-dependent-behaviour"></a>

### Fase 5. Comportamento che dipende dalle autorizzazioni

Prova un percorso di accesso tramite root o helper solo quando tutto quanto descritto sopra funziona. Verifica che il percorso sia disponibile. Poi prova i casi in cui manca l'helper, l'accesso tramite `su` è negato, un nodo è inaccessibile o il valore riletto è malformato. In ogni caso l'operazione dovrebbe fallire in sicurezza.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Fase 6. Riavvio, aggiornamento e ripristino

1. Riavvia ha-paneld passando al profilo precedente e poi tornando a quello in prova. Riavvia il pannello solo se sei al suo fianco e puoi farlo in sicurezza.
2. Verifica che la revisione selezionata torni attiva, che un'eventuale perdita di autorizzazioni venga segnalata e che la pagina locale del pannello resti disponibile se la verifica di un driver fallisce.
3. Quando cambiano le funzionalità, verifica che Home Assistant aggiunga le nuove entità e rimuova quelle obsolete.

<a id="what-to-record"></a>

## Cosa annotare

La diagnostica all'indirizzo `http://<panel-ip>:8888/diag` riporta l'identità, le versioni e le funzionalità del pannello.

- Produttore e modello del pannello e stringa esatta della versione del prodotto Android
- ID, versione e revisione del profilo e hash del contenuto
- Versione di ha-paneld
- Versione e ABI di Android
- Percorso di accesso effettivamente disponibile (Android standard, helper, `su` del produttore o percorso alternativo dichiarato)
- Riscontri diagnostici a sostegno della scelta del driver
- Risultato fisico osservato ed esito del ripristino
- Versioni del firmware provate e versioni importanti non provate
- Eventuali funzionalità assenti, negate o degradate

Non pubblicare indirizzi o ID dei pannelli, dati del Wi-Fi o credenziali MQTT. Ometti gli URL e i token di Home Assistant, i contenuti delle plance e i dati privati delle app.

<a id="troubleshooting"></a>

## Risoluzione dei problemi

<a id="the-panel-is-dark-or-unresponsive"></a>

### Lo schermo del pannello è nero o il pannello non risponde

Interrompi le prove. Da un altro dispositivo, torna all'ultimo profilo funzionante noto seguendo il passaggio 6 della [fase 1](#stage-1-identity-and-matching-only). Se non ci riesci o se lo schermo resta nero, segui la guida [Ripristinare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/) per ripristinare la luminosità o la retroilluminazione.

Non conservare un profilo che può lasciare lo schermo nero senza possibilità di riattivarlo direttamente dal pannello.

<a id="the-yaml-will-not-import"></a>

### Non riesci a importare il file YAML

Vai al percorso del campo, alla riga e alla colonna indicati nel messaggio di errore. Cerca chiavi duplicate, errori di rientro, campi sconosciuti, valori di tipo errato, driver o opzioni non supportati o uno schema più recente. Verifica i campi consultando il [riferimento del formato](/it/reference/profiles/format/).

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### La convalida segnala che serve un core più recente o che manca un driver

Aggiorna ha-paneld a una versione compatibile o rimuovi ciò che non serve al profilo. Installare un helper o concedere l'accesso root non può aggiungere un driver mancante.

<a id="the-profile-does-not-match"></a>

### Il profilo non corrisponde al pannello

Confronta l'[impronta della bozza](/it/reference/profiles/#starting-from-generic) con la regola carattere per carattere, compresi i segni di punteggiatura del produttore e il formato della versione del prodotto. Correggi la regola specifica anziché aggiungere un alias troppo generico per il chip. In caso di parità tra due profili inclusi, il pannello usa Generic. Correggi l'ordine in modo che le regole esatte precedano i fallback.

Il pannello non sceglie mai un profilo locale o della comunità in base alla priorità di corrispondenza. Su un pannello autonomo, attivalo manualmente. Un pannello gestito segue il profilo assegnato o il profilo predefinito condiviso che si applica al pannello.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Il profilo supera la convalida, ma una funzionalità non è disponibile

Controlla la scheda **Funzionalità** nella [pagina di stato](/it/home-assistant/connect-a-panel/#open-the-status-page). Il firmware potrebbe essere privo del nodo, il sistema di sicurezza di Android (SELinux) potrebbe negare l'accesso all'app oppure un percorso privilegiato potrebbe non essere disponibile. Il tuo modello potrebbe non avere l'hardware necessario.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### L'attivazione risulta in sospeso e la pagina perde la connessione

Una breve disconnessione è normale mentre l'app si riavvia. Riconnettiti e verifica se il nuovo profilo è attivo, è in sospeso o se è stato ripristinato automaticamente il profilo precedente. Nella versione 1.1, controlla la versione indicata come in esecuzione. Un'assegnazione salvata, da sola, non conferma l'attivazione.

<a id="the-candidate-auto-rolled-back"></a>

### L'attivazione del candidato è stata annullata con un ripristino automatico

1. Mantieni attiva l'ultima revisione funzionante nota. Nella versione 1.1, controlla se un'assegnazione o un profilo predefinito condiviso può prevalere sul ripristino o impedirlo.
2. Esporta o conserva il profilo che ha dato problemi e consulta la diagnostica di attivazione. Non tentare ripetutamente di riattivare lo stesso file.
3. Limita la modifica a una sola funzionalità, verificane i requisiti e le autorizzazioni, poi provala come nuova revisione.

<a id="a-save-preview-or-activation-is-stale"></a>

### L'anteprima di salvataggio o l'attivazione si basa su dati obsoleti

- **1.0, salvataggio:** convalida di nuovo lo YAML senza modificarlo, poi riprova con **Salva revisione**.
- **1.0, attivazione:** aggiorna il catalogo, ripeti il confronto, poi attiva esattamente la revisione che hai esaminato.
- **1.1:** se qualcun altro ha modificato il profilo condiviso, ricaricalo e ripeti il confronto. Per conservare la tua bozza, usa invece **Modifica una copia**.

<a id="the-local-profile-catalogue-is-full"></a>

### Il catalogo locale dei profili è pieno

Nella versione 1.0, esporta le revisioni che ti servono ancora, poi elimina le vecchie revisioni locali inattive nella pagina **Profilo**. Non puoi eliminare le revisioni attive, in sospeso o conservate come ultima revisione funzionante nota.

L'app del pannello 1.1 rimuove le vecchie revisioni importate di un profilo quando è in esecuzione una revisione più recente proveniente da Panel Assistant. Conserva quelle necessarie per il ripristino. **Elimina questa versione…** rimuove solo la copia di Home Assistant.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant mostra ancora un'entità rimossa

Attendi che il pannello si riconnetta prima di eliminare manualmente le entità.
