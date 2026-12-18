---
title: Test dei profili e risoluzione dei problemi
description: Come verificare per fasi un profilo del pannello su hardware reale, quali riscontri annotare e come ripristinare il funzionamento se un profilo candidato dà problemi.
---

La convalida di un file YAML verifica che la struttura del documento consenta a ha-paneld di interpretarlo in sicurezza. Per verificare il profilo hardware, esegui i test per fasi e controlla che i dati e i driver scelti descrivano il pannello fisico.

## Prima dell'attivazione

Assicurati che qualcuno sia sul posto e possa vedere e toccare il pannello ogni volta che un candidato interviene sull'accensione o sullo spegnimento dello schermo, sull'acquisizione degli input, sui LED, sui relè, sui launcher, sui pacchetti o sull'hardware con accesso privilegiato. Per i test del profilo su un pannello remoto, non riavviare il pannello, non disinstallare l'app e non eseguire il flashing. Non riavviare un pannello remoto bloccato da PIN. La crittografia basata su file di Android può impedire l'avvio di ha-paneld prima dello sblocco.

Prima di preparare una modifica, verifica che la revisione attiva funzioni correttamente e controlla a quale revisione puoi tornare. Nell’app del pannello 1.0 rilasciata, usa la pagina autonoma **Profilo**. In Panel Assistant 1.1, con l’app del pannello 1.1, apri **Tutti i pannelli** → **Profili**, scegli il pannello in **Strumenti del pannello** e apri **Ripristino**. Esporta o conserva lo YAML esatto sia della revisione attiva sia di quella candidata. Prima di provare il comportamento dello schermo, assicurati che il pannello resti raggiungibile dall’interfaccia di gestione locale e che sia configurata una plancia normale.

## Sequenza di test per fasi

### Fase 1. Solo identità e corrispondenza

Inizia con i metadati, i requisiti e le regole di corrispondenza esatte, omettendo l'hardware opzionale. Nella pagina **Profilo** della versione 1.0, importa e convalida senza attivare. Nell’editor di Panel Assistant 1.1, scegli il pannello di destinazione in **Verifica su** e seleziona **Verifica** per convalidare e confrontare lo YAML non salvato su quel pannello. Verifica che l'impronta prevista corrisponda e che quelle simili siano escluse, soprattutto per pannelli che condividono un modello di riferimento Rockchip. Se un profilo ha anche un fallback più ampio, assegna a quel gruppo una priorità di ramo più bassa e prova un caso di sovrapposizione tra profili in cui deve prevalere la regola esatta di un altro prodotto.

Attiva per prima questa revisione minima. Nella versione 1.0, salva la revisione locale come inattiva prima di attivarla. Nella procedura di gestione dei profili di Panel Assistant 1.1, salva un profilo indipendente prima di assegnarlo al pannello di prova. Salvare modifiche a un profilo condiviso può aggiornare i pannelli che lo seguono. Verifica che il servizio torni disponibile, che la revisione desiderata sia in esecuzione, che le funzionalità utilizzabili in sicurezza con Generic continuino a funzionare e che il ripristino riporti alla revisione precedente. Controlla l’assegnazione o il profilo predefinito centrale effettivo prima di fare affidamento sul fatto che un pannello gestito mantenga la revisione ripristinata.

### Fase 2. Funzionalità standard di Android

Aggiungi dati descrittivi sullo schermo e sui sensori e usa i normali meccanismi di Android. Verifica la luminosità, l'audio, la navigazione, il rendering delle plance, i sensori di luce e di prossimità esposti da Android e il rapporto sulle funzionalità. Se Android non espone un sensore opzionale, il profilo dovrebbe continuare a funzionare senza quel sensore.

### Fase 3. Candidati passivi e riscontri in sola lettura

Aggiungi i percorsi candidati o le varianti del firmware corroborati dalla diagnostica passiva. Nella diagnostica, confronta quanto dichiarato con il risultato osservato sul pannello. Un driver compilato o il nome di un nodo trovato nel firmware, da soli, non bastano. Il pannello in prova deve esporre l'interfaccia effettiva a runtime e consentirne l'accesso.

### Fase 4. Un comando hardware visibile all'utente alla volta

