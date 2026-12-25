---
title: Recuperare un pannello bloccato
description: Come recuperare un pannello Android da parete bloccato, partendo dalla sicurezza elettrica e dai rimedi che preservano i dati.
sidebar:
  label: Recuperare un pannello bloccato
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Schermo nero, schermata iniziale bloccata o aggiornamento fermo? Leggi prima le indicazioni di sicurezza qui sotto.

Collega una tastiera USB e prova l’[opzione A](#option-a-plug-in-a-usb-keyboard). Se non funziona, prova l’[opzione B](#option-b-recover-over-adb) con un computer.

<a id="safety-and-cables-first"></a>

## Controlla prima la sicurezza e i cavi

:::danger
**Disinserisci l’interruttore generale del quadro elettrico** e rimuovi il pannello dalla scatola da incasso. Fallo prima di aprire il coperchio posteriore o di collegare al pannello il cavo USB del computer. Se la porta USB si trova dietro la piastra di fissaggio con il collegamento alla rete elettrica, non collegare mai contemporaneamente il pannello alla rete elettrica e alla porta USB del computer.
:::

- **Usa un cavo USB che supporti il trasferimento dati.** Il computer non può rilevare il pannello con un cavo per la sola ricarica.
- **Usa la porta OTG per collegare il computer.** Spesso è una porta USB-C o micro-USB incassata.

<a id="stage-1-rescue-without-wiping"></a>

## Fase 1: recupera il pannello senza cancellare i dati

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Opzione A: collega una tastiera USB

Collega una normale tastiera USB alla porta USB o OTG del pannello. Se serve, usa un adattatore.

- **`Win + I`**: apre le Impostazioni di Android (da Android 14 in poi).
- **`Win + N`**: sui pannelli meno recenti, apre il pannello delle notifiche. Fai clic sull’icona dell’ingranaggio per aprire le Impostazioni.
- **`Alt + Tab`**: passa a un’altra app quando quella in primo piano è bloccata.
- **`Win + Backspace`** e **`Win + Enter`**: rispettivamente Indietro e Home.
- **Frecce Su e Giù** e **Invio**: consentono di spostarsi nei menu di ripristino di Android.

<a id="option-b-recover-over-adb"></a>

### Opzione B: recupera il pannello tramite ADB

ADB invia comandi dal computer al pannello. Installa Android Platform Tools (`adb`) sul computer:

- **Windows**: scarica il [file ZIP di Platform Tools](https://developer.android.com/tools/releases/platform-tools). Estrailo in `C:\platform-tools`, poi apri **PowerShell** in quella cartella.
- **macOS**: esegui `brew install --cask android-platform-tools` in Terminale.
- **Linux (Debian/Ubuntu)**: esegui `sudo apt install adb fastboot`.

Se nelle impostazioni del pannello è attiva l’opzione **Mantieni ADB disattivato**, disattivala. Quando il pannello è connesso a Home Assistant, questa opzione blocca ADB sia via rete sia via USB.

Esegui **uno solo** dei blocchi qui sotto, in base al computer e alla connessione. Il blocco imposta `TARGET`, che servirà per i comandi successivi. Trovi l’indirizzo IP del pannello nell’elenco dei dispositivi del router.

Su questi pannelli ADB via rete è già attivo all’avvio:

- Smatek S9E con `1.0.2` e `1.1.0`
- Sunworld YC-SM55P con Android 14 `V0.02` (è attivo anche ADB via USB)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro con la modalità sviluppatore attiva

Su tutti gli altri pannelli, apri le Impostazioni con l’[opzione A](#option-a-plug-in-a-usb-keyboard), poi [attiva il debug](/it/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS e Linux, via rete:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS e Linux, via USB-OTG:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, via rete:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, via USB-OTG:**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Il pannello dovrebbe comparire nell’elenco con lo stato `device`. Se compare `unauthorized`, tocca **Consenti** sullo schermo del pannello. Se l’elenco è vuoto, ricontrolla il cavo e la porta OTG.

Esegui solo il gruppo di comandi adatto al problema. Nessuno di questi comandi cancella i dati delle app.

Su Windows, usa `.\adb.exe -s $TARGET` al posto di `adb -s "$TARGET"` e `$VAR = "value"` al posto di `VAR=value`.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

<a id="removing-a-broken-app-or-standalone-webview-update"></a>

## Rimuovere un’app difettosa o un aggiornamento autonomo di WebView

La disinstallazione **cancella definitivamente le impostazioni e i dati locali dell’app interessata**. Prova prima `pm disable-user` come descritto sopra. Disinstalla solo un’app di terze parti difettosa o un aggiornamento autonomo di WebView difettoso, e solo se non ti servono i relativi dati.

Per rimuovere Panel Assistant, usa invece **Rimuovi da questo pannello** in Home Assistant. Leggi [cosa controllare prima della rimozione](/it/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Fase 2: procedure di ripristino del produttore

Ricorri a queste procedure solo se non riesci a raggiungere il pannello con la fase 1. **Sia il ripristino di fabbrica sia la scrittura di un’immagine completa cancellano i dati utente sul pannello.**

Su Sonoff, Smatek S9E o Tuya TPA10, ADB potrebbe ancora rispondere. In tal caso, esegui `adb -s "$TARGET" reboot recovery` o `adb -s "$TARGET" reboot loader`. Altrimenti, cerca il tuo pannello qui sotto.

Dopo aver ripristinato il firmware, attendi **da 3 a 5 minuti** per il primo avvio di Android senza interrompere l’alimentazione. Togliere corrente durante il primo avvio può far ripartire i cicli di ripristino sulle schede Sonoff e Smatek. Scollega il cavo USB del computer prima di rimontare il pannello sulla scatola da incasso.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P e Gen2 86

- **Se ADB non risponde:** per avviare il ripristino di fabbrica, interrompi l’alimentazione durante **5 avvii consecutivi**. **Questa procedura cancella tutto il contenuto del pannello, compresi Panel Assistant e le sue impostazioni.** Il pannello torna al firmware della partizione di ripristino, spesso la versione precedente con cui è stato fornito.
  1. Tieni chiuso l’involucro e lascia scollegato il cavo USB. Togli l’alimentazione mentre è visibile il logo di avvio, prima che Android finisca di caricarsi.
  2. Attendi 5 secondi, poi ridai corrente.
  3. Ripeti 5 volte.
- **Ripristino via USB (solo 86P o 120P):** scollega l’alimentazione di rete, collega USB-OTG e segui le [note sul firmware per pannello](/it/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Non usare `rkdeveloptool` su nessuno di questi pannelli.
- **Non cancellare mai** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` o `misc`.
- **Non scrivere mai** file radio `.gbl` per Gen 1 MG21 su un pannello Gen2 MG24.

Per saperne di più: [pannelli Sonoff](/it/hardware/panels/sonoff/).

### Smatek S9E

- **Solo con `1.0.2`:** interrompere l’alimentazione durante l’avvio per 5 volte avvia il ripristino. **La versione `1.1.0` elimina questa possibilità.**
- **Controlla il tipo di alimentazione** prima di collegare USB-OTG: rete elettrica (`100–240 V`) o PoE/DC (`S9PE-NZ`).
- **Se ADB non risponde:** scollega l’alimentazione di rete e ripristina un’immagine di fabbrica completa `.img` via USB-OTG con [`RKDevTool` su Windows](#setting-up-rockchip-tools-rockchip-panels-only). Chiedi all’assistenza Smatek l’immagine per il tuo modello esatto.
- **Con `1.1.0`, mantieni almeno 100 MB liberi su `/data`.** Con meno spazio, `storage_detection.sh` può cancellare `/data` se l’avvio non si completa entro 180 secondi.
- **Non cancellare mai** `vendor_storage`, `security`, `trust` o `baseparameter`.

Per saperne di più: [Smatek S9E](/it/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T e SMT156

**Non cancellare né formattare mai la partizione `updatekey`.**

1. Configura gli [strumenti Rockchip](#setting-up-rockchip-tools-rockchip-panels-only).
2. Se ADB risponde ancora, fai clic su **Switch** in `RKDevTool` o esegui `adb -s "$TARGET" reboot loader`.
3. Altrimenti, tieni premuto il **pulsante di aggiornamento incassato nel foro** con una graffetta o uno strumento per estrarre la SIM mentre colleghi la porta USB-OTG al computer. Rilascialo quando `RKDevTool` mostra `Found One LOADER Device` o `rkdeveloptool ld` mostra `Loader`.
4. Su Windows, usa `RKDevTool` (`Upgrade Firmware`) per scrivere l’immagine di fabbrica completa `.img` del fornitore per il tuo modello esatto.

Per saperne di più: [Electron WF2489T](/it/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Se ADB risponde, puoi [ripristinare il tuo backup](/it/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). Altrimenti, non si conoscono procedure di ripristino.

### Sunworld / Portworld YC-SM55P

- **Se ADB non risponde:** scollega l’alimentazione e apri il coperchio posteriore. Tieni premuto l’interruttore interno `RECOVERY` mentre alimenti il pannello tramite USB-OTG per entrare in modalità Loader/Recovery. L’interruttore `MASKROM` serve per il recupero Rockchip a basso livello.
- **Non è possibile installare APK a 32 bit.** È normale, perché Android 14 `V0.02` supporta solo `arm64-v8a`.

Per saperne di più: [Sunworld YC-SM55P](/it/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Non premere il pulsante incassato nel foro.**
- **Per entrare nella modalità di ripristino di Android:** tieni premuto il **pulsante fisico in basso a destra** mentre accendi il pannello alimentandolo dalla **piastra a parete**.
- **Per entrare in modalità Rockchip Loader:** stacca il pannello dalla piastra a parete. Tieni premuto lo stesso pulsante mentre colleghi **solo l’alimentazione USB-C**. Poi usa `RKDevTool` via USB-C OTG o [ripristina il tuo backup](/it/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Non cancellare mai `vendor_storage`.** Non combinare mai immagini `boot`, `dtbo` e `vbmeta` di revisioni hardware diverse.
- **Prima di accettare un aggiornamento del produttore**, consulta la [scheda del TPA10](/it/hardware/panels/tuya/tpa10/). Gli aggiornamenti del produttore `2.9.604` e `3.x` sostituiscono la build `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Famiglia Shelly Wall Display

- **Se il pannello è connesso alla rete:** usa la procedura di ripristino Shelly sul dispositivo o la richiesta HTTP locale `POST /rpc/Shelly.FactoryReset`.
- **Se ADB risponde:** disattiva o rimuovi l’app difettosa e riattiva `cloud.shelly.stargate`.
- **Con i firmware `2.8.6` e `2.8.7`:** il ripristino di fabbrica **non** riporta `/system/priv-app` alla versione `2.8.5`. `Shelly.UninstallAllUpdates` è stato rimosso.
- Shelly non pubblica immagini ufficiali complete per il ripristino di fabbrica su Rockchip o MediaTek.
- **V2 / X2i:** interrompere l’alimentazione durante cinque avvii **non** attiva il ripristino.
- **Non copiare mai** le partizioni `security` o `trust` da un esemplare all’altro.

Per saperne di più: [pannelli Shelly Wall Display](/it/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Famiglia Meta Portal

**Non ripristinare alle impostazioni di fabbrica un Meta Portal funzionante** senza aver verificato che i server di accesso di Meta attivino ancora il tuo account. Il ripristino cancella la configurazione iniziale e lascia il pannello bloccato sulla schermata di accesso online a Meta.

Riavvia il pannello o recuperalo tramite ADB via USB-C (`Settings → Debug → ADB enabled`). Il bootloader è bloccato, quindi non puoi scrivere un’immagine.

Per saperne di più: [Meta Portal](/it/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View e Amazon Echo Show (LineageOS)

Solo per i dispositivi su cui è già in esecuzione LineageOS.

1. Tieni premuto **Volume su** (o **Volume giù**, secondo il modello) all’accensione per entrare nella modalità di ripristino di LineageOS.
2. Scegli **Applica aggiornamento → Applica da ADB**.
3. Esegui `adb -s "$TARGET" sideload lineage.zip`. Il comando ripara il sistema senza cancellare i tuoi dati.

Per saperne di più: [Lenovo ThinkSmart View](/it/hardware/panels/lenovo/thinksmart-view/) e [Amazon Echo Show](/it/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Configurare gli strumenti Rockchip (solo per pannelli Rockchip)

- **Windows**: installa il driver Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), poi **riavvia Windows**. Apri [`RKDevTool`](/it/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) e cerca `Found One LOADER Device` o `Found One MASKROM Device`.
- **Debian o Ubuntu**: esegui `sudo apt install rkdeveloptool`.
- **macOS**: compila lo strumento come descritto in [Configurare rkdeveloptool](/it/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool).

Su macOS e Linux, `rkdeveloptool ld` mostra `Loader` o `Maskrom` quando il pannello è collegato. Lo strumento non può installare un’immagine di fabbrica completa. Per farlo, usa `RKDevTool` su Windows.

Prima di scrivere anche una sola partizione, leggi [Backup e ripristino del firmware](/it/hardware/guides/firmware-backup-and-restore/). Non cancellare mai `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` o `updatekey` e non scrivere mai queste partizioni usando immagini di un altro pannello.

Se nessuna di queste procedure funziona, consulta [Sostituire un pannello guasto](/it/manage/replace-a-panel/).
