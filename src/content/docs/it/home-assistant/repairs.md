---
title: 'Riparazioni'
description: 'Come risolvere i singoli problemi segnalati da Panel Assistant nella sezione Riparazioni di Home Assistant.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Apri **Impostazioni → Sistema → Riparazioni** in Home Assistant e scegli il messaggio di Panel Assistant. **Scopri di più** apre la sezione corrispondente qui sotto. Se non c'è, segui le istruzioni della riparazione.

Se nessuna riparazione spiega il problema, consulta [Risoluzione dei problemi](/it/manage/troubleshooting/).

<a id="rimuovi-panel-assistant-da-pannello"></a>

<a id="remove-panel-assistant-from-panel"></a>

## Rimuovi Panel Assistant da &lt;panel&gt;

Sul pannello non cambia nulla finché non confermi.

- **Per mantenere l'app:** scegli **Mantieni Panel Assistant**.
- **Per rimuoverla:** scegli **Rimuovi Panel Assistant**, leggi [cosa comporta la rimozione e come reinstallare l'app](/it/manage/removal-risks/), quindi seleziona **Invia**.

Se la rimozione va a buon fine, il pannello viene eliminato anche da Home Assistant. Se la riparazione ti chiede di autorizzare Home Assistant sul pannello, fallo, quindi conferma di nuovo la rimozione.

<a id="panel-app-too-old"></a>

## App del pannello troppo vecchia

Apri **Impostazioni → Sistema → Aggiornamenti** in Home Assistant, installa l'aggiornamento dell'app per questo pannello e attendi che il pannello si riconnetta. Se non viene proposto alcun aggiornamento, segui la [guida per i pannelli che non si riescono ad aggiornare](/it/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Non installare una versione precedente solo per fare una prova.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Il pannello usa ancora la vecchia app

Panel Assistant 1.0 e versioni successive non possono migrare automaticamente la vecchia app ha-paneld. Se la sostituisci, il pannello diventa un nuovo dispositivo in Home Assistant, con una cronologia che riparte da zero.

1. Nell'interfaccia web della vecchia app, apri **Installa** e usa **Esporta impostazioni**. Nelle versioni precedenti alla 0.9.5, usa invece **Esporta pacchetto** nella pagina **Configura**.

   Salva il file prima di rimuovere l'app. Per impostazione predefinita, il file non include password e token, quindi annota quelli che ti serviranno di nuovo.

2. Leggi [quali effetti può avere la rimozione sul pannello](/it/manage/removal-risks/) prima di cambiare la schermata Home. Lascia attivo ADB via rete sulla porta **5555** per consentire a Panel Assistant di installare la nuova app.

   Non riavviare il pannello tra la rimozione della vecchia app e l'installazione di quella nuova. Da alcune schermate Home non è possibile aprire le Impostazioni di Android. È il caso degli Shelly Wall Display e dei pannelli Sonoff NSPanel Pro con firmware precedente alla versione 4.0.0.

   Devi poter accedere alle Impostazioni di Android se il pannello non è in Panel Assistant o se la vecchia app è precedente alla versione 0.9.8. Verifica subito di poter [aprire le Impostazioni di Android dalla vecchia app](/it/manage/removal-risks/#opening-android-settings-from-ha-paneld). Se non ci riesci, fermati qui e continua a usare la vecchia app.

   Se hai usato la vecchia app per limitare l'attività delle app del produttore, apri la pagina **Installa** della vecchia app e usa **Ripristina la schermata Home**. Nelle versioni precedenti alla 0.9.8, seleziona invece **Riattiva** accanto a ogni app in **Pacchetti del produttore** (nella pagina **Configura** per le versioni precedenti alla 0.9.5).

3. Rimuovi la vecchia app. Se il pannello è in Panel Assistant e usa la versione 0.9.8 o successiva della vecchia app, apri il menu **Configura** del pannello in Home Assistant.

   Scegli **Rimuovi da questo pannello** e seleziona **Invia**. La vecchia app viene disinstallata e il pannello viene eliminato da Home Assistant.

   Negli altri casi, o se la rimozione si interrompe con un errore che non riesci a risolvere, apri le Impostazioni di Android dalla vecchia app. In App, scegli prima un'altra app Home come predefinita. Poi apri ha-paneld e scegli **Disinstalla**.

   Se non riesci ad aprire le Impostazioni di Android o non ci sono altre app Home tra cui scegliere, non disinstallare l'app. Continua a usare la vecchia app. Non ripristinare il pannello.

4. Rimuovi eventuali voci ancora presenti per questo pannello in Panel Assistant. Poi [aggiungi il pannello](/it/install/installing-ha-paneld/) con la versione attuale di Panel Assistant. Quando ti viene chiesto di scegliere una versione, seleziona la più recente della serie 1.0. Le versioni dell’app dalla 1.1.0-rc2 in poi non possono importare le impostazioni della vecchia app.

   Completa la configurazione del pannello nella pagina indicata dal link, quindi torna a Home Assistant e seleziona **Invia**.

5. Nell'interfaccia web della nuova app, apri **Installa**, scegli **Importa impostazioni…** e seleziona il file esportato. Controlla le modifiche prima di applicarle.

   Le impostazioni MQTT non vengono trasferite. I valori predefiniti della vecchia app possono sostituire quelli della nuova, quindi controlla l'assistente vocale e il filtro delle entità nella pagina **Configura**.

6. Apri **Configura → Connessione a Home Assistant** e usa **Riconnetti** accanto ad **Accesso dal browser**. L'importazione può cancellare parte dei dati di accesso.

   Verifica che la plancia si carichi e che il pannello risulti connesso in Home Assistant. Poi aggiorna le automazioni che usano le vecchie entità.

<a id="panel-permissions"></a>

## Autorizzazioni del pannello

Alcune funzionalità del pannello non sono disponibili finché Android non le autorizza. La plancia continua a funzionare.

1. Sul pannello, apri Impostazioni di Android → App → Panel Assistant. Autorizza l'uso della fotocamera e del microfono e l'invio di notifiche, se le relative opzioni sono presenti.
2. In Accesso speciale per le app, concedi le autorizzazioni Modifica impostazioni di sistema e Mostra sopra altre app.
3. Attiva Panel Assistant in Accessibilità.
4. Torna alla riparazione e seleziona **Invia**.

L'autorizzazione per la fotocamera è necessaria quando la fotocamera è attiva. L'autorizzazione per il microfono è necessaria quando è attiva la fotocamera o la funzione vocale.

<a id="finish-setting-up"></a>

## Completa la configurazione

1. Assicurati che il pannello sia acceso e connesso. Se necessario, completa la configurazione guidata del pannello.
2. Attendi che terminino eventuali installazioni o aggiornamenti in corso sul pannello.
3. Apri la riparazione, scegli **Completa la configurazione ora** se disponibile e seleziona **Invia**.
4. Se richiesto, autorizza Home Assistant sul pannello. Se Android richiede i privilegi di amministratore del dispositivo, conferma per consentire all'app di bloccare lo schermo.

Se la configurazione continua a non riuscire, risolvi il problema indicato in **Esito della verifica** nella riparazione, quindi riprova.

Per lasciare il pannello così com'è, scegli **Non chiedere più** se disponibile. Alla prossima installazione o al prossimo aggiornamento che avvierai per quel pannello, la procedura di configurazione verrà eseguita di nuovo.

<a id="panel-proximity-setup"></a>

## Configurazione del sensore di prossimità del pannello

Il pannello non può riattivarsi al passaggio della mano finché il sensore di prossimità non è configurato. La riattivazione al tocco continua a funzionare sui pannelli che la supportano.

1. Apri la pagina **Configura** di questo pannello, vai a **Presenza e riattivazione** e scegli **Configura il sensore di prossimità sul pannello**.
2. Posizionati davanti al pannello e segui le istruzioni sullo schermo.

Se non vuoi usare questa funzione o non riesci a completare la configurazione, disattiva **Riattiva al passaggio della mano** oppure scegli **Ignora** nella riparazione.

Anche la sospensione automatica può richiedere la stessa configurazione quando **Presenza** è impostata su **Automatica**, **Manuale** o **Ibrida**. La sospensione automatica resta in pausa finché il sensore non viene calibrato. Su alcuni pannelli, le modalità **Automatica** e **Ibrida** possono apprendere dai tuoi tocchi.

<a id="dashboard-unfiltered"></a>

## Plancia senza filtro

Il pannello sta caricando tutte le entità di Home Assistant anziché solo quelle usate dalla sua plancia.

1. Apri questo pannello nella barra laterale di Panel Assistant, poi apri **Entità** per vedere cosa sta aspettando.
2. Indica come procedere per ogni regola segnalata che richiede una decisione.
3. Se Home Assistant ha rifiutato l'accesso, accedi di nuovo dalla pagina **Configura**.
4. Se Panel Assistant propone un motore del browser più recente per il pannello, installalo.

Il pannello torna quindi alla plancia filtrata e la riparazione si risolve automaticamente.

<a id="voice-microphone-silent"></a>

## Silenzio dal microfono dell'assistente vocale

Il pannello non è in ascolto della parola di attivazione perché la verifica del microfono ha registrato solo silenzio o un rumore di fondo costante.

1. Apri questo pannello nella barra laterale di Panel Assistant, poi apri **Configura → Assistente vocale**.
2. Disattiva e riattiva l'assistente vocale per eseguire una nuova verifica.
3. Se la verifica continua a non riuscire, modifica **Sorgente audio**, un'impostazione avanzata nella stessa scheda.

La riparazione si risolve se la verifica va a buon fine o se disattivi l'assistente vocale.

<a id="voice-microphone-no-audio"></a>

## Nessun audio dal microfono dell'assistente vocale

Il pannello non è in ascolto della parola di attivazione perché la verifica del microfono non ha ricevuto alcun segnale audio. Segui le istruzioni in [Silenzio dal microfono dell'assistente vocale](#voice-microphone-silent).

<a id="voice-microphone-no-audio-detail"></a>

## Dettagli sull'assenza di audio dal microfono dell'assistente vocale

La verifica del microfono non ha ricevuto alcun segnale audio e la riparazione mostra l'errore segnalato dal pannello. Segui le istruzioni in [Silenzio dal microfono dell'assistente vocale](#voice-microphone-silent).

<a id="wake-word-kept"></a>

## Parola di attivazione mantenuta

Questo pannello ha un modello proprio con lo stesso ID della parola di attivazione, quindi non usa quello condiviso. Se era tua intenzione, lascia tutto così com'è.

Per usare il modello condiviso, apri il pannello in Panel Assistant, poi vai a **Configura**, **Parole di attivazione**. Nella versione 1.1, mostra prima le impostazioni avanzate della scheda **Voce**.

Importa lì il manifest .json e il file .tflite corrispondenti al modello condiviso. Questa operazione sostituisce la copia condivisa e può aggiornare altri pannelli.

Se invece il pannello mostra **Modifica in Tutti i pannelli**, segui le istruzioni per [sostituire una parola di attivazione condivisa](/it/manage/custom-wake-words/#replacing-a-shared-wake-word). Ti servono entrambi i file e un nuovo nome da assegnare a entrambi. Se non hai i file, lascia tutto com’è.

<a id="wake-word-refused"></a>

## Parola di attivazione rifiutata

Questo pannello ha rifiutato la parola di attivazione condivisa. Le altre parole di attivazione del pannello continuano a funzionare.

1. Correggi o riaddestra il modello microWakeWord in base al motivo indicato nella riparazione.
2. Apri questo pannello in Panel Assistant, poi vai a **Configura**, **Parole di attivazione**.
3. Nella versione 1.1, mostra prima le impostazioni avanzate della scheda **Voce**. Importa il manifest .json e il file .tflite corrispondenti. Questa operazione sostituisce la copia condivisa e può aggiornare altri pannelli.
4. Seleziona la parola di attivazione se vuoi che il pannello resti in ascolto per rilevarla.

Se invece il pannello mostra **Modifica in Tutti i pannelli**, segui le istruzioni per [sostituire una parola di attivazione condivisa](/it/manage/custom-wake-words/#replacing-a-shared-wake-word) usando i file corretti. Mantieni la vecchia parola di attivazione finché quella nuova non funziona, perché la rimozione della vecchia parola ha effetto su tutti i pannelli.

<a id="volume-number-removed"></a>

## Entità numerica del volume rimossa

Ora il lettore multimediale del pannello ne controlla il volume. L’entità numerica separata per la regolazione del volume è stata rimossa.

1. Apri Automazioni o Script e cerca le automazioni o gli script elencati nella riparazione.
2. Sostituisci le azioni number.set_value relative all’entità numerica rimossa con media_player.volume_set per il lettore multimediale del pannello.
3. Imposta volume_level su un valore compreso tra 0 e 1, ad esempio 0.5 per il 50%.
4. Aggiorna tutti gli altri riferimenti alla vecchia entità numerica, salva e verifica che ciascuno funzioni. Poi ignora la riparazione.

<a id="restart-required"></a>

## Riavvio necessario

Home Assistant esegue ancora la versione precedente di Panel Assistant. Apri la riparazione e seleziona **Invia** quando vuoi riavviare Home Assistant.

<a id="panel-user-mismatch"></a>

## Utente del pannello non corrispondente

Un utente autenticato di Home Assistant ha chiesto di connettersi come questo pannello. Seleziona **Invia** solo se hai configurato per questo pannello l’utente indicato nella riparazione. Se non ti aspettavi la richiesta, chiudi la finestra di dialogo e ignora la riparazione.

Se il pannello ha già un altro account, dopo la conferma tale account non verrà più accettato.

<a id="no-update-route"></a>

## Nessuna modalità di aggiornamento disponibile

Segui [la guida per un pannello che non è possibile aggiornare](/it/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Ripristina l’accesso al debug o riconnettiti tramite USB solo quando la guida lo richiede.

Il pannello continua a funzionare con la versione attuale dell’app.

<a id="merged-panel-identity"></a>

## Identità di più pannelli unificate

Più pannelli comunicano la stessa identità, quindi Home Assistant non riesce a distinguerli.

1. Aggiorna l’app su tutti i pannelli interessati affinché ciascuno comunichi la propria identità.
2. Elimina il dispositivo unificato in Home Assistant. Questa operazione elimina anche i relativi controlli, i sensori, la cronologia di archiviazione e le registrazioni di attivazione, ma non l’app del pannello né le sue impostazioni.
3. Aggiungi di nuovo ogni pannello separatamente.
4. Controlla le eventuali entità disabilitate da una versione precedente. Non vengono ripristinate automaticamente.

<a id="installer-failure"></a>

## Errore del programma di installazione

Apri il [rapporto di supporto](/it/home-assistant/support-report/#copy-the-report-instead) della riparazione, risolvi il problema indicato e scegli **Riprova**.

Finché non sai cosa è installato, non avviare una nuova installazione automatica, una disinstallazione o un ripristino. Consulta la guida al [recupero dell’installazione](/it/manage/troubleshooting/#a-network-install-stopped-partway).

**Cancella errore** elimina il rapporto e non modifica il pannello.

<a id="installer-failure-authorization-failed"></a>

## Errore del programma di installazione: autorizzazione non riuscita

L’installazione si è interrotta prima che venisse apportata qualsiasi modifica al pannello. Aggiungi di nuovo il pannello con lo stesso indirizzo e, se il pannello lo richiede, autorizza Home Assistant. Se l’operazione non riesce, invia un [rapporto di supporto](/it/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Errore del programma di installazione: controllo preliminare non superato

L’app non è stata installata perché il pannello non ha superato un controllo. Risolvi il problema indicato nel [rapporto di supporto](/it/home-assistant/support-report/#copy-the-report-instead). Verifica che il pannello e la versione siano ancora quelli desiderati, poi scegli **Riprova**.

<a id="installer-failure-artifact-rejected"></a>

## Errore del programma di installazione: pacchetto rifiutato

L’app non è stata installata perché non è stato possibile verificare o preparare la versione. Risolvi il problema indicato nel [rapporto di supporto](/it/home-assistant/support-report/#copy-the-report-instead), poi riprova dalla riparazione.

<a id="installer-failure-transport-failed"></a>

## Errore del programma di installazione: trasferimento non riuscito

Home Assistant non è riuscito a completare il trasferimento o l’installazione dell’app. Ripristina la connessione del pannello, poi scegli **Riprova**. Panel Assistant controlla il pannello prima di proseguire.

<a id="installer-failure-install-failed"></a>

## Errore del programma di installazione: installazione non riuscita

Android ha rifiutato l’installazione. Risolvi l’errore di Android indicato nel [rapporto di supporto](/it/home-assistant/support-report/#copy-the-report-instead), poi scegli **Riprova**.

<a id="installer-failure-launch-failed"></a>

## Errore del programma di installazione: avvio non riuscito

L’app è installata ma non si è avviata. Apri Panel Assistant dall’elenco delle app del pannello, poi scegli **Riprova**. Se non si apre, leggi il [rapporto di supporto](/it/home-assistant/support-report/#copy-the-report-instead).

<a id="installer-failure-health-check-failed"></a>

## Errore del programma di installazione: controllo del funzionamento non riuscito

Home Assistant non ha ricevuto risposta dall’app sulla porta TCP 8888.

1. Verifica che il pannello sia acceso e connesso alla rete abituale, poi apri Panel Assistant sul pannello.
2. Verifica nel router che l’indirizzo del pannello corrisponda a quello inserito in Home Assistant.
3. Se corrisponde, configura le regole del firewall o della rete in modo da consentire a Home Assistant di raggiungere il pannello sulla porta TCP 8888.
4. Aggiungi di nuovo il pannello con il suo indirizzo attuale.
5. Se dopo questa operazione la riparazione è ancora presente, scegli **Cancella errore**.

<a id="installer-failure-ambiguous-mutation"></a>

## Errore del programma di installazione: modifica incerta

Panel Assistant non riesce a stabilire se il tentativo non riuscito abbia modificato il pannello. Non disinstallare l’app, non cancellarne i dati e non ripristinare il pannello per far sparire il messaggio.

Leggi il [rapporto di supporto](/it/home-assistant/support-report/#copy-the-report-instead) della riparazione.

Se Panel Assistant è presente sul pannello e si apre, scegli **Riprova**. In caso contrario, [chiedi aiuto](/it/manage/troubleshooting/#the-install-may-have-changed-the-panel) prima di riprovare.

<a id="installer-failure-verification-required"></a>

## Errore del programma di installazione: verifica necessaria

Panel Assistant deve controllare il pannello prima di installare qualsiasi altra cosa.

Non disinstallare l’app, non cancellarne i dati e non ripristinare il pannello per far sparire il messaggio. Leggi il [rapporto di supporto](/it/home-assistant/support-report/#copy-the-report-instead).

Se Panel Assistant è presente sul pannello e si apre, scegli **Riprova**. In caso contrario, [chiedi aiuto](/it/manage/troubleshooting/#the-install-may-have-changed-the-panel) prima di riprovare.

<a id="installer-failure-update"></a>

## Errore del programma di installazione: aggiornamento

Home Assistant non è riuscito a confermare il completamento dell’aggiornamento. L’app potrebbe essere già aggiornata, mentre il motore del browser (WebView) potrebbe non esserlo. Finché hai dubbi, non disinstallare l’app e non ripristinare il pannello.

1. Se la riparazione offre l’opzione **Consenti aggiornamenti**, usala per autorizzare Home Assistant sul pannello.
2. Leggi il [rapporto di supporto](/it/home-assistant/support-report/#copy-the-report-instead) e risolvi il problema di connessione o installazione indicato.
3. Scegli **Riprova**. Se resta da aggiornare solo il motore del browser e la versione dell’app è confermata, l’app non viene reinstallata.

Se non è possibile aggiornare il motore del browser, consulta la [guida a WebView](/it/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Errore del programma di installazione: nuovo tentativo sospeso

Un controllo di sicurezza o un errore imprevisto ha sospeso il nuovo tentativo. Finché non sai con certezza cosa è installato, non reinstallare né disinstallare l’app e non ripristinare il pannello.

Risolvi il problema indicato nel [rapporto di supporto](/it/home-assistant/support-report/#copy-the-report-instead). Verifica che il pannello e la versione siano ancora quelli desiderati, poi scegli **Riprova**.

<a id="panel-address-unreachable"></a>

## Indirizzo del pannello non raggiungibile

Home Assistant può ancora controllare il pannello, ma l’indirizzo salvato per il pannello non risponde più. Ricollega il pannello alla rete oppure [aggiungi di nuovo lo stesso pannello](/it/install/installing-ha-paneld/) al suo indirizzo attuale. Non approvare un pannello diverso a quell’indirizzo.

<a id="panel-address-unverified"></a>

## Indirizzo del pannello non verificato

Home Assistant può ancora controllare il pannello, ma non è riuscito a verificarne l’indirizzo. Ricollega il pannello alla rete oppure [aggiungi di nuovo lo stesso pannello](/it/install/installing-ha-paneld/) al suo indirizzo attuale. Non approvare un pannello diverso a quell’indirizzo.

<a id="panel-identity-mismatch"></a>

## Identità del pannello non corrispondente

All’indirizzo di questo pannello potrebbe rispondere un altro pannello o un’altra installazione, quindi lo stato e i comandi del pannello vengono rifiutati.

Controlla il pannello e il suo indirizzo. Se il pannello ha cambiato indirizzo, aggiungilo di nuovo all’indirizzo attuale. Non approvare mai un’identità diversa solo perché usa il vecchio indirizzo.

<a id="panel-link-shared"></a>

## Collegamento condiviso tra pannelli

Panel Assistant non riesce a determinare a quale voce esistente corrisponda un pannello reinstallato. Conserva le voci dei pannelli che usi ancora. Rimuovi solo le voci inutilizzate oppure aggiungi separatamente il pannello reinstallato.

<a id="panel-identity-confirmation"></a>

## Conferma dell’identità dei pannelli

Panel Assistant non è riuscito ad associare i pannelli con nuove identità alle rispettive configurazioni esistenti. Controlla il nome e l’indirizzo di ogni pannello nell’elenco. Seleziona **Invia** solo se ogni pannello elencato corrisponde alla propria configurazione esistente.

<a id="installer-failure-adb-authorization"></a>

## Errore del programma di installazione: autorizzazione ADB

1. Nella riparazione, scegli **Consenti aggiornamenti** e seleziona **Invia**.
2. Sul pannello indicato, seleziona **Consenti sempre da questo computer** e tocca **Consenti**.
3. Torna alla riparazione e scegli **Riprova**.

<a id="adb-update-authorization"></a>

## Autorizzazione agli aggiornamenti tramite ADB

Home Assistant non può aggiornare questo pannello finché il pannello non lo autorizza. Apri la riparazione e seleziona **Invia**. Sul pannello indicato, seleziona **Consenti sempre da questo computer** e tocca **Consenti**.

<a id="home-assistant-certificate"></a>

## Certificato di Home Assistant

Il pannello ha effettuato l’accesso, ma non riesce a verificare il certificato all’indirizzo di Home Assistant configurato sul pannello. Il ripristino del certificato richiede Panel Assistant 1.1 e un’app per il pannello che supporti questa funzione.

1. Se la riparazione indica che il ripristino è in corso, dai al pannello il tempo di riconnettersi.
2. Altrimenti, verifica che l’indirizzo configurato sul pannello punti alla tua istanza di Home Assistant.
3. Verifica che il certificato sia in corso di validità e copra quell’indirizzo.
4. Se il certificato viene presentato da un proxy inverso, configura il proxy con un certificato che il pannello considera già attendibile. Puoi anche usare un indirizzo di Home Assistant con un certificato attendibile.

Dopo cinque minuti senza connessione, alcuni pannelli possono riattivare l’accesso ADB gestito tramite rete per ripristinare il certificato. Lo disattivano di nuovo quando si riconnettono.

<a id="local-https-for-new-panels"></a>

### HTTPS locale per i nuovi pannelli

Se Home Assistant usa HTTP senza crittografia, puoi aggiungere un indirizzo HTTPS separato per i nuovi pannelli. Questa funzione richiede Panel Assistant 1.1.0-rc2 o successivo e un’app per il pannello che la supporti.

1. In Home Assistant, apri **Impostazioni → Dispositivi e servizi → Panel Assistant** e scegli **Configura** su un pannello qualsiasi.
2. Scegli **HTTPS locale**, attiva **Abilita HTTPS locale per i nuovi pannelli** e seleziona **Invia**.

Il nuovo indirizzo usa la porta TCP 8124 dell’indirizzo IP privato rilevato per Home Assistant. La porta HTTP attuale, i client esistenti e i pannelli configurati restano invariati.

Completa l’accesso su un nuovo pannello per consentirgli di usare l’indirizzo e il certificato.

<a id="panel-storage-low"></a>

## Poco spazio sul pannello

Il pannello funziona ancora, ma potrebbe non esserci spazio per il prossimo aggiornamento dell’app.

1. Riavvia il pannello e sbloccalo se richiesto.
2. Se la Riparazione è ancora presente dopo dieci minuti, rimuovi le app che non usi dalle impostazioni Android del pannello.

Conserva Panel Assistant e i suoi dati sul pannello. Cancellare i dati dell’app elimina le impostazioni e l’associazione.

<a id="another-home-assistant"></a>

## Un’altra istanza di Home Assistant

Questo pannello è configurato per un’altra istanza di Home Assistant. Aggiungerlo qui non modifica il server o l’account salvati sul pannello.

Se il pannello deve restare sull’altro server, lascia invariate le sue impostazioni e ignora questa riparazione. Per collegarlo invece a questo server:

1. Sullo schermo del pannello, apri **Configura**, poi **Connessione a Home Assistant**.
2. Inserisci l’indirizzo di questa istanza di Home Assistant e salva.
3. Riconnettiti e accedi con l’account che vuoi far usare al pannello.

<a id="entity-filter-not-converged"></a>

## Filtro delle entità non sincronizzato

Da almeno 30 minuti il pannello continua a non accettare lo stesso aggiornamento del filtro delle entità. La plancia del pannello continua a usare il precedente insieme di entità. Questa riparazione è disponibile dalla versione 1.1 di Panel Assistant.

Se nella plancia manca qualcosa o qualche elemento non è aggiornato, riavvia il pannello. Sbloccalo se richiesto. La riparazione scompare quando il pannello accetta l’aggiornamento.

<a id="entity-filter-analysis-unavailable"></a>

## Analisi del filtro delle entità non disponibile

Panel Assistant non è riuscito a leggere o analizzare una plancia. Verifica che la plancia si apra in Home Assistant. Se lo stato persiste, controlla se in **Impostazioni → Sistema → Registri** sono presenti errori di Panel Assistant.

Questo stato è disponibile dalla versione 1.1 di Panel Assistant.

<a id="panel-storage-writes"></a>

## Scritture sulla memoria del pannello

Il pannello funziona ancora. Ultimamente ha scritto così tanti dati sulla memoria che questa potrebbe usurarsi prematuramente. La riparazione mostra la quantità di dati scritti al giorno e il limite per questo pannello.

1. Installa tutti gli aggiornamenti dell’app che Home Assistant propone per questo pannello. Le versioni più recenti dell’app scrivono meno dati.
2. Nelle impostazioni Android del pannello, rimuovi le app che non usi. Mantieni Panel Assistant e i relativi dati sul pannello.
3. Se dopo una settimana la riparazione è ancora presente, aprila, scegli **Chiedi allo sviluppatore**, lascia selezionata l’opzione **Automatico** e seleziona **Invia**.

Un solo giorno di attività intensa, ad esempio per un aggiornamento dell’app, di solito non fa comparire questa riparazione. La riparazione compare solo se la media è elevata su un periodo da tre a sette giorni e scompare automaticamente quando la media scende. Potrebbero volerci diversi giorni.

Per verificare prima se una modifica ha migliorato la situazione, controlla **Scritto nella memoria al giorno** nella pagina del dispositivo del pannello. Il valore si riferisce alle ultime 24 ore.

Questa riparazione è disponibile dalla versione 1.1 di Panel Assistant.

<a id="home-screen-kept"></a>

## Schermata Home mantenuta

Su questo pannello Android mantiene il proprio launcher come schermata Home. Panel Assistant continua a funzionare e la configurazione è completata. Seleziona **Ignora**.

<a id="root-access-lost"></a>

## Accesso root perso

Riavvia il pannello per ripristinare l’accesso root. Se il pannello non ha un blocco schermo, Home Assistant può riavviarlo dalla riparazione. Altrimenti riavvialo manualmente e sbloccalo.
