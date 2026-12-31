---
title: Il renderer integrato
description: Configura la visualizzazione della plancia nell'app del pannello, filtra le entità e risolvi i problemi di visualizzazione.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

L'app del pannello disegna direttamente la plancia di Home Assistant, quindi non serve un'app separata per la plancia. La configurazione guidata sceglie per te il renderer integrato.

<a id="setting-it-up"></a>

## Configurazione

Su un pannello nuovo o ripristinato:

1. Seleziona **Configura** sul pannello oppure apri la pagina di configurazione da un portatile o un telefono. Con la porta predefinita, l'indirizzo è `http://<panel>:8888/setup`.
2. Accedi a Home Assistant dallo schermo del pannello o dal browser del portatile o del telefono.
3. Scegli la plancia predefinita dell'account, una plancia o una vista specifica di una plancia.
4. Se la procedura di configurazione ti chiede se filtrare le entità, scegli se usare il [filtro delle entità](#entity-filter).

Su un pannello già configurato:

1. Seleziona **Visita** nella pagina del dispositivo del pannello in Home Assistant, poi apri **Configura**.
2. In **Connessione a Home Assistant**, inserisci l’URL di Home Assistant, quindi accedi. Funziona senza root.
3. Mostra le impostazioni avanzate nella scheda **Plancia**.
4. In **App della plancia**, seleziona **Renderer integrato (Panel Assistant)**.

Se la plancia ha le dimensioni sbagliate, modifica **Zoom (%)**, il cui valore iniziale è 100%, oppure consulta [dimensioni dello schermo](/it/manage/display-sizing/).

Per tornare alla plancia principale quando nessuno tocca il pannello, imposta **Ritorno alla plancia principale dopo inattività (min)** nella scheda **Renderer integrato**. Il valore `0` disattiva la funzione. **Plancia principale**, nella scheda **Plancia**, determina a quale plancia tornare.

<a id="show-a-page-you-built-yourself"></a>

## Mostra una pagina creata da te

Il pannello può mostrare una tua pagina web all'interno di una normale dashboard di Home Assistant. Basta la scheda **Pagina web** integrata in Home Assistant, senza installare altro.

1. Salva la pagina nella cartella `www` della configurazione di Home Assistant, ad esempio come `www/hallway.html`. Se hai dovuto creare la cartella, riavvia Home Assistant.
2. In Home Assistant, aggiungi una vista a una dashboard e impostane il **Layout** su **Pannello (scheda singola)**.
3. Aggiungi alla vista una scheda **Pagina web** con l'indirizzo `/local/hallway.html`.
4. Nella pagina Configura del pannello, seleziona quella plancia alla voce **Plancia principale**. Se necessario, specifica la vista tramite l'opzione del percorso personalizzato.

La pagina occupa tutta la dashboard sotto la barra superiore di Home Assistant e le [notifiche del pannello](/it/manage/notifications/) continuano a comparire in sovrimpressione.

Chiunque possa raggiungere la tua istanza di Home Assistant può aprire i file in `www` senza autenticarsi, quindi non inserire nella pagina password o token di accesso. Se la pagina legge le entità di Home Assistant tramite la dashboard e il [filtro delle entità](#entity-filter) è attivo, fissa quelle entità.

<a id="entity-filter"></a>

## Filtro delle entità

Con il filtro, Home Assistant invia al pannello solo le entità usate dalla plancia. Di solito è il [miglioramento più importante su un pannello lento](/it/manage/performance/). Funziona solo con il renderer integrato.

Il filtro può tralasciare entità necessarie a schede personalizzate o modelli. Di conseguenza, alcune schede possono mancare o non aggiornarsi. Per ricevere di nuovo tutte le entità, disattiva **Filtro entità** nella pagina Configura, se l'opzione è visibile, e ricarica la plancia. Se Panel Assistant 1.1 gestisce il filtro, fissa invece l'entità mancante.

<a id="automatic-workflow"></a>

### Procedura automatica

1. Seleziona **Visita** nella pagina del dispositivo del pannello, poi apri **Configura**. Nella scheda **Renderer integrato**, attiva **Filtro entità**. Se l'opzione manca, segui le istruzioni per Panel Assistant 1.1 riportate di seguito.
2. Apri la scheda **Entità** e seleziona **Esegui ora la scansione della plancia**. Se la scheda manca, segui le stesse istruzioni per la versione 1.1.
3. Apri ogni vista della plancia e usa i controlli, le finestre a comparsa e i contenuti condizionali.
4. Controlla gli elenchi delle entità attuali, suggerite e obsolete o con troppi aggiornamenti. Risolvi gli eventuali problemi segnalati dai controlli del filtro delle entità sopra le tabelle.
5. Cerca ogni entità usata indirettamente da schede personalizzate o modelli e impostala su **Fissata**.
6. Se il pulsante accanto a **Esegui ora la scansione della plancia** indica **Attiva aggiornamenti automatici** o **Applica l'insieme di regole**, selezionalo e conferma. **Sottoscrizione aggiornata** indica che il filtro è già in uso.
7. Prova ogni vista della plancia e fissa l'entità di ogni elemento mancante. Ricontrolla gli elenchi ogni volta che modifichi la plancia.

![La scheda Entità dell'interfaccia web del pannello, con il filtro della sottoscrizione alle entità, le entità attualmente sottoscritte e quelle suggerite](/screenshots/ui-entities-dark.png)

Con Panel Assistant 1.1 e l'app del pannello 1.1, Panel Assistant può assumere la gestione del filtro una volta attivata l'opzione **Filtro entità**. La scheda **Entità** e l'impostazione **Filtro entità** scompaiono.

Apri **Panel Assistant** nella barra laterale, poi **Tutti i pannelli → Filtro delle entità** e scegli la plancia. Se una scheda scompare o smette di aggiornarsi, [fissa la sua entità da lì](/it/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Modelli ed entità fissate manualmente

Fissa ogni entità che un modello restituisce come scheda. Il pannello non può trovare queste entità da solo e proseguire dopo un controllo del filtro delle entità non le aggiunge. Non serve fissare le entità che un modello si limita a leggere.

<a id="when-the-panel-holds-the-dashboard"></a>

### Quando il pannello ritarda l'apertura della plancia

Finché il filtro non è pronto, il pannello può mostrare una schermata di attesa. Dopo circa 90 secondi può aprire la plancia senza filtro e continuare i controlli in background.

Il pannello può chiederti come procedere. Puoi ignorare le regole che lo consentono e continuare, disattivare il filtro o esaminare le regole. Per esaminarle, seleziona **Apri impostazioni delle entità** oppure apri `http://<panel>:8888/entities` da un altro dispositivo.

Puoi riattivare le regole ignorate nella pagina Entità. Dopo un aggiornamento dell'app del pannello, il pannello può ignorare alcune regole autonomamente.

<a id="reset-learned-data"></a>

### Reimpostare i dati appresi

Se i suggerimenti sono fuorvianti, usa **Reimposta dati appresi** nella pagina Entità. L'operazione rimuove le impostazioni manuali delle entità fissate o escluse, le decisioni di sicurezza ignorate e tutto ciò che il pannello ha appreso sulla plancia. Il filtro attivo rimane in uso.

<a id="startup-and-recovery"></a>

## Avvio e recupero

Trascina verso il basso partendo dal bordo superiore dello schermo per ricaricare la plancia. Con l'app del pannello 1.0, esegui il gesto due volte in rapida successione per una ricarica completa.

| Cosa vedi                                                                                        | Cosa fare                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Riconnessione a Home Assistant…** o un avviso che Home Assistant si sta arrestando o è offline | Attendi. Il pannello continua a riprovare.                                                                                                                                         |
| Istruzioni per l'accesso                                                                         | Home Assistant ha rifiutato l'accesso. Segui le istruzioni.                                                                                                                        |
| **È necessario aggiornare Home Assistant**                                                       | Aggiorna Home Assistant alla versione 2026.4.2 o successiva, poi seleziona **Riprova**.                                                                                            |
| **Il visualizzatore web del pannello è troppo vecchio**                                          | [Aggiorna la WebView](/it/hardware/guides/update-the-webview/). Se il messaggio rimane, riavvia il pannello. Selezionare solo **Riprova** non basta per rilevare la nuova WebView. |
| **Launcher del pannello** al posto della plancia                                                 | La pagina della plancia continuava ad arrestarsi. Consulta la [risoluzione dei problemi](/it/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).  |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Aspetto della plancia e blocco Android

Questi controlli si trovano nelle impostazioni avanzate della pagina Configura:

| Opzione di Configura                                                                        | Cosa fa                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Nascondi navigazione Home Assistant (nativa)** (disattivata per impostazione predefinita) | Chiede a Home Assistant di nascondere la navigazione. Solo renderer integrato. Non blocca Android.                                                                                                                                                                                                                                                  |
| **Nascondi barre di sistema Android** (attivata per impostazione predefinita)               | Nasconde le barre di stato e di navigazione di Android. Scorri da un bordo per mostrarle. Solo renderer integrato. Non impedisce di uscire dall'app.                                                                                                                                                                                                |
| **Blocca Android sulla plancia** (disattivata per impostazione predefinita)                 | Nasconde le barre di sistema Android e torna alla plancia entro circa tre secondi quando si apre un’altra app o la schermata delle app recenti. Richiede [accesso root](/it/hardware/guides/root-access/) e non ha effetto senza root. Scoraggia l’uso occasionale di altre app, ma non è una barriera di sicurezza contro una persona determinata. |

Attiva **Nascondi navigazione Home Assistant (nativa)** solo quando nessuno ha più bisogno di quella navigazione sul pannello.

Prima di attivare **Blocca Android sulla plancia**, prova le vie d'uscita:

- la pagina Configura;
- l'interruttore **Blocco Android sulla plancia** sul dispositivo del pannello in Home Assistant, che viene creato disabilitato e va quindi prima abilitato;
- `adb`;
- sette tocchi rapidi nell'angolo superiore sinistro, che disattivano il blocco;
- la finestra di 60 secondi dopo un riavvio, durante la quale il pannello rimane sbloccato prima che il blocco si riattivi.

Con l'app del pannello e l'integrazione alla versione 1.1, in **Tutti i pannelli → Impostazioni → Renderer integrato** puoi impostare valori condivisi per il tema della plancia, il ritorno dopo l'inattività, le barre di sistema Android e la navigazione di Home Assistant. Ogni pannello può mantenere un valore proprio.

<a id="gestures"></a>

## Gesti

In Panel Assistant 1.1, con l'app del pannello 1.1, usa la scheda **Gesti** in **Tutti i pannelli → Impostazioni**. Qui scegli l'azione di ogni gesto per tutti i pannelli. Per modificare un solo pannello, usa **Imposta per questo pannello** nella scheda **Gesti** della sua pagina Configura.

Inizialmente, solo lo scorrimento dal bordo superiore ha un'azione. Puoi configurare:

- lo scorrimento verso il basso dal bordo superiore o verso l'interno dal bordo sinistro o destro;
- lo scorrimento a due dita in qualsiasi direzione o il doppio tocco a due dita;
- la pressione prolungata in un angolo qualsiasi;
- un saluto con la mano.

Un gesto può cambiare la vista della plancia, aprire o ricaricare una plancia, controllare lo schermo o la luminosità oppure avviare Assist. Può anche accendere o spegnere le luci dell'area del pannello, eseguire uno script o un'automazione di Home Assistant oppure inviare un evento Gesto.

Non puoi modificare lo scorrimento verso l'alto dal bordo inferiore, i sette tocchi nell'angolo superiore sinistro e la riattivazione tramite tocco.

<a id="theming"></a>

## Temi

Imposta **Tema della plancia** nella pagina Configura, in **Renderer integrato**:

- **Segui Home Assistant** (valore predefinito) lascia a Home Assistant la scelta tra chiaro e scuro.
- **Ambiente** segue la luce nella stanza e richiede che la luminosità automatica sia attiva. Per cambiare modalità serve un minuto intero di luce o buio continuo.
- **Scuro** e **Chiaro** mantengono fisso l'aspetto.

Con **Segui Home Assistant**, il punto di partenza dipende dalla versione di Android:

- **Android 13 e successivi:** segue in tempo reale l'impostazione di sistema.
- **Android da 10 a 12:** segue l'impostazione di sistema al caricamento della plancia.
- **Android 9 e precedenti:** segue l'interruttore **Modalità scura** nella pagina Configura, in **Schermo**.

Home Assistant può comunque prevalere sulla scelta del pannello, per esempio con un tema che prevede una sola modalità.

<a id="limits"></a>

## Limiti

- Richiede **Home Assistant 2026.4.2 o successivo**.
- Richiede una [versione aggiornata di Android System WebView](/it/hardware/guides/update-the-webview/) che supporti il listener WebMessage e gli script all'avvio del documento.
- Mostra un solo server Home Assistant per plancia.
- Non riceve le notifiche push Android dell'app Companion. Con l'app del pannello e l'integrazione alla versione 1.1, supporta le [schede di notifica sul pannello](/it/manage/notifications/).
- Non offre un selettore di file né la riproduzione in stile casting. I video della plancia funzionano a schermo intero.
- HTTPS funziona con un’autorità di certificazione privata. Con Panel Assistant 1.1 e la versione 1.1 dell’app del pannello, il pannello considera attendibile il certificato della tua istanza di Home Assistant. Altrimenti, installa l’autorità sul pannello.

Il [controllo vocale Assist](/it/manage/voice-assistant/) funziona con qualsiasi app per la plancia su un pannello dotato di microfono.

<a id="using-a-separate-dashboard-app-instead"></a>

## Usare invece un'app separata per la plancia

Usa un'app separata se ti servono più server Home Assistant o le notifiche push dell'app Companion.

1. Apri la pagina Configura e mostra le impostazioni avanzate nella scheda **Plancia**.
2. In **App della plancia**, seleziona l'altra app installata. La modifica ha effetto immediato. Non scegliere **Automatico**, perché usa il renderer integrato ogni volta che è pronto.
