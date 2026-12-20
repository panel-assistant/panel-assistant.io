---
title: Capire un rapporto di assistenza
description: Leggi un errore di installazione o aggiornamento di Panel Assistant e condividi il rapporto quando chiedi aiuto.
sourceCommit: 9d098839121f176fd5c9e1c6a182c752fd4cfba5
---

Quando un'installazione di rete o un aggiornamento dell'app del pannello non riesce, apri la relativa voce in **Impostazioni → Sistema → Riparazioni** in Home Assistant e scegli **Rapporto di assistenza**. Il rapporto conserva i nomi e i valori esatti dei campi in un blocco di testo copiabile. Inizia con `panel_assistant.version` e `panel_assistant.build`, seguiti da `home_assistant.version` e dal Repair ID in `repair.issue_id`. Gli eventi salvati appaiono sotto `events[N]`, dove `N` parte da 0.

A partire da Panel Assistant 1.0.7, il rapporto compare in un campo di testo. Fai clic nel campo, scegli «Seleziona tutto» e poi «Copia». La copia mostra nel dettaglio l’evento più recente e riassume gli eventi precedenti riportandone data e ora, tipo e motivo, quando disponibili. Un riepilogo può includere anche la versione di destinazione e l’ultima riga dell’eccezione se è diversa da quella dell’evento più recente. I valori in comune possono comparire una sola volta sotto `events[*]`. `events.count` indica il numero di eventi. Se la copia è ancora troppo lunga per una sola segnalazione su GitHub, può omettere le righe di registro del pannello più vecchie dell’evento più recente e, se necessario, tagliare l’inizio della relativa traccia. Una riga `note:` indica quanto testo è stato rimosso in questo modo.

## Invia il rapporto allo sviluppatore

