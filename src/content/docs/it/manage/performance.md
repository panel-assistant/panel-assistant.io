---
title: Prestazioni
description: Velocizza un pannello a parete lento filtrando le entità, poi individua cosa lo rallenta ancora.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Se il pannello è lento, attiva prima **Filtro entità**. Home Assistant invia quindi al pannello solo le entità che ha identificato come utilizzate dalla plancia durante l'apprendimento. Se preferisci prima misurare le prestazioni, vai a [Individua cosa rallenta ancora il pannello](#find-what-is-still-slow).

<a id="1-filter-the-entities"></a>

## 1. Filtra le entità

Il filtro funziona solo con il [renderer integrato](/it/manage/built-in-renderer/). Se ti servono le notifiche push dell'app Companion per Android, continua a usare l'altra app della plancia.

L'apprendimento automatico può non rilevare un'entità necessaria a una scheda personalizzata o a un modello dinamico. Se la scheda smette di aggiornarsi o risulta non disponibile, [fissa la sua entità](#if-a-card-stops-updating). Se hai più pannelli, inizia con uno da cui non dipendi.

Seleziona **Visita** nella pagina del dispositivo del pannello in Home Assistant e cerca la scheda **Entità**. Se non c'è, [il filtro è gestito da Panel Assistant 1.1](#if-panel-assistant-manages-the-filter).

Se la scheda è presente, segui questi passaggi. Se scompare durante la procedura, Panel Assistant 1.1 ha assunto la gestione del filtro e puoi saltare i passaggi rimanenti.

1. Se il pannello usa un'altra app della plancia, apri **Configura** e mostra le impostazioni avanzate nella scheda **Plancia**. In **App della plancia**, seleziona **Renderer integrato (Panel Assistant)**.
2. Nella scheda **Renderer integrato** della pagina **Configura**, attiva **Filtro entità** e lascialo attivo.
3. Apri la scheda **Entità** e seleziona **Esegui ora la scansione della plancia**. Se il pulsante mostra **Scansione in corso…**, attendi che la scansione termini.
4. Visita ogni scheda della plancia e usa i controlli, le finestre a comparsa e i contenuti condizionali.
5. Controlla gli elenchi delle entità attuali, suggerite e obsolete o con aggiornamenti troppo frequenti. Imposta su **Fissata** ogni entità che [serve a una scheda personalizzata o a un modello](/it/manage/built-in-renderer/#templates-and-manual-pins) ma non compare negli elenchi.
6. Risolvi gli eventuali problemi segnalati dai controlli del filtro entità sopra gli elenchi. Restringi una regola della plancia troppo ampia o dinamica, oppure fai una scelta esplicita e accetta l'avviso.
7. Se il pulsante accanto a **Esegui ora la scansione della plancia** mostra **Applica insieme di criteri** o **Attiva aggiornamenti automatici**, selezionalo e conferma. Se mostra **Sottoscrizione aggiornata**, il filtro è già in uso.

<a id="if-a-card-stops-updating"></a>

### Se una scheda smette di aggiornarsi

Lascia attivo il filtro. Nella scheda **Entità**, cerca l'entità usata dalla scheda della plancia e impostala su **Fissata**. Se la scheda **Entità** non c'è, [fissa l'entità in Panel Assistant](#if-panel-assistant-manages-the-filter).

Per ricevere di nuovo tutte le entità, disattiva **Filtro entità** nella pagina **Configura**, se l'opzione è presente, e ricarica la plancia. Se il filtro è gestito da Panel Assistant 1.1, fissa invece l'entità mancante.

Se gli elenchi non corrispondono più alla plancia, [reimposta i dati appresi](/it/manage/built-in-renderer/#reset-learned-data). Questa operazione rimuove anche tutte le impostazioni di fissaggio delle entità.

<a id="if-panel-assistant-manages-the-filter"></a>

### Se Panel Assistant gestisce il filtro

Servono Panel Assistant 1.1 e la versione 1.1 dell'app del pannello. Panel Assistant assume la gestione del filtro solo dopo l'attivazione di **Filtro entità**. A quel punto la scheda **Entità** e l'impostazione **Filtro entità** scompaiono dall'interfaccia del pannello.

1. Se nella pagina **Configura** del pannello l'opzione **Filtro entità** è ancora visibile e disattivata, attivala.
2. Apri **Panel Assistant** nella barra laterale di Home Assistant, poi **Tutti i pannelli → Filtro delle entità** e scegli la plancia.
3. Se una scheda smette di aggiornarsi, fissa lì la sua entità. La modifica si applica a tutti i pannelli che usano quella plancia e può richiedere alcuni minuti.

<a id="2-lighten-the-dashboard"></a>

## 2. Alleggerisci la plancia

- Dividi una plancia affollata in viste mirate e rimuovi le schede che non servono mai al pannello.
- Preferisci le schede integrate alle schede personalizzate che eseguono animazioni continue o molto codice JavaScript.
- Prova separatamente le schede delle telecamere e dei grafici. Possono essere lente anche quando il filtro funziona.
- Semplifica le viste molto più lente delle altre. **Ricarica plancia** nella pagina del dispositivo del pannello è un rimedio temporaneo.

<a id="3-slow-down-noisy-entities"></a>

## 3. Rallenta le entità che si aggiornano troppo spesso

Il filtro non riduce la frequenza di aggiornamento delle entità mostrate dalla plancia. I misuratori di potenza, i sensori di distanza Bluetooth e i modelli che cambiano rapidamente possono aggiornarsi molto spesso.

Riduci la frequenza dove l'integrazione lo consente. Usa i filtri throttle e delta di ESPHome, gli intervalli di segnalazione Zigbee, `scan_interval` o aggiornamenti meno frequenti dei modelli. Prima di apportare altre modifiche, verifica che le automazioni e le viste della cronologia funzionino ancora.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Adatta la plancia all'hardware

I pannelli PX30 e RK3566 possono eseguire bene una plancia mirata, ma di solito hanno solo 2 GB di RAM. Evita flussi video di grandi dimensioni dalle telecamere, animazioni complesse e grafici della cronologia molto grandi. Le [pagine hardware](/it/hardware/) confrontano i pannelli supportati.

<a id="find-what-is-still-slow"></a>

## Individua cosa rallenta ancora il pannello

Seleziona **Visita**, poi apri la scheda **Plancia** dell'app del pannello. Prima e dopo ogni modifica, usa la stessa vista della plancia per un periodo di tempo simile. Poi confronta i valori.

Quando Panel Assistant 1.1 gestisce il pannello, usa sempre **Visita**. Se accedi direttamente all'indirizzo del pannello, le prime tre voci qui sotto non mostrano dati in tempo reale a meno che **API REST** non sia attiva.

- **Reattività della plancia**: tempo di caricamento, ricaricamenti inattesi e latenza dei tocchi, quando sono disponibili le misurazioni della WebView.
- **Flusso degli stati di Home Assistant**: aggiornamenti al secondo e numero di entità. Può mostrare anche fino a tre entità con il maggior volume di traffico.
- **Prestazioni** e **Processi principali**: CPU, RAM, temperatura e processi più attivi, secondo i dati disponibili.
- **Flusso fotocamera**, su un pannello che mette a disposizione una fotocamera: spettatori, bitrate e frequenza dei fotogrammi.

Con un'app della plancia separata, l'app del pannello non può misurare la latenza dei tocchi. Mostra l'uso della CPU da parte del renderer e i dati di rendering di Android solo se dispone dei privilegi di root o dell'helper.

Con il renderer integrato, quando emerge una causa chiara, la voce **Causa probabile** in **Reattività della plancia** la indica insieme al grado di certezza.

| Cosa osservi                                                                                                 | Causa probabile                                                          |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| Tocchi ritardati o scorrimento a scatti con molti aggiornamenti al secondo                                   | Un flusso di entità elevato, a volte insieme a schede pesanti            |
| Tocchi ritardati o scorrimento a scatti con pochi aggiornamenti                                              | Schede pesanti                                                           |
| Una vista è molto più lenta delle altre                                                                      | Schede pesanti, telecamere o grafici della cronologia                    |
| La vista diventa vuota o il renderer si ricarica ripetutamente                                               | Pressione sulla memoria della WebView o guasto del renderer              |
| Le entità smettono di aggiornarsi, poi gli aggiornamenti arrivano tutti insieme                              | Connessione interrotta o renderer che non riesce a tenere il passo       |
| Un NSPanel Pro con firmware originale rallenta circa dieci ore dopo l'avvio e `guard_process.sh` usa un core | [Il difetto del watchdog Zigbee](#nspanel-pro-check-the-zigbee-watchdog) |

Se i valori smettono di cambiare perché la plancia è sovraccarica, [misura le prestazioni da un computer](/it/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Se la causa rimane poco chiara, copia il **Rapporto diagnostico** (`/diag`) dalla scheda **Funzionalità** in una segnalazione di errore.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro: controlla il watchdog Zigbee

Le versioni meno recenti del firmware originale di Sonoff NSPanel Pro possono avere un difetto nello script `guard_process.sh` del produttore. Cerca questi segnali su un pannello altrimenti inattivo:

- `guard_process.sh` rimane vicino al 100% di un core della CPU. La memoria usata dal processo supera di molto il valore normale di circa 9 MB.
- `zgateway` è assente o non si ripristina più, lasciando Zigbee non disponibile.
- Il riavvio aiuta, ma il carico ritorna circa dieci ore dopo.

Lo script difettoso esegue `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` ogni cinque secondi.

Un'[indagine della comunità](https://github.com/panel-assistant/android/issues/34) ha confermato il difetto su un NSPanel Pro 120 con firmware originale 3.8.0.

Anche altre versioni del firmware dalla 1.x alla 3.x potrebbero essere interessate, ma non è stato verificato. La comunità ha esaminato i firmware 4.0.12 e 4.6.0 senza trovare il difetto.

Il [sensore di stato Zigbee](/it/hardware/panels/sonoff/#zigbee-gateway) del pannello segnala la presenza di questa specifica riga.

:::caution
Nella segnalazione collegata, l'autore propone una soluzione alternativa che usa i privilegi di root e ADB per modificare lo script del produttore. Il progetto non l'ha convalidata in modo indipendente. Non applicarla a meno che quella riga esatta non compaia una sola volta nello script.
:::

Se decidi di correggere lo script:

1. Verifica prima la copia di backup e assicurati che non sia vuota. Se la corrispondenza non è quella prevista, fermati prima di modificare qualsiasi cosa.
2. Conserva proprietario, modalità e metadati SELinux del file.
3. Ripristina la versione precedente se il riavvio o la verifica non riescono.
4. Riporta `/vendor` in sola lettura.
5. Controlla `zgateway` e la sua disponibilità in Home Assistant.

Un aggiornamento del firmware che riscrive `/vendor` rimuove la correzione. Il difetto ritorna solo se il nuovo firmware contiene ancora quella riga.

<a id="remote-webview-debugging"></a>

## Debug remoto WebView

Usa la scheda **Debug remoto WebView** solo per esaminare il codice sorgente della pagina. Il relay di rete richiede i privilegi di root. Con entrambi i tipi di plancia, premi **Arresta** nella scheda quando hai finito.

Se usi un'app della plancia separata, attiva prima l'impostazione di debug remoto WebView dell'app, poi riavvia la plancia.

Per il renderer integrato, il relay richiede **ADB di rete**. Finché questa opzione è attiva, chiunque sulla tua rete potrebbe riuscire a controllare il pannello.

1. Nella pagina **Configura** del pannello, attiva **ADB di rete**, un'impostazione avanzata in **Sistema**.
2. Riavvia il pannello.
3. Quando hai finito, disattiva di nuovo **ADB di rete**.
