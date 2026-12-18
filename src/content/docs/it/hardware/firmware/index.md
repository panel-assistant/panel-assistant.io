---
title: Firmware
description: Consulta le build firmware di Sonoff, Shelly e Meta Portal indicizzate per modello e versione, con la disponibilità registrata e i collegamenti agli archivi.
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
sidebar:
  label: Panoramica
  order: 0
---

I produttori di pannelli a parete pubblicano pochissime informazioni sui loro firmware. Gli URL di download non sono elencati pubblicamente, cambiano senza preavviso e scompaiono quando esce una versione più recente. Spesso mancano anche le note di rilascio. L'indice dei firmware registra le build trovate, in modo da poter individuare e verificare una build nota e, se è stata archiviata, recuperarla dopo che il produttore l'ha rimossa.

## Cosa registra l'indice

L’indice registra il modello, la versione, l’URL di download e le dimensioni di ogni file firmware, con le verifiche di disponibilità e le copie Wayback, quando registrate. [Consulta tutte le build indicizzate per modello e versione](/it/hardware/firmware/builds/). I [file di dati sorgente](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) combinano i dati dei cataloghi Sonoff e Shelly con i metadati dei pacchetti Meta Portal controllati manualmente. Il monitoraggio giornaliero degli URL fornisce la cronologia della disponibilità per Sonoff e Shelly.

:::note
L’indice elenca solo le build che sono state trovate. Una voce mancante non permette di stabilire se il produttore abbia rilasciato quella build.
:::

## Firmware per produttore

:::danger[Shelly Wall Display: mantieni il firmware alla versione 2.8.5 o precedente]
**Non aggiornare i modelli Shelly Wall Display moderni (X2i, XL, X1i, U1 o D1) al firmware 2.8.6 o 2.8.7 finché non ne sarà verificata la compatibilità.** Sui modelli WallDisplayV2, il firmware 2.8.6 elimina l’eccezione per modello al blocco imposto dal proprietario del dispositivo e aggiunge un watchdog per `ACTION_PREFERRED_ACTIVITY_CHANGED` che imposta di nuovo incondizionatamente il launcher Stargate di Shelly come app HOME preferita permanente ogni volta che viene eseguita l’attività principale di Stargate o cambia l’app HOME (il `WallDisplay` Gen 1 compila uno stub `DeviceAdminBridge` no-op e omette `ShellyDeviceAdminReceiver` e `PreferredActivityReceiver`, quindi non applica questo blocco HOME); il firmware 2.8.6 rimuove anche l’opzione **Disinstalla tutti gli aggiornamenti**. Il firmware 2.8.7 mantiene lo stesso blocco. Vedi [avviso sul firmware della gamma Shelly Wall Display](/it/hardware/panels/shelly/#firmware-attuale-e-compatibilità).
:::

- [Sonoff NSPanel Pro](/it/hardware/firmware/nspanel-pro/) descrive lo schema degli URL della CDN di CoolKit, come verificare un URL, la procedura di aggiornamento e quella di flash verificata sull'hardware. Le [build per 86P e 120P](/it/hardware/firmware/builds/) sono elencate separatamente.
- La [pagina della famiglia Shelly Wall Display](/it/hardware/panels/shelly/#meccanismo-ota-del-firmware) descrive i canali OTA, gli endpoint di aggiornamento e il formato dei file. L'[indice delle build](/it/hardware/firmware/builds/) indica quali canali OTA condivisi corrispondono a ciascun modello documentato.
- [Meta Portal](/it/hardware/panels/meta/): l’[indice delle build](/it/hardware/firmware/builds/) elenca i metadati dei pacchetti controllati manualmente e i collegamenti ai download del produttore archiviati.
- La pagina [Smatek S9E](/it/hardware/panels/smatek/s9e/#versioni-firmware) descrive le due immagini del firmware originale analizzate e le loro differenze.

Prima di modificare il firmware di un pannello, leggi [Backup e ripristino del firmware](/it/hardware/guides/firmware-backup-and-restore/).

Per aiutare ad aggiungere il supporto per un pannello ancora non supportato, segui la guida [Inviare un dump del firmware](/it/hardware/firmware/submit/) per raccogliere via ADB e condividere un dump del firmware in sola lettura, con i dati sensibili oscurati.

<span id="firmware-updates-and-capabilities"></span>

## Aggiornamenti del firmware e funzionalità

Nelle valutazioni delle nuove famiglie di pannelli e delle versioni firmware rilasciate dai produttori, Panel Assistant considera sia le correzioni di sicurezza sia le modalità di accesso utili ai proprietari, comprese le [possibili modalità di accesso tramite CVE-2026-43499](/it/hardware/guides/root-access/#possibili-percorsi-su-altri-firmware). La presenza di un download nell'indice, da sola, non dimostra che la build sia stata valutata.

Quando si verifica che un aggiornamento chiude un accesso che permette di usare funzionalità utili di Panel Assistant, la guida del modello dovrebbe indicare le build esatte su cui l'accesso funziona e quelle interessate, la funzionalità che si perde, la conseguenza per la sicurezza del mantenere la build precedente e la procedura di ripristino disponibile. Si può quindi consigliare di rimandare quello specifico aggiornamento se il vantaggio di conservare la funzionalità giustifica il compromesso sul piano della sicurezza per quella configurazione. La raccomandazione si limita a rimandare quello specifico aggiornamento ed esclude sia il mantenimento indiscriminato di firmware vulnerabili sia il ritorno a una versione precedente su un pannello.

Prima di decidere, verifica il modello e la build esatti del tuo pannello nella guida corrispondente. Un produttore può distribuire una build senza aver integrato una correzione apportata al codice sorgente di Linux. Può anche integrare una correzione senza cambiare la versione del kernel. In mancanza di riscontri verificati per la build in questione, considera sconosciuti sia il mantenimento delle funzionalità sia lo stato della vulnerabilità.
