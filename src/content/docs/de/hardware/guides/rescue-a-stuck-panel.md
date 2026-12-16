---
title: Ein festhängendes Panel wiederherstellen
description: Einfache Schritte zur Wiederherstellung von Android-Wandpanels ohne Tasten. Beginne mit elektrischer Sicherheit und Maßnahmen ohne Datenverlust, bevor du die Wiederherstellungswege des Herstellers nutzt.
sidebar:
  label: Ein festhängendes Panel wiederherstellen
  order: 4
---

Die meisten Android-Anleitungen zur Wiederherstellung beginnen mit „Leiser und Ein/Aus gedrückt halten“. Wandpanels haben diese Tasten selten. Bleibt der Bildschirm schwarz, friert der Launcher ein oder hängt ein Update, kann das schnell wie ein Defekt aussehen.

In den meisten Fällen ist die Hardware nicht beschädigt. Beginne mit den folgenden Sicherheitsprüfungen und probiere zuerst die Maßnahmen ohne Datenverlust. Deinstalliere eine App unter Verlust ihrer Daten oder nutze einen Wiederherstellungsweg des Herstellers erst, wenn das Panel anders nicht erreichbar ist.

:::caution
Diese Anleitung richtet sich an Besitzer und verwendet Android-Standardwerkzeuge, eine USB-Tastatur und die Wiederherstellungsmodi des Herstellers. Das Entsperren des Bootloaders, das Erlangen von Root-Zugriff und das Umgehen von Sicherheitsmechanismen des Herstellers sind ausgeschlossen.
:::

## Zuerst Sicherheit und Kabel prüfen

Prüfe die elektrische Sicherheit und das USB-Kabel, bevor du ein Wiederherstellungswerkzeug verwendest.

:::danger
**Schalte die Sicherung am Sicherungskasten aus** und nimm das Panel aus der Unterputzdose, bevor du eine rückseitige Abdeckung öffnest oder ein USB-Kabel mit einem Computer verbindest. Wenn der USB-Anschluss hinter der netzspannungsführenden Montageplatte liegt, darfst du das Panel niemals gleichzeitig mit Netzspannung und dem USB-Anschluss eines Computers verbinden.
:::

- **Verwende ein USB-Datenkabel.** Reine Ladekabel sind der häufigste Grund dafür, dass ein Computer ein Panel nicht erkennt. Prüfe im Zweifel zuerst mit einem Smartphone, ob das Kabel Daten überträgt.
- **Verwende den OTG-Anschluss.** Viele Wandpanels haben einen USB-Anschluss nur für Zubehör (Host) und einen separaten **OTG**-Anschluss (oft USB-C oder versenktes Micro-USB) für die Verbindung mit einem Computer. Schließe deinen Computer an den OTG-Anschluss an.

## Stufe 1 – Wiederherstellung ohne Datenverlust

Die meisten festhängenden Wandpanels haben ein Softwareproblem. Beispiele sind ein eingefrorener Drittanbieter-Launcher, ein fehlerhaftes WebView-Update, eine deaktivierte Startbildschirm-App oder eine falsche Einstellung der Anzeigegröße. Im Hintergrund läuft Android oft weiter. Probiere daher zuerst diese rückgängig machbaren Maßnahmen, ohne App-Daten zu löschen oder Firmware zu flashen.

### Option A – USB-Tastatur anschließen (kein Computer nötig)

Wenn der Touchscreen nicht reagiert oder ADB ausgeschaltet ist, schließe eine normale USB-Tastatur an den USB- oder OTG-Anschluss des Panels an. Verwende bei Bedarf einen Adapter von USB-A auf USB-C.

- **`Win + I`** öffnet direkt die Android-Einstellungen (ab Android 10).
- **`Win + N`** öffnet die Benachrichtigungsleiste. Klicke dort auf das Zahnrad für die Einstellungen.
- **`Alt + Tab`** wechselt von einer festhängenden App im Vordergrund zu einer anderen App.
- **`Esc`** führt zurück und **`Win + Enter`** zum Startbildschirm.
- **In Android Recovery** bewegst du dich mit den **Pfeiltasten nach oben und unten** und **Enter** durch die Menüs, wenn das Panel keine Lautstärke- oder Ein/Aus-Tasten hat.

### Option B – Wiederherstellung per ADB vom Computer aus

Installiere die kostenlosen Android Platform Tools (`adb`) von Google auf deinem Computer.

