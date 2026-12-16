---
title: Firmware sichern und wiederherstellen
description: Sichere alle Partitionen eines gerooteten Rockchip-Wandpanels über das Netzwerk und stelle eine Partition im Loader-Modus mit rkdeveloptool wieder her.
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
sidebar:
  label: Firmware sichern und wiederherstellen
  order: 3
---

Tuya TPA10 und Electron WF1589T bieten nicht die übliche Kombination aus Lautstärke- und Ein/Aus-Tasten für die Android-Wiederherstellung. Standardanleitungen, die mit „Lautstärke leiser und Ein/Aus gedrückt halten“ beginnen, gelten daher nicht: Diese Panels verwenden stattdessen das Loader-Protokoll von Rockchip. Wenn dein Panel einen schwarzen Bildschirm zeigt, eine App festhängt oder das Gerät in einer Startschleife steckt, lies zuerst [Ein festhängendes Panel wiederherstellen](/de/hardware/guides/rescue-a-stuck-panel/), bevor du an einzelnen Partitionen arbeitest.

Eine Partitionssicherung liest nur Daten, kann aber groß sein. Sie läuft ohne Moduswechsel über das Netzwerk, benötigt Root und legt jedes Abbild vorübergehend im gemeinsamen Speicher des Panels ab ([Jetzt sichern](#jetzt-sichern)). Prüfe vor dem Start, ob das Panel genug freien Speicher für seine größte Partition hat. Die Wiederherstellung ist aufwendiger, benötigt ein USB-Kabel und einen Laptop und bleibt experimentell, bis eine vollständige Wiederherstellung an einem Ersatzgerät nachgewiesen wurde.

Der normale Weg im Loader-Modus verwendet das quelloffene, plattformübergreifende `rkdeveloptool`. Die alten Herstellerwerkzeuge (`RKDevTool` und `AndroidTool`) sind grafische Programme nur für Windows; `rkdeveloptool` läuft unter Linux, macOS oder über WSL2 unter Windows. Das Sonoff NSPanel Pro verwendet eigene modellspezifische Werkzeuge, beschrieben unter [Hinweise zu einzelnen Panels](#hinweise-zu-einzelnen-panels).

:::note
Die folgenden Befehle gelten ausschließlich für die unter [Hinweise zu einzelnen Panels](#hinweise-zu-einzelnen-panels) dokumentierten Partitionslayouts der gerooteten TPA10 und WF1589T. Verwende sie nicht auf einem ZHICAI SMT1019 oder ZX-SMT156 ohne Root, einem Shelly Wall Display oder einem noch nicht untersuchten Generic-Profil. Die Wiederherstellungsschritte wurden nicht an einem absichtlich unbrauchbar gemachten Gerät getestet. Die Maskrom-Wiederherstellung ist nicht dokumentiert, weil noch keine verifizierte modellspezifische Loader-Datei vorliegt.
:::

<span id="back-up-now"></span>

## Jetzt sichern

Lies jede Partition direkt über das Netzwerk vom laufenden Panel. Diese Befehle schreiben keine Partitionen und ändern den Startmodus nicht. Prüfe vor dem Start den Root-Zugriff über den dokumentierten Weg mit `su 0` und bestätige, dass du die Adresse des Panels mit [adb](https://developer.android.com/tools/adb) auf TCP-Port 5555 erreichen kannst. Die Firmware oder die Panel-Einstellung **<span lang="en">Keep ADB off</span>** kann Netzwerk-ADB deaktiviert halten. Sind diese Voraussetzungen erfüllt, benötigt die Sicherung kein USB.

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

Bewahre den Ordner sicher auf. Sichere dann die ersten 8 MiB der eMMC als zusätzlichen Nachweis des Startlayouts. Dieser rohe Anfang des Flash-Speichers ist **keine** Rockchip-MiniLoader-Datei und darf nicht an `rkdeveloptool db` übergeben werden:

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
**Was du gerade gesichert hast.** Jede benannte Partition, jeweils gegen die von `blockdev --getsize64` gemeldete Größe geprüft: den Bootloader (`uboot`, `trust`, `security`), das System (`boot`, `recovery`, `super` und die übrigen Partitionen) und deine Daten (`userdata`, möglicherweise sehr groß). Jeder Durchlauf schreibt in einen neuen datierten Ordner und verändert nie eine frühere Sicherung. Das Skript lehnt eine unvollständige oder nicht aufgelöste Partitionsliste ab und stoppt bei der ersten Partition, die es nicht lesen, kopieren oder auf die richtige Größe prüfen kann. Ein Abbild erhält seinen endgültigen Namen erst, wenn die Größe stimmt. Bei einer fehlgeschlagenen Partition bleibt die Kopie auf dem Panel erhalten; lösche sie daher nach Behebung des Fehlers aus `/sdcard`. Eine Sicherung ist erst vollständig, wenn das Skript seine letzte Zeile ausgibt. Diese Befehle benötigen den verifizierten Weg mit `su 0` auf dem TPA10 oder WF1589T; allein aus der SoC-Familie folgt kein Root-Zugriff. Das NSPanel Pro verwendet [modellspezifische Werkzeuge](#hinweise-zu-einzelnen-panels).
:::

<span id="stop-unwanted-updates"></span>

## Unerwünschte Updates stoppen

Entscheide anhand der [Hinweise zu Firmware-Sicherheit und Funktionsumfang](/de/hardware/firmware/#firmware-updates-and-capabilities), ob du ein Herstellerupdate aufschieben möchtest. Eine Sicherung allein beweist nicht, dass ein Downgrade möglich ist oder sich der Zugriff wiederherstellen lässt. Wenn du automatische Updates auf einem **WF1589T** pausieren möchtest, deaktiviert dies dessen Updater; `pm enable` aktiviert ihn wieder:

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
Die Updater-App unterscheidet sich je nach Panel. Das **WF1589T** verwendet `com.elclcd.otaupdater`; das **TPA10** hat keinen eigenen Updater, achte daher auf Tuya-Updates. Siehe [Hinweise zu einzelnen Panels](#hinweise-zu-einzelnen-panels).
:::

<span id="if-you-ever-need-to-restore"></span>

## Falls du wiederherstellen musst

Eine Wiederherstellung schreibt auf das Panel und benötigt daher anders als eine Sicherung ein **USB-Kabel zu einem Computer** und das Programm `rkdeveloptool`. Bring einen Laptop zum Panel; möglicherweise musst du das Panel von der Wand nehmen, um den USB-Anschluss zu erreichen. Die einmalige Einrichtung steht unter [rkdeveloptool einrichten](#rkdeveloptool-einrichten). Prüfe das Panel-Modell, die Sicherung und ob Android noch mit funktionierender Netzwerk-ADB-Verbindung startet.

1. **Welches Panel?** Verwende für ein NSPanel Pro 86P oder 120P die [modellspezifischen Werkzeuge](#hinweise-zu-einzelnen-panels); `rkdeveloptool` ist dort nicht der richtige Weg. Fahre bei einem TPA10 oder WF1589T fort.
2. **Hast du eine verifizierte Sicherung**, bei der die Größe jeder Datei mit `blockdev --getsize64` verglichen wurde? Falls nicht, stoppe und erstelle zuerst eine. Befolge die rein lesenden Sicherungsschritte oben.
3. **Startet Android noch?** Falls ja und eine Verbindung über Netzwerk-ADB möglich ist, verwende den unten beschriebenen unterstützten Weg im Loader-Modus: `adb reboot loader`, `Loader` mit `rkdeveloptool ld` bestätigen, mit `wlx` nach Partitionsnamen wiederherstellen und dann mit `rd` neu starten.
4. **Wenn Android nicht startet**, stoppe. Der hardwareseitige Einstieg in Maskrom wurde beim TPA10 und WF1589T nicht verifiziert; dieser Leitfaden beschreibt daher keine Einstiegsprozedur. Ein Gerät, das bereits in Maskrom ist, erscheint bei `rkdeveloptool ld`. Schreiben aus Maskrom benötigt aber einen verifizierten, zum Modell und Speicher passenden MiniLoader. Für keines der hier dokumentierten Panels liegt ein solcher vor. Nutze Maskrom nur zur Beobachtung: Führe `ld` aus, um den Modus zu bestätigen, und führe weder `db`, `wl`, `wlx`, `gpt`, `ul` noch `ef` aus. Ein Schreibverfahren aus Maskrom liegt außerhalb dieses Leitfadens, selbst mit einem an einem Ersatzgerät erprobten Loader.

**Android startet, und eine Verbindung über Netzwerk-ADB ist möglich.** Wechsle über diese Verbindung in den Loader-Modus und schreibe die Partition dann über USB zurück.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Stoppe hier, es sei denn, `ld` führt genau ein Gerät auf, dieses Gerät ist das betreffende Panel und sein Modus ist `Loader`. Bestätige außerdem den Partitionsnamen und dass das Abbild die eigene verifizierte Sicherung genau dieser Partition auf genau diesem Panel ist. Erst dann darfst du es schreiben und neu starten:

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**Das Panel startet nicht.** Stoppe hier. Wie sich ein TPA10 oder WF1589T in Maskrom versetzen lässt, wurde nicht verifiziert. Ist ein Panel bereits in Maskrom, führt `rkdeveloptool ld` es auf. Schreiben aus Maskrom benötigt jedoch zuerst einen gültigen, zum Modell und Speicher passenden MiniLoader; eine solche Datei wurde für diese Panels noch nicht beschafft und in einem Wiederherstellungstest geprüft:

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
Das bei der Sicherung erfasste rohe `idb_head.img` ist kein Ersatz für einen Rockchip MiniLoader. Benenne es nicht in `loader.bin` um und übergib es nicht an `rkdeveloptool db`. Solange kein Loader extrahiert oder beschafft, seine Echtheit geprüft und er an einem Ersatzgerät erprobt wurde, ist nur der oben beschriebene Wiederherstellungsweg im per Software aufgerufenen Loader-Modus dokumentiert.
:::

<span id="reference"></span>

## Referenz

Alles Folgende dient als Hintergrund und zum Nachschlagen; für eine Sicherung benötigst du es nicht.

<span id="setting-up-rkdeveloptool"></span>

### rkdeveloptool einrichten

Nur für die [Wiederherstellung](#falls-du-wiederherstellen-musst) erforderlich. `rkdeveloptool` ist der quelloffene Ersatz für die alten, nur unter Windows laufenden Rockchip-Werkzeuge. Es kommuniziert über USB mithilfe von [libusb](https://libusb.info) mit dem Panel und läuft daher auf deinem vorhandenen Laptop:

| Dein Computer  | Funktioniert?                                                  | Vorgehen                                                                                                                                                                                     |
| -------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS          | Ja                                                             | `brew install automake autoconf libusb`, dann wie unten bauen                                                                                                                                |
| Windows        | Ja, über [WSL2](https://learn.microsoft.com/windows/wsl/about) | [`usbipd-win`](https://github.com/dorssel/usbipd-win) installieren, dann mit `usbipd bind` und `usbipd attach --wsl` das USB-Gerät an Linux übergeben und wie unten innerhalb von WSL2 bauen |
| Linux          | Ja, nativ                                                      | Wie unten bauen; die udev-Regel `99-rk-rockusb.rules` gewährt USB-Zugriff                                                                                                                    |
| Windows, nativ | Nur alte Werkzeuge                                             | Die alte grafische Oberfläche `RKDevTool.exe` und ein spezieller Treiber. Vermeide diesen Weg und verwende stattdessen WSL2                                                                  |

Baue es auf jeder Plattform mit denselben Befehlen:

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<span id="docker-on-a-linux-host"></span>

#### Docker auf einem Linux-Host

Auf einem Linux-Host kannst du es aus einem Container ausführen, statt es selbst zu bauen:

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

Docker Desktop unter macOS und Windows hat keinen USB-Zugriff, weil es in einer virtuellen Maschine läuft. Der Container-Weg gilt daher nur für Linux.

:::note
Mit einer funktionierenden Netzwerk-ADB-Verbindung auf TCP-Port 5555 kannst du ein gerootetes Panel ohne USB sichern und in den Loader-Modus versetzen. Die Schritte mit `rkdeveloptool` benötigen USB und einen Laptop am Panel.
:::

<span id="rkdeveloptool-commands"></span>

### rkdeveloptool-Befehle

Aus der Hilfe des Werkzeugs selbst; führe `rkdeveloptool -h` aus, um deine Version zu prüfen:

| Befehl                             | Zweck                                                                                                             |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `ld`                               | Verbundene Geräte auflisten und anzeigen, ob sie im Modus `Loader` oder `Maskrom` sind                            |
| `rfi` / `rid` / `rcb`              | Flash-Informationen, Flash-ID und Kapazität lesen                                                                 |
| `ppt`                              | Partitionstabelle ausgeben (Namen, Start-[LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) und Größe) |
| `rl <BeginSec> <SectorLen> <File>` | Einen LBA-Bereich in eine Datei **lesen** (Sicherung auf dem Computer)                                            |
| `wl <BeginSec> <File>`             | Eine Datei an eine rohe LBA schreiben (für Fortgeschrittene)                                                      |
| `wlx <PartitionName> <File>`       | Eine Datei in eine benannte Partition **schreiben** (Wiederherstellung, die sicherere Wahl)                       |
| `db <Loader>`                      | Einen Loader auf ein **Maskrom**-Gerät laden                                                                      |
| `ul <Loader>`                      | Den Loader im Flash-Speicher aktualisieren                                                                        |
| `gpt <table>`                      | Eine [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)-Partitionstabelle schreiben                        |
| `ef`                               | Flash-Speicher löschen                                                                                            |
| `rd [subcode]`                     | Gerät zurücksetzen (neu starten)                                                                                  |

<span id="why-these-panels-need-special-steps"></span>

### Warum diese Panels besondere Schritte benötigen

TPA10 und WF1589T verwenden [Rockchip](https://en.wikipedia.org/wiki/Rockchip)-SoCs (rk3566 und rk3576) und starten von [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Das gilt nicht für jedes unterstützte Panel. Bei diesen beiden Modellen scheitern die üblichen Android-Ratschläge aus folgenden Gründen:

- **Es gibt keine Tasten.** Anleitungen wie „Lautstärke leiser und Ein/Aus für [fastboot](https://en.wikipedia.org/wiki/Fastboot) oder die Wiederherstellung gedrückt halten“ können nicht gelten.
- **Es ist kein fastboot.** Rockchip verwendet sein eigenes USB-Protokoll _rockusb_ mit zwei [Flash-Modi](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader**, per Software mit `adb reboot loader` ohne Tasten aufgerufen. Normale Wiederherstellungen verwenden diesen Modus.
  - **Maskrom**, ein Rettungsmodus im ROM des Chips, der auch mit gelöschtem Bootloader läuft. Er startet ohne eingerichteten RAM, deshalb ist vor dem Partitionszugriff ein gültiger modellspezifischer MiniLoader erforderlich. Der rohe eMMC-Anfang ist dieser Loader nicht; dieser Leitfaden enthält kein Schreibverfahren aus Maskrom.

So hängen die Modi zusammen:

- **Android läuft.** Mit Root und einer funktionierenden Netzwerk-ADB-Verbindung kannst du Partitionen ohne Moduswechsel rein lesend sichern. Über diese Verbindung versetzt `adb reboot loader` das Panel in den Loader-Modus.
- **Loader-Modus.** `rkdeveloptool ld` meldet `Loader`. `wlx` stellt eine benannte Partition wieder her, und `rkdeveloptool rd` kehrt zu Android zurück.
- **Maskrom-Modus.** Nur per Hardware aufrufbar: Die Öffnung am TPA10 ist lediglich ein möglicher Zugang, und der Testpunkt des WF1589T wurde noch nicht gefunden. `ld` meldet den Modus und schreibt nichts. Jeder Schreibvorgang (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) benötigt einen verifizierten modellspezifischen MiniLoader, der noch nicht beschafft wurde; deshalb ist er hier nicht dokumentiert.

**Loader ist der einzige Modus, aus dem dieser Leitfaden wiederherstellen kann.** Der dokumentierte Einstieg per Software setzt voraus, dass Android startet und eine Netzwerk-ADB-Verbindung funktioniert. Erstelle eine Sicherung, solange das Panel läuft und du noch Zugriff hast. Für die Maskrom-Wiederherstellung fehlt weiterhin eine verifizierte Loader-Datei.

<span id="per-panel-notes"></span>

### Hinweise zu einzelnen Panels

Die Partitionstabellen wurden von laufenden Geräten gelesen.

**Tuya TPA10** (rk3566, Android 11, 7.28 GB eMMC `mmcblk2`). Root mit `su 0`. USB-C-Anschluss. Partitionen: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Wenn ADB nicht verfügbar ist, halte die **physische Taste unten rechts** gedrückt, während du das von der Wandbasis abgenommene Panel **ausschließlich über USB-C mit Strom versorgst**. So startet der Rockchip-Loader-Modus für `rkdeveloptool`. Liefert der USB-Anschluss zu wenig Strom, kann das Gerät mit leerem Bildschirm in Maskrom wechseln. Verlass dich nicht auf die versenkte Öffnung. Hältst du die **physische Taste unten rechts** beim Einschalten über die **Wandbasis** gedrückt, startet Android Recovery. Von dort führt `adb reboot fastboot` zu Fastboot. Lösche niemals `vendor_storage`, das `tuya.uuid`, `tuya.key`, `tuya.fwkey` und `tuya.cmiit` enthält. Flashe keine zueinander oder zur Hardware unpassenden Sätze aus `boot`, `dtbo` und `vbmeta` zwischen verschiedenen TPA10-Hardwarerevisionen wie M2E und M3.

**Smatek S9E** (rk3566, Android 11). Netzwerk-ADB auf TCP-Port 5555 ist sowohl unter `S9_Android_1.0.2` als auch unter `S9_Android_1.1.0` beim Start aktiv. Teste deshalb zuerst `adb connect <ip>:5555`, bevor du eine Wiederherstellung über USB versuchst. U-Boot `1.0.2` löst mit `smatekrepair`/`user_reboot_count` nach fünf unterbrochenen Startvorgängen die Wiederherstellung aus. **U-Boot `1.1.0` entfernt `smatekrepair`**. Unter `1.1.0` schreibt `/system/bin/storage_detection.sh` den Befehl `--wipe_data` nach `/cache/recovery/command` und startet in den Wiederherstellungsmodus, wenn der freie Speicher auf `/data` unter 100 MB bleibt und der Start nicht innerhalb von 180 s abgeschlossen wird. Halte ausreichend Speicher frei. Trenne das Gerät vom Stromnetz, bevor du USB-OTG anschließt. Lösche niemals `vendor_storage` (enthält den Relaiszustand `ralaysave`), `security`, `trust` oder `baseparameter`.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`; Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly veröffentlicht keine offiziellen vollständigen Rockchip-Wiederherstellungsimages. U-Boot für X2i/V2 enthält den Wiederherstellungsauslöser `smatekrepair` nach fünf Stromunterbrechungen nicht. **Fehler beim Auslesen ab 32 MiB:** Beim Auslesen über USB im Rockchip-Loader-Modus liefert das X2i (`Jenna`) für jeden Sektor ab der absoluten LBA `65536` (`32.0 MiB`) unbemerkt `0xCC`-Fülldaten und meldet dennoch den Exit-Code 0. Dadurch bricht das Abbild von `boot` (ab LBA `51200`) nach 7 MiB ab und die Abbilder von `recovery`, `super`, `stback` und `userdata` sind beschädigt. Prüfe immer die Formatkennungen (Magic Bytes) und die Datenstruktur. Der Exit-Status allein reicht nicht. Übertrage niemals `security` oder `trust` von einem Gerät auf ein anderes.

**Electron WF1589T** (rk3576, Android 14, 58.24 GB eMMC `mmcblk1`). Root mit `su 0`. Updater `com.elclcd.otaupdater`. Maskrom-Testpunkt noch nicht gefunden. Partitionen: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) und **Gen2 86** (RK3326-S, Android 11). Verwende seakys etablierte Werkzeuge statt `rkdeveloptool`: [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) und [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk), das eine Firmware-Wiederherstellung enthält. Die folgenden Angaben stammen aus der Firmwareanalyse und seakys Issue-Diskussionen.

- **Identitäts- und Kalibrierungspartitionen niemals löschen.** Lass `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` sowie Rockchips `vendor_storage` (`/dev/vendor_storage`) intakt. In `vendor_storage` enthält Platz **7** die Lizenzzeichenfolge (Einträge 4 und 5 sind die beiden MAC-Adressen), Platz **8** die Produkt-ID (`SN-RKPX30-NSP-01`), Platz **11** den beim Einschalten wiederherzustellenden Relaiszustand der zweiten Generation und Platz **15** den `smatekrepair`-Zähler für fünf Startvorgänge. Wird `vendor_storage` gelöscht, startet das Panel mit einem chinesischen Werks-QR-Bildschirm. Lies Partitionen nie über die Standardausgabe von `adb shell dd` aus. Das Pseudoterminal wandelt `\n` in `\r\n` um und beschädigt das Abbild. Schreibe mit `dd` immer in eine Datei und übertrage sie mit `adb pull`. Flashe niemals `.gbl`-Dateien für EFR32MG21 der ersten Generation auf ein EFR32MG24-Funkmodul der zweiten Generation. ([roottool-Issue 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **OTA-Updates über das lokale Netzwerk mit `uncrypt` bei montiertem Panel.** Da `/data` unverschlüsselt ist, können gerootete Panels Original-OTA-ZIP-Dateien ohne USB über Netzwerk-ADB einspielen. Führe `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map` aus, schreibe `--update_package=@/cache/recovery/block.map` nach `/cache/recovery/command` und führe `reboot recovery` aus. Dabei bleiben `/data`, ADB und Panel Assistant beim Wechsel von `3.x` über `4.0.12` zu `4.9.x` erhalten. Siehe [Firmware-Anleitung zum NSPanel Pro](/de/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Vom QR-Bildschirm ohne erneutes Flashen wiederherstellen:** Installiere einen Launcher per adb, verbinde dich mit dem WLAN, öffne die eWeLink-Panel-App erneut und tippe einige Male auf **<span lang="en">Activate</span>**. Die Lizenz wird online neu bereitgestellt, und das Panel wird wieder funktionsfähig. ([roottool-Issue 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Fünfmal aus- und einschalten** (fünfmal beim Sonoff-Startlogo ausschalten) setzt das Panel auf die Firmware in seiner _Wiederherstellungspartition_ zurück. Das ist oft die Version, mit der es ausgeliefert wurde. Beispielsweise kehrt ein Gerät mit 2.3 zu 1.7 zurück, weil OTA-Upgrades nicht in die Wiederherstellungspartition geschrieben werden. ([roottool-Issues 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) und [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Kein Downgrade** (eine Android-OTA-Beschränkung). **Entwicklermodus und Root sind dauerhaft** und überstehen einen Werksreset; bei eWeLink registrierte gerootete Geräte verlieren außerdem dauerhaft einige Cloud-Funktionen. ([roottool-Issue 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Anzeichen einer defekten eMMC:** eine Startschleife, bei der die Hintergrundbeleuchtung an- und wieder ausgeht und die Wiederherstellung nicht reagiert, oder ein Verifizierungsfehler beim Flashen einer bekanntermaßen intakten Datei. Beides deutet auf einen eMMC-Defekt (oder ein gelöschtes Systemzertifikat) hin und lässt sich in der Regel nicht beheben. ([roottool-Issues 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) und [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12))
- Ein vollständiges erneutes Flashen eines Rohabbilds verwendet **RKDumper und Rockchip AndroidTool** über USB im Maskrom-Modus; beim PX30 muss der USB-Treiber angepasst werden. Im Wiederherstellungsmodus identifiziert adb das Panel als `product/model/device = px30_evb`, angezeigt als `rockchipplatform … recovery`. ([roottool-Issue 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [tools-Issue 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Wiederherstellungsschleife auf einem NSPanel Pro 86 PW.** Ein Besitzer berichtete von einer Schleife nach einem offenbar automatischen Update. Das Panel wurde über USB in `adb devices -l` als `recovery` angezeigt. Laut seinem Bericht ließ sich die Schleife durch `adb reboot sideload` und anschließend `adb sideload nspanel-pro-tools-2.1.0-release.apk` beenden. Ob die Wiederherstellung das APK installierte, ist unklar. ([Wiederherstellungsbericht des Besitzers](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Verwende Firmware für das exakte Modell.** Ein Besitzer berichtete, dass ein 120P-Update die Prüfung auf seinem NSPanel Pro bestand, bei dem es sich offenbar um ein 86P handelte. Die Wiederherstellung machte das Update während der Installation rückgängig. Seaky warnt außerdem, dass ein Sonoff-Update möglicherweise nicht installiert wird oder eine andere T6E-Variante danach nicht mehr startet. ([Bericht zum Rückgängigmachen des 120P-Updates](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [T6E-Firmware-Diskussion](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<span id="safety-notes"></span>

### Sicherheitshinweise

- Stelle nach Partitions**namen** (`wlx`) statt nach rohen Sektoren wieder her, um manuelle Offset-Fehler zu vermeiden. Bestätige vor dem Schreiben den exakten Partitionsnamen, das Abbild und das Panel-Modell.
- Vermeide rohe Schreibvorgänge auf den gesamten Datenträger (`wl` bei Sektor 0). Dabei greift eine rockusb-Besonderheit mit einem Offset von `0x2000` Sektoren; bleibe bei partitionsweisem `wlx` und `rl`.
- Schreibe weder `uboot`, `trust`, einen Loader noch eine Partitionstabelle ohne eine verifizierte Sicherung, einen auf Echtheit geprüften modellspezifischen MiniLoader und einen bereits an einem Ersatzgerät erprobten Wiederherstellungsplan.
- Probe nach Möglichkeit eine Wiederherstellung an einem Ersatzgerät, bevor du sie an einem in der Wand eingebauten Panel durchführst.

<span id="open-gaps"></span>

### Offene Punkte

Hilfe wird benötigt bei:

- Bestätigen des **Maskrom-Einstiegs** für jedes Panel: ob die Öffnung am TPA10 Reset oder Maskrom auslöst und wo sich der Testpunkt des WF1589T befindet.
- Dokumentieren, wie sich die **Loader-Datei** für jedes Panel beschaffen oder extrahieren lässt; sie ist die eine Voraussetzung für eine Rettung über Maskrom.
- Einem vollständigen **Test mit absichtlichem Unbrauchbarmachen und Wiederherstellung** an einem Ersatzgerät zur Prüfung der Wiederherstellungsschritte.
