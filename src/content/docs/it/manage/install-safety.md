---
title: Sicurezza dell'installazione
description: Cosa controlla Panel Assistant prima di modificare un pannello, perché è sicuro ripetere un’installazione interrotta e cosa salva prima di un aggiornamento.
sourceCommit: 761d6a72fee28ab8639a6dca9fa60452d2cb5ff7
---

Panel Assistant installa e aggiorna i pannelli da Home Assistant ed è progettato perché un’installazione dia lo stesso risultato sia eseguendola una sola volta sia ripetendola dopo un’interruzione. Questa pagina descrive cosa controlla e cosa conserva.

## Controlli prima di qualsiasi modifica

Entrambi i programmi di installazione esaminano il pannello prima di modificarlo. Quello di rete controlla cosa è già presente e ti chiede di confermare l’installazione; un pannello che esegue già l’app del pannello viene adottato anziché reinstallato. Il programma di installazione USB non sovrascrive un’altra installazione esistente: se è già installata esattamente la build selezionata, ne completa la configurazione; se è installata un’altra build, la ricollega a Panel Assistant senza installare un aggiornamento.

La versione proviene dal tuo Home Assistant. Home Assistant la controlla prima di passarla al programma di installazione: al pannello non arriva nulla che Home Assistant non abbia verificato. [Installare via USB](/it/install/install-over-usb/) e [Aggiungere un pannello](/it/install/installing-ha-paneld/) descrivono i due percorsi.

## Si può ripetere in sicurezza

Un’installazione che si ferma a metà può essere ripetuta. Via USB, il programma di installazione conserva l’avanzamento nel browser, controlla il passaggio interrotto prima di fare altro e riprende da lì anziché ricominciare. Via rete, aggiungere di nuovo il pannello con lo stesso indirizzo fa sì che Home Assistant lo ricontrolli prima di modificare qualsiasi cosa; se l’app del pannello è già installata, Home Assistant la collega senza installare nulla.

Quando Home Assistant non riesce a stabilire fin dove sia arrivata l’installazione, si ferma anziché tirare a indovinare e lo indica nel messaggio. La [risoluzione dei problemi](/it/manage/troubleshooting/#uninstallazione-di-rete-si-è-interrotta) spiega ogni messaggio e cosa fare dopo.

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

<a id="backup-prima-di-ogni-aggiornamento"></a>

## Backup prima degli aggiornamenti dell’app

Prima di aggiornare l’app del pannello da Home Assistant, Panel Assistant verifica una copia di backup delle impostazioni del pannello. Panel Assistant 1.0.3 conserva fino a cinque backup per pannello. Panel Assistant 1.1 conserva i backup in base a quanto sono recenti e mantiene anche fino a cinque delle istantanee più recenti acquisite prima degli aggiornamenti per ciascun pannello. Dopo aver aggiornato l’app, controlla che il pannello sia tornato a funzionare correttamente.

Prima di una modifica di cui non sei sicuro, e sempre prima di rimuovere l’app o cancellarne i dati, esegui tu stesso un backup completo. Nell’interfaccia web del pannello, apri **Installa**, poi scegli **Scarica backup** in **Backup e ripristino**. Verifica che il file scaricato non sia vuoto. Con una passphrase viene creato un file `.hpb` cifrato. Se scegli esplicitamente un backup non cifrato, ottieni un file `.zip`. Il backup contiene le impostazioni, lo stato persistente del pannello e il catalogo dei profili. Se la casella **Con accesso a Home Assistant Companion** o **Credenziali Home Assistant Companion**, a seconda della versione, è disponibile e selezionata, il backup include anche quell’accesso. Entrambi i formati possono contenere credenziali. Conserva il backup in un luogo sicuro. Il pannello apprende di nuovo il catalogo delle entità e le cronologie di prossimità e ambientali, che non vengono ripristinati dal backup. Per ripristinare il backup, usa **Ripristino** sulla stessa pagina **Installa**.

## Cosa Panel Assistant lascia intatto

Panel Assistant non riscrive il firmware di un pannello né gli dà accesso root, e non tocca mai il suo firmware. Il backup e il ripristino del firmware su alcuni pannelli con root sono un’operazione manuale separata, descritta in [backup e ripristino del firmware](/it/hardware/guides/firmware-backup-and-restore/). [Aggiornamenti e ripristino](/it/manage/updates-and-recovery/) descrive cosa si può recuperare quando qualcosa va storto.