- **Windows**. Lade die offizielle [ZIP-Datei der Android SDK Platform Tools](https://developer.android.com/tools/releases/platform-tools) herunter, entpacke sie in einen Ordner wie `C:\platform-tools` und öffne dort **PowerShell**.
- **macOS**. Führe im Terminal `brew install --cask android-platform-tools` aus.
- **Linux (Debian/Ubuntu)**. Führe `sudo apt install adb fastboot` aus.

Verbinde dich dann mit dem Panel und speichere seine genaue ADB-Zielkennung in `TARGET` (in PowerShell in `$TARGET`). So erreicht jeder Befehl ausschließlich dieses Panel, auch wenn ein anderes Android-Gerät verbunden ist. Verwende **entweder** den Befehlsblock für das Netzwerk **oder** den für USB-OTG.

**macOS und Linux (Terminal), über das Netzwerk**. Netzwerk-ADB ist schon beim Start aktiv auf Smatek S9E, Sunworld YC-SM55P mit Android 14 V0.02, ZHICAI SMT1019 V2.0 und Sonoff NSPanel Pro mit aktiviertem Entwicklermodus.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS und Linux (Terminal), über USB-OTG**. Lies zuerst mit `adb devices` die USB-Seriennummer des Panels ab und setze dann `TARGET`.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell im Ordner `C:\platform-tools`), über das Netzwerk**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell im Ordner `C:\platform-tools`), über USB-OTG**. Lies zuerst mit `.\adb.exe devices` die USB-Seriennummer des Panels ab und setze dann `$TARGET`.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Suche dein Ziel in der Liste und prüfe den Status. Mit `device` ist das Panel freigegeben, bei `unauthorized` fehlt die Freigabe noch. Bei `unauthorized` schau auf den Bildschirm des Panels und tippe auf **Zulassen**. Wenn die Liste leer ist, prüfe Kabel und OTG-Anschluss erneut.

Sobald das Panel antwortet, führe nur den rückgängig machbaren Befehl aus, der zu deinem Problem passt. Verwende in Windows PowerShell `.\adb.exe -s $TARGET` und `$VAR = "value"` anstelle von `adb -s "$TARGET"` und `VAR=value`. Bei diesen Befehlen bleiben die App-Daten erhalten.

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

## Eine fehlerhafte App oder ein eigenständiges WebView-Update entfernen (löscht die zugehörigen App-Daten)

:::caution
`adb uninstall` **löscht die lokalen Einstellungen und Daten dieser App dauerhaft**. Versuche zuerst `pm disable-user` wie oben beschrieben. Deinstalliere nur eine fehlerhafte Drittanbieter-App oder ein eigenständiges WebView-Update. Prüfe in beiden Fällen, dass du die zugehörigen Daten nicht mehr brauchst. Um Panel Assistant selbst zu entfernen, verwende in Home Assistant **Von diesem Panel entfernen** (siehe [Bevor du ha-paneld entfernst](/de/manage/removal-risks/)).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Stufe 2 – Wiederherstellung mit Herstellerverfahren

Nutze diese Wege erst, wenn das Panel in Stufe 1 nicht erreichbar ist. Sowohl die Wiederherstellung des Werkszustands als auch das Flashen eines vollständigen Images löschen die Benutzerdaten auf dem Panel.

### Rockchip-Werkzeuge einrichten (nur für Rockchip-Panels)

Die meisten unten aufgeführten Wandpanels haben einen Rockchip-Prozessor. Diese Werkzeuge brauchst du nur, wenn ADB das Panel nicht erreicht und du ein offizielles Werks-Firmware-Image über USB-OTG wiederherstellst.

