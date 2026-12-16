---
title: Backup e ripristino del firmware
description: Esegui via rete il backup di ogni partizione di un pannello a parete Rockchip con root e ripristina una partizione in modalità Loader con rkdeveloptool.
sidebar:
  label: Backup e ripristino del firmware
  order: 3
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

Tuya TPA10 ed Electron WF1589T non offrono la consueta combinazione dei tasti volume e accensione per il ripristino Android. Le guide standard che iniziano con «tieni premuti Volume giù e Accensione» quindi non si applicano: questi pannelli usano invece il protocollo Loader di Rockchip. Se il pannello è bloccato su uno schermo nero, un’app che non risponde o un ciclo di riavvii, consulta [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/) prima di intervenire sulle partizioni.

Il backup delle partizioni è in sola lettura, ma può essere voluminoso. Si esegue via rete senza cambiare modalità, richiede root e salva temporaneamente ogni immagine nella memoria condivisa del pannello ([Esegui subito il backup](#back-up-now)). Prima di iniziare, verifica che il pannello abbia spazio libero sufficiente per la sua partizione più grande. Il ripristino è più complesso, richiede un cavo USB e un portatile e resta sperimentale finché non sarà stato dimostrato un recupero completo su un dispositivo di riserva.

La procedura normale in modalità Loader usa `rkdeveloptool`, open source e multipiattaforma. I vecchi strumenti del produttore (`RKDevTool` e `AndroidTool`) sono interfacce grafiche solo per Windows; `rkdeveloptool` funziona su Linux, macOS o Windows tramite WSL2. Sonoff NSPanel Pro usa strumenti separati specifici per il modello, descritti nelle [Note per pannello](#per-panel-notes).

:::note
I comandi seguenti si applicano solo alle configurazioni delle partizioni dei TPA10 e WF1589T con root riportate nelle [Note per pannello](#per-panel-notes). Non usarli su ZHICAI SMT1019 o ZX-SMT156 senza root, su Shelly Wall Display o su un profilo Generic di cui non siano state accertate le caratteristiche. Le procedure di ripristino non sono state provate dopo aver reso un dispositivo non avviabile; il recupero da Maskrom non è documentato perché non è stato individuato un file loader verificato specifico per il modello.
:::

<span id="back-up-now"></span>

## Esegui subito il backup

Leggi ogni partizione direttamente dal pannello in funzione, via rete. Questi comandi non scrivono nelle partizioni e non cambiano modalità di avvio. Prima di iniziare, verifica l’accesso root tramite il metodo documentato `su 0` e assicurati di poterti collegare all’indirizzo del pannello con [adb](https://developer.android.com/tools/adb) sulla porta TCP 5555. Il firmware o l’impostazione **Mantieni ADB disattivato** (**<span lang="en">Keep ADB off</span>** in inglese) del pannello possono lasciare ADB di rete disabilitato. Se questi prerequisiti sono soddisfatti, il backup non richiede USB.

```bash
IP=192.168.1.50         # replace with your panel's IP address
DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
mkdir "$DIR" && cd "$DIR" || exit 1
adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
  || { echo "could not list partitions; stop"; exit 1; }
tr -d '\r' < partitions.txt > inventory.txt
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
echo "all $(wc -l < inventory.txt | tr -d ' ') partitions backed up and size-checked in $DIR"
```

Conserva la cartella in un luogo sicuro. Poi acquisisci i primi 8 MiB della eMMC come ulteriore prova della disposizione dei dati di avvio. Questa porzione iniziale grezza della memoria flash **non** è un file MiniLoader Rockchip e non deve essere passata a `rkdeveloptool db`:

```bash
DISK=/dev/block/mmcblk2   # mmcblk2 on TPA10; mmcblk1 on WF1589T
adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/idb_head.img && dd if=$DISK of=/sdcard/idb_head.img bs=1M count=8 2>/dev/null'" \
  && adb -s "$IP:5555" pull /sdcard/idb_head.img ./idb_head.img.part \
  && [ "$(wc -c < ./idb_head.img.part | tr -d ' ')" = 8388608 ] \
  && mv ./idb_head.img.part ./idb_head.img \
  || { rm -f ./idb_head.img.part; echo "eMMC head capture failed; the panel copy, if any, is kept"; false; } \
  && { adb -s "$IP:5555" shell "rm /sdcard/idb_head.img" \
       || echo "note: could not delete /sdcard/idb_head.img on the panel; idb_head.img here is complete"; }
```

:::note
**Che cosa hai appena salvato.** Tutte le partizioni con un nome, ognuna confrontata con la dimensione indicata da `blockdev --getsize64`: il bootloader (`uboot`, `trust`, `security`), il sistema (`boot`, `recovery`, `super` e le altre) e i tuoi dati (`userdata`, che può essere molto grande). Ogni esecuzione scrive in una nuova cartella datata e non modifica mai un backup precedente. Lo script rifiuta un elenco delle partizioni incompleto o con riferimenti non risolti e si ferma alla prima partizione che non riesce a leggere, copiare o verificare nella dimensione; un’immagine riceve il nome definitivo solo quando la dimensione corrisponde. Se una partizione non viene salvata correttamente, la copia sul pannello viene conservata: eliminala da `/sdcard` dopo aver risolto il problema. Il backup è completo solo quando lo script stampa la riga finale. Questi comandi richiedono il metodo `su 0` verificato su TPA10 o WF1589T; la sola famiglia del SoC non implica la disponibilità di root. NSPanel Pro usa [strumenti specifici per il modello](#per-panel-notes).
:::

<span id="stop-unwanted-updates"></span>

## Ferma gli aggiornamenti indesiderati

Per decidere se rinviare un aggiornamento del produttore, consulta le [indicazioni su sicurezza e funzionalità del firmware](/it/hardware/firmware/#firmware-updates-and-capabilities). Un backup da solo non dimostra che sia possibile tornare a una versione precedente o ripristinare l’accesso. Se scegli di sospendere gli aggiornamenti automatici su un **WF1589T**, questo comando ne disabilita il programma di aggiornamento; `pm enable` lo riattiva:

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
L’app di aggiornamento cambia da un pannello all’altro. **WF1589T** usa `com.elclcd.otaupdater`; **TPA10** non ha un programma di aggiornamento dedicato, quindi presta attenzione agli aggiornamenti inviati da Tuya. Vedi le [Note per pannello](#per-panel-notes).
:::

<span id="if-you-ever-need-to-restore"></span>

## Se dovessi aver bisogno di un ripristino

Il ripristino scrive sul pannello e, a differenza del backup, richiede un **cavo USB collegato a un computer** e il programma `rkdeveloptool`. Porta un portatile vicino al pannello; potresti doverlo staccare dalla parete per raggiungere la porta USB. La configurazione da eseguire una sola volta è descritta in [Configurare rkdeveloptool](#setting-up-rkdeveloptool). Controlla il modello del pannello, il backup e se Android si avvia ancora con una connessione ADB di rete funzionante.

1. **Quale pannello?** Per NSPanel Pro 86P o 120P usa gli [strumenti specifici per il modello](#per-panel-notes); `rkdeveloptool` non è la procedura adatta. Per TPA10 o WF1589T, continua.
2. **Hai un backup verificato**, con la dimensione di ogni file confrontata con `blockdev --getsize64`? Altrimenti fermati ed eseguine prima uno. Segui la procedura di backup in sola lettura riportata sopra.
3. **Android si avvia ancora?** Se sì e riesci a collegarti tramite ADB di rete, usa la procedura supportata in modalità Loader riportata sotto: `adb reboot loader`, conferma `Loader` con `rkdeveloptool ld`, ripristina usando il nome della partizione con `wlx`, poi riavvia con `rd`.
4. **Se Android non si avvia**, fermati. L’ingresso in Maskrom tramite hardware non è stato verificato su TPA10 o WF1589T, quindi questa guida non fornisce una procedura di ingresso. Un dispositivo già in Maskrom compare in `rkdeveloptool ld`, ma per scrivere da Maskrom serve un MiniLoader verificato specifico per il modello e la memoria. Nessun pannello documentato qui ne dispone. Usa Maskrom solo per osservare: esegui `ld` per confermare la modalità e non eseguire `db`, `wl`, `wlx`, `gpt`, `ul` o `ef`. Una procedura di scrittura da Maskrom è esclusa da ciò che documenta questa guida, anche con un loader provato su un dispositivo di riserva.

**Android si avvia e riesci a collegarti tramite ADB di rete.** Usa quella connessione per passare alla modalità Loader, quindi riscrivi la partizione via USB.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Fermati qui se `ld` non elenca esattamente un dispositivo, se quel dispositivo non è questo pannello o se la modalità non è `Loader`. Conferma anche il nome della partizione e che l’immagine sia il backup verificato di quella partizione proveniente da questo stesso pannello. Solo allora scrivila e riavvia:

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**Il pannello non si avvia.** Fermati qui. Non è stato verificato come mettere TPA10 o WF1589T in Maskrom. Se un pannello è già in Maskrom, `rkdeveloptool ld` lo elenca, ma per scrivere da Maskrom serve prima un MiniLoader valido specifico per il modello e la memoria; per questi pannelli il file non è ancora stato reperito né provato in un ripristino:

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
Il file grezzo `idb_head.img` acquisito durante il backup non sostituisce un MiniLoader Rockchip. Non rinominarlo in `loader.bin` e non passarlo a `rkdeveloptool db`. Finché un loader non sarà stato estratto o ottenuto, autenticato e provato su un dispositivo di riserva, è documentata solo la procedura di ripristino in modalità Loader con ingresso via software descritta sopra.
:::

<span id="reference"></span>

## Riferimenti

Tutto ciò che segue è materiale di approfondimento e consultazione; non serve per eseguire un backup.

<span id="setting-up-rkdeveloptool"></span>

### Configurare rkdeveloptool

Serve solo per il [ripristino](#if-you-ever-need-to-restore). `rkdeveloptool` è l’alternativa open source ai vecchi strumenti Rockchip solo per Windows. Comunica con il pannello via USB tramite [libusb](https://libusb.info), quindi funziona sul portatile che hai già:

| Il tuo computer | Funziona?                                                         | Come                                                                                                                                                                                           |
| --------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS           | Sì                                                                | `brew install automake autoconf libusb`, poi compila come indicato sotto                                                                                                                       |
| Windows         | Sì, tramite [WSL2](https://learn.microsoft.com/windows/wsl/about) | Installa [`usbipd-win`](https://github.com/dorssel/usbipd-win), poi usa `usbipd bind` e `usbipd attach --wsl` per passare il dispositivo USB a Linux e compila dentro WSL2 come indicato sotto |
| Linux           | Sì, in modo nativo                                                | Compila come indicato sotto; la regola udev `99-rk-rockusb.rules` concede l’accesso USB                                                                                                        |
| Windows, nativo | Solo strumenti precedenti                                         | La vecchia interfaccia grafica `RKDevTool.exe` e un driver speciale. Evitali e usa invece WSL2                                                                                                 |

Compila con gli stessi comandi su ogni piattaforma:

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<span id="docker-on-a-linux-host"></span>

#### Docker su un host Linux

Su un host Linux puoi eseguirlo da un container anziché compilarlo:

```dockerfile
# Dockerfile
FROM debian:stable-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
      build-essential autoconf automake pkg-config libusb-1.0-0-dev git ca-certificates \
 && git clone https://github.com/rockchip-linux/rkdeveloptool /src \
 && cd /src && autoreconf -i && ./configure && make && cp rkdeveloptool /usr/local/bin/ \
 && apt-get purge -y build-essential git && apt-get autoremove -y && rm -rf /var/lib/apt/lists/* /src
ENTRYPOINT ["rkdeveloptool"]
```

```bash
docker build -t rkdeveloptool .
docker run --rm -it --privileged -v /dev/bus/usb:/dev/bus/usb rkdeveloptool ld
```

Docker Desktop su macOS e Windows non può accedere a USB perché funziona in una macchina virtuale; la procedura con container è quindi solo per Linux.

:::note
Con una connessione ADB di rete funzionante sulla porta TCP 5555, puoi eseguire il backup di un pannello con root e passare alla modalità Loader senza USB. I passaggi con `rkdeveloptool` richiedono USB e un portatile vicino al pannello.
:::

<span id="rkdeveloptool-commands"></span>

### Comandi di rkdeveloptool

Dalla guida dello strumento stesso; esegui `rkdeveloptool -h` per verificare la tua build:

| Comando                            | Scopo                                                                                                                          |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `ld`                               | elenca i dispositivi collegati e indica se ognuno è in modalità `Loader` o `Maskrom`                                           |
| `rfi` / `rid` / `rcb`              | legge informazioni sulla flash, ID della flash e capacità                                                                      |
| `ppt`                              | stampa la tabella delle partizioni (nomi, [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) iniziale e dimensione) |
| `rl <BeginSec> <SectorLen> <File>` | **legge** un intervallo di LBA in un file (backup sul computer)                                                                |
| `wl <BeginSec> <File>`             | scrive un file a un LBA grezzo (uso avanzato)                                                                                  |
| `wlx <PartitionName> <File>`       | **scrive** un file in una partizione identificata dal nome (ripristino, scelta più sicura)                                     |
| `db <Loader>`                      | carica un loader su un dispositivo **Maskrom**                                                                                 |
| `ul <Loader>`                      | aggiorna il loader nella memoria flash                                                                                         |
| `gpt <table>`                      | scrive una tabella delle partizioni [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)                                  |
| `ef`                               | cancella la flash                                                                                                              |
| `rd [subcode]`                     | reimposta (riavvia) il dispositivo                                                                                             |

<span id="why-these-panels-need-special-steps"></span>

### Perché questi pannelli richiedono passaggi particolari

TPA10 e WF1589T hanno SoC [Rockchip](https://en.wikipedia.org/wiki/Rockchip) (rk3566 e rk3576) e si avviano da [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Non è così per tutti i pannelli supportati. Su questi due modelli i consigli abituali per Android non funzionano perché:

- **Non ci sono pulsanti.** Le guide che dicono «tieni premuti Volume giù e Accensione per [fastboot](https://en.wikipedia.org/wiki/Fastboot) o recovery» non possono essere applicate.
- **Non è fastboot.** Rockchip usa un proprio protocollo USB, _rockusb_, con due [modalità di scrittura del firmware](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader**, attivata via software con `adb reboot loader`, senza pulsanti. I ripristini normali usano questa modalità.
  - **Maskrom**, una modalità di recupero nella ROM del chip che funziona anche con il bootloader cancellato. Si avvia senza RAM configurata, quindi serve un MiniLoader valido specifico per il modello prima di accedere alle partizioni. La porzione iniziale grezza della eMMC non è quel loader e questa guida non fornisce una procedura di scrittura da Maskrom.

Relazione tra le modalità:

- **Android in esecuzione.** Con root e una connessione ADB di rete funzionante, puoi eseguire il backup delle partizioni in sola lettura senza cambiare modalità. Su quella connessione, `adb reboot loader` porta il pannello in modalità Loader.
- **Modalità Loader.** `rkdeveloptool ld` indica `Loader`. `wlx` ripristina una partizione identificata dal nome e `rkdeveloptool rd` ritorna ad Android.
- **Modalità Maskrom.** Si attiva solo tramite hardware: il foro del TPA10 è solo una possibilità da verificare e il punto di test del WF1589T non è stato individuato. `ld` indica la modalità senza scrivere nulla. Ogni scrittura (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) richiede un MiniLoader verificato specifico per il modello, che non è stato reperito; pertanto non è documentata qui.

**Loader è l’unica modalità da cui questa guida consente di ripristinare.** L’ingresso via software documentato richiede che Android si avvii e una connessione ADB di rete funzionante. Esegui un backup mentre il pannello funziona e hai ancora accesso. Per il recupero da Maskrom manca ancora un file loader verificato.

<span id="per-panel-notes"></span>

### Note per pannello

Le tabelle delle partizioni sono state lette da dispositivi in funzione.

**Tuya TPA10** (rk3566, Android 11, eMMC da 7.28 GB `mmcblk2`). Root con `su 0`. Porta USB-C. Partizioni: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Quando ADB non è disponibile, tieni premuto il **pulsante fisico in basso a destra** mentre colleghi **solo l’alimentazione USB-C** (con il pannello staccato dalla base a parete) per entrare in modalità Rockchip Loader e usare `rkdeveloptool`. Una porta USB con alimentazione insufficiente può far entrare il pannello in Maskrom con lo schermo vuoto. Non fare affidamento sul foro incassato. Tieni premuto il **pulsante fisico in basso a destra** mentre accendi il pannello dalla **base a parete** per entrare in Android Recovery (da lì `adb reboot fastboot` porta in fastboot). Non cancellare mai `vendor_storage` (contiene `tuya.uuid`, `tuya.key`, `tuya.fwkey` e `tuya.cmiit`) e non scrivere mai combinazioni incompatibili di `boot`, `dtbo` e `vbmeta` tra revisioni hardware diverse del TPA10 (come M2E e M3).

**Smatek S9E** (rk3566, Android 11). ADB di rete sulla porta TCP 5555 è attivo all’avvio sia su `S9_Android_1.0.2` sia su `S9_Android_1.1.0`, quindi prova `adb connect <ip>:5555` prima di tentare il recupero via USB. U-Boot `1.0.2` conserva il meccanismo di recupero `smatekrepair`/`user_reboot_count` dopo 5 avvii interrotti, mentre **U-Boot `1.1.0` rimuove `smatekrepair`**. Su `1.1.0`, `/system/bin/storage_detection.sh` scrive `--wipe_data` in `/cache/recovery/command` e riavvia in modalità recovery se lo spazio libero su `/data` rimane sotto 100 MB e l’avvio non si conclude entro 180 s, quindi lascia spazio libero sufficiente. Stacca l’alimentazione di rete prima di collegare USB-OTG e non cancellare mai `vendor_storage` (contiene lo stato dei relè `ralaysave`), `security`, `trust` o `baseparameter`.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`; Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly non pubblica immagini Rockchip di recupero complete ufficiali e U-Boot su X2i/V2 non include il meccanismo di recupero `smatekrepair` dopo 5 cicli di alimentazione. **Errore di lettura a partire da 32 MiB:** via USB in modalità Rockchip Loader, X2i (`Jenna`) restituisce in silenzio byte di riempimento `0xCC` per ogni settore a partire da LBA assoluto `65536` incluso (`32.0 MiB`), pur terminando con codice 0. Il risultato tronca `boot` (a LBA `51200`) dopo 7 MiB e corrompe i dump di `recovery`, `super`, `stback` e `userdata`. Verifica sempre i byte identificativi e la struttura senza fidarti del codice di uscita e non scrivere mai `security` o `trust` di un’unità su un’altra.

**Electron WF1589T** (rk3576, Android 14, 58.24 GB eMMC `mmcblk1`). Root con `su 0`. Programma di aggiornamento `com.elclcd.otaupdater`. Punto di test per Maskrom non ancora individuato. Partizioni: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) e **Gen2 86** (RK3326-S, Android 11). Usa gli strumenti consolidati di seaky anziché `rkdeveloptool`: [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) e [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk), che include il ripristino del firmware. Dati principali ricavati dall’analisi del firmware e dalle discussioni nelle segnalazioni di seaky:

- **Non cancellare mai le partizioni di identità o calibrazione:** conserva `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` e l’archivio Rockchip `vendor_storage` (`/dev/vendor_storage`). Lo slot **7** di `vendor_storage` contiene la stringa di licenza (gli elementi 4 e 5 sono i due indirizzi MAC), lo slot **8** contiene l’ID prodotto (`SN-RKPX30-NSP-01`), lo slot **11** contiene la persistenza dei relè all’accensione sui Gen 2 e lo slot **15** contiene il contatore di 5 avvii `smatekrepair`. Cancellarlo fa avviare il pannello su una schermata di fabbrica cinese con codice QR. Non eseguire mai il dump delle partizioni dall’output standard di `adb shell dd` (il PTY converte `\n` in `\r\n` e corrompe le immagini. Usa sempre `dd` per scrivere su file e poi `adb pull`). Non installare mai file `.gbl` per EFR32MG21 Gen 1 su una radio EFR32MG24 Gen 2. ([segnalazione roottool 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Aggiornamenti OTA sul pannello montato a parete, solo via LAN con `uncrypt`:** poiché `/data` non è cifrato, i pannelli con root possono applicare ZIP OTA del produttore tramite ADB di rete senza USB. Esegui `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`, scrivi `--update_package=@/cache/recovery/block.map` in `/cache/recovery/command` ed esegui `reboot recovery`. La procedura conserva `/data`, ADB e Panel Assistant passando da `3.x` a `4.0.12` e poi a `4.9.x`. Vedi la [guida al firmware dell’NSPanel Pro](/it/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Recupero dalla schermata QR senza riscrivere il firmware:** installa un launcher tramite adb, connettiti al Wi-Fi, riapri l’app eWeLink del pannello e tocca alcune volte **<span lang="en">Activate</span>** (Attiva). La licenza viene nuovamente configurata online e il pannello si riprende. ([segnalazione roottool 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Cinque cicli di alimentazione** (spegni al logo di avvio Sonoff, cinque volte) ripristinano le impostazioni di fabbrica e il firmware della _partizione recovery_, che spesso è la versione originaria. Per esempio, un dispositivo con 2.3 torna a 1.7, perché gli aggiornamenti via rete non vengono scritti nella recovery. ([segnalazioni roottool 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) e [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Nessun downgrade** (una restrizione OTA di Android). **Modalità sviluppatore e root sono permanenti** e sopravvivono al ripristino di fabbrica; inoltre, i dispositivi con root registrati con eWeLink perdono permanentemente alcune funzioni cloud. ([segnalazione roottool 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Segni di una eMMC guasta:** un ciclo di riavvio in cui la retroilluminazione si accende e poi si spegne e la recovery non risponde, oppure un errore di verifica durante la scrittura di un file sicuramente valido. Entrambi indicano un guasto della eMMC (o un certificato di sistema cancellato) e sono di solito irrecuperabili. ([segnalazioni roottool 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) e [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12))
- La riscrittura grezza usa **RKDumper e Rockchip AndroidTool** via USB in modalità Maskrom; PX30 richiede una modifica al driver USB. In modalità recovery, adb identifica il pannello come `product/model/device = px30_evb`, mostrato come `rockchipplatform … recovery`. ([segnalazione roottool 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [segnalazione tools 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Ciclo di recovery su NSPanel Pro 86 PW.** Un proprietario ha segnalato un ciclo dopo un apparente aggiornamento automatico. Con il pannello visibile come `recovery` in `adb devices -l` via USB, ha riferito di averlo sbloccato eseguendo `adb reboot sideload` seguito da `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Non è chiaro se la recovery abbia installato l’APK. ([resoconto del proprietario sul recupero](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Usa il firmware per il modello esatto.** Un proprietario ha riferito che un aggiornamento 120P ha superato la verifica sul suo NSPanel Pro, che sembra fosse un 86P. La recovery ha annullato l’aggiornamento durante l’installazione. Seaky avverte inoltre che un aggiornamento Sonoff potrebbe non installarsi o impedire l’avvio di una variante T6E diversa. ([resoconto dell’annullamento dell’aggiornamento 120P](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [discussione sul firmware T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<span id="safety-notes"></span>

### Note di sicurezza

- Ripristina usando il **nome** della partizione (`wlx`), non un settore grezzo, per evitare errori negli offset inseriti manualmente. Prima di scrivere, conferma il nome esatto della partizione, l’immagine e il modello del pannello.
- Evita scritture grezze dell’intero disco (`wl` al settore 0). Incontrano una particolarità di rockusb con un offset di `0x2000` settori; usa solo `wlx` e `rl` per partizione.
- Non scrivere `uboot`, `trust`, un loader o una tabella delle partizioni senza un backup verificato, un MiniLoader autenticato specifico per il modello e un piano di ripristino già provato su un dispositivo di riserva.
- Se puoi, prova un ripristino su un dispositivo di riserva prima di eseguirlo su un pannello a parete.

<span id="open-gaps"></span>

### Lacune ancora aperte

Serve aiuto per:

- Confermare l’**ingresso in Maskrom** per ogni pannello: se il foro del TPA10 serva al reset o a Maskrom e dove sia il punto di test del WF1589T.
- Documentare come reperire o estrarre il **file loader** per ogni pannello, il prerequisito indispensabile per il recupero da Maskrom.
- Un **test completo di blocco e ripristino** su un dispositivo di riserva per convalidare la procedura di ripristino.
