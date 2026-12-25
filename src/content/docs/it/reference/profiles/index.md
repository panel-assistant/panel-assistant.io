---
title: Profili dei pannelli a runtime
description: Come scrivere, provare e attivare un profilo per un modello di pannello a parete Android.
sidebar:
  label: Panoramica
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Un profilo è un file di testo YAML. Indica all’app del pannello, ha-paneld, come riconoscere un modello di pannello e quali driver integrati consentire.

- **Panel Assistant 1.1 con l’app del pannello 1.1:** [usa l’editor Profili in Home Assistant](#panel-assistant-11).
- **App del pannello 1.0:** [usa la pagina Profilo del pannello](#panel-app-10).

Per vedere la versione dell’app del pannello, apri `http://<panel-ip>:8888/diag` e leggi la riga `ha-paneld`.

Leggi prima la [lista di controllo dei test](/it/reference/profiles/testing/). Per ogni test dell’hardware o dei pacchetti, qualcuno deve trovarsi davanti al pannello.

## Panel Assistant 1.1

1. In Home Assistant, apri **Tutti i pannelli** → **Profili**.
2. Inizia a creare il profilo. Non incollare il testo sopra il profilo mostrato all’apertura della pagina, perché potrebbe essere in uso.
   - **Nuovo:** seleziona **Nuovo profilo**, poi sostituisci il testo iniziale con il tuo YAML o un [esempio](#examples).
   - **Modifica di un profilo esistente:** aprilo, seleziona **Modifica una copia**, poi modifica la copia. Cerca l’impostazione da modificare nella [guida al formato](/it/reference/profiles/format/#fields).
3. In **Verifica su**, scegli il pannello, poi seleziona **Verifica**. Esamina l’esito della convalida e del confronto. Per ora non cambia nulla.
4. Salvare una modifica a un profilo condiviso può aggiornare tutti i pannelli a cui è assegnato, compresi quelli offline quando si riconnettono.

   Seleziona **Salva profilo** per archiviarlo in Home Assistant. Un profilo nuovo o copiato va assegnato a un pannello prima che questo lo usi.

5. Con qualcuno davanti al pannello, usa il pulsante **Prova su** che riporta il nome del pannello per provare il profilo nuovo o copiato.
6. Quando l’app torna disponibile, controlla la revisione in esecuzione e le funzionalità.

Per tornare indietro, cerca il pannello in **I tuoi pannelli** e scegli **Automatico** o il profilo che usava prima. In **Ripristino**, l’opzione **Ripristina l’ultimo profilo funzionante** rimane disattivata finché al pannello è assegnato un profilo scelto da te.

<a id="panel-app-10"></a>

## App del pannello 1.0

1. In Home Assistant, apri la pagina del dispositivo corrispondente al pannello, seleziona **Visita**, poi apri **Profilo**. In alternativa, usa la porta HTTP indicata dal pannello, per impostazione predefinita `http://<panel-ip>:8888/profiles`.
2. Se ha-paneld riconosce il pannello, seleziona **Esporta** per conservare il profilo attivo, poi **Crea copia locale** per crearne una copia modificabile. Se il pannello usa **Generic**, segui le istruzioni in [Partire da Generic](#starting-from-generic).
3. Usa la [guida al formato](/it/reference/profiles/format/) per aggiungere un ID stabile in minuscolo, una versione e i dettagli sulla provenienza e sulla compatibilità. Inizia con regole di [corrispondenza](#matching) esatte.
4. Usa **Importa** e **Convalida YAML** per visualizzare l’anteprima. Esamina i problemi di convalida, le etichette di rischio e le differenze rispetto al profilo attivo, comprese le regole di corrispondenza, i driver e i percorsi hardware.
5. Seleziona **Salva revisione**. La revisione salvata rimane inattiva e non può essere modificata.
6. Con qualcuno davanti al pannello, seleziona **Attiva** e conferma la revisione esatta. L’app del pannello si riavvia.
7. Controlla la revisione attiva, le funzionalità e le entità di Home Assistant, poi prova **Ripristina**. Un’attivazione non riuscita può riportare il pannello all’ultima revisione funzionante nota.

<a id="starting-from-generic"></a>

## Partire da Generic

`Generic` è il profilo di riserva per i pannelli che ha-paneld non riconosce. Usa i normali controlli Android e verifiche sicure. Non presume che sia presente hardware specifico del produttore, come relè, pulsanti o moduli radio.

1. Nella pagina **Profilo** della versione 1.0, seleziona **Genera bozza del dispositivo**. La bozza registra l’impronta del pannello e contrassegna i valori sconosciuti.
2. La bozza si apre in sola lettura. Seleziona **Copia bozza per modificarla**.
3. Aggiungi un ID con un prefisso che identifichi l’autore o l’organizzazione, come `org.example.wallpanel-x1`. Aggiungi la versione, l’autore, la fonte, la licenza, il livello di maturità, l’intervallo di versioni del firmware testate e i limiti noti.
4. Imposta una [corrispondenza](/it/reference/profiles/format/#match-rules) esatta con il modello del produttore o la versione del prodotto. Evita nomi di chip come `px30`, `rk3326`, `rk3566` o `rk3576`, che possono essere comuni a pannelli di famiglie diverse.
5. Ometti l’hardware di cui non conosci la presenza o contrassegnalo come sconosciuto. Né un nome di file né un annuncio commerciale né un driver del kernel dimostrano che l’hardware sia presente.
6. Aggiungi una funzionalità alla volta, con prove raccolte durante le [fasi di test](/it/reference/profiles/testing/#staged-test-sequence). Per ciascuna, segui i passaggi da 4 a 7 di [App del pannello 1.0](#panel-app-10) prima di aggiungere la successiva.

Prima di condividere una bozza o un rapporto, rimuovi i nomi dei pannelli, gli indirizzi, i dettagli di Home Assistant, le credenziali e i contenuti delle plance. Vedi [privacy e oscuramento dei dati](/it/reference/profiles/sharing/#privacy-and-redaction).

<a id="examples"></a>

## Esempi

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) è un punto di partenza per un pannello fittizio. Prima di verificarlo, cambia l’ID, la provenienza, l’impronta, il firmware testato e i limiti.
- I [profili inclusi](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) sono esempi completi. Non copiarne i driver privilegiati o gli artefatti di aggiornamento senza prove sull’hardware.
- I [profili della comunità](/it/reference/profiles/community/) sono file che importi manualmente. La pagina indica cosa controllare prima di usarne uno.

<a id="what-a-profile-can-do"></a>

## Cosa può fare un profilo

Un profilo può definire regole di corrispondenza, dati sull’hardware, varianti del firmware, raccomandazioni per lo schermo e parametri per i driver già presenti in ha-paneld.

Un profilo non può aggiungere codice eseguibile, comandi shell, comandi del demone ausiliario, ioctl del kernel, librerie native o un nuovo protocollo hardware.

Un profilo non concede l’accesso root né installa l’helper root. Un driver privilegiato resta indisponibile se l’accesso richiesto non funziona sul pannello in uso.

Non ottenere l’accesso root su un pannello solo per soddisfare i requisiti di un profilo. Le plance, l’associazione e i normali controlli Android funzionano senza [accesso root](/it/hardware/guides/root-access/).

<a id="matching"></a>

## Corrispondenza

Una corrispondenza errata può selezionare un driver inadatto. Usa la regola più precisa possibile:

1. un modello del produttore o un nome in codice che identifichi univocamente il prodotto;
2. un formato esatto della versione del prodotto o un prefisso strettamente ancorato;
3. una combinazione di campi di build indipendenti;
4. un nome generico di chip o piattaforma di riferimento, solo come scelta di riserva deliberata.

Assegna a ogni gruppo di regole esatte una priorità maggiore rispetto al gruppo di riserva più generico. Si confronta prima la priorità del gruppo, poi quella del profilo. In caso di parità tra profili inclusi, viene usato Generic.

Il pannello non seleziona mai automaticamente un profilo importato o della comunità. Su un pannello autonomo, attivalo manualmente. Un pannello gestito usa il profilo assegnato o il profilo predefinito condiviso applicabile.

<a id="profile-states-on-the-panel"></a>

## Stati del profilo sul pannello

| Stato                                        | Significato                                                                                            |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **Incluso**                                  | Fornito con ha-paneld e di sola lettura. Puoi esportarlo o crearne una copia locale.                   |
| **Revisione locale inattiva**                | Salvata su questo pannello, ma non in uso.                                                             |
| **In attesa**                                | Accettata per l’attivazione mentre il servizio si riavvia.                                             |
| **Attivo**                                   | In uso sul pannello.                                                                                   |
| **Ultima revisione sicuramente funzionante** | La revisione precedente, già verificata e conservata per il recupero e il ripristino manuale.          |
| **Annullata automaticamente**                | L’attivazione non è riuscita e la revisione è stata sostituita dall’ultima revisione funzionante nota. |

Se al pannello è stato assegnato manualmente un profilo, **Usa selezione automatica** ripristina la selezione per corrispondenza tra i profili inclusi al successivo riavvio controllato.

Non rimuovere la revisione attiva o l’ultima revisione funzionante nota finché non è disponibile un altro metodo di ripristino valido.

<a id="updating-an-installed-profile"></a>

## Aggiornare un profilo installato

1. Incrementa la versione del profilo quando cambiano le informazioni sull’hardware o il comportamento.
2. Prima di salvare, confronta l’aggiornamento con la revisione attiva e leggi il rapporto di compatibilità. In Panel Assistant 1.1, salvare un profilo condiviso può aggiornare automaticamente i pannelli a cui è assegnato.
3. Ripeti le [fasi di test](/it/reference/profiles/testing/#staged-test-sequence) pertinenti dopo ogni modifica, anche minima, a uno di questi elementi:
   - corrispondenza, driver privilegiati o percorsi;
   - varianti del firmware, pacchetti, ricette o artefatti di aggiornamento.

Dopo un aggiornamento dell’app, ha-paneld verifica di nuovo i profili installati. Un profilo non può diventare attivo se richiede una versione più recente dell’app, un driver non disponibile o uno schema non supportato.
