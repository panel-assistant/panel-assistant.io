---
title: Il renderer integrato
description: Come l'app del pannello disegna direttamente la plancia Home Assistant, recupera dagli errori e filtra le entità ricevute.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

L'app del pannello disegna la plancia Home Assistant nella propria WebView anziché affidarla a un'app plancia separata. Questo permette di tornare rapidamente alla plancia dopo il riavvio dell'app: può riaprire l'ultima plancia verificata da Home Assistant per lo stesso server, account e impostazione della plancia iniziale mentre controlla in background l'elenco attuale delle plance. Se Home Assistant segnala che la plancia è stata rimossa o che il valore predefinito dell'account è cambiato, il pannello passa alla scelta attuale.

Una volta avviata la plancia, l'app può rilevare una connessione bloccata, liberare la memoria accumulata dalla WebView e contenere gli arresti anomali del renderer. La connessione integrata rende inoltre possibile filtrare le entità della plancia. Il pannello rimane un dispositivo con una sola app da installare e aggiornare.

Il renderer integrato è di gran lunga il modo preferito per mostrare la plancia ed è quello scelto dalla configurazione guidata. Un'app plancia separata rimane supportata come opzione, per esempio quando un pannello richiede più di un server Home Assistant o notifiche push Android dell'app Companion (vedi [Limiti](#limiti)). Il controllo vocale Assist non dipende da nessuna delle due app plancia: su un pannello con microfono, lo fornisce l'[assistente vocale](/it/manage/voice-assistant/) del pannello qualunque app sia in esecuzione.

## Avvio e recupero

Il renderer usa l'interfaccia documentata `?external_auth=1` di Home Assistant, così l'app sa quando la plancia si è connessa anziché trattare la pagina come una scatola nera. Il renderer:

- Riapre l'ultima plancia verificata dopo un riavvio dell'app, mentre aggiorna in background l'elenco delle plance di Home Assistant. Prima esegue comunque un breve controllo di compatibilità. La plancia memorizzata è associata al server Home Assistant, all'account e alla plancia configurata. Il pannello usa la plancia o la scheda scelta esplicitamente quando è disponibile.
- Mette in pausa la plancia a schermo spento e la riprende al risveglio. Se la pagina è ancora in caricamento quando lo schermo si spegne, continua per poco prima della pausa.
- Ricarica una plancia aperta ma mai connessa. I tentativi rallentano dopo errori ripetuti e il pannello mostra una chiara schermata **Riconnessione a Home Assistant…** anziché una pagina di errore del browser.
- Ripete i controlli recuperabili con ritardi crescenti. Un accesso rifiutato definitivamente ferma i tentativi e mostra le istruzioni per l'accesso dal browser. Una versione di Home Assistant non supportata o una WebView incompatibile indica l'aggiornamento necessario e lo attende.
- Libera la memoria accumulata con ricaricamenti invisibili a schermo spento.
- Contiene gli arresti anomali del renderer e ne limita la frequenza. Una pagina che continua ad arrestarsi torna al launcher amministrativo anziché riavviarsi tutta la notte.
- Quando Home Assistant annuncia che si sta arrestando o va offline, mostra un avviso nativo sul pannello e lo rimuove soltanto quando Home Assistant è dimostrabilmente tornato disponibile.

Con il gesto predefinito, trascina verso il basso dal bordo superiore dello schermo per aggiornare, oppure fallo due volte in rapida successione per una ricarica completa. Il renderer supporta anche un ritorno facoltativo alla plancia iniziale dopo inattività, la riproduzione automatica dei flussi delle telecamere e HTTPS con un'autorità di certificazione privata installata dall'utente. **Nascondi barre di sistema Android** offre una plancia da bordo a bordo; scorri da un bordo dello schermo per mostrare di nuovo le barre. Sui pannelli che usano la barra di navigazione software dell'app, **Dashboard** porta il renderer in primo piano senza ricaricarlo e **Ricarica plancia** è un'azione di recupero separata.

In Panel Assistant 1.1, con l'app del pannello 1.1, la scheda **Gesti** in **Tutti i pannelli → Impostazioni** definisce le azioni comuni a tutti i pannelli. Puoi configurare lo scorrimento verso il basso dal bordo superiore, lo scorrimento verso l'interno dal bordo sinistro o destro, lo scorrimento a due dita in qualsiasi direzione, il doppio tocco a due dita, la pressione prolungata in un angolo e il gesto della mano. Le azioni includono tornare indietro, passare alla vista successiva o precedente, aprire o ricaricare una plancia, riattivare o spegnere lo schermo, cambiare la luminosità e avviare Assist. Altre azioni vengono eseguite in Home Assistant: accendere o spegnere le luci dell'area del pannello, eseguire uno script o un'automazione oppure inviare un evento **Gesto**. Panel Assistant le esegue con il nome e l'area del pannello, così la stessa scelta funziona in ogni stanza. Un gesto associato a una di queste azioni viene anche riportato nell'entità evento **Gesto** del pannello e può attivare un'automazione. Per impostazione predefinita, solo lo scorrimento dal bordo superiore ha un'azione. Nella pagina Configura, **Gesti su questo pannello** permette di assegnare un'azione specifica del pannello a ciascun gesto. Gli altri gesti seguono le impostazioni di **Tutti i pannelli**. Lo scorrimento verso l'alto dal bordo inferiore, i sette tocchi nell'angolo superiore sinistro e la riattivazione tramite tocco restano uguali su tutti i pannelli.

**Zoom (%)** regola la dimensione a cui il renderer disegna la plancia, con 100% come valore predefinito. Il renderer aggiunge una voce **Impostazioni dell'app** alla barra laterale di Home Assistant che apre la configurazione del pannello. Al primo avvio nasconde la barra laterale fissa e mantiene attiva la connessione durante l'inattività; puoi aprire la barra laterale o cambiare questi valori in seguito. L'opzione separata **Nascondi navigazione Home Assistant (nativa)** chiede al frontend di rimuovere la navigazione mentre è attiva la modalità chiosco nativa. Se la plancia ha semplicemente la dimensione sbagliata, vedi [dimensioni dello schermo](/it/manage/display-sizing/).

## Requisiti e compatibilità

Il renderer integrato richiede entrambi:

- **Home Assistant 2026.4.2 o successivo**; e
- una Android System WebView che supporti il listener WebMessage e gli script all'avvio del documento per l'interfaccia host nativa di Home Assistant.

Alla maggior parte delle persone basta una Android System WebView aggiornata. L'app controlla queste funzionalità della WebView e verifica la versione di Home Assistant prima di caricare la plancia. Se Home Assistant è temporaneamente irraggiungibile, l'app può riutilizzare una versione compatibile che ha già verificato allo stesso indirizzo di Home Assistant.

Se il pannello mostra **È necessario aggiornare Home Assistant**, aggiorna Home Assistant e seleziona **Riprova**. Nulla sul pannello può sostituire quell'aggiornamento.

Se mostra **Il visualizzatore web del pannello è troppo vecchio**, segui [aggiornare la WebView](/it/hardware/guides/update-the-webview/). Un aggiornamento dell'app del pannello avviato da Home Assistant può anche installare una WebView compatibile verificata quando il pannello lo consente. Gli altri pannelli richiedono il metodo descritto nella guida. Dopo aver aggiornato la WebView, seleziona **Riprova**.

Il renderer integrato continua a usare lo stesso bridge isolato quando un controllo di compatibilità fallisce. Un'altra app per la plancia può aiutare quando Home Assistant non può essere aggiornato. Le app che usano la stessa WebView di sistema dipendono comunque dalle funzionalità di quella WebView.

## Configurazione

Su un pannello nuovo o ripristinato, seleziona **Configura** sul pannello stesso oppure apri la pagina di configurazione da un portatile o telefono (per esempio `http://<panel>:8888/setup` con la porta predefinita). La procedura guidata sceglie il renderer, accede a Home Assistant, seleziona il valore predefinito dell'account, una plancia o una scheda specifica. Sui pannelli con controlli locali del filtro delle entità, la procedura guidata chiede anche del filtro prima di caricare la prima plancia. L'autorizzazione avviene nel browser dell'amministratore, quindi non si digitano credenziali sul pannello.

Su un pannello già configurato, usa **Visita** nella pagina del dispositivo del pannello in Home Assistant, poi apri **Configura**. In **Connessione a Home Assistant**, inserisci l'URL di Home Assistant e scegli **Accesso dal browser**, poi seleziona **Renderer integrato (Panel Assistant)** in **App della plancia**.

## Aspetto della plancia e blocco Android

Le impostazioni avanzate della pagina Configura includono tre controlli indipendenti, ciascuno relativo a un livello diverso:

| Opzione di Configura                                                                        | Cosa cambia                                                                                                                                                                                                                                                                                                                                      | Cosa **non** cambia                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Nascondi navigazione Home Assistant (nativa)** (disattivata per impostazione predefinita) | Dopo la connessione a Home Assistant, chiede al frontend di nascondere la navigazione. Solo renderer integrato.                                                                                                                                                                                                                                  | Non blocca Android, non nasconde le barre di sistema Android e non inserisce o modifica il CSS della plancia. Se Home Assistant rifiuta o non supporta la richiesta, la plancia rimane invariata. |
| **Nascondi barre di sistema Android** (attivata per impostazione predefinita)               | Nasconde le barre di stato e navigazione Android per una plancia da bordo a bordo. Scorri da un bordo per mostrarle. Solo renderer integrato.                                                                                                                                                                                                    | Non impedisce di uscire dall'app e non nasconde menu e navigazione di Home Assistant.                                                                                                             |
| **Blocca Android sulla plancia** (disattivata per impostazione predefinita)                 | Nasconde le barre di sistema Android quando sono disponibili l'accesso root e il debug di rete e torna alla plancia selezionata entro circa tre secondi quando si apre un'altra app o la schermata delle app recenti. Scoraggia chi vorrebbe uscire dalla plancia per curiosità; non è una barriera di sicurezza contro una persona determinata. | Non cambia l'aspetto della plancia. Non ha effetto senza root. Dopo un riavvio c'è una finestra sbloccata di 60 secondi per il recupero, poi il blocco salvato si applica di nuovo.               |

Per una plancia più pulita, attiva **Nascondi navigazione Home Assistant (nativa)** quando nessuno ha bisogno della navigazione Home Assistant sul pannello; **Nascondi barre di sistema Android** è già attiva. Attiva **Blocca Android sulla plancia** soltanto quando serve scoraggiare l'uscita occasionale dall'app e soltanto dopo aver provato le vie d'uscita: la pagina Configura, l'interruttore Home Assistant, `adb`, sette tocchi rapidi nell'angolo superiore sinistro o la finestra sbloccata dopo un riavvio.

Con l'app del pannello e l'integrazione alla versione 1.1, in Panel Assistant puoi impostare valori condivisi per il tema della plancia, il ritorno dopo l'inattività, le barre di sistema Android e la navigazione di Home Assistant in **Tutti i pannelli → Impostazioni → Motore di rendering integrato**. Ogni pannello può mantenere un valore proprio per ciascuna impostazione e ripristinare il valore condiviso. In Panel Assistant 1.1, **Nascondi barre di sistema Android** è anche un'entità di configurazione sul dispositivo del pannello in Home Assistant, creata disabilitata.

## Filtro delle entità

:::caution
L'apprendimento automatico non può dimostrare ogni dipendenza di una scheda personalizzata o di un modello dinamico, e un insieme incompleto di entità può lasciare schede mancanti o non aggiornate. Controlla l'insieme appreso dopo aver modificato una plancia e tieni a portata di mano il modo di disattivare il filtro.
:::

Il filtro si applica soltanto al renderer integrato. Modifica la sottoscrizione del frontend a Home Assistant, così Home Assistant filtra gli stati prima di serializzarli e inviarli al pannello. Le altre app plancia non vengono coinvolte. [Prestazioni](/it/manage/performance/) spiega perché di solito è il miglioramento più importante su un pannello lento.

Segui questi passaggi sui pannelli che gestiscono in locale il filtro delle entità.

### Procedura automatica

1. Usa **Visita** nella pagina del dispositivo del pannello in Home Assistant, poi apri **Configura**, quindi **Dashboard**, seleziona **Renderer integrato (Panel Assistant)** e attiva **Filtro entità**.
2. Apri la scheda **Entità** e seleziona **Esegui ora la scansione della plancia**.
3. Visita ogni scheda della plancia e usa controlli, finestre a comparsa e contenuti condizionali, così il pannello può osservarne le dipendenze durante l'esecuzione.
4. Controlla gli elenchi delle entità attuali, suggerite ed escluse. Fissa le entità usate indirettamente da schede o modelli personalizzati e risolvi i controlli del filtro mostrati sopra le tabelle.
5. Seleziona **Applica l'insieme di regole** quando il candidato è pronto. Il pannello mostra il vecchio e il nuovo numero di entità prima di chiedere conferma, poi ricarica la plancia con la sottoscrizione filtrata.

![La scheda Entità dell'interfaccia web del pannello, con il filtro della sottoscrizione alle entità, le entità attualmente sottoscritte e quelle suggerite](/screenshots/ui-entities-dark.png)

La pagina Entità spiega perché ogni entità è stata trovata, registra le selezioni manuali e le esclusioni e mantiene visibili le regole ampie o dinamiche che riconosce finché non le correggi o scegli esplicitamente come procedere. Possono comunque esistere comportamenti che non riconosce: prova quindi ogni scheda della plancia dopo aver attivato il filtro. Se manca qualcosa, disattiva **Filtro entità** nella pagina Configura e ricarica prima di rivedere il candidato.

### Quando il pannello trattiene la plancia

Se il filtro automatico è attivo e il filtro non è pronto, il renderer integrato può mostrare una schermata di attesa nativa prima di aprire la plancia. Se la schermata è ancora attiva dopo circa 90 secondi, il renderer può aprire la plancia senza filtro mentre verifica il filtro in background. Continuano a valere i requisiti di accesso e compatibilità di Home Assistant. Sui pannelli con filtro locale delle entità, se la prima scansione è ancora in corso o è fallita, il pannello riprova a intervalli crescenti. Se Home Assistant rifiuta le credenziali del pannello, il pannello mostra le istruzioni di accesso. Se una scansione trova una regola che non riesce a delimitare, come una plancia generata da una strategia o un selettore senza limiti, il pannello può chiederti di ignorare le regole che lo consentono e continuare, disattivare il filtro o esaminare le regole nella pagina Entità. Puoi decidere sul pannello o da qualunque dispositivo sulla rete. Usa **Visita** nella pagina del dispositivo del pannello in Home Assistant, poi apri **Entità** (per esempio `http://<panel>:8888/entities` con la porta predefinita). La schermata di attesa mostra anche l'indirizzo.

Mentre la scansione delle entità è in attesa di una decisione, il pannello evita di analizzare ripetutamente il catalogo. Controlla per la prima volta dopo cinque minuti se la plancia è cambiata, poi aumenta l'intervallo fino a un'ora. Può ripetere la scansione se cambia la configurazione della plancia o il valore predefinito dell'account, quando prendi la decisione o se cambiano le impostazioni di Home Assistant del pannello.

Un aggiornamento dell'app del pannello può richiedere una nuova scansione di una plancia che già usa un filtro. Se la scansione trova regole che possono essere ignorate, il pannello può registrarle come ignorate e riprendere la visualizzazione filtrata se può conservare tutte le entità dell'insieme già accettato e non rimane alcuna regola bloccante. Le regole ignorate restano visibili nella pagina Entità e puoi riattivarle da lì. Questo recupero vale solo per una scansione resa necessaria dall'aggiornamento. Le regole che non si possono ignorare, come una plancia troppo grande da analizzare, possono ancora far comparire la schermata di attesa descritta sopra.

### Modelli e selezioni manuali

L'app del pannello non esegue i modelli della plancia elaborati da Home Assistant sul server, quindi non può sapere quali entità restituisce un modello e non cerca di indovinarlo. Gestisce in modo diverso i due tipi di entità coinvolti.

Le entità che un modello si limita a **leggere**, come uno stato controllato in una condizione, non richiedono nulla. Home Assistant elabora direttamente il modello e invia il risultato al pannello tramite una sottoscrizione separata che il filtro non tocca. È previsto che queste entità siano assenti dagli elenchi della pagina Entità: aggiungerle allargherebbe soltanto la sottoscrizione senza alcun vantaggio.

Le entità **restituite** da un modello sono diverse. Diventano schede della plancia che leggono il proprio stato tramite la sottoscrizione filtrata e devono quindi farne parte. Il pannello non può scoprirle senza eseguire il modello e scegliere di proseguire dopo un controllo di rilevamento delle entità non le aggiunge: quella scelta consente soltanto agli aggiornamenti automatici di continuare senza di esse.

Per aggiungerne una, digita una parte del nome o dell'ID nel campo di ricerca in cima alla pagina Entità. La ricerca copre il catalogo di Home Assistant sincronizzato con il pannello, non soltanto le entità già trovate, e mostra quante corrispondenze contiene ogni tabella. Imposta ogni entità necessaria su **Fissata**. Una selezione manuale rimane finché non la rimuovi, anche dopo modifiche della plancia e nuove analisi.

### Reimpostare i dati appresi

Usa **Reimposta dati appresi** nella pagina Entità quando vecchie informazioni della plancia o decisioni manuali precedenti rendono il candidato fuorviante. Dopo la conferma, cancella appartenenza ed evidenze apprese della plancia, selezioni manuali ed esclusioni e decisioni di sicurezza ignorate. Conserva il filtro attivo noto come funzionante e il catalogo Home Assistant usato per i nomi dei candidati e avvia una nuova analisi quando l'apprendimento è attivo. Il reset ricostruisce quindi il candidato anziché riallargare subito la sottoscrizione a tutti gli stati Home Assistant.

## Temi

**Tema della plancia** (Configura, poi Renderer integrato) decide chi sceglie tra chiaro e scuro:

- **Segui Home Assistant** (valore predefinito) lascia la scelta a Home Assistant. Il pannello fornisce soltanto un punto di partenza: su Android 13 e successivi segue in tempo reale l'impostazione di sistema, su Android 10–12 segue l'impostazione di sistema al caricamento della plancia e su Android 9 e precedenti lo determina l'interruttore **Modalità scura** (Configura, poi Schermo). Un tema scelto in Home Assistant prevale su questo punto di partenza.
- **Ambiente** sceglie chiaro o scuro dal modello della stanza usato dalla luminosità automatica. La luminosità automatica deve essere attiva; finché non arrivano letture utilizzabili segue Home Assistant. Un cambiamento richiede un minuto intero di luce o buio continuo.
- **Scuro** e **Chiaro** lasciano scegliere al pannello. È utile quando vuoi un aspetto fisso su un pannello a parete.

Forzare un tema cambia la modalità chiara o scura e conserva il nome del tema scelto e le impostazioni dei colori personalizzati. Tornare a **Segui Home Assistant** ripristina la modalità precedente, oppure Auto se non ne era stata impostata una. La modalità forzata dal pannello non viene mai salvata nell'account Home Assistant.

Un tema di Home Assistant con un nome che definisce una sola modalità può comunque determinare l'aspetto. Se Home Assistant prevale sulla modalità richiesta dal pannello, lo segnala la scheda **Diagnostica runtime** nell'interfaccia web del pannello e la riga `[renderer]` del rapporto `/diag` contiene `theme_overridden=true`.

L'interfaccia web del pannello è separata da tutto questo e segue sempre il browser in cui la visualizzi.

## Usare invece un'app plancia separata

Se un pannello richiede una delle capacità elencate in [Limiti](#limiti), apri la pagina Configura e seleziona l'altra app plancia installata in **App della plancia**. Salva la modifica per passare all'altra app per la plancia. Non scegliere **Automatico**, perché Automatico usa il renderer integrato ogni volta che è pronto.

## Limiti

- **Un server Home Assistant per plancia.** Il renderer integrato non riceve le notifiche push Android dell'app Companion. Con l'app del pannello e l'integrazione alla versione 1.1, supporta le [schede di notifica sul pannello](/it/manage/notifications/), con un suono locale sui pannelli compatibili. Per più server o per le notifiche push dell'app Companion, usa un'app per la plancia separata che le supporti. Su un pannello con microfono, il controllo vocale Assist è fornito dal suo [assistente vocale](/it/manage/voice-assistant/), con qualsiasi app per la plancia attiva.
- **Nessun selettore di file o riproduzione in stile casting.** Il renderer integrato supporta i video della plancia a schermo intero.
- Serve comunque una **WebView di sistema compatibile** per visualizzare il frontend Home Assistant. Una WebView obsoleta genera un avviso di stato nell'interfaccia web; aggiornala con il [metodo per il tuo pannello](/it/hardware/guides/update-the-webview/).
- L'accesso dal browser e l'installazione avanzata non interattiva funzionano entrambi senza root.
