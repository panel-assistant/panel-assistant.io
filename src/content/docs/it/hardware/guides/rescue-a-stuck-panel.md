---
title: Recuperare un pannello bloccato
description: 'Guida semplice al recupero dei pannelli Android da parete senza pulsanti. Parti dalla sicurezza elettrica e dai rimedi che preservano i dati, prima di ricorrere alle procedure del produttore.'
sidebar:
  label: Recuperare un pannello bloccato
  order: 4
---

La maggior parte delle guide al recupero di Android inizia con «tieni premuti Volume giù e Accensione». I pannelli da parete raramente hanno questi tasti. Se lo schermo diventa nero, il launcher si blocca o un aggiornamento si ferma, è facile pensare che il pannello sia ormai inutilizzabile.

Nella maggior parte dei casi puoi recuperarlo. Parti dai controlli di sicurezza qui sotto e prova prima i rimedi che preservano i dati. Ricorri alla disinstallazione di un’app o al ripristino del produttore solo se il pannello è irraggiungibile in altro modo.

:::caution
Questa guida è rivolta a chi vuole recuperare il proprio pannello con gli strumenti standard di Android, una tastiera USB e le modalità di ripristino del produttore. Lo sblocco del bootloader, l’ottenimento dell’accesso root e l’aggiramento delle protezioni del produttore sono fuori dall’ambito della guida.
:::

## Controlla prima l’alimentazione e i cavi

Prima di usare qualsiasi strumento di recupero, verifica la sicurezza dell’alimentazione e controlla il cavo USB.

:::danger
**Disattiva l’alimentazione dall’interruttore del quadro elettrico** e rimuovi il pannello dalla scatola da incasso prima di aprire il coperchio posteriore o di collegare un cavo USB a un computer. Se la porta USB del pannello si trova dietro la piastra di fissaggio con il collegamento alla rete elettrica, non collegare mai contemporaneamente il pannello alla rete elettrica e alla porta USB del computer.
:::

- **Usa un cavo USB che supporti il trasferimento dati.** I cavi per la sola ricarica sono la causa più comune quando un computer non rileva il pannello. In caso di dubbio, prova prima il cavo con un telefono e verifica che trasferisca dati.
- **Usa la porta OTG.** Molti pannelli da parete hanno una porta USB per le periferiche (solo host) e una porta **OTG** separata (spesso USB-C o micro-USB incassata) per comunicare con il computer. Collega il computer alla porta OTG.

## Fase 1 — Recupera il pannello senza cancellare i dati

Nella maggior parte dei casi il pannello si blocca per un problema software, per esempio un launcher di terze parti bloccato, un aggiornamento difettoso di WebView, un’app della schermata iniziale disattivata o una dimensione di visualizzazione errata. Spesso Android è ancora in esecuzione. Prova prima questi rimedi reversibili, che preservano i dati delle app e non richiedono di riscrivere il firmware.

### Opzione A — Collega una tastiera USB senza usare un computer

Se il touchscreen è bloccato o ADB è disattivato, collega una normale tastiera USB alla porta USB o OTG del pannello. Se serve, usa un adattatore da USB-A a USB-C.

- **`Win + I`** apre direttamente le Impostazioni Android (da Android 10 in poi).
- **`Win + N`** apre il pannello delle notifiche. Fai clic sull’icona dell’ingranaggio per aprire le Impostazioni.
- **`Alt + Tab`** passa a un’altra app quando quella in primo piano è bloccata.
- **`Esc`** torna indietro e **`Win + Enter`** apre la schermata iniziale.
- **Nella modalità di ripristino di Android**, usa le **frecce Su e Giù** e **Invio** per spostarti nei menu se il pannello è privo dei tasti di volume o accensione.

### Opzione B — Usa ADB da un computer per recuperare il pannello

Installa sul computer gli strumenti gratuiti Android Platform Tools di Google (`adb`).

