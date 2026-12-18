---
title: Inviare un dump del firmware
description: Raccogli tramite ADB un dump in sola lettura del firmware Android, con i dati sensibili oscurati, e caricalo in privato per contribuire al supporto di un nuovo pannello a parete.
---

Se Panel Assistant non supporta ancora a dovere il tuo pannello a parete Android o non ne ha ancora mappato sensori, relè, pulsanti, LED o controlli della luminosità, puoi condividere un dump del firmware in sola lettura. In questo modo possiamo aggiungere un profilo hardware o un driver senza bisogno del pannello fisico.

Lo script di raccolta è distribuito con licenza Apache-2.0. Opera in sola lettura sul pannello, esclude la memoria personale e le partizioni specifiche del dispositivo e non carica alcun dato a meno che tu non fornisca esplicitamente una chiave o un URL di caricamento. Lo script si trova nel repository Android pubblico e `https://panel-assistant.io/go/dump-firmware` reindirizza direttamente allo script su GitHub. Puoi leggere [tools/dump-android-firmware.sh su GitHub](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) prima di eseguirlo o avviarlo prima in modalità locale per esaminare l’archivio `.tar`.

## Riservatezza e dati raccolti

Lo script legge soltanto dal pannello tramite ADB. Non scrive sul pannello, non installa nulla, non modifica le impostazioni e non riavvia il dispositivo.

### Dati raccolti