Prova un solo LED, pulsante, relè o meccanismo di controllo dello schermo per revisione. Assicurati di poter osservare l'effetto fisico e predisponi una via di ripristino indipendente dal nuovo comando. Se il candidato spegne lo schermo, verifica un’azione di risveglio locale, come il tocco o un pulsante fisico, prima di fare affidamento su Home Assistant o sul sensore di prossimità. ha-paneld non deve mai lasciare il pannello con lo schermo nero e senza risposta.

Per i dispositivi di input, verifica il nodo degli eventi, il tipo, il codice, il comportamento alla pressione e al rilascio e se l'acquisizione esclusiva impedisce un'azione essenziale di Android. Non acquisire in esclusiva un input di accensione o di navigazione solo perché il suo numero di evento sembra plausibile.

Per i relè e l'hardware collegato alla rete elettrica, usa un carico di prova elettricamente sicuro e svolgi il test sotto supervisione. Verifica sia l'accensione sia lo spegnimento. La sola presenza di nodi fantasma in sysfs non dimostra che esista un relè fisico.

### Fase 5. Comportamento che dipende dalle autorizzazioni

Prova un percorso privilegiato dichiarato solo dopo aver verificato che il percorso standard funzioni correttamente. Verifica le autorizzazioni effettive sul pannello separatamente da quanto dichiarato nel profilo.

Un driver che usa root o un helper deve limitarsi all'operazione implementata nel codice compilato e ai parametri convalidati. Verifica la gestione dei normali casi di errore quando manca l'helper, l'accesso tramite `su` è negato, il nodo è inaccessibile o il valore riletto è malformato.

### Fase 6. Riavvio, aggiornamento e ripristino

Riavvia ha-paneld tramite la procedura di attivazione del profilo. Poi prova un normale riavvio del dispositivo solo se qualcuno è sul posto e il riavvio è sicuro. Verifica che la revisione selezionata torni attiva, che un'eventuale perdita di autorizzazioni venga segnalata e che l'interfaccia di gestione resti disponibile se il controllo di un driver fallisce.

Apri l'anteprima di un candidato volutamente non valido o incompatibile e verifica che la procedura normale non consenta di attivarlo. Nella versione 1.0, la convalida nell’anteprima nativa deve riuscire prima di usare **Salva revisione**. Nell’editor di Panel Assistant 1.1, usa **Verifica** sul pannello di destinazione prima di salvare o assegnare. In un ambiente di test per lo sviluppo, prova anche il caso di una revisione già installata che diventa incompatibile dopo un aggiornamento del core. Verifica che venga ripristinata automaticamente l'ultima revisione funzionante nota. Quando cambiano le funzionalità, verifica che Home Assistant aggiunga le nuove entità del pannello e rimuova quelle obsolete dello stesso pannello rilevate in precedenza.

## Cosa annotare

Per ogni funzionalità sottoposta a test, annota i seguenti riscontri.

- Produttore e modello del pannello e stringa esatta della versione del prodotto Android
- ID, versione e revisione del profilo, con l'hash del contenuto
- Versione di ha-paneld
- Versione e ABI di Android
- Percorso di accesso effettivamente disponibile (Android standard, helper, `su` del produttore o percorso alternativo dichiarato esplicitamente)
- Riscontri della diagnostica passiva a sostegno della scelta del driver
- Risultato fisico osservato ed esito del ripristino
- Versioni del firmware provate e versioni rilevanti rimaste senza test
- Eventuali funzionalità assenti, negate o degradate

Non pubblicare indirizzi o ID dei pannelli, dati del Wi-Fi, credenziali MQTT, URL o token di Home Assistant, contenuti delle plance o dati privati di pacchetti e applicazioni.

## Risoluzione dei problemi

### Non riesci a importare il file YAML

Controlla il percorso del campo e i numeri di riga e colonna nel messaggio di errore. Tra le cause comuni ci sono chiavi duplicate, errori di rientro, un campo sconosciuto, uno scalare di tipo errato, un valore enumerato non supportato, un ID di driver non supportato oppure un documento creato per uno schema più recente. Non aggirare l'errore spostando un campo sconosciuto in un'altra sezione. Convalida il documento con lo schema e il catalogo dei driver del pannello di destinazione.

### La convalida segnala che serve un core più recente o che manca un driver

La build attuale di ha-paneld non può interpretare in sicurezza il comportamento richiesto. Aggiorna ha-paneld a una versione compatibile o modifica il profilo per usare solo i meccanismi di cui ha davvero bisogno. Installare un helper o concedere l'accesso root non può aggiungere un driver che non è stato compilato nell'app.

### Il profilo non corrisponde al pannello

