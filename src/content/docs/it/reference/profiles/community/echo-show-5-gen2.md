---
title: Echo Show 5 Gen 2 (LineageOS)
description: "Note sulle evidenze per il profilo della comunità relativo all'Amazon Echo Show 5 Gen 2 di un collaboratore con LineageOS 18.1 al posto del firmware originale."
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

:::caution
Questo è un profilo della comunità utilizzabile solo tramite importazione, basato sul rapporto diagnostico di un collaboratore su GitHub [#28](https://github.com/panel-assistant/android/issues/28). Descrive la configurazione del suo dispositivo con l'immagine di LineageOS 18.1 che ha installato al posto del firmware originale. Il profilo non riguarda il dispositivo nella configurazione di fabbrica. Fire OS originale non può eseguire ha-paneld. Il progetto non include, seleziona automaticamente né convalida questo profilo.
:::

Il dispositivo del 2021 descritto nel rapporto è uno smart display da 5,5 pollici. L'immagine del firmware installata al posto di quella originale identifica l'hardware con il nome in codice del dispositivo `cronos` e il modello `Amzn Echo Show 5 (2nd Generation)`. Il profilo della comunità richiede entrambi i valori osservati nello stesso gruppo di corrispondenza. L'ambito del profilo può essere esteso solo se un altro rapporto diagnostico dimostra l'esistenza di una reale variante del firmware.

|                      |                                                                                 |
| -------------------- | ------------------------------------------------------------------------------- |
| Impronta del profilo | dispositivo `cronos` più modello `Amzn Echo Show 5 (2nd Generation)`            |
| SoC                  | MediaTek MT8163, quattro core                                                   |
| Android              | LineageOS 18.1 / Android 11 (API 30), userdebug                                 |
| ABI                  | armeabi-v7a (spazio utente a 32 bit)                                            |
| Display              | 960×480 a 195 dpi, 5,5 pollici                                                  |
| RAM / archiviazione  | 1 GB / 8 GB                                                                     |
| Root                 | `su` in stile Android accessibile alle app nell'unica build LineageOS segnalata |
| Sensori              | luce ambientale segnalata; nessun sensore di prossimità Android segnalato       |
| LED / relè / Zigbee  | nessuno segnalato                                                               |
| WebView di sistema   | LineageOS WebView 146 segnalato                                                 |

## Ambito del profilo

Il profilo [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) seleziona solo meccanismi Android già esistenti e compilati: il normale spegnimento dello schermo basato sulla luminosità, il rilevamento della luce ambientale di Android e la forma di `su` in stile Android segnalata. Non dichiara alcun comportamento relativo a LED RGB, relè, radio, pulsanti hardware, governor della CPU o densità.

La dichiarazione relativa all'accesso root documenta quanto osservato su una sola immagine e non concede autorizzazioni. Dopo l'attivazione e il riavvio, il driver in esecuzione deve verificare se la modalità di accesso root funziona sul sistema effettivamente avviato. Se la modalità di accesso è assente o bloccata, rimane indisponibile e ciò non dimostra che il profilo sia compatibile con un'altra immagine del firmware installata.

## Limitazioni

- Lo sblocco, il flash di immagini del firmware, il ripristino e la manutenzione dell'immagine LineageOS della comunità esulano dal progetto ha-paneld. Qui non vengono fornite istruzioni di installazione né immagini di ripristino.
- Il profilo non descrive l'Echo Show 5 di prima generazione né alcuna generazione di Echo Show 8.
- Il nodo `/sys/class/leds/lcd-backlight` citato nel rapporto non dimostra che esista un meccanismo supportato per impostare la retroilluminazione hardware. Per controllare lo schermo si continua a usare il normale meccanismo di regolazione della luminosità di Android.
- La luminosità minima segnalata di 10 corrisponde alla soglia minima generale di ha-paneld che impedisce allo schermo di diventare completamente nero e non stabilisce un limite hardware.

Usa la [procedura del catalogo della comunità](/it/reference/profiles/community/) per importare e convalidare lo YAML. Esamina un nuovo rapporto diagnostico generato sul pannello e conferma ogni funzionalità prevista dopo il riavvio, prima di fare affidamento sul dispositivo senza supervisione.