- **Windows**. Installiere Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`) und **starte Windows neu**. Erst nach dem Neustart bindet Windows das Rockchip-USB-Gerät zuverlässig ein. Öffne danach `RKDevTool` (`v3.30`) und achte unten in der Statusleiste auf `Found One LOADER Device` oder `Found One MASKROM Device`.
- **macOS und Linux**. Installiere `rkdeveloptool` (`brew install rkdeveloptool` oder `sudo apt install rkdeveloptool`) und prüfe mit `rkdeveloptool ld`, ob das Panel erkannt wird. Bei einer Verbindung erscheint `Loader` oder `Maskrom`.

Warte nach der Wiederherstellung der Firmware **3 bis 5 Minuten** auf den ersten Android-Start und unterbrich dabei die Stromversorgung nicht. Bei Sonoff- und Smatek-Platinen kann eine Unterbrechung beim ersten Start erneut eine Wiederherstellungsschleife auslösen. Trenne das USB-Kabel vom Computer, bevor du das Panel wieder auf seiner Montageplatte befestigst.

### Wiederherstellung nach Panelmodell

| Panelfamilie                                                                                                                                               | Tasten oder Schalter                                                                                       | Wiederherstellung ohne Tasten starten                                                                                                                                                                                                                                                       | Bootloader oder Wiederherstellung des Werkszustands                                                                                                                                                                                                                                                            | Wichtige Warnungen                                                                                                                                                                                                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P, 120P und Gen2 86](/de/hardware/panels/sonoff/)**                                                                                | Keine am Frontrahmen                                                                                       | **5 unterbrochene Startvorgänge.** Unterbrich die Stromversorgung, sobald das Startlogo erscheint und Android noch nicht vollständig geladen ist. Warte 5 Sekunden und schalte die Stromversorgung wieder ein. Wiederhole das 5-mal, um Recovery zu starten.                                | Wenn ADB antwortet: `adb -s "$TARGET" reboot recovery` oder `adb -s "$TARGET" reboot loader`. Trenne andernfalls die Netzspannung, schließe USB-OTG an und verwende die Rockchip-Werkzeuge oder die [Firmware-Hinweise zu einzelnen Panels](/de/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | Lösche niemals `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` oder `misc`. Darin liegen Seriennummern, Schlüssel, MAC-Adressen und der gespeicherte Relaiszustand beim Gen2. Flashe niemals MG21-Funkdateien (`.gbl`) der ersten Generation auf ein Gen2-Panel mit MG24.                                                      |
| **[Smatek S9E](/de/hardware/panels/smatek/s9e/)**                                                                                                          | Vier Funktionstasten an der Vorderseite (keine Kombination aus Lautstärke- und Ein/Aus-Taste für Recovery) | **Netzwerk-ADB (`:5555`) ist bei jedem Start aktiv**, sowohl unter `1.0.2` als auch unter `1.1.0`. Versuche daher zuerst `adb connect "$TARGET"`. Bei `1.0.2` lösen auch fünf unterbrochene Startvorgänge die Wiederherstellung aus. **Unter `1.1.0` entfällt dieser Auslöser**.            | Wenn ADB antwortet: `adb -s "$TARGET" reboot recovery` oder `adb -s "$TARGET" reboot loader`. Trenne andernfalls die Netzspannung und stelle das Werksimage (`.img`) über USB-OTG mit `RKDevTool` oder `rkdeveloptool` wieder her.                                                                             | Prüfe, ob dein Gerät für Netzspannung (`100–240 V`) oder für PoE/Gleichspannung (`S9PE-NZ`) ausgelegt ist. Trenne die Netzspannung vor USB-OTG. Halte unter `1.1.0` mindestens 100 MB auf `/data` frei, damit `storage_detection.sh` `/data` nicht automatisch löscht. Lösche niemals `vendor_storage`, `security`, `trust` oder `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T und SMT156](/de/hardware/panels/electron/wf2489t/)**                                                                   | Versenkte **Upgrade-Taste in einem kleinen Loch**                                                          | Halte die Taste mit einem SIM-Auswurfwerkzeug oder einer Büroklammer gedrückt, während du USB-OTG am Computer anschließt. Lass sie los, sobald `RKDevTool` `Found One LOADER Device` oder `rkdeveloptool ld` `Loader` anzeigt.                                                              | Flashe im Loader-Modus das vollständige Werksimage (`.img`) mit `RKDevTool` (`Upgrade Firmware`) oder `rkdeveloptool`. Wenn ADB noch antwortet, klicke in `RKDevTool` auf **Switch** oder führe `adb -s "$TARGET" reboot loader` aus.                                                                          | **Lösche oder formatiere die Partition `updatekey` niemals.** Sie enthält die werkseitige Näherungskalibrierung und Lizenzdateien für den Mikrofon-DSP. Starte Windows nach der Installation von `DriverAssitant_v5.1.1` neu.                                                                                                                     |
| **[Sunworld / Portworld YC-SM55P](/de/hardware/panels/sunworld/yc-sm55p/)**                                                                                | Schalter auf der Platine (`RECOVERY`, `MASKROM`, `RESET`)                                                  | **USB-ADB und Netzwerk-ADB (`:5555`) sind beim Start aktiv** unter Android 14 `V0.02`. Versuche daher zuerst Stufe 1.                                                                                                                                                                       | Trenne die Stromversorgung, öffne die rückseitige Abdeckung und halte den Platinenschalter `RECOVERY` gedrückt, während du das Panel über USB-OTG mit Strom versorgst. Das startet Loader/Recovery. `MASKROM` startet die Rockchip-Wiederherstellung auf niedriger Ebene.                                      | Android 14 `V0.02` ist ein reines 64-Bit-System (nur `arm64-v8a`). Dass sich ein 32-Bit-APK nicht installieren lässt, ist normal und kein Hinweis auf ein unbrauchbares Panel.                                                                                                                                                                    |
| **[Tuya TPA10](/de/hardware/panels/tuya/tpa10/)**                                                                                                          | Seitliche Lauter-Taste (`vol-up`) und Ein/Aus-Taste                                                        | Halte die **physische Taste unten rechts** beim Einschalten über die **Wandmontageplatte** gedrückt, um Android Recovery zu starten. Für den Rockchip-Loader-Modus nimm das Panel von der Montageplatte und halte die Taste gedrückt, während du **ausschließlich USB-C-Strom** anschließt. | Wenn ADB antwortet, verwende `adb -s "$TARGET" reboot recovery` oder `adb -s "$TARGET" reboot loader`. Alternativ kannst du `RKDevTool` oder `rkdeveloptool` über USB-C-OTG verwenden.                                                                                                                         | Lösche niemals `vendor_storage` und mische keine `boot`-, `dtbo`- und `vbmeta`-Images verschiedener Hardwarerevisionen. Die Hersteller-Updates `2.9.604` und `3.x` ersetzen Build `2.6.8`. Lies vor der Installation von Hersteller-Updates die [TPA10-Seite](/de/hardware/panels/tuya/tpa10/).                                                   |
| **[Shelly Wall Display](/de/hardware/panels/shelly/)**                                                                                                     | Keine (beim XL vier Seitentasten)                                                                          | Wenn das Panel über das Netzwerk erreichbar ist, nutze Shellys Rücksetzfunktion auf dem Panel oder den lokalen HTTP-Aufruf `POST /rpc/Shelly.FactoryReset`. Wenn ADB antwortet, deaktiviere oder entferne die fehlerhafte App und aktiviere `com.shelly.walldisplay` wieder.                | Shelly veröffentlicht keine vollständigen offiziellen Rockchip- oder MediaTek-Werksimages zur Wiederherstellung. Die V2-/X2i-Firmware hat **keinen** Wiederherstellungsauslöser durch fünf unterbrochene Startvorgänge.                                                                                        | **Warnung für Firmware `2.8.6` und `2.8.7`.** `Shelly.UninstallAllUpdates` wurde entfernt. Das Zurücksetzen auf Werkseinstellungen setzt `/system/priv-app` **nicht** auf `2.8.5` zurück. Kopiere niemals `security`- oder `trust`-Partitionen zwischen Geräten.                                                                                  |
| **[Meta Portal](/de/hardware/panels/meta/)**                                                                                                               | Physische Tasten für Lauter, Leiser und Ein/Aus/Stummschaltung                                             | Behebe Softwarehänger mit ADB über USB-C (`Settings → Debug → ADB enabled`) oder starte das Gerät über die Taste neu.                                                                                                                                                                       | Der Bootloader ist gesperrt. Besitzer können keine Images flashen.                                                                                                                                                                                                                                             | **Setze ein funktionierendes Meta Portal nur dann auf Werkseinstellungen zurück**, wenn du geprüft hast, dass Metas Online-Anmeldeserver dein Konto noch aktivieren. Beim Zurücksetzen gehen die Einrichtungsdaten verloren und das Panel bleibt bei der Meta-Online-Anmeldung hängen.                                                            |
| **[Lenovo ThinkSmart View](/de/hardware/panels/lenovo/thinksmart-view/) und [Amazon Echo Show](/de/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Physische Lauter- und Leiser-Tasten                                                                        | Halte beim Einschalten **Lauter** oder je nach Modell **Leiser** gedrückt, um LineageOS Recovery zu starten.                                                                                                                                                                                | Wähle **Apply update → Apply from ADB** und führe `adb -s "$TARGET" sideload lineage.zip` aus, um das System zu reparieren und deine Daten zu behalten.                                                                                                                                                        | Gilt nur für Geräte, auf denen bereits ein vom Besitzer eingerichtetes LineageOS läuft. Für gesperrte Originalfirmware gilt dieser Weg nicht.                                                                                                                                                                                                     |

## Einzelne Partitionen sichern und wiederherstellen

Wenn du einzelne Partitionen auf einem unterstützten Rockchip-Panel sichern oder wiederherstellen willst, das noch startet, lies zuerst [Firmware sichern und wiederherstellen](/de/hardware/guides/firmware-backup-and-restore/). Wenn du nur einzelne Partitionen wiederherstellst, lösche niemals `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` oder `updatekey` und flashe sie niemals von einem Gerät auf ein anderes.