La stessa riparazione offre anche l’opzione **Invia allo sviluppatore**. L’opzione invia il rapporto completo, con tutti gli eventi e tutti i relativi campi, allo sviluppatore di Panel Assistant tramite un canale privato in cui solo lo sviluppatore può leggerlo. Poi mostra un riferimento come `PA-482913`. In una [nuova segnalazione](https://panel-assistant.io/go/report-issue) o su Discord, condividi solo quel riferimento e descrivi cosa stavi facendo e cosa è successo sul pannello. L’invio è facoltativo. Il riferimento è utile una volta che lo comunichi allo sviluppatore.

A partire da Panel Assistant 1.0.7, alcune riparazioni offrono l’opzione **Invia allo sviluppatore** anche per errori diversi da quelli di installazione o aggiornamento. Se la riparazione non offre un’opzione di invio o se nessuna riparazione descrive il problema, apri Panel Assistant in **Impostazioni → Dispositivi e servizi** in Home Assistant. Scegli **Configura** nella voce del pannello, poi **Invia un rapporto su questo pannello**. Quando confermi l’invio, Panel Assistant include la diagnostica e le righe recenti del registro del pannello se riesce a raccoglierle.

Con Panel Assistant 1.0.7 puoi inviare un rapporto anche dalla pagina di stato del pannello. Scegli **Visita** nella pagina del dispositivo del pannello in Home Assistant. Nella scheda **Funzionalità**, premi **Invia allo sviluppatore** e poi **Invia**. Se il pannello può passare il rapporto a Panel Assistant, l’integrazione lo invia e il pannello non ha bisogno di un proprio accesso a Internet. Altrimenti il pannello prova a inviare il rapporto direttamente e deve avere accesso a Internet. Se l’invio non riesce, scarica la diagnostica dalla stessa scheda e allegala a una segnalazione.

In Panel Assistant 1.1, se selezioni **Invia** in una Riparazione e la pagina rimane aperta con un errore, nella stessa pagina puoi scegliere **Riprova**, **Invia allo sviluppatore** o **Rapporto di assistenza**.

Per un'[installazione USB](/it/install/install-over-usb/) non riuscita, apri invece i dettagli di supporto del programma di installazione.

Leggi il rapporto copiato prima di incollarlo in un luogo pubblico. Può contenere l'indirizzo di un pannello, identificatori dei dispositivi, dettagli sulla versione rilasciata e una traccia dell'eccezione. Rimuovi tutto ciò che non vuoi pubblicare in una segnalazione pubblica. Se puoi, mantieni il motivo dell'errore e i dettagli correlati: aiutano a spiegare cosa è successo.

Se preferisci non inviare il rapporto, [apri una segnalazione per l'integrazione Home Assistant](https://panel-assistant.io/go/report-issue) e incolla il rapporto copiato nel testo della segnalazione. Aggiungi cosa stavi facendo, cosa ti aspettavi e cosa è successo sul pannello. Se il pannello è raggiungibile, il [download della diagnostica](/it/manage/troubleshooting/) può fornire ulteriore contesto.

## Come leggere i campi

- `events[N]` elenca gli eventi salvati in ordine, a partire da `events[0]`. Un evento successivo può descrivere un nuovo tentativo tenuto in sospeso anziché l'errore originale.
- `kind` indica se l'evento proviene da un tentativo di tipo `install`, `update` o `retry_hold`. `at`, se presente, è l'ora registrata.
- `panel` è il nome visualizzato o l'indirizzo del pannello; `address` è la destinazione di rete usata da Home Assistant. `entry_id` identifica la voce dell'integrazione Home Assistant. `job_id` identifica un tentativo di installazione.
- `reason` è il risultato salvato o il messaggio di errore. Per un'installazione, `receipt.result_code` indica l'esito generale e `receipt.failure_stage` specifica quale passaggio era in corso al momento dell'errore. Un `receipt.result_subcode`, se presente, rende la diagnosi più precisa; il suo valore può cambiare tra una versione rilasciata e l'altra.
- `target_version` e `artifact.*` descrivono la versione rilasciata scelta per un aggiornamento. `receipt.*` contiene la ricevuta di installazione, inclusi i dettagli sulla destinazione e sui passaggi. `exception` è una traccia tecnica; le sue ultime righe spesso indicano l'errore immediato.

Un risultato di installazione `authorization_failed` significa che Home Assistant non ha potuto ottenere il permesso di operare sul pannello. `preflight_rejected` significa che il pannello non ha superato i controlli prima dell'installazione. `artifact_rejected` significa che il file dell'app selezionato non è stato accettato. `transport_failed` significa che la comunicazione con il pannello non è riuscita. `install_failed` e `launch_failed` indicano i passaggi di installazione e di avvio dell'app. `health_check_failed` significa che l'app non ha superato il controllo dopo l'installazione. `ambiguous_mutation` o `verification_required` significa che Home Assistant non ha potuto accertare lo stato del pannello; controlla il pannello prima di un altro tentativo. Un aggiornamento o un nuovo tentativo può invece mostrare un messaggio di errore descrittivo in `reason`.

## Chiedere a un assistente IA di aiutarti a leggerlo

Copia questa istruzione, poi incolla subito dopo il rapporto che hai controllato. Un assistente può spiegare le prove e suggerire verifiche, ma non può conoscere lo stato attuale del pannello dal solo rapporto.

```text
I need help understanding a Panel Assistant support report from Home Assistant Repairs. Panel Assistant is a Home Assistant integration that installs or updates an app on an Android wall panel. The report is a text block with exact dotted field names and values. It starts with panel_assistant.version and panel_assistant.build, followed by home_assistant.version and the Repair ID in repair.issue_id. Saved install, update, or retry-hold events appear under events[N], starting at events[0]. In a compact copy, events.count gives the number of events and the newest event is shown in detail. Earlier events are summarized and may include the target version and a final exception line that differs from the newest event's. Shared values can appear once under events[*]. If the compact copy was too long, the newest event's log or traceback may be shortened.

Explain in plain language what happened, in time order. Identify the failure reason, the installation step if receipt.failure_stage is present, and the strongest evidence in the report. Treat receipt.result_subcode as diagnostic detail, not as a guaranteed public error code. Distinguish observed facts from guesses. Suggest safe checks I can make in Home Assistant or on the panel. If the panel's installed state is uncertain, do not suggest reinstalling, clearing data, or retrying until that state is checked. Tell me what information is missing and what to include in a GitHub issue. Do not repeat private addresses or identifiers in your answer.

Support report:
```
