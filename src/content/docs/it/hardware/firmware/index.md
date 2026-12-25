---
title: Firmware
description: Consulta le build firmware di Sonoff, Shelly e Meta Portal indicizzate per modello e versione, con la disponibilità registrata e i collegamenti agli archivi.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Panoramica
  order: 0
---

[Cerca una build del firmware per modello e versione](/it/hardware/firmware/builds/). Se il collegamento del produttore non funziona più, usa la copia archiviata, se presente nell’indice. Prima di modificare il firmware di un pannello, leggi [Backup e ripristino del firmware](/it/hardware/guides/firmware-backup-and-restore/).

:::danger[Shelly Wall Display: mantieni il firmware alla versione 2.8.5 o precedente]
**Per ora non aggiornare i modelli X2i, XL, X1i, U1 o D1 al firmware 2.8.6 o 2.8.7.** In entrambe le versioni, la schermata Home di Shelly sostituisce quella che hai scelto ogni volta che si avvia o che cambia l’app Home. Non puoi annullare nessuno dei due aggiornamenti dal menu Impostazioni di Shelly, perché la versione 2.8.6 ha rimosso l’opzione **Disinstalla tutti gli aggiornamenti**.

Il Wall Display originale e l’X2 (Gen 1, `WallDisplay`) non presentano questo problema con la schermata Home. Vedi l’[avviso sul firmware Shelly](/it/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Firmware per produttore

- **Sonoff NSPanel Pro:** [indirizzi di download, procedura di aggiornamento e passaggi per il flash](/it/hardware/firmware/nspanel-pro/). L’indice delle build elenca separatamente 86P e 120P.
- **Shelly Wall Display:** [scelta e installazione di una build](/it/hardware/panels/shelly/#firmware-ota-mechanism). L’indice delle build indica quali file di aggiornamento usa ciascun modello documentato.
- **Meta Portal:** [build per ciascun modello](/it/hardware/panels/meta/#firmware), con copie archiviate dei file scaricabili dal sito del produttore.
- **Smatek S9E:** [le due versioni del produttore che abbiamo analizzato](/it/hardware/panels/smatek/s9e/#firmware-versions). I collegamenti originali per il download non funzionano più.

Se il tuo pannello non è ancora documentato, [inviaci una copia del suo firmware](/it/hardware/firmware/submit/) per aiutarci ad aggiungere il supporto.

L’indice elenca solo le build che sono state trovate, quindi una build assente dall’indice potrebbe comunque esistere. La presenza di una build nell’indice non significa che l’abbiamo valutata.

<a id="firmware-updates-and-capabilities"></a>

## Aggiornamenti del firmware e funzionalità

Un aggiornamento può correggere una falla di sicurezza e al tempo stesso bloccare un accesso necessario per alcune funzionalità di Panel Assistant. Prima di aggiornare, verifica il modello e la build esatti del tuo pannello [nella pagina dedicata](/it/hardware/#panels). Se rimandi un aggiornamento, rimandi anche le relative correzioni di sicurezza. Valuta quindi la loro importanza rispetto all’accesso che perderesti.

Consigliare di rimandare un aggiornamento non significa consigliare di tornare a una versione precedente o di mantenere tutte le vecchie versioni del firmware.

Se la pagina del pannello non tratta la tua build, considera incerte sia la perdita di accesso sia la presenza della correzione di sicurezza. La [sola versione del kernel](/it/hardware/guides/root-access/#potential-routes-on-other-firmware) non indica se una falla è stata corretta.
