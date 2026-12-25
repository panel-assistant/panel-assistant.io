---
title: Architettura dei profili dei dispositivi
description: Come l'app del pannello sceglie un profilo, cosa può e non può fare un profilo e cosa succede se non funziona.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Per scrivere, testare o modificare un profilo, segui la guida [Profili dei pannelli a runtime](/it/reference/profiles/).

Un profilo è un file YAML che contiene informazioni su un tipo di pannello. Il pannello usa un solo profilo alla volta. L'app lo sceglie in quest'ordine:

1. La revisione esatta del profilo scelta per il pannello. Si tratta di un profilo fissato.
2. Il profilo incluso nell'app che corrisponde meglio al pannello.
3. Il file `generic.yaml` incluso nell'app, se non ci sono corrispondenze o se i profili migliori sono esattamente a pari merito.
4. Una modalità di emergenza senza funzionalità hardware, se `generic.yaml` manca o non è valido. Puoi comunque gestire il pannello in locale.

Se il pannello usa il profilo sbagliato o un nuovo profilo funziona male, scegline un altro:

- **Panel Assistant 1.1 con l'app del pannello 1.1:** in Home Assistant, apri **Tutti i pannelli** → **Profili**. Cerca il pannello in **I tuoi pannelli**, poi scegli **Automatico** o [un altro profilo](/it/reference/profiles/#panel-assistant-11).
- **App del pannello 1.0:** apri la [pagina **Profilo**](/it/reference/profiles/#panel-app-10) del pannello, scegli un altro profilo e seleziona **Attiva**. **Ripristina** riattiva il profilo funzionante precedente.

<a id="before-you-save-or-activate"></a>

## Prima di salvare o attivare

In Panel Assistant 1.1, **Verifica** mostra i problemi di convalida e le differenze rispetto al profilo attivo del pannello selezionato. Non segnala le impostazioni rischiose elencate di seguito. Cercale nel file YAML prima di salvare, perché il salvataggio può aggiornare i pannelli che seguono il profilo:

- percorsi controllati da root;
- scritture sui relè o su GPIO;
- letture di eventi evdev e accessi esclusivi ai dispositivi evdev;
- intent consigliati per disabilitare i pacchetti;
- metadati degli artefatti WebView legacy;
- un profilo locale che riutilizza l'ID di un profilo incluso nell'app.

L'anteprima nella pagina **Profilo** della versione 1.0 segnala invece questi rischi.

<a id="profile-versus-driver"></a>

## Profilo e driver

- **Profilo**: contiene l'identità del pannello, le regole di corrispondenza, le strategie con nome, le funzionalità possibili, le impostazioni dei driver e [altri campi](/it/reference/profiles/format/).
- **Driver**: codice integrato nell'app che verifica o aziona un singolo meccanismo hardware.

Un profilo può selezionare solo i driver già presenti nell'app in esecuzione. Non può contenere codice, script, espressioni, modifiche condizionali, comandi shell, comandi dell'helper, librerie native, payload ioctl o un nuovo protocollo. Per usare un nuovo meccanismo, occorre prima integrarlo in una versione dell'app e pubblicarla.

Nella pagina **Profilo** della versione 1.0, **Convalida YAML** segnala i driver assenti dall'app. Nell'editor della versione 1.1, il pannello selezionato convalida il file YAML.

I link ai prodotti e alle risorse di riferimento usano HTTPS e servono solo alla visualizzazione. L'app non ne recupera mai il contenuto.

<a id="activation"></a>

## Attivazione

Quando cambi profilo, il servizio dell'app si riavvia. Nella pagina **Profilo** della versione 1.0:

1. L'app convalida il file YAML senza apportare modifiche al pannello in funzione.
2. Mostra l'hash della revisione candidata, la compatibilità, l'esito della verifica di corrispondenza, i rischi e le differenze rispetto alla revisione attiva.
3. Il salvataggio o l'importazione archivia una revisione inattiva che non può essere modificata.
4. Quando attivi quella specifica revisione, l'app registra la tua scelta e riavvia il servizio.
5. L'app segna l'attivazione come riuscita solo quando l'avvio raggiunge il punto di verifica richiesto.
6. Se il profilo non si carica o l'avvio fallisce, l'app seleziona l'ultima revisione funzionante nota e si riavvia.

### Panel Assistant 1.1

Con l'app del pannello 1.1, Home Assistant ospita la libreria dei profili:

- **Salva profilo** archivia una revisione nella libreria e può aggiornare i pannelli a cui è assegnato il profilo.
- Il profilo impostato per un singolo pannello prevale su quello predefinito per il suo tipo.
- Il pannello convalida comunque il profilo e si riavvia per attivarlo.
- **Ripristino** è separato dalla libreria. Un'assegnazione o un'impostazione predefinita centrale può prevalere su un'azione di ripristino o impedirla.

<a id="sources"></a>

## Origini

I [profili inclusi nell'app](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) sono distribuiti nell'APK e non si possono modificare né eliminare. Modificandone uno si crea una copia locale.

Il pannello archivia ogni revisione importata in base all'ID del profilo e all'hash SHA-256 in minuscolo del contenuto YAML esatto. L'importazione sul pannello salva solo il contenuto YAML esatto mostrato nell'anteprima.

<a id="matching"></a>

## Corrispondenza

Per verificare la corrispondenza, l'app legge il modello e il dispositivo della build di Android, la versione del prodotto del fornitore e l'ID di visualizzazione della build. `ro.build.display.id` corrisponde a `build_display` nel file YAML. L'app del pannello 1.1 usa anche altri dati, come la scheda, l'hardware e il marchio OEM. Consulta l'[elenco completo](/it/reference/profiles/format/#match).

Diverse schede riportano `px30_evb`, quindi la versione 1.1 controlla anche i pacchetti installati, alcuni file di sistema, le dimensioni e la densità dello schermo. La verifica della corrispondenza non scrive sull'hardware né esegue comandi privilegiati.

Le corrispondenze esatte del prodotto hanno la precedenza sui profili di ripiego inclusi nell'app per piattaforme come `px30`, `rk3326`, `rk3566` e `rk3576`. L'app confronta prima la priorità più alta tra i gruppi corrispondenti, poi la priorità del profilo.

Devi attivare o assegnare i profili locali e della comunità. Il pannello rifiuta i profili di cui non soddisfa le regole di corrispondenza. Nella versione 1.1 può accettare un profilo incluso nell'app per un altro modello, quindi controlla prima il modello. Se hai fissato una revisione, il pannello la mantiene anche quando ne importi una più recente.

Le strategie con nome integrate nell'app possono usare questi dati per impostare alcuni valori, come l'etichetta del modello o la densità.

<a id="live-checks"></a>

## Verifiche a runtime

Quando Android offre un metodo di verifica affidabile, il driver conferma che l'hardware sia presente e raggiungibile.

- **Generic è prudente.** Può usare, per esempio, i sensori Android standard e i governor della CPU disponibili. Esclude i relè, i pulsanti evdev, le radio del fornitore, i chip per la climatizzazione e gli artefatti di aggiornamento.
- **Generic può usare root.** Se il pannello mette a disposizione il normale comando `su` di Android, Generic prova a usarlo per operazioni come acquisire schermate e regolare la velocità della CPU.
- **Un profilo non concede l'accesso root.** Un driver che richiede root non è disponibile se le verifiche a runtime di `su` o dell'helper falliscono.
- **Le funzionalità mancanti vengono segnalate.** L'interfaccia e la diagnostica mostrano cosa funziona e quando manca l'accesso.

Alcuni dati non si possono rilevare e devono quindi essere specificati nel profilo:

- modello del SoC e tipo di core della CPU;
- un nodo separato per la retroilluminazione dei pulsanti;
- mappatura dei pulsanti evdev;
- comportamento dei sensori specifico del firmware;
- densità fisica dello schermo in PPI;
- ID di un artefatto di aggiornamento noto e funzionante. L'URL, la versione e l'hash del firmatario sono integrati nell'app.

Un profilo può anche contenere dati di calibrazione della prossimità ottenuti da misurazioni. Prima di usarli, l'app verifica il sensore a runtime.

<a id="generic-passive-draft"></a>

## Generazione passiva di una bozza da Generic

Nella pagina **Profilo** di un pannello con l'app 1.0 che usa Generic, **Genera bozza del dispositivo** crea un profilo di partenza. Non scrive sull'hardware né lo esamina attivamente. Non modifica le impostazioni, non esegue `su` e non chiama l'helper.

I valori sconosciuti sono contrassegnati. Consulta [Partire da Generic](/it/reference/profiles/#starting-from-generic).

L'editor di Panel Assistant 1.1 non ha questo pulsante. Parti dall'[esempio minimo della comunità](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Schema e compatibilità

- Lo schema 2 è l'unico formato accettato. Le revisioni con schema 1 già archiviate possono essere identificate, esportate ed eliminate, ma non possono essere attivate né usate per il ripristino.
- I campi sconosciuti causano un errore di convalida. Gli ID dei driver e delle ricette richiesti devono esistere nell'app in esecuzione.
- Dopo un aggiornamento, l'app convalida di nuovo i profili installati. Una revisione locale incompatibile non può sostituire un profilo attivo funzionante.

Per l'accesso root, l'helper e l'accesso alla rete, consulta le [misure di sicurezza](/it/reference/security/).
