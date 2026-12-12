---
title: Condivisione e presentazione di profili come contributo
description: Come preparare, esaminare e scambiare in sicurezza un profilo del pannello creato dalla comunità e quali requisiti deve soddisfare un profilo prima di poter essere incluso nell'app del pannello.
sourceCommit: e132b3f499b292a1757d97d76675e840a7a25067
---

I profili runtime consentono di scambiare il supporto per i pannelli senza chiedere a ogni utente di compilare ha-paneld. Questo non rende ogni file scambiato un profilo ufficialmente supportato. Mantieni semplice la sperimentazione della comunità, rendendo al contempo visibili provenienza, riscontri e maturità.

## Profili della comunità e profili curati

Un **profilo della comunità** viene creato e scambiato in modo indipendente, quindi installato consapevolmente da un amministratore del pannello. Può utilizzare l'intero schema pubblico dei profili e il catalogo dei driver compilati, ma la sua presenza in una segnalazione, in un post su un forum o in un repository di terze parti non costituisce un'approvazione del progetto in termini di supporto o sicurezza.

Un **profilo incluso/curato** viene distribuito con ha-paneld. È immutabile nell'app installata e segue gli standard del progetto per rilascio, revisione, test e documentazione. Gli utenti possono esportarlo o creare un fork locale, ma le modifiche locali non alterano la sorgente inclusa.

Il passaggio da profilo della comunità a profilo incluso richiede una decisione separata sul contributo. La popolarità o uno schema valido non bastano; la corrispondenza, i dati hardware non verificabili tramite rilevamento, i percorsi privilegiati, la copertura del firmware e il degrado sicuro delle funzionalità richiedono tutti riscontri esaminabili.

## Metadati e provenienza

Completa i metadati del profilo prima di condividerlo:

- ID stabile del profilo e versione del contenuto del profilo;
- famiglia/modello del pannello in forma leggibile;
- autore o organizzazione responsabile della manutenzione;
- sorgente/pagina iniziale in cui si trovano aggiornamenti e riscontri;
- collegamenti facoltativi al prodotto, al fornitore, alla comunità o a riferimenti, mostrati con il nome host di destinazione;
- una licenza che consenta la ridistribuzione;
- livello di maturità, come bozza, sperimentale o verificato;
- modelli, build di Android e versioni del firmware esatti sottoposti a test;
- varianti importanti non sottoposte a test;
- limitazioni, funzionalità ridotte e note sul ripristino;
- citazioni delle fonti per i dati hardware che non possono essere verificati tramite rilevamento a runtime.

Usa `draft` (bozza) quando il file è generato principalmente a partire da Generic o da riscontri relativi al firmware/ai prodotti in commercio, `experimental` (sperimentale) quando è stato attivato sull'hardware ma comandi importanti o varianti del firmware restano non verificati, e `verified` (verificato) solo quando il comportamento dichiarato è stato effettivamente provato sull'hardware indicato con riscontri del ritorno alla versione precedente/del ripristino. Queste etichette descrivono i riscontri, non la fiducia associata alla firma del codice.

Registra le supposizioni come limitazioni, non come funzionalità accertate. Ad esempio, una configurazione del kernel contenente il driver di un sensore non dimostra che il sensore sia installato, cablato, esposto tramite Android o accessibile a ha-paneld.

I collegamenti del profilo sono ausili alla navigazione, non configurazione eseguibile né un'approvazione. Devono utilizzare HTTPS e vengono aperti solo quando l'amministratore li seleziona; ha-paneld non recupera immagini remote, metadati, script o aggiornamenti del profilo da quegli URL. Usa `metadata.source` per la pagina iniziale canonica del profilo e `metadata.links` per ulteriori pagine del prodotto, del fornitore, di Wikipedia, di repository o di riferimento tecnico.

## Cosa condividere

Un pacchetto utile per un profilo della comunità consiste normalmente solo in:

1. la revisione YAML esportata;
2. un breve README o post che indichi l'hardware e il firmware sottoposti a test;
3. dati diagnostici passivi con i dati riservati oscurati;
4. risultati dei test per fasi descritti in [Test e risoluzione dei problemi](/it/reference/profiles/testing/);
5. collegamenti alle fonti per i fatti non ovvi;
6. procedure di ripristino e limitazioni note.

Non incorporare APK, librerie native, script shell, blob di firmware, credenziali o archivi diagnostici privati in un profilo. Se è necessario un nuovo driver, contribuiscilo separatamente a ha-paneld; il profilo potrà richiederlo dopo che l'implementazione sarà disponibile in una versione rilasciata del core.

## Scambio sicuro

Esamina un profilo come una configurazione con conseguenze sull'hardware:

