---
title: Einen Firmware-Dump einreichen
description: Erstelle über ADB mit rein lesendem Zugriff einen Android-Firmware-Dump, lass sensible Kennungen entfernen und lade den Dump privat hoch, um die Unterstützung für ein neues Wandpanel zu erleichtern.
---

Wenn Panel Assistant dein Android-Wandpanel noch nicht zuverlässig unterstützt oder seine Sensoren, Relais, Tasten, LEDs oder Helligkeitsregler noch nicht zugeordnet sind, hilft ein Firmware-Dump. Damit können wir ein Hardwareprofil oder einen Treiber ergänzen, ohne dein Panel vor Ort zu benötigen.

Das Dump-Skript ist unter der Apache-2.0-Lizenz öffentlich verfügbar. Es liest nur vom Panel, lässt persönliche Speicherbereiche und gerätespezifische Partitionen aus und lädt nur dann etwas hoch, wenn du ausdrücklich einen Upload-Schlüssel oder eine Upload-URL angibst. Das Skript liegt im öffentlichen Android-Repository. `https://panel-assistant.io/go/dump-firmware` leitet direkt zum Skript auf GitHub weiter. Vor dem Ausführen kannst du den vollständigen Quelltext von [tools/dump-android-firmware.sh auf GitHub](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) lesen. Du kannst es auch zunächst lokal ausführen und das `.tar`-Archiv selbst prüfen.

## Datenschutz und erfasste Daten

Das Skript liest ausschließlich über ADB vom Panel. Es schreibt nichts auf das Panel, installiert nichts, ändert keine Einstellungen und startet das Gerät nicht neu.

### Erfasste Daten

