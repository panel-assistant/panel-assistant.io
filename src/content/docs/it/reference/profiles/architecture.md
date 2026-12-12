---
title: Architettura dei profili dei dispositivi
description: Come l'app del pannello risolve un unico profilo immutabile per tutta la durata del servizio, identifica i pannelli e mantiene separate le informazioni hardware dai driver compilati.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Ogni pannello supportato ha un profilo canonico che dichiara tutto ciò che ha-paneld fa specificamente per quell'hardware. I moduli funzionali generici usano il profilo risolto senza codificare al loro interno percorsi e particolarità. C'è così una sola risposta alla domanda «Che cosa fa ha-paneld per questo pannello?».

I profili sono documenti YAML con versione, caricati a runtime. ha-paneld include profili immutabili per l'hardware gestito dal progetto, mentre gli amministratori possono esaminare e duplicare i profili e importare e attivare revisioni locali senza ricompilare l'app Android. Entrambe le fonti passano per lo stesso parser, lo stesso validatore, lo stesso sistema di corrispondenza e lo stesso catalogo di driver compilati. Lo YAML a runtime riunisce in un solo punto le informazioni hardware di un pannello e le separa dal ciclo di rilascio dell'app. L'implementazione di ogni funzionalità resta nei driver compilati.

Per la procedura di creazione, consulta [Profili dei pannelli a runtime](/it/reference/profiles/). Per il modello del documento, consulta [Formato e compatibilità dei profili](/it/reference/profiles/format/).

<a id="profile-versus-driver"></a>

## Profilo e driver

Un profilo descrive i dati hardware e seleziona i meccanismi. Un driver implementa un meccanismo.

- **Profilo** — Identità del pannello, regole di identificazione, strategie con nome per firmware e modello, funzionalità candidate, parametri tipizzati dei driver, metadati di schermo, sensori e SoC, link di riferimento inerti, raccomandazioni sugli aggiornamenti e indicazioni sull'accesso.
- **Driver** — Codice compilato che verifica o usa un'API Android, un nodo di dispositivo, una classe sysfs, un comando dell'helper o un altro meccanismo circoscritto.

La separazione definisce un confine di sicurezza e manutenzione. Un profilo importato può selezionare solo driver noti al core in esecuzione ed esclude codice eseguibile, comandi shell, comandi dell'helper, librerie native, payload ioctl e nuovi protocolli. I link HTTPS ai prodotti e alle risorse di riferimento servono solo alla consultazione. Il sistema non li apre né li interpreta come dati di provisioning. Per aggiungere un meccanismo nuovo occorre comunque implementarlo e rilasciarlo normalmente in ha-paneld. Una volta aggiunto al catalogo, il meccanismo può essere selezionato nel file YAML di altri pannelli.

<a id="one-resolved-profile-per-service-lifetime"></a>

## Un solo profilo risolto per tutta la durata del servizio

Il servizio in primo piano risolve il profilo una sola volta all'avvio e fornisce lo stesso risultato immutabile ai sensori, ai controller hardware, all'interfaccia HTTP e alle entità di Panel Assistant. L'attivazione di un profilo richiede quindi un riavvio del servizio. Sostituire singoli campi a caldo farebbe sì che i controller già in esecuzione, i listener evdev e le entità di Home Assistant usino informazioni diverse sullo stesso pannello.

La transazione di attivazione nativa del pannello, disponibile nella pagina autonoma **Profilo** della versione 1.0 rilasciata, procede così.

1. Analizza e convalida lo YAML non attendibile senza modificare lo stato a runtime.
2. Mostra l'hash esatto del candidato, l'esito delle verifiche di compatibilità e corrispondenza, i rischi e le differenze rispetto alla revisione attiva.
3. Salva una revisione immutabile e inattiva. Il salvataggio o l'importazione da soli non cambiano la selezione.
4. Su richiesta esplicita di attivazione, registra la revisione esatta desiderata e la generazione, restituisce la risposta HTTP, quindi riavvia il servizio.
5. Risolve e costruisce tutti i controller a partire da quella revisione.
6. Segna l'attivazione come riuscita solo dopo che l'avvio ha raggiunto il punto di verifica richiesto.
7. Se la risoluzione o l'avvio falliscono, o il servizio non torna disponibile, seleziona l'ultima revisione funzionante nota e riavvia con cautela.

Al punto 4 la risposta HTTP viene restituita _prima_ del riavvio, così il chiamante riceve l'esito prima che si interrompa la connessione.