- leggi le regole di corrispondenza e assicurati che identifichino il tuo prodotto anziché soltanto il suo SoC;
- esamina ogni driver e ogni requisito di autorizzazione;
- esamina i percorsi del filesystem/dei dispositivi, le raccomandazioni sui pacchetti e gli ID degli artefatti di aggiornamento gestiti dal core;
- verifica autore/sorgente/licenza e l'hash del file ottenuto da chi lo pubblica;
- visualizza l’anteprima sul pannello di destinazione, convalida il profilo e confrontalo con la revisione attiva prima di salvare o assegnare;
- nella pagina **Profilo** della versione 1.0 rilasciata, salva in locale e attiva soltanto la revisione esatta che hai esaminato;
- nello stack compatibile di sviluppo di Panel Assistant 1.1, apri **Tutti i pannelli** → **Profili**, scegli il pannello di destinazione in **Verifica su** e seleziona **Verifica**. **Salva profilo** archivia il contenuto nella libreria. Salvare un aggiornamento a un profilo condiviso può aggiornare automaticamente i pannelli a cui è assegnato, compresi quelli offline quando si riconnettono. Per la prima prova con qualcuno fisicamente presente, usa un profilo indipendente e assegnalo esplicitamente a un solo pannello;
- conserva una revisione dal funzionamento accertato a cui poter tornare e assicurati che l’assegnazione o il profilo predefinito di un pannello gestito consentano il ripristino desiderato.

Una firma pubblicata separatamente dall'autore può aiutare a stabilire l'origine, ma ha-paneld non la interpreta come fonte di autorizzazione e questa non aggira la convalida, le verifiche delle autorizzazioni in tempo reale o la conferma di attivazione. L'assenza di firma non significa necessariamente che un profilo sia dannoso e la presenza di una firma non significa che sia adatto al tuo hardware specifico.

## Privacy e oscuramento dei dati

Prima di allegare pubblicamente un profilo o un rapporto diagnostico, rimuovi:

- nomi dei pannelli, ID dei pannelli e nomi delle stanze;
- indirizzi IP, indirizzi MAC e indirizzi IPv6 instradabili globalmente;
- SSID o credenziali Wi-Fi;
- nomi host, nomi utente e password MQTT;
- URL, token, stato delle entità e contenuti della plancia di Home Assistant;
- dati privati di pacchetti/applicazioni;
- numeri di serie o identificativi del produttore univoci per un singolo dispositivo, salvo che siano strettamente necessari e divulgati consapevolmente.

Il modello della build, il dispositivo della build, la versione di Android, l'ABI, la versione del prodotto del produttore e i percorsi hardware delimitati sono solitamente le informazioni utili per la corrispondenza. Controlla anche un rapporto generato e ripulito dai dati sensibili prima di pubblicarlo.

## Requisiti per un contributo da includere nella distribuzione

Una proposta di inclusione di un profilo nella distribuzione dovrebbe comprendere tutto il materiale previsto per un profilo della comunità, oltre a:

- un corpus di corrispondenza che dia precedenza alle corrispondenze esatte rispetto a quelle generiche, con fixture positive e di corrispondenza mancata per poco;
- copertura dello schema e degli invarianti delle capacità tra profili;
- prove per ogni percorso privilegiato, artefatto di aggiornamento selezionato gestito dal core e fatto relativo all'hardware non rilevabile tramite sondaggio;
- convalida su ciascuna famiglia di firmware dichiarata, oppure varianti/limitazioni esplicite laddove la copertura sia incompleta;
- test presidiati dell'hardware visibile all'utente, oltre al ripristino della versione precedente e al ripristino dello schermo dopo lo spegnimento;
- una pagina pubblica sull'hardware che descriva SoC/ABI, display, sensori, LED/relè/pulsanti/radio, autorità e metodo di distribuzione;
- aggiornamenti all'indice dell'hardware supportato e a entrambi gli elenchi dei modelli di segnalazione relativi all'hardware dei pannelli;
- informazioni pubbliche sull'acquisizione/archiviazione del firmware, ove legalmente ridistribuibile, senza aggiungere blob di firmware al repository;
- note di rilascio che indichino l'impatto sulla configurazione e se le installazioni esistenti richiedano interventi.

Il progetto può mantenere un profilo utile al livello di maturità della comunità o sperimentale finché non siano disponibili prove fisiche. Il comportamento prudente di Generic è preferibile all'inclusione nella distribuzione di supposizioni apparentemente certe.

## Manutenzione di un profilo condiviso

Mantieni immutabili le versioni rilasciate. Pubblica una nuova versione del contenuto del profilo per le modifiche e conserva i vecchi file/hash affinché gli utenti possano riprodurre un'installazione funzionante. Descrivi in modo evidente le modifiche alla corrispondenza, ai driver, all'autorità e alle impostazioni predefinite; le correzioni dei soli metadati dovrebbero rimanere distinguibili dalle revisioni del comportamento.

Esegui i test con la versione di ha-paneld più vecchia dichiarata compatibile e ripeti la convalida dopo modifiche allo schema del core o ai driver. Se la manutenzione si interrompe, indicalo nei metadati della fonte e restringi l'intervallo di firmware testato anziché lasciare intendere una compatibilità continuativa.