Confronta l'impronta della bozza con la regola carattere per carattere, compresi i segni di punteggiatura del produttore e il formato della versione del prodotto. È preferibile correggere una regola specifica ed evitare un alias SoC troppo ampio. In caso di parità tra profili inclusi, il sistema ripiega in sicurezza su Generic. Correggi i dati su cui si basa la corrispondenza e ordina i rami in modo che le regole esatte precedano i fallback. Evita di alzare le priorità a caso. Una revisione locale o della comunità richiede comunque una selezione esplicita, qualunque sia la sua priorità di corrispondenza.

### Il profilo supera la convalida, ma una funzionalità non è disponibile

La convalida controlla quanto dichiarato nel profilo e i relativi parametri. Per capire se l'hardware fisico è disponibile, controlla l'esito della verifica a runtime e le autorizzazioni effettive. Il nodo potrebbe mancare su questo firmware, SELinux potrebbe negare l'accesso all'app, il percorso privilegiato dichiarato potrebbe non essere disponibile oppure il modello in commercio potrebbe essere privo di un componente presente in uno SKU simile.

### L'attivazione risulta in sospeso e la pagina perde la connessione

Una disconnessione temporanea è normale mentre il servizio si riavvia. Nella versione 1.0 rilasciata, la pagina **Profilo** consulta periodicamente lo stato del servizio e il catalogo. Riconnettiti allo stesso pannello e verifica se il candidato è diventato attivo, è rimasto in sospeso per un breve periodo oppure se l’attivazione è stata annullata con un ripristino automatico. Nell’editor di Panel Assistant 1.1, controlla la versione del profilo indicata come in esecuzione dopo la riconnessione del pannello. Un’assegnazione salvata, da sola, non conferma l’attivazione.

### L'attivazione del candidato è stata annullata con un ripristino automatico

Mantieni attiva l'ultima revisione funzionante nota. Se il pannello è gestito centralmente, controlla se un’assegnazione o un profilo predefinito condiviso possa prevalere sul ripristino o impedirne l’esecuzione. Esporta o conserva il candidato che ha dato problemi ed esamina la diagnostica di attivazione prima di modificarlo per creare una nuova revisione. Non tentare più volte di riattivare lo stesso contenuto byte per byte. Limita la modifica a una sola funzionalità, verifica i requisiti e le autorizzazioni effettive, poi riprova.

### Il salvataggio o l'attivazione segnala dati obsoleti

Nella pagina **Profilo** della versione 1.0, se al salvataggio viene segnalata un'anteprima obsoleta, convalida di nuovo lo stesso YAML senza modificarlo e riprova con **Salva revisione**. Il salvataggio usa un token monouso che scade dopo poco tempo ed è vincolato ai byte esatti dello YAML. Se l'attivazione segnala una revisione obsoleta del catalogo, aggiorna il catalogo, ripeti il confronto e riprova ad attivare esattamente la revisione che hai esaminato. Nell’editor di Panel Assistant 1.1, se qualcun altro ha aggiornato la revisione condivisa, ricaricala e ripeti il confronto oppure usa **Modifica una copia** per conservare la tua bozza separatamente.

### Il catalogo locale dei profili è pieno

Esporta le revisioni che ti servono ancora, poi elimina le revisioni locali obsolete e inattive. Il catalogo impone limiti al numero totale di revisioni, al numero di revisioni per ID di profilo e alla somma dei byte di tutti i file YAML. Non puoi eliminare le revisioni attive, in sospeso o conservate come ultima revisione funzionante nota. Prima di rimuovere una revisione protetta usata per il ripristino, attiva e verifica una revisione sostitutiva.

### Home Assistant mostra ancora un'entità rimossa

Lascia che l'app del pannello si riconnetta dopo il riavvio, così Home Assistant potrà ricevere l'aggiornamento che rimuove le entità obsolete. Finché il pannello è offline, l'aggiornamento non può raggiungere Home Assistant. Verifica che il pannello sia connesso prima di eliminare manualmente le entità.

### Lo schermo del pannello è nero o il pannello non risponde

Interrompi le prove e usa subito la procedura di ripristino locale già predisposta. Ripristina la luminosità o la retroilluminazione e l'ultima revisione funzionante nota del profilo. Scarta un candidato che può lasciare il pannello con lo schermo nero e impedirne il risveglio, anche se di norma il risveglio da remoto tramite Home Assistant funziona.