- **Windows.** Scarica il [file ZIP ufficiale di Android SDK Platform Tools](https://developer.android.com/tools/releases/platform-tools), estrailo in una cartella semplice come `C:\platform-tools` e apri **PowerShell** in quella cartella.
- **macOS.** Esegui `brew install --cask android-platform-tools` in Terminale.
- **Linux (Debian/Ubuntu).** Esegui `sudo apt install adb fastboot`.

Collegati quindi al pannello e salva il suo identificatore esatto in `TARGET` (o `$TARGET` in PowerShell). In questo modo ogni comando raggiunge solo quel pannello, anche se è collegato un altro dispositivo Android. Per il tuo computer usa **o** il blocco di comandi via rete **o** quello via USB-OTG.

**macOS e Linux (Terminale), via rete.** ADB di rete è già attivo all’avvio su Smatek S9E, Sunworld YC-SM55P con Android 14 V0.02, ZHICAI SMT1019 V2.0 e Sonoff NSPanel Pro con la modalità sviluppatore abilitata.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS e Linux (Terminale), via USB-OTG.** Prima esegui `adb devices` per leggere il numero di serie USB del pannello, poi imposta `TARGET`.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell nella cartella `C:\platform-tools`), via rete.**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell nella cartella `C:\platform-tools`), via USB-OTG.** Prima esegui `.\adb.exe devices` per leggere il numero di serie USB del pannello, poi imposta `$TARGET`.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Verifica che il pannello compaia nell’elenco con lo stato `device` (non `unauthorized`). Se compare `unauthorized`, guarda lo schermo del pannello e tocca **Consenti**. Se l’elenco è vuoto, ricontrolla il cavo e la porta OTG.

Quando il pannello risponde, esegui solo il comando reversibile adatto al problema. In PowerShell su Windows, usa `.\adb.exe -s $TARGET` e `$VAR = "value"` al posto di `adb -s "$TARGET"` e `VAR=value`. Tutti questi comandi preservano i dati delle app.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3
HOME_ACTIVITY=com.android.launcher3/.Launcher
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## Rimuovere un’app o un aggiornamento autonomo di WebView difettosi (cancella i dati dell’app)

:::caution
`adb uninstall` **cancella definitivamente i dati e le impostazioni locali dell’app interessata**. Prova prima `pm disable-user` come descritto sopra. Disinstalla solo un’app di terze parti o un aggiornamento autonomo di WebView difettosi di cui non ti serve conservare i dati. Per rimuovere Panel Assistant stesso, usa **Rimuovi da questo pannello** in Home Assistant (vedi [Prima di rimuovere ha-paneld](/it/manage/removal-risks/)).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Fase 2 — Usa le procedure di ripristino del produttore

Ricorri a queste procedure solo se non riesci a raggiungere il pannello con la fase 1. Il ripristino di fabbrica o la scrittura di un’immagine completa cancella i dati utente sul pannello.

### Configurare gli strumenti Rockchip (solo per pannelli Rockchip)

La maggior parte dei pannelli elencati qui sotto usa un processore Rockchip. Ti servono questi strumenti solo se ADB non riesce a raggiungere il pannello e stai ripristinando un’immagine ufficiale del firmware di fabbrica tramite USB-OTG.

- **Windows.** Installa il driver Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), poi **riavvia Windows**. Prima del riavvio Windows potrebbe non associare correttamente il driver al dispositivo USB Rockchip. Dopo il riavvio, avvia `RKDevTool` (`v3.30`) e cerca `Found One LOADER Device` (o `Found One MASKROM Device`) nella barra di stato in basso.
- **macOS e Linux.** Installa `rkdeveloptool` (`brew install rkdeveloptool` o `sudo apt install rkdeveloptool`) e verifica il rilevamento con `rkdeveloptool ld`, che mostra `Loader` o `Maskrom` quando il pannello è collegato.

Dopo aver ripristinato il firmware, attendi **da 3 a 5 minuti** per il primo avvio di Android senza interrompere l’alimentazione. Togliere corrente durante il primo avvio può far ripartire i cicli di ripristino sulle schede Sonoff e Smatek. Scollega il cavo USB del computer prima di rimontare il pannello sulla scatola da incasso.

### Ripristino per modello di pannello

