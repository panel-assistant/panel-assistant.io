---
title: Sonoff NSPanel Pro
description: Dati hardware dei modelli originali Sonoff NSPanel Pro 86P e 120P, pannelli con chip Rockchip PX30 e radio Zigbee integrata.
vendor: Sonoff
panelIndex: true
sidebar:
  label: Panoramica
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

[Attiva adb](#gaining-adb-and-root-access) dall’app eWeLink sul telefono, poi [installa l’app del pannello](/it/install/installing-ha-paneld/).

Questa pagina riguarda i modelli **[86P](/it/hardware/panels/sonoff/nspanel-pro-86p/)** e **[120P](/it/hardware/panels/sonoff/nspanel-pro-120p/)**, non il modello a due relè **[NSPanel Pro Gen2 86](/it/hardware/panels/sonoff/nspanel-pro-gen2-86/)**.

<a id="gaining-adb-and-root-access"></a>

## Ottenere l’accesso adb e root

:::caution
**Su un 120P, alimentare il pannello tramite la porta USB ha avviato un aggiornamento di fabbrica che ha cancellato le app e le impostazioni.** Sul 120P, prova prima con eWeLink. Usa la porta USB solo se sei disposto a configurare di nuovo il pannello.
:::

adb permette a un computer o a Home Assistant di installare app sul pannello. **Non c’è una password adb**. Prima di qualsiasi passaggio che richieda un comando `adb`, [installa adb sul computer](/it/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="1-turn-on-adb"></a>

### 1. Attiva adb

**Firmware 1.3.2 e successivi o versione sconosciuta:**

1. Associa il pannello al tuo account eWeLink.
2. Nell’**app eWeLink** sul telefono, non sul pannello, apri le _Impostazioni dispositivo_ del pannello.
3. Tocca **ID dispositivo** otto volte o finché non compare _Modalità sviluppatore_.
4. Attiva adb da lì.

Con alcune versioni del firmware si attiva anche adb via rete, quindi puoi lasciare chiusa la custodia.

Per verificarlo, esegui `adb connect <panel-ip>:5555` sul computer. Trovi l’indirizzo del pannello nell’elenco dei dispositivi connessi al router.

Se la connessione riesce, salta i comandi del passaggio 2. Altrimenti, segui la procedura USB per i firmware meno recenti. Sul 120P, questa procedura può cancellare le app e le impostazioni.

**Firmware meno recenti:** usa la porta USB all’interno della custodia.

1. Togli corrente tramite l’interruttore del quadro elettrico. Lascia la corrente disinserita finché il pannello è collegato a un computer.
2. Sull’86P, rimuovi le viti posteriori e scollega il connettore del touchscreen. La porta si trova dietro il coperchio posteriore e la scheda elettronica.
3. Collega il computer tramite USB. Sul 120P, questa operazione può cancellare le app e le impostazioni del pannello.

Anche la porta del 120P si trova all’interno della custodia, ma il passaggio 2 riguarda solo l’86P.

**Solo se l’app eWeLink non offre la modalità sviluppatore** (come segnalato per alcuni firmware dalla versione 1.4 in poi), forza l’avvio in modalità di ripristino. **Questa operazione cancella le app e le impostazioni del pannello.** Ripristina anche il firmware della partizione di ripristino, spesso la versione meno recente fornita con il pannello.

1. Scarica [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) sul computer.
2. Togli corrente tramite l’interruttore del quadro elettrico, poi apri la custodia e collega un computer tramite USB. Lascia la corrente disinserita finché il computer è collegato.
3. Interrompi e ripristina l’alimentazione del pannello **cinque volte** durante l’animazione di avvio Sonoff. Non usare mai l’interruttore del quadro elettrico per questa operazione mentre la custodia è aperta.
4. Durante l’avvio in modalità di ripristino, esegui `adb install ultra-small-launcher.apk`.
5. Dopo il riavvio, imposta quel launcher (l’app della schermata Home) come predefinito.
6. Vai in _Impostazioni, Sistema, Informazioni sul tablet, Numero build_, tocca sette volte quest’ultima voce e attiva il debug USB.

<a id="2-switch-to-network-adb"></a>

### 2. Passa ad adb via rete

Esegui questi comandi sul computer mentre adb funziona tramite USB:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Per installare una tua app, esegui `adb -s <panel-ip>:5555 install your-app.apk`.

### 3. Root

L’accesso root è facoltativo. L’app del pannello [si installa e funziona anche senza](/it/hardware/guides/root-access/#what-root-is-for). Su questo pannello, l’accesso root permette all’app di spegnere del tutto la retroilluminazione.

L’accesso root è permanente, anche dopo un ripristino delle impostazioni di fabbrica. I pannelli con accesso root registrati su eWeLink [perdono anche alcune funzioni cloud in modo definitivo](/it/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

Per ottenere l’accesso root, l’app del pannello ha bisogno di un’installazione permanente di `su`, il programma che concede alle app i permessi di root. La versione provata è **SuperSU `su` 2.76**:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Non disattivare le app eWeLink (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) finché adb e `su` non funzionano entrambi in modo affidabile. Ti serve anche un altro modo per tornare alla schermata Home e andare indietro, come le azioni di navigazione dell’app del pannello. Sul firmware 4.x, se disattivi `com.eWeLinkControlPanel`, il gateway Zigbee può rimanere spento a meno che non sia attivo l’[interruttore del router Zigbee](#zigbee-gateway).

Fonti: le guide di blakadder sull’[installazione manuale delle app](https://blakadder.com/nspanel-pro-sideload/) e sui [segreti del pannello](https://blakadder.com/nspanel-pro-secrets/).

<a id="webview-update-this-first"></a>

## WebView: aggiornalo prima di tutto

Il WebView di sistema visualizza la plancia. L’installazione e gli aggiornamenti dell’app del pannello avviati da Home Assistant possono installare un WebView di cui è stata verificata la compatibilità.

Se l’aggiornamento resta incompleto, scegli **Riprova** nella riparazione relativa all’aggiornamento del pannello. L’[alternativa manuale](/it/hardware/guides/update-the-webview/#manual-fallback) è un aggiornamento tramite adb.

Un 86P con firmware 3.5.1 aveva Chromium 107 (`107.0.5304.105`) preinstallato, troppo vecchio per una plancia Home Assistant attuale. Dopo un aggiornamento tramite adb, esegue Chromium 138. Controlla prima la versione installata.

<a id="variants-86p-and-120p"></a>

## Varianti: 86P e 120P

|                                | 86P                                                            | 120P                                                                                     |
| ------------------------------ | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Schermo                        | **480×480** quadrato, circa 4 pollici, 160 dpi, solo verticale | **750×1334** verticale, 240 dpi (valore forzato a 250), disponibile anche in orizzontale |
| Chip                           | Rockchip **PX30**                                              | Rockchip **RK3326-S**, stessa famiglia                                                   |
| `ro.product.version`           | `NSPanel86P_x.y.z` o `s6_android_x.y.z`                        | `NSPanel120P_x.y.z`                                                                      |
| Immagini complete del firmware | Fino alla **3.0.0** e versione **4.0.12**                      | Solo **4.0.12**                                                                          |

Entrambi hanno:

- Android 8.1 (API 27), arm64-v8a, 2 GB di RAM e circa 3,5 GB di spazio di archiviazione in `/data`
- Zigbee 3.0, Wi-Fi e Bluetooth, ma niente NFC, IR, Ethernet o rete cellulare
- un microfono e un altoparlante compatibili con l’[assistente vocale](/it/manage/voice-assistant/)

Entrambi riportano `px30_evb` come modello. Per distinguerli, controlla le dimensioni dello schermo o esegui `adb shell getprop ro.product.version`.

<a id="firmware-quirks-by-version"></a>

### Particolarità del firmware per versione

Per entrambi i modelli, la scelta più prudente è mantenere la versione **4.0.12**. Prova prima ogni versione più recente su un solo pannello. La procedura di flash è stata verificata sull’hardware solo fino alla versione **4.4.0**.

La tabella usa i numeri di versione mostrati nell’app eWeLink, non quelli di `ro.product.version`.

| Firmware             | Cosa cambia                                                                                                                                                                                                                                                              | Cosa fare                                                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **1.4 e successive** | È stata segnalata la rimozione della modalità sviluppatore, ma alcuni proprietari confermano che funziona sulle versioni 1.7.0 e 3.4.0. I firmware 4.x esaminati la includono ancora                                                                                     | [Prova prima con l’app eWeLink](#gaining-adb-and-root-access). La procedura alternativa **cancella le app e le impostazioni del pannello**. |
| **4.0.0**            | Include lo store di app F-Droid                                                                                                                                                                                                                                          | Verifica che le versioni **APP** e **OS** siano entrambe 4.0.0 o successive.                                                                |
| **4.5.1 e 4.5.2**    | Molti proprietari segnalano cicli di riavvio su entrambi i modelli, con intervalli di circa 10–60 minuti. Il problema non è stato riprodotto qui                                                                                                                         | Usa la versione 4.0.12 o prova una versione successiva su un solo pannello.                                                                 |
| **4.5.3**            | Rilevamento automatico dei dispositivi Matter. Aggiorna il firmware di sistema sul 120P, ma solo le app sull’86P                                                                                                                                                         | Non ci sono prove di cicli di riavvio per questa specifica versione.                                                                        |
| **4.6.0**            | Local Web Portal all’indirizzo `nspanelpro.local`. Permette di gestire l’esportazione tramite MQTT Discovery verso Home Assistant e il Matter Bridge, entrambi [introdotti nella versione 4.1.0](/it/hardware/firmware/nspanel-pro/)                                     | La versione 4.6.2 aggiorna solo le app.                                                                                                     |
| **4.7.0**            | Controllo dell’interruttore BASIC-1GS dallo schermo. [Alcuni proprietari segnalano](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) problemi di connessione dei sottodispositivi, ancora da verificare                                                     | Un riavvio ha risolto il problema per alcuni proprietari, ma non per tutti.                                                                 |
| **4.8.0**            | Rotazione dello schermo, supporto per più dispositivi Zigbee e controllo di Smart Security da Home Assistant. Il personale di eWeLink [ha descritto un’opzione di aggiornamento automatico](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | La stabilità è sconosciuta. Controlla l’impostazione di aggiornamento automatico, altrimenti il pannello potrebbe aggiornarsi da solo.      |
| **4.9.x**            | `com.eWeLinkControlPanel` aggiunge un gateway Bluetooth BTHome                                                                                                                                                                                                           | Se sul pannello è in esecuzione un proxy Bluetooth, disattiva quell’app. Prima leggi [quando puoi farlo in sicurezza](#3-root).             |

Consulta il [registro delle modifiche di Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) per le note di rilascio e [Firmware NSPanel Pro](/it/hardware/firmware/nspanel-pro/) per i download e la procedura di flash. Prima di cambiare firmware, leggi [Backup e ripristino del firmware](/it/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Non usare `rkdeveloptool` su questo pannello.

Usa il firmware previsto per il modello esatto. Tuya S6E e T6E hanno hardware diverso e la compatibilità con questi modelli non è stata verificata. Seaky avverte che un aggiornamento Sonoff [potrebbe impedire l’avvio di una variante diversa del T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Segnalazioni dei proprietari: [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) e [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

<a id="zigbee-gateway"></a>

## Gateway Zigbee

Con l’app del pannello installata, il pannello può funzionare da **router** Zigbee ed estendere la rete ZHA o Zigbee2MQTT esistente. Serve il firmware **2.2.0 o successivo**, che include il software del gateway Zigbee di Sonoff. Senza questo software, l’interruttore indicato sotto non compare.

1. Consenti l’associazione in ZHA o Zigbee2MQTT.
2. Attiva `switch.<panel>_zigbee_router`.
3. Sul firmware 4.x, seleziona anche **Richiedi associazione** nella scheda Configura dell’app del pannello. Con queste versioni, il solo interruttore non avvia la ricerca di una rete.

Il pannello compare quindi come router in ZHA o Zigbee2MQTT. Se dopo 15 minuti non si è associato, riprova o disattiva l’interruttore. I tentativi ripetuti di associazione possono consumare molta CPU.

Con le versioni del firmware 3.x e precedenti, l’app del pannello può disattivare l’interruttore se il gateway non funziona correttamente. Il sensore `sensor.<panel>_zigbee_gateway_health` mostra lo stato del gateway. Se la struttura del gateway 4.x non viene riconosciuta, il sensore riporta `unknown`.

L’app del pannello supporta la struttura del gateway presente nella versione 4.0.12. Una versione 4.x successiva potrebbe richiedere un aggiornamento dell’app. Fonti della comunità: segnalazioni sugli strumenti di seaky [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) e [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255).

Per questo pannello non è documentato alcun Thread Border Router.

**Uso elevato della CPU con il firmware originale 3.8.0:** un proprietario [ha confermato un difetto nel watchdog Zigbee del produttore](https://github.com/panel-assistant/android/issues/34) su un 120P. Il watchdog può occupare un intero core della CPU e impedire il ripristino di Zigbee. Un riavvio risolve il problema solo temporaneamente.

Le verifiche della comunità non hanno rilevato il difetto nelle versioni 4.0.12 e 4.6.0. L’app del pannello può avvisarti quando rileva questo difetto. Prima di tentare una riparazione, consulta [Ottimizzazione delle prestazioni](/it/manage/performance/).

**Se passi da NSPanelTools:** rimuovilo prima di attivare i controlli dello schermo e dei sensori di Panel Assistant. Se NSPanelTools ha installato un gateway in `/vendor`, il gateway rimane e Panel Assistant può usarlo.

Se preferisci eseguire sul pannello un coordinatore Zigbee2MQTT o ZHA completo, consulta [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Sostituisce il gateway del produttore.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Sensori: l’app legge direttamente luce e prossimità

L’app del pannello legge i valori di luce e prossimità senza accesso root. È presente anche un accelerometro, ma non ci sono sensori di temperatura o umidità.

Esegui la configurazione guidata del sensore di prossimità, perché le letture variano tra esemplari, modelli e versioni del firmware. Un valore alto a riposo è normale.

- **Firmware meno recenti:** letture su più livelli.
- **Dalla 3.0.0 circa o dalla 3.4 (le segnalazioni variano) fino alla 4.0.12:** per lo più solo vicino o lontano. Un proprietario di un 86P aveva ancora letture su più livelli sulla versione 3.7.0.
- **4.0.12:** tornano le letture su più livelli sull’86P. Il 120P continua a indicare solo vicino o lontano.

Fonti: segnalazioni sugli strumenti di seaky [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) e [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262).

## LED

Non è stato trovato alcun LED RGB controllabile.

<a id="performance-expectations"></a>

## Prestazioni attese

Tra i pannelli pienamente supportati, questo è quello con le [prestazioni più basse](/it/hardware/#performance-comparison). Le plance grandi con molte schede, immagini di grandi dimensioni o grafici dello storico che coprono lunghi periodi possono andare a scatti e ricaricarsi. Inizia dal filtro automatico delle entità della plancia descritto in [Ottimizzazione delle prestazioni](/it/manage/performance/).

<a id="also-sold-as"></a>

## Venduto anche come

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
