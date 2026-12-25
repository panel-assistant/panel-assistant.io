---
title: Firmware e installazione su Sonoff NSPanel Pro
description: Quale firmware scegliere per usare Sonoff NSPanel Pro come pannello Home Assistant e come installarlo.
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Usa solo i [file del firmware](/it/hardware/firmware/builds/) per il tuo modello. L’**86P** ha uno schermo quadrato da 480×480, il **120P** uno verticale da 750×1334.

Il [Gen2 86](/it/hardware/panels/sonoff/nspanel-pro-gen2-86/), quadrato e con due relè, è un modello diverso e non è trattato qui. [Impara a distinguere i modelli](/it/hardware/panels/sonoff/#variants-86p-and-120p) prima di scaricare il firmware.

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Quale versione scegliere per un pannello Home Assistant

- **Le ultime versioni 3.x** sono adatte a un pannello usato solo per la dashboard e mantengono Web Shortcut. Una dashboard moderna può richiedere un [aggiornamento di WebView](/it/hardware/panels/sonoff/#webview-update-this-first).
- **La 4.0.12** è la scelta più prudente per installare le app direttamente. Per mantenere questa versione, sul pannello vai in **Impostazioni → Informazioni → Blocca aggiornamenti firmware**.
- **Le versioni più recenti** aggiungono funzionalità del produttore. Controlla i [problemi segnalati](#what-changes-by-version), poi fai una prima prova su un solo pannello che puoi ripristinare. Qui non è stata installata nessuna versione successiva alla 4.4.0.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Installazione del firmware sul pannello (verificata su hardware fino alla 4.4.0)

La procedura funziona in rete e mantiene le app, le impostazioni, ADB e la versione aggiornata di WebView. È stata usata per aggiornare un 120P dalla 3.7.1 alla 4.0.12 e poi alla 4.4.0.

Ti servono un computer con `adb` e un [pannello con accesso root](/it/hardware/panels/sonoff/#gaining-adb-and-root-access). Prima di eseguire i comandi, imposta `DEV=<panel-ip>:5555` con l’indirizzo del pannello.

<a id="pick-your-files"></a>

### Scegli i file

Una ROM completa contiene l’intero firmware. Un aggiornamento differenziale (diff) permette di passare da una versione specifica a un’altra altrettanto precisa.

- **Da una 3.x o da una delle prime 4.0.x:** installa prima la ROM completa della 4.0.12. Se vuoi una versione più recente, installa poi il diff dalla 4.0.12 alla versione desiderata.
- **A un’altra versione 3.x:** usa i diff. Non sono state trovate ROM complete per le versioni 3.x successive alla 3.0.0.
- **Dalla 4.0.12 o successive:** cerca nell’[indice delle versioni](/it/hardware/firmware/builds/) un diff dalla versione installata a quella desiderata.
- **Le versioni che aggiornano solo le app** non hanno un diff della ROM. È il caso della 4.5.3 sull’86P e della 4.6.2 su entrambi i modelli.

<a id="flash"></a>

### Installa il firmware

:::danger
Non usare mai il firmware dell’altro modello. Non tornare mai dalla 3.5.0 o da una versione successiva a una precedente alla 3.0.0 ([avviso di seaky, uno dei manutentori della community](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Esegui un backup prima di installare il firmware.
:::

1. **Controlla il pannello.** Esegui questi comandi con `adb -s $DEV shell`:

   - Sul 120P l’output di `getprop ro.product.version` inizia con `NSPanel120P`. Sull’86P inizia con `NSPanel86P` o `s6_android`. Il numero che segue non è la versione del firmware.
   - `getprop ro.build.display.id` mostra la versione del firmware.
   - `getprop ro.crypto.state` deve restituire `unsupported`.
   - `su` deve funzionare.

2. **Esegui il backup di ogni partizione tranne `userdata`.** Includi `STSN`, `keypart` e `smatek`, che contengono i dati identificativi del pannello.

   - Sul pannello, come root, esegui `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img` sostituendo `<p>` con il nome della partizione. Poi copia il file con `adb pull`.
   - Verifica che la dimensione del file corrisponda a quella indicata da `blockdev --getsize64`.
   - Non trasferire una partizione in streaming con `adb exec-out` o `adb shell ... dd`. Il backup si danneggia senza che venga segnalato alcun errore.

3. **Copia lo ZIP del firmware sul pannello.** Fermati se la somma di controllo è diversa da quella del file sul computer.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Applica l’aggiornamento:** prima di proseguire, verifica che l’output di `head` corrisponda a quanto indicato nel commento.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   Il pannello si riavvia e mostra lo stato di avanzamento. L’installazione richiede circa 5 minuti per una ROM completa e circa 13 per un diff. Al termine il pannello si riavvia da solo.

5. **Riconnettiti e controlla la versione** con `getprop ro.build.display.id`.

6. **Installa il diff, se necessario,** ripetendo i passaggi da 3 a 5. I diff per le versioni successive alla 4.4.0 sono sperimentali.

<a id="what-changes-by-version"></a>

## Cosa cambia da una versione all’altra

«Segnalato» indica che l’informazione proviene dai proprietari dei pannelli. Molti dei problemi segnalati non sono stati riprodotti qui. Un trattino indica che il modello non è specificato. Fai riferimento alla versione mostrata in eWeLink.

Il [registro delle modifiche di Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) descrive le funzionalità introdotte dal produttore.

| Firmware                                                                                                                    | Modello   | Cosa potresti notare                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 e successive della serie 1.x                                                                                          | 86P       | Segnalato: la shell preinstallata ha [meno comandi](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Controlla quali sono disponibili sul tuo pannello prima di affidarti a script o istruzioni di backup. ([Note su BusyBox](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))                                                                 |
| 1.10.0 e successive                                                                                                         | 86P       | Segnalato: [basta un tocco per riattivare lo schermo](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Quando lo schermo è spento, le app [non ricevono gesti tattili](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470).                                                                                                                          |
| Circa dalla 3.0.0 alla 3.4 (le segnalazioni differiscono)                                                                   | 86P       | Segnalato: il sensore di prossimità passa dalle letture su più livelli osservate con la 1.11.0 alle [sole indicazioni vicino/lontano](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                                                 |
| Dalla 3.5 alla 3.7                                                                                                          | –         | Segnalato: dopo un [aggiornamento non riuscito](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11) è apparso un menu di ripristino che chiedeva di usare i tasti del volume e di accensione.                                                                                                                                                                                                                                    |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Permette di installare direttamente le app, supporta F-Droid e include Termux. Web Shortcut viene gradualmente eliminato, quindi per usare una dashboard serve un’app installata.                                                                                                                                                                                                                                                         |
| Prime versioni 4.x                                                                                                          | –         | Segnalato: con un’app Home diversa, il [gateway Zigbee rimaneva offline](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958) finché non si avviava l’app preinstallata o non si eseguiva come root lo [script di avvio del produttore](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164). Panel Assistant usa quello script.                                              |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Segnalato: riavvii casuali, problemi di accensione, salvaschermo che non funziona mentre è in esecuzione l’app Home Assistant Companion, un [pulsante mobile](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924) che non si può nascondere e una [schermata in sovrimpressione per i test del touchscreen](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16) che scompare al termine dei test. |
| 4.0.12                                                                                                                      | 86P, 120P | Sull’86P tornano le [letture di prossimità su più livelli](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984). Segnalato: il 120P indica ancora [solo vicino/lontano](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                                                                 |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Aggiunge Matter Bridge e condivide i dispositivi Zigbee con Home Assistant tramite MQTT. Segnalato: dopo un riavvio del broker, i valori delle entità restano vuoti fino alla successiva variazione.                                                                                                                                                                                                                                      |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Aggiunge App Switcher, la scelta dell’app Home e l’avvio automatico. Segnalato: blocchi, riavvii e ricostruzione più lenta della rete Zigbee.                                                                                                                                                                                                                                                                                             |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Aggiunge le entità dello schermo, dell’altoparlante e del livello di luminosità tramite MQTT. Segnalato: difficoltà con i tocchi e azzeramento delle programmazioni del riscaldamento quando si modifica la configurazione.                                                                                                                                                                                                               |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Aggiunge la riattivazione per prossimità, la registrazione dal microfono e la riproduzione sull’altoparlante tramite MQTT. Il 120P indica ancora solo vicino/lontano. Segnalato: il riscaldamento non si spegne alla temperatura impostata e il sensore di prossimità provoca un ticchettio. Disattivare i suoni al tocco o il rilevamento di prossimità può far cessare il ticchettio.                                                   |
| 4.5.1 e 4.5.2                                                                                                               | 86P, 120P | Segnalato: riavvii continui a intervalli di circa 10–60 minuti.                                                                                                                                                                                                                                                                                                                                                                           |
| 4.6.0                                                                                                                       | –         | Aggiunge un portale web locale.                                                                                                                                                                                                                                                                                                                                                                                                           |
| 4.7.0                                                                                                                       | –         | Segnalato: dopo l’aggiornamento [i dispositivi secondari perdono la connessione](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789). Un riavvio ha risolto il problema per alcuni, ma non per tutti.                                                                                                                                                                                                                           |
| 4.8.0                                                                                                                       | –         | Nessun riscontro trovato. Stabilità sconosciuta.                                                                                                                                                                                                                                                                                                                                                                                          |

Se il rilevamento di prossimità cambia dopo un aggiornamento, esegui la configurazione guidata della prossimità in Panel Assistant.

Per la connessione Ethernet via USB, [un proprietario](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) è riuscito a far funzionare due adattatori su un 120P, senza specificare il firmware. Un adattatore Ugreen non ha funzionato sul suo 86P con le versioni 2.2 e 3.5.

<a id="cdn-url-scheme"></a>

## Struttura degli URL della CDN

Queste informazioni servono solo se vuoi verificare di persona un indirizzo di download.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Modello  | SoC      | `<channel>`          | Nome del file diff              |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` è un numero di serie assegnato a ogni build e non si può ricavare dalla versione. Tutti i diff con la stessa versione di destinazione hanno lo stesso indice.

Per verificare un indirizzo:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

Se ricevi un errore **403**, la build potrebbe comunque essere disponibile a un altro indirizzo.