L'app del pannello mantiene disponibile la gestione locale in caso di errore del profilo. Se nessun profilo installato specifico per il pannello può funzionare, ha-paneld normalmente ripiega sul file `generic.yaml` incluso nell'app. Se anche quel file manca o è danneggiato, un contratto di emergenza privo di funzionalità hardware mantiene accessibile la gestione locale senza presumere il supporto dell'hardware.

Nello stack compatibile di sviluppo di Panel Assistant 1.1, Home Assistant ospita la libreria dei profili gestiti. **Verifica** mostra l’anteprima dello YAML non salvato sul pannello selezionato. **Salva profilo** archivia una revisione nella libreria e può aggiornare la revisione seguita dai pannelli a cui è assegnata. Un’assegnazione specifica per un pannello prevale sul profilo predefinito condiviso per il suo tipo. L’invio passa comunque per la convalida sul pannello e l’attivazione al riavvio. **Ripristino** è separato dalla libreria. Un’assegnazione o una regola predefinita centrale può prevalere sul ripristino o impedirne l’esecuzione.

<a id="sources-and-immutability"></a>

## Origine e immutabilità

Le revisioni incluse nell'app sono nell'APK e non si possono modificare né eliminare. Modificandone una si crea una copia locale completa, così il file locale non dipende da uno stato nascosto e modificabile della copia inclusa nell'app. I file inclusi si trovano nel repository ha-paneld, in [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

Sul pannello, le revisioni importate vengono archiviate per ID stabile del profilo e hash SHA-256 in minuscolo del loro esatto contenuto YAML. I token di anteprima vincolano l’importazione nativa ai byte esaminati. Le generazioni del catalogo nativo impediscono a un’operazione basata su dati obsoleti di selezionare una revisione diversa dopo che un altro amministratore ha modificato il catalogo.

Il pannello usa una revisione fissata esplicitamente oppure una corrispondenza automatica. Salvare sul pannello una revisione inattiva non cambia la selezione.

<a id="matching"></a>

## Corrispondenza

La corrispondenza automatica è priva di effetti collaterali e si limita ai dati immutabili della build. Usa il modello e il dispositivo della build di Android, la proprietà della versione del prodotto del fornitore e l'ID di visualizzazione della build di Android (`ro.build.display.id`, che corrisponde a `build_display` nello YAML del profilo). Non sonda sysfs e non esegue comandi privilegiati.

Le identità esatte dei prodotti incluse nell'app vengono valutate prima delle piattaforme di riferimento di ripiego incluse, come `px30`, `rk3326`, `rk3566` e `rk3576`, perché fornitori diversi possono usare lo stesso SoC. Il risolutore confronta la priorità del gruppo corrispondente con priorità più alta, quindi la priorità del profilo. In caso di parità esatta ripiega in modo sicuro sul profilo Generic incluso nell'app, oppure sul contratto di emergenza privo di funzionalità hardware se quel profilo non è disponibile. Quest'ordine a due livelli permette a un profilo di contenere sia un'identità esatta sia un ripiego per compatibilità a priorità inferiore. La regola più ampia non prevale così sulla regola esatta di un altro prodotto. Le regole di corrispondenza dei profili locali e della comunità servono solo per l'anteprima e non partecipano mai alla selezione automatica. Una revisione locale può prevalere sul rilevamento integrato solo con l'attivazione esplicita. Una volta fissata, il pannello conserva proprio quella revisione senza ricalcolarla dopo un'importazione successiva.

Il risolutore procede in quest'ordine.

1. Usa la revisione fissata esplicitamente, se presente.
2. Altrimenti legge i dati immutabili della build e raccoglie i profili inclusi nell'app per cui corrisponde l'identità esatta del prodotto o la piattaforma di riferimento di ripiego.
3. Ordina i candidati per priorità più alta del gruppo corrispondente, quindi per priorità del profilo.
4. Ripiega su `generic.yaml` incluso nell'app se non ci sono corrispondenze o se i primi candidati hanno esattamente la stessa priorità.
5. Ripiega sul contratto di emergenza privo di funzionalità hardware se il profilo Generic incluso nell'app manca o non è valido.

In caso di incertezza si usano ripieghi sempre più conservativi, prima Generic e poi il contratto di emergenza, senza fare ipotesi sull'hardware.

Le strategie con nome gestite dal core possono ricavare un piccolo insieme di valori circoscritti dagli stessi dati, per esempio una variante del prodotto che modifica l'etichetta locale del modello o la densità consigliata. Lo schema non prevede script generici, espressioni arbitrarie o una sezione per modifiche condizionali. I profili possono includere calibrazioni di prossimità misurate, con osservazioni a campo libero e a distanza ravvicinata e un gesto della mano convalidato. Il runtime verifica comunque la disponibilità della sorgente effettiva prima di usarla.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## Come rendere i profili robusti

