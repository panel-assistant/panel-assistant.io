---
title: Profili dei pannelli della comunità
description: Profili forniti dalla comunità per pannelli non inclusi nell'app, come importarli in sicurezza e come abilitare una fotocamera non dichiarata dal profilo.
sidebar:
  label: Panoramica
  order: 0
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Questo è un catalogo di profili forniti dalla comunità che non sono inclusi in ha-paneld. Elencare qui un profilo non significa affermare che ha-paneld funzioni sull'hardware commerciale indicato così come viene venduto. Ogni profilo può descrivere uno specifico flashing, una modifica del firmware o una singola installazione segnalata anziché il software originale del produttore.

I profili della comunità non rientrano nella selezione automatica dei profili inclusi nell’app del pannello. Scarica il singolo file YAML ed esaminane la fonte, il firmware testato e i limiti. Segui i passaggi per la tua versione.

Prima di salvare, esigi che la verifica o l’anteprima mostri che ogni predicato in un gruppo completo di corrispondenza concordi con i dati immutabili del dispositivo. Un nome corrispondente da solo non basta. L’attivazione nativa verifica rigorosamente quell'identità e rifiuta acquisizioni non sicure del touchscreen, ma non controlla preventivamente ogni percorso privilegiato dal vivo. Dopo il riavvio controllato, i driver in esecuzione specifici delle funzionalità verificano le proprie interfacce e autorizzazioni quando vengono inizializzati o usati; le funzionalità non disponibili rimangono tali, e l'esito del controllo all'avvio determina se il candidato rimane attivo o viene annullato. Non considerare mai una verifica, un’importazione o un’attivazione riuscita come prova che ogni funzionalità dichiarata funzioni.

## Provare un profilo della comunità in sicurezza

**App del pannello 1.0 rilasciata**

1. Apri la pagina del dispositivo del pannello in Home Assistant, seleziona **Visita**, poi apri **Profilo**. Esporta la revisione attiva e crea un backup completo aggiornato del pannello. Se ti connetti direttamente, usa la porta HTTP indicata dal pannello (`http://<panel-ip>:8888/profiles` con la porta predefinita).
2. Scarica ed esamina lo YAML. Conferma che il firmware esatto e le modifiche presupposte descrivano il pannello davanti a te.
3. Usa **Importa** e **Convalida YAML** nella pagina **Profilo**. Non proseguire se la corrispondenza di identità è incompleta, manca un driver compilato necessario o viene segnalata una mappatura di input non sicura. La convalida non prova le autorizzazioni hardware dal vivo.
4. Usa **Salva revisione** per archiviare il contenuto come revisione locale inattiva. Il salvataggio lascia invariato il profilo in esecuzione.
5. Prova il profilo e usa **Attiva** solo mentre qualcuno può vedere e toccare il pannello, seguendo la [lista di controllo dei test dei profili](/it/reference/profiles/testing/). L'attivazione è legata all'ID del profilo, alla revisione e all'hash esatti del contenuto.
6. Dopo il riavvio, esamina i risultati dal vivo delle funzionalità e conferma la revisione attiva, i controlli attesi e le entità Home Assistant. Un percorso non disponibile deve rimanere non disponibile anziché essere considerato riuscito. Prova **Ripristina** prima di affidarti al profilo senza supervisione. Se il controllo all’avvio non riesce, il pannello può tornare automaticamente all’ultima revisione funzionante nota.

Nella procedura autonoma 1.0, **Usa selezione automatica** ripristina la selezione dei profili inclusi o il profilo Generic.

**Build di sviluppo di Panel Assistant 1.1 con app del pannello compatibile**

1. Crea un backup completo aggiornato del pannello e conserva lo YAML esatto sia della revisione attiva sia di quella candidata. In Home Assistant, apri **Tutti i pannelli** → **Profili**. Seleziona il pannello in **Verifica su**, incolla lo YAML che hai esaminato nell’editor e seleziona **Verifica**. Prima di salvare, esegui gli stessi controlli di identità, compatibilità e input.
2. Seleziona **Salva profilo** per archiviare un profilo indipendente nella libreria. Se invece modifichi un profilo condiviso, salvandolo puoi aggiornare i pannelli a cui è assegnato.
3. Con qualcuno fisicamente presente, usa il pulsante **Prova su** che riporta il nome del pannello di test. Quando l’app torna disponibile, verifica la revisione in esecuzione, le funzionalità e le entità.
4. In **Strumenti del pannello**, seleziona il pannello e apri **Ripristino**. Un’assegnazione o una regola predefinita centrale può prevalere sul ripristino o impedirne l’esecuzione. Mentre qualcuno è ancora davanti al pannello, accertati che sia disponibile una procedura di ripristino e provala prima di affidarti al profilo senza supervisione.

## Abilitare la fotocamera su un pannello il cui profilo non la dichiara

La fotocamera viene proposta su ogni pannello che ne possiede una: una fotocamera dichiarata dal profilo con `hardware.camera`, oppure una fotocamera enumerata da Android su un pannello il cui profilo non dice nulla. Una scheda con hardware fotocamera funzionante quindi di solito non necessita di alcuna voce nel profilo, e il gruppo Fotocamera appare in **Configura** senza che nessuno modifichi YAML.

