---
title: Inviare un dump del firmware
description: Raccogli tramite ADB un dump in sola lettura del firmware Android e caricalo in privato per contribuire al supporto di un nuovo pannello a parete.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Inviaci il firmware del tuo pannello Android se Panel Assistant non lo supporta. Fai lo stesso se mancano sensori, relè, pulsanti, LED o controlli della luminosità.

Lo script si limita a leggere i dati dal pannello e non modifica nulla. Esclude i tuoi file personali, le password e gli account e rimuove i numeri di serie e gli indirizzi di rete che riconosce. Alcuni numeri e indirizzi possono sfuggirgli e i suoi report possono riportare il nome dell’app aperta sul pannello.

Per sicurezza, [controlla prima il file](#check-the-file-before-you-upload).

Solo lo sviluppatore di Panel Assistant può aprire il file che carichi. Il servizio di archiviazione lo elimina dopo 60 giorni, ma lo sviluppatore può conservarne una copia privata.

<a id="1-get-a-submission-key"></a>

## 1. Ottenere una chiave di invio

Invia un messaggio diretto allo sviluppatore di Panel Assistant su [Discord](https://panel-assistant.io/go/discord) indicando marca e modello del pannello. Per impostazione predefinita, la chiave che ricevi è valida per **7 giorni** e consente **5 tentativi di caricamento**.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Collegare il pannello tramite ADB

[Attiva il debug ADB](/it/install/prepare-a-panel/), poi [collegati tramite USB o rete](/it/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Prima di aprire il pannello o collegare un cavo USB, disattiva l’interruttore del quadro elettrico che alimenta il pannello.** Non collegare mai contemporaneamente il pannello alla rete elettrica e alla porta USB del computer. Se hai un Sonoff NSPanel Pro 120P, usa la rete perché il collegamento USB può cancellare le app e le impostazioni del pannello.

Su macOS o Linux, [installa prima `adb`](/it/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

Su Windows, esegui prima questi comandi in PowerShell:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Poi apri **Git Bash** dal menu Start e usalo per tutti i comandi seguenti. Non usare PowerShell né il Prompt dei comandi. Lo script del passaggio 3 funziona anche nel Sottosistema Windows per Linux (WSL).

Verifica che il pannello compaia nell’elenco:

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Eseguire lo script

Sostituisci `<KEY>` con la tua chiave. Lo script salva un file `.tar` nella cartella da cui lo esegui, ne mostra il percorso completo e poi lo carica:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

Il file può occupare da 500 MiB a 2 GiB. Se la connessione è lenta, invia un insieme di dati ridotto di circa 100–250 MiB:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Se il caricamento non riesce, [carica di nuovo il file salvato](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Controllare il file prima di caricarlo

Completa prima il passaggio 2. Questo comando salva un unico file `.tar` sul computer senza caricare nulla:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Estrai l’archivio usando il nome del tuo file:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Leggi i file `.txt` in `probe`, che contengono i dati letti dal pannello. Gli archivi in `probe` e `fs` contengono la descrizione dell’hardware e i file di sistema del pannello. Poi [carica il file salvato](#upload-a-saved-file).

Se il pannello dispone già dell’accesso root, [lo script](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) copia anche le partizioni di avvio.

<a id="upload-a-saved-file"></a>

## Caricare un file salvato

Usa il nome del tuo file e la tua chiave:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Questo comando riavvia il caricamento senza copiare di nuovo i dati dal pannello. Puoi usare la stessa chiave e ogni volta che riprovi consumi un tentativo di caricamento.
