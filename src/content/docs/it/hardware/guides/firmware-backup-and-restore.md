---
title: Backup e ripristino del firmware
description: Esegui via rete il backup di tutte le partizioni tranne userdata di un Tuya TPA10 o Electron WF1589T con root e ripristina una partizione con rkdeveloptool.
sidebar:
  label: Backup e ripristino del firmware
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Esegui il backup di un **Tuya TPA10** o **Electron WF1589T** con root tramite la tua rete, senza cavo USB. Non usare questi comandi su altri pannelli.

Questa pagina non fornisce procedure di backup completo per altri pannelli. Le [note per pannello](#per-panel-notes) riportano ciò che si sa su NSPanel Pro, Smatek S9E e Shelly. Se il pannello è bloccato, prova prima a seguire la guida [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/).

<a id="back-up-now"></a>

## Esegui subito il backup

Il backup non salva `userdata`, che contiene le tue app, le impostazioni e i file.

1. [Installa adb e connettiti al pannello](/it/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) via rete sulla porta TCP 5555. Il firmware o l’impostazione **Mantieni ADB disattivato** del pannello possono impedire la connessione.
2. Esegui `adb shell su 0 id`. Deve comparire `uid=0`, che indica che hai accesso root. In caso contrario, consulta la pagina del [TPA10](/it/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) o del [WF1589T](/it/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access).
3. Verifica che il pannello abbia spazio libero sufficiente per la sua partizione più grande, esclusa `userdata`.
4. Inserisci l’indirizzo del pannello nella prima riga. Poi esegui lo script in `bash` su Linux o macOS (su Mac digita prima `bash`). Lo script non è stato provato su Windows.

   ```bash
   IP=192.168.1.50         # replace with your panel's IP address
   DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
   mkdir "$DIR" && cd "$DIR" || exit 1
   adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
     || { echo "could not list partitions; stop"; exit 1; }
   # userdata holds /sdcard itself, so it cannot be copied this way
   tr -d '\r' < partitions.txt | grep -v '^userdata ' > inventory.txt
   [ -s inventory.txt ] || { echo "the partition list is empty; stop"; exit 1; }
   while read -r name dev extra; do
     case "$name" in ''|*[!A-Za-z0-9_.-]*) echo "bad partition name '$name'; stop"; exit 1 ;; esac
     case "$dev" in /dev/block/by-name/*|'') echo "$name did not resolve to a block device; stop"; exit 1 ;; esac
     case "$dev" in /dev/block/*) ;; *) echo "$name resolved to '$dev'; stop"; exit 1 ;; esac
     [ -z "$extra" ] || { echo "unexpected line for $name; stop"; exit 1; }
   done < inventory.txt || exit 1
   while read -r name dev; do
     echo "backing up $name ($dev)"
     size=$(adb -s "$IP:5555" shell "su 0 blockdev --getsize64 $dev" </dev/null) \
       || { echo "could not read the size of $name; stop"; exit 1; }
     size=$(printf '%s' "$size" | tr -d '\r\n')
     case "$size" in ''|*[!0-9]*) echo "could not read the size of $name; stop"; exit 1 ;; esac
     adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/$name.img && dd if=$dev of=/sdcard/$name.img bs=1M 2>/dev/null'" </dev/null \
       || { echo "reading $name failed; stop"; exit 1; }
     adb -s "$IP:5555" pull "/sdcard/$name.img" "./$name.img.part" </dev/null \
       || { rm -f "./$name.img.part"; echo "copying $name failed; the panel copy is kept; stop"; exit 1; }
     [ "$(wc -c < "./$name.img.part" | tr -d ' ')" = "$size" ] \
       || { rm -f "./$name.img.part"; echo "$name was not $size bytes; the panel copy is kept; stop"; exit 1; }
     mv "./$name.img.part" "./$name.img" || exit 1
     adb -s "$IP:5555" shell "rm /sdcard/$name.img" </dev/null \
       || echo "note: could not delete /sdcard/$name.img on the panel; $name.img here is complete"
   done < inventory.txt || exit 1
   echo "all $(wc -l < inventory.txt | tr -d ' ') partitions except userdata backed up and size-checked in $DIR"
   ```

5. Attendi la riga finale, che inizia con `all`. Se non compare, il backup è incompleto.
6. Conserva la cartella in un luogo sicuro.

Se lo script si interrompe, leggi l’ultimo messaggio. Se la copia non riesce, può rimanere un file `.img` in `/sdcard` sul pannello. Eliminalo dopo aver risolto il problema.

<a id="stop-unwanted-updates"></a>

## Ferma gli aggiornamenti indesiderati

Sospendendo gli aggiornamenti, rinunci anche alle relative correzioni di sicurezza. [Valuta quanto sono importanti rispetto all’accesso che potresti perdere](/it/hardware/firmware/#firmware-updates-and-capabilities). Un backup non dimostra che sia possibile tornare a una versione precedente o ripristinare l’accesso.

Per sospendere gli aggiornamenti su un **WF1589T**, prima [installa adb e connettiti al pannello](/it/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Poi disattiva il programma di aggiornamento.

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

Per riattivarlo, imposta di nuovo `IP` se hai aperto una nuova finestra del terminale, poi esegui il comando seguente.

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

Gli aggiornamenti del **TPA10** arrivano tramite `com.smartos.xinch.hardware` e `com.smartos.xinch.setting`, che gestiscono anche altre funzioni del pannello, compresi i pulsanti fisici. Lasciali entrambi attivi a meno che la connessione adb sia affidabile e tu abbia [un’alternativa ai pulsanti](/it/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Altrimenti rischi di perdere l’accesso al pannello.

Su un **NSPanel Pro 86P o 120P** con la versione `4.0.12`, seleziona **Impostazioni → Informazioni → Blocca aggiornamenti firmware** sul pannello.

Questo sito non fornisce istruzioni per sospendere gli aggiornamenti su NSPanel Pro Gen2 86, Smatek S9E o Shelly Wall Display.

<a id="if-you-ever-need-to-restore"></a>

## Se dovessi aver bisogno di un ripristino

Questa procedura vale solo per TPA10 e WF1589T. Ti servono un portatile e un cavo USB.

:::danger
Il ripristino è sperimentale. Nessuno ha ancora dimostrato che sia possibile un recupero completo su un pannello di riserva. Se puoi, provalo prima su un pannello di riserva. Non scrivere mai `uboot`, `trust`, un loader o una tabella delle partizioni, nemmeno dal tuo backup.
:::

1. Verifica di avere un backup completo di questo stesso pannello. Se non ce l’hai, [eseguine uno](#back-up-now) se Android si avvia ancora. Se Android non si avvia, fermati.
2. [Configura rkdeveloptool](#setting-up-rkdeveloptool) sul portatile.
3. Metti il pannello in modalità Loader.
   - **Android si avvia e ADB di rete funziona.** Esegui il comando seguente. Se hai aperto una nuova finestra del terminale, prima imposta `IP` sull’indirizzo del pannello.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **Il TPA10 non si avvia o ADB di rete non funziona.** Stacca il pannello dalla base a parete. Tieni premuto il **pulsante fisico in basso a destra** mentre colleghi **solo l’alimentazione USB-C** e non premere il pulsante nel foro incassato. Una porta USB con alimentazione insufficiente può far entrare il pannello in modalità Maskrom con lo schermo vuoto.
   - **Il WF1589T non si avvia o ADB di rete non funziona.** Fermati qui. Questa guida non consente di mettere il pannello in modalità Loader in queste condizioni.

4. Con il pannello collegato al portatile via USB, verifica la modalità.

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Prosegui solo se compare esclusivamente questo pannello, in modalità `Loader`. Se compare `Maskrom`, non eseguire `db`, `wl`, `wlx`, `gpt`, `ul` o `ef`. Per scrivere in questa modalità serve un file loader che non è ancora stato reperito e provato per questi pannelli.

5. Leggi le [note](#per-panel-notes) sul tuo pannello. Verifica il nome della partizione e assicurati che l’immagine sia il backup di quella partizione eseguito su questo stesso pannello.

   Questo esempio, da eseguire nella cartella del backup, ripristina `boot`.

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Se la scrittura non riesce, non riavviare il pannello. Usa sempre `wlx` per scrivere indicando il nome della partizione. Non usare `wl` per scrivere l’intero disco, perché potrebbe scrivere i dati nella posizione sbagliata.

<a id="reference"></a>

## Riferimenti

<a id="setting-up-rkdeveloptool"></a>

### Configurare rkdeveloptool

1. Prepara il computer.
   - **macOS:** esegui `brew install automake autoconf pkgconf libusb`.
   - **Linux (Debian o Ubuntu):** esegui `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`.
   - **Windows:** installa [WSL2](https://learn.microsoft.com/windows/wsl/about) e [`usbipd-win`](https://github.com/dorssel/usbipd-win). Passa la connessione USB del pannello a Linux con `usbipd bind`, poi `usbipd attach --wsl`. In WSL2 esegui il comando per Linux indicato sopra.
2. Compila lo strumento.

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Note per pannello

**Tuya TPA10** (rk3566, Android 11, eMMC da 7.28 GB `mmcblk2`)

- Per entrare in Android Recovery, tieni premuto il **pulsante fisico in basso a destra** mentre accendi il pannello dalla **base a parete**.
- Non cancellare mai `vendor_storage`. Contiene `tuya.uuid`, `tuya.key`, `tuya.fwkey` e `tuya.cmiit`.
- Non combinare mai immagini di `boot`, `dtbo` e `vbmeta` provenienti da revisioni hardware diverse, come M2E e M3.

**Electron WF1589T** (rk3576, Android 14, eMMC da 58.24 GB `mmcblk1`)

- Il punto di test per Maskrom non è ancora stato individuato.

**Smatek S9E** (rk3566, Android 11)

- Prova `adb connect <ip>:5555` prima di usare USB. ADB di rete è attivo all’avvio sia su `S9_Android_1.0.2` sia su `S9_Android_1.1.0`.
- Su `1.0.2`, cinque avvii interrotti attivano la modalità recovery. La versione `1.1.0` elimina questa funzione.
- Su `1.1.0`, lascia più di 100 MB liberi su `/data`. Sotto questa soglia, il pannello cancella `/data` se non completa l’avvio entro 180 secondi.
- Stacca l’alimentazione di rete prima di collegare il cavo USB.
- Non cancellare mai `vendor_storage`, `security`, `trust` o `baseparameter`. `vendor_storage` contiene lo stato salvato dei relè.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 e D1, Android 11)

- Shelly non pubblica immagini di recupero complete e cinque cicli di spegnimento e riaccensione non attivano la modalità recovery sull’X2i.
- Non fidarti di un backup dell’X2i letto via USB in modalità Loader. Dopo i primi 32 MiB vengono restituiti solo dati di riempimento, senza che venga segnalato alcun errore.
- Non scrivere mai `security` o `trust` provenienti da un altro pannello.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) e **Gen2 86** (RK3326-S, Android 11)

Non usare `rkdeveloptool`. Su un 86P o 120P che avvia ancora Android, [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) di seaky installa gli aggiornamenti ufficiali Sonoff. Il suo uso non è documentato per il ripristino di un backup né per il Gen2 86.

- **Aggiornamento via rete:** su un pannello con root, segui la procedura [Scrivere il firmware su un pannello](/it/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440), provata su un 120P fino alla versione `4.4.0`. Prova prima le versioni successive su un solo pannello che sei in grado di recuperare.
- **Usa il firmware per il modello esatto.** Un proprietario ha riferito che un aggiornamento per 120P ha superato la verifica su quello che sembrava essere un 86P, ma poi [è stata ripristinata la versione precedente](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky avverte che un aggiornamento Sonoff potrebbe non installarsi o impedire l’avvio di [una variante T6E diversa](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643).
- **Non passare dalla versione 3.5.0 o successiva a una versione precedente alla 3.0.0.** Seaky [avverte di non farlo mai](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Non dare per scontato che il pannello rifiuti un pacchetto precedente.
- **Non cancellare mai** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` o `vendor_storage`. Contengono dati di identità e calibrazione. Se cancelli `vendor_storage`, il pannello resta [su una schermata di fabbrica in cinese con codice QR](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Non installare mai un file `.gbl` per EFR32MG21 Gen 1** su una radio EFR32MG24 Gen 2.
- **Copia di una partizione:** usa `dd` per scrivere su un file sul pannello, poi `adb pull`. Inviare l’output di `dd` direttamente tramite `adb shell` corrompe l’immagine.
- **La modalità sviluppatore e il root sono permanenti**, anche dopo un ripristino di fabbrica. I pannelli con root registrati con eWeLink [perdono definitivamente anche alcune funzioni cloud](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Pannello bloccato sulla schermata QR:** installa un launcher tramite adb e connettiti al Wi-Fi. Riapri l’app eWeLink del pannello e [tocca alcune volte **Attiva**](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Spegnere il pannello cinque volte alla comparsa del logo Sonoff ripristina le impostazioni di fabbrica.** Il pannello torna al firmware di recupero, spesso la versione originaria. (Segnalazioni roottool [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) e [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Ciclo di recovery su un 86 PW:** un proprietario ha eseguito via USB `adb reboot sideload`, poi `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Ha [riferito di aver così sbloccato il pannello](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Non è chiaro se la recovery abbia installato l’app.
- **Un aggiornamento non supera la verifica:** controlla lo spazio libero e assicurati di aver copiato per intero il file giusto. Se anche il file corretto non supera la verifica, la causa potrebbe essere [un certificato di sistema cancellato o un guasto della memoria](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Ciclo di riavvii in cui la retroilluminazione si accende e poi si spegne e la recovery non risponde:** probabilmente la memoria è guasta. In genere [non è possibile recuperare il pannello](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Riscrittura diretta della memoria flash:** si usano RKDumper e Rockchip AndroidTool via USB in modalità Maskrom. Per il PX30 occorre cambiare il driver USB. ([Segnalazione roottool 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [segnalazione tools 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
