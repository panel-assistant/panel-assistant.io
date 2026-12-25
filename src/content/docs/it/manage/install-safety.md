---
title: Sicurezza dell'installazione
description: Come eseguire il backup di un pannello, cosa viene salvato prima di un aggiornamento e cosa fare se un’installazione si interrompe a metà.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Backup prima degli aggiornamenti dell’app

Esegui sempre un backup completo prima di rimuovere l’app o cancellarne i dati. Fallo anche prima di aggiornare l’app, perché il backup automatico può non riuscire.

1. In Home Assistant, scegli il pannello nella barra laterale di Panel Assistant.
2. Apri **Installa**. In **Backup e ripristino**, scegli **Scarica backup**.
3. Imposta una passphrase per ottenere un file `.hpb` cifrato. Se perdi la passphrase, non puoi recuperarla. Un backup non cifrato è un file `.zip`.
4. Verifica che il file scaricato non sia vuoto e conservalo in un luogo sicuro. Entrambi i formati possono contenere credenziali.

Per ripristinare il backup, apri **Installa**, poi **Ripristino**. Il risultato appare nella stessa scheda.

In Panel Assistant 1.1 puoi anche ripristinare un backup automatico da **Tutti i pannelli → Backup** nella barra laterale.

Il backup contiene le impostazioni, lo stato salvato del pannello e il catalogo dei profili. Include anche le credenziali di accesso a Home Assistant Companion se la casella **Includi le credenziali di accesso a Home Assistant Companion** è disponibile e selezionata. Dopo un ripristino, il pannello ricostruisce il catalogo delle entità e la cronologia dei dati di prossimità e quella dei dati ambientali.

Prima di ogni aggiornamento dell’app da Home Assistant, Panel Assistant tenta di eseguire un backup delle impostazioni. Se il backup non riesce:

- **Panel Assistant 1.0** interrompe l’aggiornamento. Conserva fino a cinque backup per pannello.
- **Panel Assistant 1.1** si ferma se il pannello rimane occupato. Nella maggior parte degli altri casi, aggiorna l’app senza un nuovo backup e mostra la notifica **Backup prima dell’aggiornamento non riuscito**. Conserva i backup in base alla loro età e mantiene anche fino a cinque delle istantanee più recenti acquisite prima degli aggiornamenti per ciascun pannello.

<a id="if-an-install-stops-part-way"></a>

## Se un’installazione si interrompe a metà

Puoi ripetere l’installazione, ma prima controlla se c’è un messaggio.

- **Via rete:** se Home Assistant mostra un messaggio, [cercalo nella sezione Risoluzione dei problemi](/it/manage/troubleshooting/#a-network-install-stopped-partway) e segui le istruzioni. Altrimenti, aggiungi di nuovo il pannello con lo stesso indirizzo. Home Assistant controlla il pannello prima di modificare qualsiasi cosa.
- **Via USB:** segui le eventuali istruzioni del programma di installazione. Se l’hai chiuso, riaprilo da Home Assistant nello stesso browser. Il programma controlla il passaggio interrotto, poi riprende l’installazione.

<a id="if-the-panel-app-is-already-installed"></a>

## Se l’app del pannello è già installata

- **Via rete:** Home Assistant collega il pannello senza installare nulla.
- **Via USB:** se sul pannello è installata esattamente la versione che hai selezionato, il programma di installazione completa la configurazione. Se è installata un’altra versione, ricollega il pannello senza [aggiornare l’app](/it/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## Cosa non modifica Panel Assistant

L’installazione imposta l’app come schermata Home del pannello e modifica alcune impostazioni di Android. Prima di iniziare, leggi [cosa cambia con la configurazione](/it/install/installing-ha-paneld/#on-the-panel).

Panel Assistant non esegue mai il root di un pannello né ne modifica il firmware. Su alcuni pannelli con root puoi [eseguire tu stesso il backup del firmware](/it/hardware/guides/firmware-backup-and-restore/).
