---
title: Condividere e proporre profili
description: Come condividere un profilo del pannello, verificarlo prima di usarlo e proporlo per l'app del pannello.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Condividi il tuo profilo

1. Ottieni il testo YAML completo della versione che vuoi condividere:
   - Nella versione 1.0, usa **Esporta** nella pagina **Profilo**.
   - In Panel Assistant 1.1, apri il profilo in **Tutti i pannelli** → **Profili** e copia tutto il testo.
2. [Compila i metadati](#metadata-to-fill-in).
3. Scrivi un breve README o un post che indichi l'hardware e il firmware sottoposti a test.
4. Aggiungi i [risultati dei test per fasi](/it/reference/profiles/testing/) e i risultati della diagnostica passiva dopo aver oscurato i dati riservati. Vedi [cosa registrare](/it/reference/profiles/testing/#what-to-record).
5. [Rimuovi i dati privati](#privacy-and-redaction) da ogni file prima di pubblicarlo.

Non incorporare APK, librerie native, script shell, blob di firmware, credenziali o archivi diagnostici privati in un profilo. Proponi separatamente eventuali nuovi driver per ha-paneld, l'app del pannello. Un profilo può richiedere un driver una volta che questo è incluso in una versione rilasciata.

<a id="privacy-and-redaction"></a>

## Privacy e oscuramento dei dati

Rimuovi:

- nomi dei pannelli, ID dei pannelli e nomi delle stanze;
- indirizzi IP, compresi gli indirizzi IPv6 pubblici, e indirizzi MAC;
- SSID o credenziali Wi-Fi;
- nomi host, nomi utente e password MQTT;
- URL, token, stato delle entità e contenuti della plancia di Home Assistant;
- dati privati di pacchetti o applicazioni;
- numeri di serie o identificativi del produttore univoci per un singolo dispositivo, salvo che siano strettamente necessari e divulgati consapevolmente.

Conserva il modello e il dispositivo della build, la versione di Android, l'ABI, la versione del prodotto indicata dal produttore e i percorsi hardware. Di solito sono utili per la corrispondenza. Controlla il rapporto prima di pubblicarlo, anche se i dati sensibili sono già stati rimossi.

<a id="check-a-profile-before-you-use-it"></a>

## Verifica un profilo prima di usarlo

Il progetto non offre supporto per un profilo né lo approva per il solo fatto che qualcuno lo abbia pubblicato. Una firma non dimostra che il profilo sia adatto al tuo pannello. Un'etichetta di maturità come `verified` descrive i riscontri dei test, non indica che la firma sia attendibile.

1. Verifica che le [regole di corrispondenza](/it/reference/profiles/format/#match) identifichino il tuo prodotto e non solo il suo chip (SoC).
2. Controlla i [driver](/it/reference/profiles/format/#capabilities-and-compiled-drivers), i requisiti di autorizzazione, i percorsi del filesystem e dei dispositivi, le raccomandazioni sui pacchetti e gli ID degli artefatti di aggiornamento gestiti dal core.
3. Verifica l'autore, la fonte, la licenza e l'hash del file fornito da chi lo pubblica.
4. Conserva una revisione dal funzionamento accertato e assicurati che l'assegnazione gestita o il profilo predefinito consentano di tornare a quella revisione.
5. Sul pannello di destinazione, visualizza l'anteprima del profilo, convalidalo e confrontalo con la revisione attiva.
6. Salvalo e usalo come indicato di seguito, con qualcuno presente al pannello per la prima prova.

La [procedura per i profili della comunità](/it/reference/profiles/community/#trying-a-community-profile-safely) mostra come caricare il file e tornare alla revisione precedente.

**Nella versione 1.0:** nella pagina **Profilo**, salva in locale e attiva soltanto la revisione esatta che hai esaminato.

**In Panel Assistant 1.1, con l'app del pannello 1.1:**

1. Apri **Tutti i pannelli** → **Profili**, scegli il pannello di destinazione in **Verifica su**, quindi seleziona **Verifica**.
2. Per la prima prova, usa **Nuovo profilo** o **Modifica una copia**. Salvare un aggiornamento di un profilo condiviso può aggiornare automaticamente i pannelli a cui è assegnato, compresi quelli offline quando si riconnettono.
3. Seleziona **Salva profilo**, quindi assegna il profilo solo a quel pannello.

<a id="metadata-to-fill-in"></a>

## Metadati da compilare

- ID stabile del profilo e versione del contenuto del profilo;
- famiglia e modello del pannello in forma leggibile;
- autore o organizzazione responsabile della manutenzione;
- `metadata.source`: la pagina iniziale del profilo;
- `metadata.links`: pagine facoltative del prodotto, del produttore, della comunità o di riferimento;
- una licenza che consenta la ridistribuzione;
- livello di maturità, secondo la tabella seguente;
- indicazione precisa dei modelli, delle build di Android e delle versioni del firmware testati e delle varianti importanti non testate;
- limitazioni, funzionalità ridotte e note sul ripristino;
- fonti per i dati hardware che non sono ovvi o non possono essere rilevati in fase di esecuzione.

I collegamenti devono usare HTTPS. La [guida di riferimento sul formato](/it/reference/profiles/format/#metadata-and-requires) elenca i campi esatti.

| Maturità       | Quando usarla                                                                                                                                      |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `draft`        | Il file deriva principalmente da [Generic](/it/reference/profiles/#starting-from-generic) o da riscontri sul firmware o sui prodotti in commercio. |
| `experimental` | Il profilo è stato eseguito sull'hardware, ma restano da verificare comandi importanti o varianti del firmware.                                    |
| `verified`     | Il comportamento dichiarato è stato provato sull'hardware indicato, con riscontri del ritorno alla versione precedente e del ripristino.           |

Registra una supposizione come limitazione, mai come funzionalità.

<a id="propose-a-profile-for-the-panel-app"></a>

## Proponi un profilo per l'app del pannello

Un profilo incluso nella distribuzione viene fornito con ha-paneld e non può essere modificato nell'app installata. La popolarità o la validità del file non bastano. Includi tutto ciò che [condivideresti](#share-your-profile), oltre a:

- un insieme di casi di test che dia precedenza alle corrispondenze esatte rispetto a quelle generiche, con casi positivi e casi simili che non devono produrre una corrispondenza;
- test che coprano lo schema e le proprietà delle funzionalità che devono restare invarianti tra i profili;
- riscontri per ogni percorso privilegiato, ogni artefatto di aggiornamento selezionato gestito dal core e ogni dato hardware che l'app non può rilevare;
- riscontri che dimostrino che il profilo riduce le funzionalità in modo sicuro;
- convalida su ciascuna famiglia di firmware dichiarata o indicazione esplicita delle varianti o delle limitazioni dove la copertura è incompleta;
- test con una persona presente per verificare l'hardware visibile all'utente, il ritorno alla versione precedente e il comportamento che garantisce che lo schermo non resti mai vuoto;
- una pagina pubblica sull'hardware che descriva SoC/ABI, display, sensori, LED, relè, pulsanti, radio, autorizzazioni e metodo di distribuzione;
- aggiornamenti all'indice dell'hardware supportato e a entrambi gli elenchi nei modelli di segnalazione relativi all'hardware dei pannelli;
- informazioni sul download pubblico del firmware o sugli archivi che lo contengono, se la legge ne consente la ridistribuzione, senza includere blob di firmware;
- note di rilascio che indichino l'impatto sulla configurazione e gli eventuali interventi necessari per le installazioni esistenti.

Un profilo può rimanere al livello di maturità `draft` o `experimental` finché non sono disponibili riscontri sull'hardware fisico.

<a id="maintain-a-shared-profile"></a>

## Manutenzione di un profilo condiviso

- Pubblica ogni modifica con una [nuova versione del contenuto](/it/reference/profiles/format/#identity-and-versions). Non modificare mai una versione già pubblicata.
- Conserva i vecchi file e i relativi hash.
- Metti in evidenza le modifiche alle regole di corrispondenza, ai driver, alle autorizzazioni e alle impostazioni predefinite. Tieni distinte le correzioni dei soli metadati dalle modifiche al comportamento.
- Esegui i test con la versione più vecchia di ha-paneld che dichiari compatibile e ripetili dopo le modifiche allo schema del core o ai driver.
- Se interrompi la manutenzione, indicalo nei metadati della fonte e restringi l'intervallo delle versioni del firmware sottoposte a test.
