---
title: 'Chiedi allo sviluppatore'
description: 'Contatta lo sviluppatore per un problema o un’idea e scopri cosa contiene il rapporto.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

Dalla versione 1.1.0-rc2, **Chiedi allo sviluppatore** consente di inviare una segnalazione, un’idea o un ringraziamento direttamente a chi sviluppa Panel Assistant. Trovi questa opzione nella barra laterale di Panel Assistant, in Riparazioni, nel menu **Configura** di un pannello e nella pagina del pannello stesso.

<a id="ask-from-the-sidebar"></a>

## Contatta lo sviluppatore dalla barra laterale

1. Apri **Panel Assistant** nella barra laterale di Home Assistant e scegli il pannello a cui si riferisce la richiesta. Per qualsiasi altro argomento, resta su **Tutti i pannelli**.
2. Seleziona **Chiedi allo sviluppatore**. Sul telefono, trovi questa opzione nel menu **⋮**.
3. Scrivi il messaggio, lascia selezionata l’opzione **Automatico** e seleziona **Invia**.
4. Prendi nota del codice di riferimento, ad esempio `PA-482913`. Se vuoi una risposta, indicalo su [GitHub](https://panel-assistant.io/go/report-issue) o [Discord](https://panel-assistant.io/go/discord). Le richieste sono anonime, quindi lo sviluppatore usa il codice di riferimento per trovare la tua.

Solo la barra laterale dispone di un campo per il messaggio. Devi essere un amministratore di Home Assistant. Gli altri utenti vedono invece un link a GitHub.

<a id="what-is-in-the-report"></a>

## Cosa contiene il rapporto

| Da dove hai inviato la richiesta | Cosa contiene il rapporto                                                                                               |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Un pannello che si apre          | La diagnostica del pannello: hardware, versioni del software, stato attuale e ultime righe del registro, se disponibili |
| Un pannello che non si apre      | Le ultime informazioni sulla connessione del pannello disponibili in Home Assistant                                     |
| **Tutti i pannelli**             | Le versioni di Panel Assistant e Home Assistant                                                                         |
| Una riparazione                  | Il resoconto completo dell’errore, inclusi tutti gli eventi salvati                                                     |

<a id="ask-about-a-failed-installation-or-update"></a>

## Chiedi informazioni su un’installazione o un aggiornamento non riusciti

1. In Home Assistant, apri **Impostazioni → Sistema → Riparazioni** e seleziona la voce relativa all’operazione non riuscita.
2. Scegli **Chiedi allo sviluppatore**, lascia selezionata l’opzione **Automatico** e seleziona **Invia**. Nelle versioni precedenti alla 1.1.0-rc2, scegli invece **Invia allo sviluppatore**. Se usi una versione precedente alla 1.0.7, [copia il rapporto](#copy-the-report-instead).
3. Riporta il riferimento in una [nuova segnalazione](https://panel-assistant.io/go/report-issue) o su [Discord](https://panel-assistant.io/go/discord). Descrivi cosa stavi facendo e cosa è successo sul pannello.

Se l’[installazione tramite USB](/it/install/install-over-usb/) non è riuscita, apri invece i dettagli di assistenza nel programma di installazione.

<a id="ask-from-configure-or-the-panels-page"></a>

## Chiedi aiuto da Configura o dalla pagina del pannello

In Home Assistant, apri **Impostazioni → Dispositivi e servizi**, seleziona Panel Assistant, scegli **Configura** nella voce del pannello, quindi **Chiedi allo sviluppatore**. Nelle versioni precedenti alla 1.1.0-rc2, scegli invece **Invia un rapporto su questo pannello**.

Nella pagina del pannello, **Chiedi allo sviluppatore** si trova nella scheda **Funzionalità**. Nelle versioni precedenti alla 1.1.0-rc2, premi **Invia allo sviluppatore**, quindi **Invia**. Se l’invio non riesce, seleziona **Manuale** per copiare i dati diagnostici del pannello in una segnalazione.

<a id="copy-the-report-instead"></a>

## In alternativa, copia il rapporto

1. Scegli **Chiedi allo sviluppatore**, seleziona **Manuale**, quindi **Invia**. Nelle versioni precedenti alla 1.1.0-rc2, apri invece la riparazione e scegli **Rapporto di assistenza**.
2. Copia il testo. A partire da Panel Assistant 1.0.7, fai clic nella casella di testo, scegli Seleziona tutto, quindi Copia.
3. [Apri una segnalazione](https://panel-assistant.io/go/report-issue) e incolla il rapporto. Descrivi anche cosa stavi facendo e cosa è successo.

<a id="how-to-read-the-fields"></a>

## Come leggere i campi

| Campo                                                                        | Significato                                                                                                                     |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Versioni del software                                                                                                           |
| `repair.issue_id`                                                            | ID della riparazione                                                                                                            |
| `events[N]`                                                                  | Eventi salvati in ordine cronologico. Un evento successivo potrebbe indicare un nuovo tentativo sospeso anziché il primo errore |
| `events[*]`                                                                  | Valori comuni a più eventi                                                                                                      |
| `events.count`                                                               | Numero di eventi                                                                                                                |
| `kind`                                                                       | `install`, `update` o `retry_hold`                                                                                              |
| `at`                                                                         | Orario registrato, se presente                                                                                                  |
| `panel`                                                                      | Nome o indirizzo del pannello                                                                                                   |
| `address`                                                                    | Indirizzo usato da Home Assistant per il pannello                                                                               |
| `entry_id`                                                                   | Voce dell’integrazione                                                                                                          |
| `job_id`                                                                     | Tentativo di installazione                                                                                                      |
| `reason`                                                                     | Risultato o messaggio di errore salvato                                                                                         |
| `target_version`, `artifact.*`                                               | Versione selezionata per un aggiornamento                                                                                       |
| `receipt.*`                                                                  | Destinazione dell’installazione e dettagli delle fasi                                                                           |
| `receipt.result_code`                                                        | Esito generale                                                                                                                  |
| `receipt.failure_stage`                                                      | Fase in corso al momento dell’errore                                                                                            |
| `receipt.result_subcode`                                                     | Diagnosi più precisa. I valori possono cambiare da una versione all’altra                                                       |
| `exception`                                                                  | Dettagli tecnici dell’errore. Le ultime righe spesso indicano l’errore che si è appena verificato                               |
| `note:`                                                                      | Quantità di testo rimossa per rientrare nei limiti di una singola segnalazione su GitHub                                        |

<a id="installation-results"></a>

### Risultati dell’installazione

Cerca il valore di `receipt.result_code` qui sotto. Per un aggiornamento o un nuovo tentativo potrebbe invece comparire un messaggio in `reason`.

| Risultato                                     | Significato                                                            |
| --------------------------------------------- | ---------------------------------------------------------------------- |
| `authorization_failed`                        | Home Assistant non ha ottenuto l’autorizzazione a operare sul pannello |
| `preflight_rejected`                          | Controlli preliminari all’installazione non riusciti                   |
| `artifact_rejected`                           | File dell’app non accettato                                            |
| `transport_failed`                            | Comunicazione con il pannello non riuscita                             |
| `install_failed`                              | Fase di installazione non riuscita                                     |
| `launch_failed`                               | Fase di avvio dell’app non riuscita                                    |
| `health_check_failed`                         | Controllo successivo all’installazione non riuscito                    |
| `ambiguous_mutation`, `verification_required` | Home Assistant non ha potuto confermare lo stato del pannello          |

Dopo `ambiguous_mutation` o `verification_required`, [controlla il pannello](/it/manage/troubleshooting/#the-install-may-have-changed-the-panel) prima di riprovare. Per gli altri risultati, la sezione [Riparazioni](/it/home-assistant/repairs/#installer-failure) indica cosa correggere e quando riprovare.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Chiedi a un assistente IA di aiutarti a interpretare il rapporto

Copia questo prompt, poi incolla di seguito il rapporto dopo averlo controllato. Il rapporto non mostra lo stato attuale del pannello.

```text
Ho bisogno di aiuto per capire un rapporto di assistenza di Panel Assistant proveniente dalla sezione Riparazioni di Home Assistant. Panel Assistant è un’integrazione di Home Assistant che installa o aggiorna un’app su un pannello Android a parete. Il rapporto è un blocco di testo che riporta i nomi esatti dei campi in notazione puntata e i relativi valori. Gli eventi salvati relativi all’installazione, all’aggiornamento o alla sospensione di un nuovo tentativo compaiono in events[N], a partire da events[0]. Nella versione compatta del rapporto, solo l’evento più recente è riportato in dettaglio, gli eventi precedenti sono riassunti e i valori comuni possono comparire una sola volta in events[*]. Il log o il traceback dell’evento più recente potrebbe essere abbreviato.

Spiega in parole semplici cosa è successo, in ordine cronologico. Individua la causa dell’errore, la fase di installazione se è presente receipt.failure_stage e gli elementi più probanti del rapporto. Considera receipt.result_subcode un dettaglio diagnostico, senza dare per scontato che sia un codice di errore pubblico. Distingui i fatti osservati dalle ipotesi. Suggerisci controlli che posso eseguire in sicurezza in Home Assistant o sul pannello. Se lo stato dell’installazione sul pannello è incerto, non suggerire di reinstallare, cancellare i dati o riprovare finché tale stato non è stato verificato. Indicami quali informazioni mancano e cosa includere in una segnalazione su GitHub. Non ripetere indirizzi o identificativi privati nella risposta.

Rapporto di assistenza:
```