- **Diagnosedaten (`probe/`):** Kernel, SoC, sysfs, `/dev` sowie die Struktur von Eingabe, Audio und Speicher, `pm list packages -s` (nur Systempakete), `pm list features`, `cmd overlay list`, bereinigte Ausgaben von `getprop`, `/proc/cmdline` und `/proc/cpuinfo`, gefilterte Daten aus `/sys/firmware/devicetree/base` sowie die unveränderte `dumpsys`-Ausgabe für `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` und `webviewupdate`. Die unveränderte `dumpsys`-Ausgabe (besonders bei `dumpsys input` und `dumpsys display`) zeigt den aktuellen Systemzustand und kann die Paket- oder Fensternamen von Apps im Vordergrund enthalten.
- **Firmware-Verzeichnisse und -Partitionen (`fs/`, `raw_partitions/`):** Das Skript liest nur eine festgelegte Liste von Systemverzeichnissen (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm`, `/oem` mit HAL-Bibliotheken, Framework-Dateien und zentralen System-APKs). Steht Root-Zugriff bereits zur Verfügung (`uid=0` oder `su`), erfasst es außerdem eine festgelegte Liste von Partitionen der Startkette (`boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` und ihre `_a`-Slot-Varianten sowie `resource` und `logo`; die Rohpartition `super` nur, wenn du ausdrücklich `--include-super` angibst). Ohne Root liest es nur, was die normale ADB-`shell` (`uid=2000`) lesen kann. Es ruft niemals `adb root` auf.

### Ausgeschlossene Speicherbereiche und unkenntlich gemachte Kennungen

- **Ausgeschlossene Speicherbereiche und Partitionen:** Die Firmware-Erfassung liest nur die oben aufgeführten Systemverzeichnisse und Partitionen der Startkette (sowie `super` nur mit `--include-super`). Sie liest `/data`, `/sdcard`, `/storage`, `/cache`, APKs und Daten von Benutzer-Apps, Konten, WLAN-Passwörter, Home Assistant-Zugangsdaten und gerätespezifische Hersteller-, DRM- oder Kalibrierungspartitionen (etwa `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` und `metadata`) nicht aus dem Speicher. Wie unter „Diagnosedaten“ beschrieben kann die aktuelle `dumpsys`-Ausgabe trotzdem Namen von Apps oder Fenstern im Vordergrund enthalten.
- **Unkenntlich gemachte Kennungen:** Vor dem Packen ersetzt das Skript Seriennummern (`ro.serialno`, `dsn`, `usid`, `imei`, `meid`), MAC-Adressen sowie IP-, Gateway- und DNS-Adressen in `getprop` und `/proc/cmdline` durch Platzhalter. Den Wert von `Serial` in `/proc/cpuinfo` ersetzt es durch `<REDACTED>` und behält die Zeile bei. Bei der Erfassung des Gerätebaums lässt es Dateien mit passenden Namen aus: `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` oder `*ethaddr*`/`*ETHADDR*`.
- **Privater Zwischenspeicher und Aufbewahrung:** Hochgeladene Archive kommen in einen privaten Zwischenspeicher, auf den nur der Entwickler von Panel Assistant zugreifen kann. Dort werden sie nach 60 Tagen automatisch gelöscht. Sie können privat im Firmware-Archiv des Projekts aufbewahrt werden, um die Hardwareunterstützung für dein Panel zu pflegen.
- **Standardmäßig kein Upload:** Ohne `--upload-key` oder `--upload-url` schreibt das Skript nur eine lokale `.tar`-Datei auf deinem Computer.

## 1. Einen Upload-Schlüssel anfordern

Um den Dump direkt hochzuladen, ohne an Größenlimits von Dateifreigaben zu stoßen, sende dem Entwickler von Panel Assistant auf [Discord](https://panel-assistant.io/go/discord) eine Direktnachricht mit Marke und Modell deines Panels. Du erhältst einen befristeten Upload-Schlüssel, zum Beispiel `PA-XXXX-XXXX`.

- Jeder Schlüssel ist **7 Tage** gültig und erlaubt bis zu **5 Upload-Versuche**. Bricht die Verbindung ab, kannst du es mit demselben Schlüssel erneut versuchen.
- Das Skript erstellt das lokale `.tar`-Archiv und berechnet seinen Hash, bevor es eine Upload-URL anfordert. Eine fehlgeschlagene ADB-Verbindung verbraucht deshalb keinen Versuch.

## 2. Das Panel über ADB verbinden

Aktiviere das ADB-Debugging auf dem Panel und prüfe, ob `adb devices` es auflistet, entweder über USB oder Netzwerk-ADB. Wenn du Debugging noch nie aktiviert hast, siehe [Panel vorbereiten](/de/install/prepare-a-panel/).

## 3. Das Dump-Skript ausführen

### Linux, macOS und Windows (Git Bash)

Führe den folgenden Einzeiler aus und ersetze `<KEY>` durch den Schlüssel, den du auf Discord erhalten hast.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Langsame Verbindungen (`--lite`)

Je nach Panel ist ein vollständiger Firmware-Dump 500 MiB bis 2 GiB groß. Verwende bei einer langsamen Verbindung `--lite`, um eine kleinere Auswahl mit etwa 100–250 MiB zu erfassen: Hardwarediagnosedaten, Eigenschaften, `etc/`, `framework/`, HALs, WebView und zentrale System-APKs.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Vor dem Upload lokal prüfen

Wenn du das Archiv vor dem Upload auf deinem Computer prüfen möchtest, führe das Skript ohne Upload-Option, aber mit `--split-mb 0` aus. Damit schreibt es auch bei großen Archiven eine einzige `.tar`-Datei.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Das äußere `.tar`-Archiv enthält `probe/*.txt` und verschachtelte Archive (`probe/devicetree.tar.gz` sowie `fs/*.tar.gz` oder `fs/*.tar.zst`). `tar -tf` zeigt für das äußere Archiv daher nur diese Pfade an. Entpacke es in ein leeres Verzeichnis, um `probe/*.txt` (einschließlich `dumpsys_*.txt`) zu lesen und die Inhalte verschachtelter Archive vor dem Upload aufzulisten.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

Wenn du den Inhalt geprüft hast, kannst du genau diese `.tar`-Datei hochladen. Dafür musst du das Panel nicht erneut auslesen und brauchst kein `adb`.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Ist ein früherer Upload fehlgeschlagen, startet derselbe Befehl mit `--retry-upload` die Übertragung aus dem vorhandenen lokalen Archiv erneut, ohne das Panel erneut auszulesen. Jeder erneute Upload verbraucht einen der 5 Versuche des Schlüssels.

## Einrichtung unter Windows (Git Bash)

Führe den Befehl `curl ... | bash` nicht direkt in Windows PowerShell oder der Eingabeaufforderung (`cmd.exe`) aus. Windows PowerShell verwendet `curl` als Alias für `Invoke-WebRequest` und stellt `bash` nicht bereit.

1. Installiere **Git für Windows** (mit Git Bash und `curl`) und **Android Platform-Tools** (`adb`) in einem PowerShell- oder Terminalfenster.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Öffne **Git Bash** über das Startmenü, nicht PowerShell oder `cmd.exe`.
3. Prüfe, ob `adb devices` dein Panel anzeigt. Führe anschließend den obigen Einzeiler für Linux, macOS und Git Bash aus.

Das Windows-Subsystem für Linux (WSL) funktioniert ebenfalls. Das Skript verwendet automatisch `adb.exe` von Windows, wenn `adb` nicht in WSL installiert ist.