| Famiglia di pannelli                                                                                                                                     | Pulsanti o interruttori                                                                     | Accesso al ripristino senza i tasti consueti                                                                                                                                                                                                                                                                                           | Bootloader o ripristino di fabbrica                                                                                                                                                                                                                                                                     | Avvertenze importanti                                                                                                                                                                                                                                                                                                                                                           |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P, 120P e Gen2 86](/it/hardware/panels/sonoff/)**                                                                                | Nessuno sulla cornice anteriore                                                             | **5 avvii interrotti.** Togli l’alimentazione mentre è visibile il logo di avvio, prima che Android finisca di caricarsi. Attendi 5 secondi e ridai corrente. Ripeti 5 volte per entrare in modalità di ripristino.                                                                                                                    | Se ADB risponde, usa `adb -s "$TARGET" reboot recovery` o `adb -s "$TARGET" reboot loader`. Altrimenti scollega l’alimentazione di rete, collega USB-OTG e usa gli strumenti Rockchip o consulta le [note sul firmware per pannello](/it/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | Non cancellare mai `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` o `misc`. Contengono numeri di serie, chiavi, indirizzi MAC e lo stato salvato dei relè Gen2. Non scrivere mai file radio `.gbl` per MG21 di prima generazione su un pannello Gen2 con MG24.                                                                                              |
| **[Smatek S9E](/it/hardware/panels/smatek/s9e/)**                                                                                                        | Quattro pulsanti funzione anteriori, senza combinazione Volume/Accensione per il ripristino | **ADB di rete (`:5555`) è attivo a ogni avvio** sia su `1.0.2` sia su `1.1.0`. Prova prima `adb connect "$TARGET"`. La versione `1.0.2` mantiene anche l’accesso al ripristino dopo 5 avvii interrotti. La versione **`1.1.0` lo rimuove**.                                                                                            | Se ADB risponde, usa `adb -s "$TARGET" reboot recovery` o `adb -s "$TARGET" reboot loader`. Altrimenti scollega l’alimentazione di rete e ripristina l’immagine di fabbrica `.img` via USB-OTG con `RKDevTool` o `rkdeveloptool`.                                                                       | Controlla se il tuo modello è alimentato dalla rete elettrica (`100–240 V`) o via PoE/CC (`S9PE-NZ`) e scollega la rete elettrica prima di collegare USB-OTG. Su `1.1.0` mantieni almeno 100 MB liberi su `/data` per evitare che `storage_detection.sh` faccia cancellare automaticamente `/data`. Non cancellare mai `vendor_storage`, `security`, `trust` o `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T e SMT156](/it/hardware/panels/electron/wf2489t/)**                                                                   | **Pulsante di aggiornamento incassato**, accessibile da un piccolo foro                     | Tieni premuto il pulsante con uno strumento per estrarre la SIM o con una graffetta mentre colleghi la porta USB-OTG al computer. Rilascialo quando `RKDevTool` mostra `Found One LOADER Device` (o quando `rkdeveloptool ld` mostra `Loader`).                                                                                        | Dalla modalità Loader, scrivi l’immagine di fabbrica completa `.img` con `RKDevTool` (`Upgrade Firmware`) o `rkdeveloptool`. Se ADB risponde ancora, fai clic su **Switch** in `RKDevTool` o esegui `adb -s "$TARGET" reboot loader`.                                                                   | **Non cancellare né formattare mai la partizione `updatekey`.** Contiene la calibrazione di fabbrica del sensore di prossimità e i file di licenza del DSP del microfono. Su Windows, riavvia dopo aver installato `DriverAssitant_v5.1.1`.                                                                                                                                     |
| **[Sunworld / Portworld YC-SM55P](/it/hardware/panels/sunworld/yc-sm55p/)**                                                                              | Interruttori interni sulla scheda (`RECOVERY`, `MASKROM`, `RESET`)                          | **ADB via USB e via rete (`:5555`) è attivo all’avvio** su Android 14 `V0.02`. Prova prima la fase 1.                                                                                                                                                                                                                                  | Scollega l’alimentazione, apri il coperchio posteriore e tieni premuto l’interruttore `RECOVERY` sulla scheda mentre alimenti il pannello tramite USB-OTG per entrare in Loader/Recovery. Tieni invece premuto `MASKROM` per il recupero Rockchip a basso livello.                                      | Android 14 `V0.02` è esclusivamente a 64 bit (solo `arm64-v8a`). È normale che l’installazione di un APK a 32 bit fallisca e questo non indica che il pannello sia inutilizzabile.                                                                                                                                                                                              |
| **[Tuya TPA10](/it/hardware/panels/tuya/tpa10/)**                                                                                                        | Tasti `vol-up` e Accensione sul lato                                                        | Tieni premuto il **pulsante fisico in basso a destra** mentre accendi il pannello alimentandolo dalla **piastra a parete** per entrare in modalità di ripristino di Android. Per entrare in modalità Rockchip Loader, tienilo premuto mentre colleghi **solo l’alimentazione USB-C**, con il pannello staccato dalla piastra a parete. | `adb -s "$TARGET" reboot recovery` o `adb -s "$TARGET" reboot loader` sono disponibili se ADB risponde. Puoi anche usare `RKDevTool` / `rkdeveloptool` via USB-C OTG.                                                                                                                                   | Non cancellare mai `vendor_storage` e non mescolare immagini `boot`, `dtbo` e `vbmeta` incompatibili tra revisioni hardware. Gli aggiornamenti del produttore `2.9.604` e `3.x` sostituiscono la build `2.6.8`. Consulta la [scheda del TPA10](/it/hardware/panels/tuya/tpa10/) prima di accettare aggiornamenti del produttore.                                                |
| **[Famiglia Shelly Wall Display](/it/hardware/panels/shelly/)**                                                                                          | Nessuno, tranne i 4 tasti laterali dell’XL                                                  | Se il pannello è raggiungibile via rete, usa la procedura di ripristino Shelly sul dispositivo o la richiesta HTTP locale `POST /rpc/Shelly.FactoryReset`. Se ADB risponde, disattiva o rimuovi l’app difettosa e riattiva `com.shelly.walldisplay`.                                                                                   | Shelly non pubblica immagini di fabbrica ufficiali complete per il recupero Rockchip o MediaTek. Il firmware V2 / X2i non include il ripristino dopo 5 avvii interrotti.                                                                                                                                | **Avvertenza per i firmware `2.8.6` e `2.8.7`.** `Shelly.UninstallAllUpdates` è stato rimosso e un ripristino di fabbrica **non** riporta `/system/priv-app` alla versione `2.8.5`. Non copiare mai le partizioni `security` o `trust` da un esemplare all’altro.                                                                                                               |
| **[Famiglia Meta Portal](/it/hardware/panels/meta/)**                                                                                                    | Tasti fisici Volume su, Volume giù e Accensione/Disattiva microfono                         | Per recuperare il pannello da blocchi software, usa ADB via USB-C (`Settings → Debug → ADB enabled`) o riavvialo con il tasto fisico.                                                                                                                                                                                                  | Il bootloader è bloccato. Il proprietario non dispone di una procedura per scrivere un’immagine.                                                                                                                                                                                                        | **Non ripristinare alle impostazioni di fabbrica un Meta Portal che funziona** senza aver verificato che i server di accesso online di Meta attivino ancora il tuo account. Il ripristino di fabbrica cancella la configurazione iniziale e lascia il pannello bloccato sulla schermata di accesso online a Meta.                                                               |
| **[Lenovo ThinkSmart View](/it/hardware/panels/lenovo/thinksmart-view/) e [Amazon Echo Show](/it/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Tasti fisici Volume su e Volume giù                                                         | Tieni premuto **Volume su** (o **Volume giù**, secondo il modello) all’accensione per entrare nel ripristino di LineageOS.                                                                                                                                                                                                             | Scegli **Apply update → Apply from ADB** ed esegui `adb -s "$TARGET" sideload lineage.zip` per riparare il sistema senza cancellare i tuoi dati.                                                                                                                                                        | Vale solo per gli esemplari su cui il proprietario ha già installato LineageOS. Sono esclusi quelli con il firmware di serie bloccato.                                                                                                                                                                                                                                          |

## Backup e ripristino delle singole partizioni

Se vuoi fare il backup o il ripristino di singole partizioni su un pannello Rockchip supportato che si avvia ancora, leggi prima [Backup e ripristino del firmware](/it/hardware/guides/firmware-backup-and-restore/). Se ripristini singole partizioni invece di un’immagine di fabbrica completa, non cancellare mai `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` o `updatekey` e non scrivere mai queste partizioni da un esemplare su un altro.
