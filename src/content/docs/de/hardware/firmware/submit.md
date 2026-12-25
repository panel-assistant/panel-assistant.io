---
title: Einen Firmware-Dump einreichen
description: Erstelle über ADB mit rein lesendem Zugriff einen Android-Firmware-Dump und lade ihn privat hoch, um die Unterstützung für ein neues Wandpanel zu erleichtern.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Schick uns die Firmware deines Android-Panels, wenn Panel Assistant dein Panel nicht unterstützt. Das gilt auch, wenn Sensoren, Relais, Tasten, LEDs oder die Helligkeitsregelung fehlen.

Das Skript liest nur Daten von deinem Panel und ändert nichts daran. Es überspringt deine persönlichen Dateien, Passwörter und Konten und entfernt alle Seriennummern und Netzwerkadressen, die es erkennt. Manche Nummern und Adressen kann es übersehen. Seine Berichte können den Namen der App enthalten, die auf dem Panel geöffnet ist.

Geh auf Nummer sicher und [prüfe die Datei vor dem Upload](#check-the-file-before-you-upload).

Nur der Entwickler von Panel Assistant kann deine hochgeladene Datei öffnen. Der Upload-Speicher löscht sie nach 60 Tagen, aber der Entwickler kann eine private Kopie behalten.

<a id="1-get-a-submission-key"></a>

## 1. Einen Upload-Schlüssel anfordern

Sende dem Entwickler von Panel Assistant auf [Discord](https://panel-assistant.io/go/discord) eine Direktnachricht mit Marke und Modell deines Panels. Der Schlüssel, den du erhältst, gilt standardmäßig für **7 Tage** und **5 Upload-Versuche**.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Das Panel über ADB verbinden

[Aktiviere das ADB-Debugging](/de/install/prepare-a-panel/) und [stelle dann die Verbindung über USB oder das Netzwerk her](/de/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Schalte die Sicherung für die Netzversorgung des Panels aus, bevor du das Panel öffnest oder ein USB-Kabel anschließt.** Verbinde das Panel niemals gleichzeitig mit dem Stromnetz und dem USB-Anschluss eines Computers. Verwende bei einem Sonoff NSPanel Pro 120P das Netzwerk, da eine USB-Verbindung die Apps und Einstellungen des Panels löschen kann.

Unter macOS oder Linux [installiere zuerst `adb`](/de/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

Unter Windows führe zuerst diese Befehle in PowerShell aus:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Öffne dann **Git Bash** über das Startmenü und führe dort alle folgenden Befehle aus, nicht in PowerShell oder der Eingabeaufforderung. Das Skript aus Schritt 3 funktioniert auch im Windows-Subsystem für Linux (WSL).

Prüfe, ob dein Panel aufgelistet ist:

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Das Skript ausführen

Ersetze `<KEY>` durch deinen Schlüssel. Das Skript speichert eine `.tar`-Datei in dem Ordner, in dem du es ausführst, zeigt den vollständigen Dateipfad an und lädt die Datei anschließend hoch:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

Die Datei kann 500 MiB bis 2 GiB groß sein. Sende bei einer langsamen Verbindung eine kleinere Auswahl von etwa 100–250 MiB:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Wenn der Upload fehlschlägt, [lade die gespeicherte Datei erneut hoch](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Die Datei vor dem Upload prüfen

Schließe zuerst Schritt 2 ab. Dieser Befehl speichert eine einzige `.tar`-Datei auf deinem Computer und lädt nichts hoch:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Entpacke die Datei und verwende dabei deinen eigenen Dateinamen:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Lies die `.txt`-Dateien in `probe`. Sie enthalten die von deinem Panel ausgelesenen Angaben. Die Archive in `probe` und `fs` enthalten die Hardwarebeschreibung und die Systemdateien deines Panels. [Lade anschließend die gespeicherte Datei hoch](#upload-a-saved-file).

Wenn auf dem Panel bereits Root-Zugriff besteht, kopiert [das Skript](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) auch die Boot-Partitionen.

<a id="upload-a-saved-file"></a>

## Eine gespeicherte Datei hochladen

Verwende deinen eigenen Dateinamen und Schlüssel:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Damit startet der Upload von vorn, ohne dass das Skript erneut Daten vom Panel kopiert. Du kannst denselben Schlüssel verwenden. Jede Wiederholung verbraucht einen Upload-Versuch.