Un profilo dichiara **candidati e particolarità**. Il driver della funzionalità esegue comunque una verifica a runtime ogni volta che la piattaforma offre un metodo affidabile. Il profilo indica dove o come cercare e la verifica stabilisce se l'interfaccia è davvero presente e raggiungibile.

Alcuni dati non si possono rilevare in modo generico e restano espliciti nel profilo. Tra questi ci sono il modello del SoC e il tipo di core della CPU, un nodo dedicato alla retroilluminazione dei pulsanti, una mappatura dei pulsanti evdev, un comportamento dei sensori specifico del firmware, la densità fisica in PPI dello schermo o l'ID di un artefatto di aggiornamento noto e funzionante gestito dal core. URL, versione e hash del firmatario dell'artefatto rimangono compilati nel core e lo YAML non li fornisce. Chi condivide un profilo deve documentare le prove a sostegno di quei dati e la loro compatibilità.

- **Generic è conservativo.** Si possono osservare i sensori Android standard, i governor della CPU disponibili e altri percorsi sicuri. Relè, pulsanti evdev, radio del fornitore, chip per la climatizzazione, artefatti di aggiornamento e percorsi privilegiati rimangono assenti fino a quando un profilo revisionato non li dichiara.
- **Una dichiarazione non conferisce autorizzazioni.** Un driver con root non è disponibile se le verifiche effettive di `su` o dell'helper falliscono.
- **Le funzionalità si riducono quando i requisiti non sono soddisfatti.** L'interfaccia e la diagnostica distinguono tra una dichiarazione, la disponibilità effettiva e l'assenza di un percorso di autorizzazione.
- **Il protocollo dell'helper rimane fisso.** I comandi root e dell'helper sono compilati, autenticati, limitati da un elenco di comandi consentiti e circoscritti indipendentemente dallo YAML.

<a id="generic-passive-draft"></a>

## Bozza Generic da osservazioni passive

Un pannello non riconosciuto può esportare una bozza che si basa solo su riscontri passivi. La generazione della bozza legge i dati immutabili di identificazione e un insieme circoscritto di osservazioni Android. Deve astenersi da scritture sull'hardware, modifiche alle impostazioni, esecuzione di `su`, chiamate all'helper e verifiche attive esplorative.

La bozza contiene volutamente valori sconosciuti o da completare (TODO). Offre a chi crea un profilo per la comunità un punto di partenza sicuro e riproducibile senza attribuire al pannello funzionalità dedotte solo dai nomi dei file o dalle informazioni commerciali. Consulta [Partire da Generic](/it/reference/profiles/#partire-da-generic).

<a id="schema-and-compatibility"></a>

## Schema e compatibilità

Il descrittore dello schema dei profili e il catalogo dei driver sono contratti tipizzati gestiti dal runtime e usati per la convalida. La pagina autonoma **Profilo** della versione 1.0 mostra queste informazioni. Nell’editor di sviluppo 1.1 il pannello selezionato fornisce lo schema e convalida lo YAML. I normali campi sconosciuti causano un errore di convalida, gli ID di driver e ricette richiesti devono esistere nel core in esecuzione e lo schema 2 è l'unico formato di documento accettato. Le revisioni con schema 1 già archiviate sul pannello possono ancora essere identificate, esportate ed eliminate, ma non possono essere attivate né usate come destinazione di un ripristino.

La versione del contenuto del profilo è indipendente dallo schema del documento. Dopo un aggiornamento dell'app i profili installati vengono convalidati di nuovo. Una revisione locale incompatibile non può sostituire un profilo attivo funzionante.

<a id="risks-highlighted-before-import"></a>

## Rischi segnalati prima dell'importazione

La convalida distingue le operazioni con conseguenze rilevanti dai normali metadati. L'anteprima segnala i percorsi controllati da root, le scritture sui relè o su GPIO, la lettura e l'acquisizione esclusiva di eventi evdev, le raccomandazioni per la disabilitazione dei pacchetti, i metadati degli artefatti WebView legacy e i profili locali che prevalgono su una corrispondenza inclusa nell'app. Le segnalazioni indicano cosa esaminare e non conferiscono autorizzazioni. L'attivazione richiede comunque la conferma della revisione esatta e ogni driver continua a convalidare i propri parametri e a eseguire i propri controlli a runtime.

:::note
Per i confini di attendibilità a runtime relativi all'importazione dei profili, all'helper root, a `su` e all'interfaccia HTTP sulla LAN, consulta le [misure di sicurezza](/it/reference/security/).
:::
