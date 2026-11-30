---
title: Firmware
description: Consulta le build firmware di Sonoff e Shelly indicizzate per modello e versione, con la cronologia della disponibilità e i collegamenti agli archivi.
sourceCommit: 94c471780f14d619cc7e2af3fcef19d53c3d048b
sidebar:
  label: Panoramica
  order: 0
---

I produttori di pannelli a parete pubblicano pochissime informazioni sui loro firmware. Gli URL di download non sono elencati pubblicamente, cambiano senza preavviso e scompaiono quando esce una versione più recente. Spesso mancano anche le note di rilascio. L'indice dei firmware registra le build trovate, in modo da poter individuare e verificare una build nota e, se è stata archiviata, recuperarla dopo che il produttore l'ha rimossa.

## Cosa registra l'indice

Per ogni file del firmware, l'indice registra il modello, la versione, l'URL di download, le dimensioni, le verifiche di disponibilità e l'istantanea di Wayback, se è stata registrata. [Consulta tutte le build indicizzate per modello e versione](/it/hardware/firmware/builds/). Le pagine vengono generate dai [file sorgente `.dat`](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) e dai dati storici del monitoraggio.

:::note
Ogni voce corrisponde a una build individuata da una verifica. Poiché non è possibile elencare il contenuto delle CDN dei produttori, una build assente dall'indice non è stata individuata. Potrebbe comunque esistere.
:::

## Firmware per produttore

- [Sonoff NSPanel Pro](/it/hardware/firmware/nspanel-pro/) descrive lo schema degli URL della CDN di CoolKit, come verificare un URL, la procedura di aggiornamento e quella di flash verificata sull'hardware. Le [build per 86P e 120P](/it/hardware/firmware/builds/) sono elencate separatamente.
- La [pagina della famiglia Shelly Wall Display](/it/hardware/panels/shelly/#meccanismo-ota-del-firmware) descrive i canali OTA, gli endpoint di aggiornamento e il formato dei file. L'[indice delle build](/it/hardware/firmware/builds/) indica quali canali OTA condivisi corrispondono a ciascun modello documentato.
- La pagina [Smatek S9E](/it/hardware/panels/smatek/s9e/#versioni-firmware) descrive le due immagini del firmware originale analizzate e le loro differenze.

Prima di modificare il firmware di un pannello, leggi [Backup e ripristino del firmware](/it/hardware/guides/firmware-backup-and-restore/).

<span id="firmware-updates-and-capabilities"></span>

## Aggiornamenti del firmware e funzionalità

Nelle valutazioni delle nuove famiglie di pannelli e delle versioni firmware rilasciate dai produttori, Panel Assistant considera sia le correzioni di sicurezza sia le modalità di accesso utili ai proprietari, comprese le [possibili modalità di accesso tramite CVE-2026-43499](/it/hardware/guides/root-access/#possibili-percorsi-su-altri-firmware). La presenza di un download nell'indice, da sola, non dimostra che la build sia stata valutata.

Quando si verifica che un aggiornamento chiude un accesso che permette di usare funzionalità utili di Panel Assistant, la guida del modello dovrebbe indicare le build esatte su cui l'accesso funziona e quelle interessate, la funzionalità che si perde, la conseguenza per la sicurezza del mantenere la build precedente e la procedura di ripristino disponibile. Si può quindi consigliare di rimandare quello specifico aggiornamento se il vantaggio di conservare la funzionalità giustifica il compromesso sul piano della sicurezza per quella configurazione. La raccomandazione si limita a rimandare quello specifico aggiornamento ed esclude sia il mantenimento indiscriminato di firmware vulnerabili sia il ritorno a una versione precedente su un pannello.

Prima di decidere, verifica il modello e la build esatti del tuo pannello nella guida corrispondente. Un produttore può distribuire una build senza aver integrato una correzione apportata al codice sorgente di Linux. Può anche integrare una correzione senza cambiare la versione del kernel. In mancanza di riscontri verificati per la build in questione, considera sconosciuti sia il mantenimento delle funzionalità sia lo stato della vulnerabilità.