Tre condizioni possono comunque lasciarla assente, e la scheda Fotocamera in **Configura** indica quale si applica anziché scomparire:

- **Il profilo la sopprime.** `hardware.camera: false` è un terzo stato intenzionale, diverso dall'omissione della chiave: indica che il dispositivo enumerato non è una fotocamera ambientale utilizzabile, ad esempio un ingresso di acquisizione HDMI. Rimuovi la riga o impostala a `true` per proporre la fotocamera.
- **Android non ha enumerato alcuna fotocamera.** Se il pannello ne possiede una, dichiara `hardware.camera: true` nel profilo. Una dichiarazione ha priorità su un'enumerazione vuota, quindi questa è la correzione anche quando il servizio fotocamera è presente ma l'enumerazione è inaffidabile.
- **L'enumerazione non ha ancora risposto.** Questo non dice nulla sull'hardware. Attendi qualche secondo e ricarica Configura; non serve modificare nulla.

Dichiarare una fotocamera non esposta dalla scheda è sicuro e non dannoso. Un controllo leggero a runtime legge l'elenco degli identificatori delle fotocamere Android per segnalare le funzionalità; una fotocamera dichiarata viene comunque proposta, e una scheda che ne è priva rifiuta l'apertura con un errore classificato `no_camera_id` la cui azione indica che il profilo è errato. Non destabilizza il pannello.

Un requisito accompagna questa opzione. L'uso della fotocamera viene negato se il pannello non può mostrare alla stanza che è aperta, e mentre lo schermo è spento ciò richiede un percorso di indicazione indipendente dallo schermo. Per acquisire con lo schermo spento, fornisci un percorso funzionante di indicazione LED. Mentre lo schermo è acceso, l'indicatore sullo schermo può soddisfare il requisito senza LED. Imposta `hardware.camera_lens_offset_px` affinché quell'indicatore sia sotto l'obiettivo anziché accanto.

Tutto il resto della fotocamera rimane invariato rispetto all'opzione: rimane spenta finché non viene abilitata, l'interruttore non è mai un valore predefinito suggerito e l'attivazione tramite l'entità fotocamera di Home Assistant chiede approvazione sullo schermo del pannello. L'impostazione Videocamera in Configura è un percorso separato di configurazione del proprietario.

## Catalogo

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (e `community-amazon-echo-show-lineageos18.yaml` su 1.1.0+ per `checkers`, `cronos`, `crown` e `rook`): bozze per LineageOS 18.1 installato dal proprietario su unità Echo Show 5 / 8 ed Echo Spot MT8163. Fire OS di fabbrica non è supportato. La bozza `cronos` 1.0 collegata usa `brightness-zero` per lo spegnimento e precede i controlli LineageOS di 1.1.0; su 1.1.0+, entrambe le bozze richiedono `ro.product.system.device` e un’identità di build LineageOS (quindi Fire OS di fabbrica non corrisponde mai), passano a `KEYCODE_SLEEP` per lo spegnimento perché la retroilluminazione della classe LED MediaTek non ha `bl_power`, e mantengono in sola lettura l’interruttore dell’otturatore per la privacy della fotocamera. Sblocco, flashing e manutenzione delle ROM non rientrano nell’ambito del progetto. Consulta le [note specifiche del profilo](/it/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): una bozza per LineageOS 15.1 (Android 8.1) installato dal proprietario sul Lenovo ThinkSmart View. La bozza `0.3.0` collegata confronta `lenovo starview` / `starfire` e seleziona la sospensione Android `KEYCODE_SLEEP` perché la luminosità a zero lascia lo schermo visibilmente acceso; la revisione `0.4.0` del profilo (per l’app del pannello 1.1.0+) aggiunge il controllo `ro.lineage.device=starfire` in modo che il firmware Lenovo di fabbrica non corrisponda mai. Indica che il tocco non risveglia il pannello mentre un pulsante del volume sì, e riporta la conferma del collaboratore che Home Assistant può ridurne la luminosità, spegnerlo completamente e risvegliarlo. Consulta le [note specifiche del profilo](/it/reference/profiles/community/lenovo-thinksmart-view/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): una bozza per Sunworld YC-SM55P da 5.5 pollici di un collaboratore, sulla scheda Portworld P76S01. Il profilo registra l'identità RK3576S supportata dal firmware e percorsi di controllo Android prudenti, ma lascia disabilitati i sensori opzionali e l'hardware della fotocamera fino ai test fisici. La sua identità di build Rockchip generica non è sicura per la selezione automatica. Vedi le [note sulle evidenze specifiche del profilo](/it/reference/profiles/community/sunworld-yc-sm55p/).

Per il formato dei profili, il confine di fiducia e i requisiti per contribuire, vedi la [guida ai profili a runtime](/it/reference/profiles/), il [riferimento del formato](/it/reference/profiles/format/), la [lista di controllo dei test](/it/reference/profiles/testing/) e la [guida alla condivisione](/it/reference/profiles/sharing/).