- **Diagnostica (`probe/`).** Kernel, SoC, sysfs, `/dev`, topologia degli input, dell’audio e dello storage, `pm list packages -s` (solo pacchetti di sistema), `pm list features`, `cmd overlay list`, `getprop`, `/proc/cmdline` e `/proc/cpuinfo` con i dati sensibili oscurati, `/sys/firmware/devicetree/base` filtrato e output grezzo di `dumpsys` per `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` e `webviewupdate`. L’output grezzo di `dumpsys` (in particolare `dumpsys input` e `dumpsys display`) riflette lo stato corrente del sistema e può includere il nome del pacchetto dell’app o della finestra in primo piano.
- **Alberi di directory e partizioni del firmware (`fs/`, `raw_partitions/`).** Lo script legge gli alberi di directory del firmware di sistema da un elenco chiuso di percorsi (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm` e `/oem`, che contengono librerie HAL, file del framework e APK di sistema essenziali). Se l’accesso root è già disponibile (`uid=0` o `su`), copia anche le partizioni della catena di avvio comprese nell’elenco (`boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` e le relative varianti dello slot `_a`, oltre a `resource` e `logo`). Legge la partizione grezza `super` solo quando passi esplicitamente `--include-super`. Senza accesso root si limita a ciò che può leggere la `shell` ADB standard (`uid=2000`) e non esegue mai `adb root`.

### Memoria esclusa e dati oscurati

- **Memoria e partizioni escluse.** Lo script legge dalla memoria solo gli alberi di directory di sistema e le partizioni di avvio incluse negli elenchi qui sopra (e `super` con `--include-super`). Non legge `/data`, `/sdcard`, `/storage`, `/cache`, APK e dati delle app utente, account, password Wi-Fi, credenziali di Home Assistant o partizioni del produttore specifiche del dispositivo, dedicate al DRM o alla calibrazione (come `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` e `metadata`). Come indicato nella sezione sulla diagnostica, il testo prodotto da `dumpsys` può comunque riportare il nome dell’app o della finestra in primo piano.
- **Identificativi oscurati.** Prima della creazione dell’archivio, i numeri di serie (`ro.serialno`, `dsn`, `usid`, `imei`, `meid`) e gli indirizzi MAC, IP, del gateway e del DNS vengono oscurati in `getprop` e `/proc/cmdline`. In `/proc/cpuinfo` il valore di `Serial` viene sostituito con `<REDACTED>`, lasciando visibile la riga. Le copie dell’albero dei dispositivi escludono i file il cui nome corrisponde a `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` o `*ethaddr*`/`*ETHADDR*`.
- **Deposito temporaneo e archiviazione privati.** Gli archivi caricati vengono conservati in uno spazio temporaneo accessibile solo allo sviluppatore di Panel Assistant, da cui sono eliminati automaticamente dopo 60 giorni. Il progetto può conservarne una copia nell’archivio privato dei firmware per mantenere il supporto del pannello.
- **Nessun caricamento automatico.** Se non passi né `--upload-key` né `--upload-url`, lo script scrive soltanto un file `.tar` sul tuo computer.

## 1. Ottenere una chiave di invio

Per caricare direttamente l’archivio senza incorrere nei limiti di dimensioni dei servizi di condivisione, invia un messaggio diretto allo sviluppatore di Panel Assistant su [Discord](https://panel-assistant.io/go/discord) indicando marca e modello del pannello. Riceverai una chiave di invio temporanea (per esempio `PA-XXXX-XXXX`).

- Ogni chiave è valida per **7 giorni** e consente fino a **5 tentativi di caricamento**. Se la connessione si interrompe, puoi riprovare con la stessa chiave.
- Lo script crea l’archivio locale `.tar` e ne calcola l’hash prima di richiedere un URL di caricamento. Se la connessione ADB non riesce, non consumi alcun tentativo.

## 2. Collegare il pannello tramite ADB

Assicurati che il debug ADB sia attivo sul pannello e che `adb devices` lo elenchi (via USB o rete). Se non hai mai attivato il debug, consulta [Prepara il pannello](/it/install/prepare-a-panel/).

## 3. Eseguire lo script di raccolta

### Linux, macOS e Windows (Git Bash)

Esegui il comando qui sotto sostituendo `<KEY>` con la chiave che hai ricevuto su Discord.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Connessioni lente (`--lite`)

Un dump completo del firmware può occupare da 500 MiB a 2 GiB, a seconda del pannello. Se la connessione è lenta, usa `--lite` per raccogliere un sottoinsieme di circa 100–250 MiB comprendente diagnostica hardware, proprietà, `etc/`, `framework/`, HAL, WebView e APK di sistema essenziali.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Esaminare l’archivio in locale prima del caricamento

Per esaminare l’archivio sul tuo computer prima di caricare qualsiasi dato, esegui lo script senza opzioni di caricamento e passa `--split-mb 0`. In questo modo crea un solo file `.tar` anche quando l’archivio è grande.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

L’archivio `.tar` contiene `probe/*.txt` e altri archivi (`probe/devicetree.tar.gz` e `fs/*.tar.gz` oppure `fs/*.tar.zst`). Il comando `tar -tf` sull’archivio principale mostra quindi solo i percorsi di primo livello. Estrai l’archivio in una directory vuota per leggere `probe/*.txt` (inclusi i file `dumpsys_*.txt`) ed elencare il contenuto degli archivi interni prima del caricamento.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

Una volta verificato il contenuto, carica lo stesso file `.tar` senza raccogliere nuovamente i dati del pannello e senza usare `adb`.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Se il trasferimento precedente non è riuscito, lo stesso comando `--retry-upload` riavvia il caricamento usando l’archivio locale esistente. Ogni nuovo tentativo usa uno dei 5 consentiti dalla chiave.

## Configurazione di Windows (Git Bash)

Non eseguire `curl ... | bash` direttamente in Windows PowerShell o nel Prompt dei comandi (`cmd.exe`). In Windows PowerShell, `curl` è un alias di `Invoke-WebRequest` e `bash` non è disponibile.

1. Installa **Git for Windows** (che include Git Bash e `curl`) e **Android Platform-Tools** (`adb`) da una finestra di PowerShell o del Terminale.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Apri **Git Bash** dal menu Start e usa quella finestra al posto di PowerShell o `cmd.exe`.
3. Verifica che `adb devices` rilevi il pannello, quindi esegui il comando per Linux, macOS e Git Bash indicato sopra.

Funziona anche il Sottosistema Windows per Linux (WSL). Se `adb` non è installato in WSL, lo script usa automaticamente `adb.exe` di Windows.
