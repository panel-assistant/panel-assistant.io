---
title: Firmware sichern und wiederherstellen
description: Sichere auf einem gerooteten Tuya TPA10 oder Electron WF1589T alle Partitionen außer userdata über das Netzwerk und stelle eine Partition mit rkdeveloptool wieder her.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Firmware sichern und wiederherstellen
  order: 3
---

Sichere ein gerootetes **Tuya TPA10** oder **Electron WF1589T** über dein Netzwerk, ganz ohne USB-Kabel. Verwende diese Befehle auf keinem anderen Panel.

Für andere Panels enthält diese Seite keine Anleitung zur vollständigen Sicherung. Die [Hinweise zu einzelnen Panels](#per-panel-notes) fassen zusammen, was über das NSPanel Pro, Smatek S9E und Shelly bekannt ist. Wenn dein Panel festhängt, versuche es zuerst mit [Ein festhängendes Panel wiederherstellen](/de/hardware/guides/rescue-a-stuck-panel/).

<a id="back-up-now"></a>

## Jetzt sichern

Die Sicherung umfasst nicht die Partition `userdata`, auf der deine Apps, Einstellungen und Dateien liegen.

1. [Installiere adb und verbinde dich über das Netzwerk auf TCP-Port 5555 mit dem Panel](/de/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Die Firmware oder die Panel-Einstellung **ADB deaktiviert lassen** kann die Verbindung blockieren.
2. Führe `adb shell su 0 id` aus. Die Ausgabe muss `uid=0` enthalten. Das bedeutet, dass du Root-Zugriff hast. Andernfalls lies die Seite zum [TPA10](/de/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) oder [WF1589T](/de/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access).
3. Prüfe, ob das Panel genug freien Speicher für seine größte Partition außer `userdata` hat.
4. Trage in der ersten Zeile die Adresse deines Panels ein. Führe das Skript dann unter Linux oder macOS in `bash` aus (gib auf einem Mac zuerst `bash` ein). Unter Windows wurde es nicht getestet.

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

5. Warte auf die letzte Zeile. Sie beginnt mit `all`. Ohne diese Zeile ist die Sicherung unvollständig.
6. Bewahre den Ordner sicher auf.

Wenn das Skript abbricht, lies die letzte Meldung. Bei einem fehlgeschlagenen Kopiervorgang kann eine `.img`-Datei in `/sdcard` auf dem Panel zurückbleiben. Lösche sie, sobald du das Problem behoben hast.

<a id="stop-unwanted-updates"></a>

## Unerwünschte Updates stoppen

Wenn du Updates pausierst, entgehen dir auch die darin enthaltenen Sicherheitskorrekturen. [Wäge sie gegen die Zugriffsmöglichkeiten ab, die du verlieren könntest](/de/hardware/firmware/#firmware-updates-and-capabilities). Eine Sicherung allein beweist nicht, dass ein Downgrade möglich ist oder sich der Zugriff wiederherstellen lässt.

Um Updates auf einem **WF1589T** zu pausieren, [installiere zuerst adb und verbinde dich mit dem Panel](/de/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Deaktiviere dann den Updater.

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

Um den Updater wieder zu aktivieren, setze `IP` erneut, falls du ein neues Terminalfenster geöffnet hast. Führe dann diesen Befehl aus.

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

Das **TPA10** erhält Updates über `com.smartos.xinch.hardware` und `com.smartos.xinch.setting`. Beide steuern auch andere Panel-Funktionen, darunter die physischen Tasten. Lass beide aktiviert, es sei denn, adb funktioniert zuverlässig und du hast [einen Ersatz für die Tasten](/de/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Sonst kannst du dich aussperren.

Wähle auf einem **NSPanel Pro 86P oder 120P** mit `4.0.12` am Panel **Einstellungen → Info → Firmware-Updates blockieren**.

Diese Website enthält keine Anleitung zum Pausieren von Updates auf dem NSPanel Pro Gen2 86, Smatek S9E oder Shelly Wall Display.

<a id="if-you-ever-need-to-restore"></a>

## Falls du eine Partition wiederherstellen musst

Diese Schritte gelten nur für ein TPA10 oder WF1589T. Du benötigst einen Laptop und ein USB-Kabel.

:::danger
Die Wiederherstellung ist experimentell. Bisher hat niemand eine vollständige Wiederherstellung an einem Ersatzgerät nachgewiesen. Probiere sie nach Möglichkeit zuerst an einem Ersatzgerät aus. Schreibe niemals `uboot`, `trust`, einen Loader oder eine Partitionstabelle, auch nicht aus deiner eigenen Sicherung.
:::

1. Prüfe, ob du eine vollständige Sicherung von genau diesem Panel hast. Falls nicht, [erstelle eine Sicherung](#back-up-now), sofern Android noch startet. Andernfalls brich hier ab.
2. [Richte rkdeveloptool auf dem Laptop ein](#setting-up-rkdeveloptool).
3. Versetze das Panel in den Loader-Modus.
   - **Android startet und Netzwerk-ADB funktioniert:** Führe diesen Befehl aus. Setze in einem neuen Terminalfenster zuerst `IP` auf die Adresse des Panels.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **Ein TPA10 startet nicht oder Netzwerk-ADB funktioniert nicht:** Nimm das Panel von der Wandbasis ab. Halte die **physische Taste unten rechts** gedrückt, während du **nur die Stromversorgung über USB-C anschließt**. Drücke nicht auf die versenkte Taste in der kleinen Öffnung. Liefert der USB-Anschluss zu wenig Strom, kann das Gerät stattdessen mit leerem Bildschirm im Maskrom-Modus starten.
   - **Ein WF1589T startet nicht oder Netzwerk-ADB funktioniert nicht:** Brich hier ab. Mit dieser Anleitung kannst du es in diesem Fall nicht in den Loader-Modus versetzen.

4. Verbinde das Panel per USB mit dem Laptop und prüfe den Modus.

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Fahre nur fort, wenn ausschließlich dieses Panel im Modus `Loader` aufgeführt ist. Wenn `Maskrom` angezeigt wird, führe weder `db`, `wl`, `wlx`, `gpt`, `ul` noch `ef` aus. Zum Schreiben in diesem Modus benötigst du eine Loader-Datei. Für diese Panels wurde bisher keine solche Datei gefunden und getestet.

5. Lies die [Hinweise](#per-panel-notes) zu deinem Panel. Prüfe den Partitionsnamen und vergewissere dich, dass das Abbild aus der Sicherung genau dieser Partition auf genau diesem Panel stammt.

   Dieses Beispiel stellt `boot` wieder her. Führe es im Sicherungsordner aus.

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Wenn der Schreibvorgang fehlschlägt, starte das Panel nicht neu. Schreibe immer mit `wlx` nach Partitionsnamen. Verwende `wl` nicht zum Schreiben auf den gesamten Datenträger, da Daten dabei an der falschen Stelle landen können.

<a id="reference"></a>

## Referenz

<a id="setting-up-rkdeveloptool"></a>

### rkdeveloptool einrichten

1. Bereite deinen Computer vor.
   - **macOS:** Führe `brew install automake autoconf pkgconf libusb` aus.
   - **Linux (Debian oder Ubuntu):** Führe `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev` aus.
   - **Windows:** Installiere [WSL2](https://learn.microsoft.com/windows/wsl/about) und [`usbipd-win`](https://github.com/dorssel/usbipd-win). Reiche die USB-Verbindung des Panels mit `usbipd bind` und anschließend `usbipd attach --wsl` an Linux durch. Führe in WSL2 den obigen Linux-Befehl aus.
2. Kompiliere das Werkzeug.

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Hinweise zu einzelnen Panels

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`)

- Um Android Recovery zu starten, halte die **physische Taste unten rechts** beim Einschalten über die **Wandbasis** gedrückt.
- Lösche niemals `vendor_storage`. Darin liegen `tuya.uuid`, `tuya.key`, `tuya.fwkey` und `tuya.cmiit`.
- Kombiniere niemals Abbilder von `boot`, `dtbo` und `vbmeta` aus verschiedenen Hardwarerevisionen wie M2E und M3.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC `mmcblk1`)

- Der Maskrom-Testpunkt wurde noch nicht gefunden.

**Smatek S9E** (rk3566, Android 11)

- Probiere `adb connect <ip>:5555` aus, bevor du USB anschließt. Netzwerk-ADB ist sowohl unter `S9_Android_1.0.2` als auch unter `S9_Android_1.1.0` beim Start aktiv.
- Unter `1.0.2` öffnen fünf unterbrochene Startvorgänge den Wiederherstellungsmodus. Unter `1.1.0` entfällt diese Funktion.
- Halte unter `1.1.0` mehr als 100 MB auf `/data` frei. Bei weniger freiem Speicher löscht das Panel `/data`, wenn es den Start nicht innerhalb von 180 Sekunden abschließt.
- Trenne das Gerät vom Stromnetz, bevor du USB anschließt.
- Lösche niemals `vendor_storage`, `security`, `trust` oder `baseparameter`. In `vendor_storage` liegt der gespeicherte Relaiszustand.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 und D1, Android 11)

- Shelly veröffentlicht keine vollständigen Wiederherstellungsabbilder. Beim X2i öffnet fünfmaliges Aus- und Einschalten den Wiederherstellungsmodus nicht.
- Verlass dich nicht auf eine Sicherung, die du beim X2i über USB im Loader-Modus ausgelesen hast. Nach den ersten 32 MiB erhältst du nur noch Fülldaten, ohne Fehlermeldung.
- Schreibe niemals `security` oder `trust` von einem anderen Panel auf dieses Gerät.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) und **Gen2 86** (RK3326-S, Android 11)

Verwende `rkdeveloptool` nicht. Auf einem 86P oder 120P, das noch Android startet, installiert seakys [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) offizielle Sonoff-Updates. Der Einsatz zur Wiederherstellung einer Sicherung oder auf dem Gen2 86 ist nicht dokumentiert.

- **Update über das Netzwerk:** Folge auf einem gerooteten Panel der Anleitung [Ein Panel flashen](/de/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440). Sie wurde auf einem 120P bis einschließlich `4.4.0` getestet. Probiere einen neueren Build zuerst auf einem einzelnen Panel aus, das du wiederherstellen kannst.
- **Verwende Firmware für das exakte Modell.** Bei einem Besitzer bestand ein 120P-Update die Prüfung auf einem Gerät, das offenbar ein 86P war. Anschließend [wurde das Update rückgängig gemacht](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky warnt, dass die Installation eines Sonoff-Updates fehlschlagen oder eine [andere T6E-Variante](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643) danach nicht mehr starten kann.
- **Führe von 3.5.0 oder neuer kein Downgrade auf eine Version unter 3.0.0 durch.** Seaky [warnt ausdrücklich davor](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Verlass dich nicht darauf, dass das Panel ein älteres Paket ablehnt.
- **Lösche niemals** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` oder `vendor_storage`. Sie enthalten Identitäts- und Kalibrierungsdaten. Wenn du `vendor_storage` löschst, bleibt das Panel [auf einem chinesischen Werksbildschirm mit QR-Code hängen](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Flashe niemals eine `.gbl`-Datei für den EFR32MG21 der ersten Generation** auf ein EFR32MG24-Funkmodul der zweiten Generation.
- **Eine Partition kopieren:** Schreibe mit `dd` in eine Datei auf dem Panel und übertrage sie dann mit `adb pull`. Wenn du die Ausgabe von `dd` direkt über `adb shell` überträgst, wird das Abbild beschädigt.
- **Entwicklermodus und Root bleiben dauerhaft erhalten**, auch nach dem Zurücksetzen auf die Werkseinstellungen. Bei eWeLink registrierte gerootete Panels [verlieren außerdem dauerhaft einige Cloud-Funktionen](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Das Panel hängt auf dem QR-Bildschirm fest:** Installiere einen Launcher per adb und verbinde dich mit dem WLAN. Öffne die eWeLink-Panel-App erneut und [tippe einige Male auf **Aktivieren**](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Fünfmaliges Ausschalten beim Sonoff-Logo setzt das Panel auf die Werkseinstellungen zurück.** Es kehrt zur Wiederherstellungsfirmware zurück, oft zur ursprünglichen Auslieferungsversion. (roottool-Issues [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) und [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Wiederherstellungsschleife auf einem 86 PW:** Ein Besitzer führte über USB `adb reboot sideload` und anschließend `adb sideload nspanel-pro-tools-2.1.0-release.apk` aus. [Laut seinem Bericht ließ sich die Schleife damit beenden](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Ob die App im Wiederherstellungsmodus installiert wurde, ist unklar.
- **Ein Update besteht die Prüfung nicht:** Prüfe den freien Speicherplatz und ob die richtige Datei vollständig kopiert wurde. Scheitert die Prüfung auch bei einer korrekten Datei, könnte [ein Systemzertifikat gelöscht worden oder der Speicher defekt sein](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Startschleife, bei der die Hintergrundbeleuchtung an- und wieder ausgeht und der Wiederherstellungsmodus nicht reagiert:** Der Speicher ist wahrscheinlich defekt. Das lässt sich [in der Regel nicht beheben](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Ein Rohabbild erneut flashen:** Dafür kommen RKDumper und Rockchip AndroidTool über USB im Maskrom-Modus zum Einsatz. Beim PX30 muss der USB-Treiber gewechselt werden. ([roottool-Issue 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [tools-Issue 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
