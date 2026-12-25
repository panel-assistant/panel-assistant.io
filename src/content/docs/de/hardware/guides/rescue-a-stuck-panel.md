---
title: Ein festhängendes Panel wiederherstellen
description: So stellst du ein festhängendes Android-Wandpanel wieder her. Beginne mit der elektrischen Sicherheit und Maßnahmen ohne Datenverlust.
sidebar:
  label: Ein festhängendes Panel wiederherstellen
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Schwarzer Bildschirm, eingefrorener Startbildschirm oder festhängendes Update? Lies zuerst die folgenden Sicherheitshinweise.

Schließe eine USB-Tastatur an und probiere [Option A](#option-a-plug-in-a-usb-keyboard). Wenn das nicht klappt, nutze [Option B](#option-b-recover-over-adb) mit einem Computer.

<a id="safety-and-cables-first"></a>

## Zuerst Sicherheit und Kabel prüfen

:::danger
**Schalte den zuständigen Leitungsschutzschalter im Sicherungskasten aus** und nimm das Panel von der Wanddose ab, bevor du die rückseitige Abdeckung öffnest oder das USB-Kabel eines Computers anschließt. Wenn der USB-Anschluss hinter der netzspannungsführenden Montageplatte liegt, darfst du das Panel niemals gleichzeitig mit Netzspannung und dem USB-Anschluss eines Computers verbinden.
:::

- **Verwende ein USB-Datenkabel.** Über ein reines Ladekabel kann ein Computer das Panel nicht erkennen.
- **Verwende für den Computer den OTG-Anschluss.** Das ist oft ein USB-C-Anschluss oder ein versenkter Micro-USB-Anschluss.

<a id="stage-1-rescue-without-wiping"></a>

## Stufe 1 – Wiederherstellung ohne Datenverlust

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Option A – USB-Tastatur anschließen

Schließe eine normale USB-Tastatur an den USB- oder OTG-Anschluss des Panels an. Verwende bei Bedarf einen Adapter.

- **`Win + I`** öffnet die Android-Einstellungen (ab Android 14).
- **`Win + N`** öffnet auf älteren Panels die Benachrichtigungsleiste. Klicke dort auf das Zahnrad für die Einstellungen.
- **`Alt + Tab`** wechselt von einer festhängenden App zu einer anderen App.
- **`Win + Backspace`** führt zurück und **`Win + Enter`** zum Startbildschirm.
- Mit den **Pfeiltasten nach oben und unten** und **Enter** bewegst du dich durch die Menüs von Android Recovery.

<a id="option-b-recover-over-adb"></a>

### Option B – Wiederherstellung per ADB

ADB sendet Befehle von einem Computer an das Panel. Installiere die Android Platform Tools (`adb`) auf deinem Computer.

- **Windows**: Lade die [ZIP-Datei der Platform Tools](https://developer.android.com/tools/releases/platform-tools) herunter. Entpacke sie nach `C:\platform-tools` und öffne dort **PowerShell**.
- **macOS**: Führe im Terminal `brew install --cask android-platform-tools` aus.
- **Linux (Debian/Ubuntu)**: Führe `sudo apt install adb fastboot` aus.

Falls in den Einstellungen des Panels **ADB ausgeschaltet lassen** aktiviert ist, deaktiviere diese Einstellung. Solange das Panel mit Home Assistant verbunden ist, blockiert sie ADB sowohl über das Netzwerk als auch über USB.

Führe **nur den einen** Befehlsblock aus, der zu deinem Computer und deiner Verbindung passt. Er setzt `TARGET` für die späteren Befehle. Die IP-Adresse des Panels findest du in der Geräteliste deines Routers.

Auf diesen Panels ist Netzwerk-ADB schon beim Start aktiv:

- Smatek S9E mit `1.0.2` und `1.1.0`
- Sunworld YC-SM55P mit Android 14 `V0.02` (USB-ADB ist ebenfalls aktiv)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro mit aktiviertem Entwicklermodus

Öffne auf allen anderen Panels die Einstellungen mit [Option A](#option-a-plug-in-a-usb-keyboard) und [aktiviere das Debugging](/de/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS und Linux, über das Netzwerk:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS und Linux, über USB-OTG:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, über das Netzwerk:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, über USB-OTG:**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Dein Panel sollte mit dem Status `device` aufgeführt sein. Bei `unauthorized` tippe auf dem Bildschirm des Panels auf **Zulassen**. Wenn die Liste leer ist, prüfe Kabel und OTG-Anschluss erneut.

Führe nur die Befehlsgruppe aus, die zu deinem Problem passt. Keiner dieser Befehle löscht App-Daten.

Verwende unter Windows `.\adb.exe -s $TARGET` anstelle von `adb -s "$TARGET"` und `$VAR = "value"` anstelle von `VAR=value`.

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

## Eine fehlerhafte App oder ein eigenständiges WebView-Update entfernen

Die Deinstallation **löscht die lokalen Einstellungen und Daten dieser App dauerhaft**. Versuche zuerst `pm disable-user` wie oben beschrieben. Deinstalliere eine fehlerhafte Drittanbieter-App oder ein eigenständiges WebView-Update nur, wenn du die zugehörigen Daten nicht mehr brauchst.

Um Panel Assistant selbst zu entfernen, verwende stattdessen in Home Assistant **Von diesem Panel entfernen**. Lies zuerst, [was du vor dem Entfernen prüfen solltest](/de/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Stufe 2 – Wiederherstellung mit Herstellerverfahren

Nutze diese Wege erst, wenn das Panel in Stufe 1 nicht erreichbar ist. **Die Wiederherstellung des Werkszustands oder das Flashen eines vollständigen Images löscht die Benutzerdaten auf dem Panel.**

Bei einem Sonoff, Smatek S9E oder Tuya TPA10 antwortet ADB möglicherweise noch. Führe in diesem Fall `adb -s "$TARGET" reboot recovery` oder `adb -s "$TARGET" reboot loader` aus. Suche andernfalls unten nach deinem Panel.

Warte nach der Wiederherstellung der Firmware **3 bis 5 Minuten** auf den ersten Android-Start und unterbrich dabei die Stromversorgung nicht. Bei Sonoff- und Smatek-Platinen kann eine Unterbrechung erneut eine Wiederherstellungsschleife auslösen. Trenne das USB-Kabel vom Computer, bevor du das Panel wieder an der Wanddose befestigst.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P und Gen2 86

- **Wenn ADB nicht antwortet:** Unterbrich beim Hochfahren **5-mal die Stromversorgung**, um den Werkszustand wiederherzustellen. **Dabei werden alle Daten auf dem Panel gelöscht, einschließlich Panel Assistant und seiner Einstellungen.** Das Panel kehrt zur Firmware auf seiner Wiederherstellungspartition zurück, oft zur älteren Auslieferungsversion.
  1. Lass das Gehäuse geschlossen und das USB-Kabel abgezogen. Schalte die Stromversorgung aus, solange das Startlogo angezeigt wird und Android noch nicht vollständig geladen ist.
  2. Warte 5 Sekunden und schalte die Stromversorgung wieder ein.
  3. Wiederhole das 5-mal.
- **USB-Wiederherstellung (nur 86P oder 120P):** Trenne das Panel vom Stromnetz, schließe USB-OTG an und folge den [Firmware-Hinweisen zu einzelnen Panels](/de/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Verwende `rkdeveloptool` auf keinem dieser Panels.
- **Lösche niemals** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` oder `misc`.
- **Flashe niemals** Funkdateien (`.gbl`) für Gen 1 MG21 auf ein Gen2-MG24-Panel.

Mehr dazu unter [Sonoff-Panels](/de/hardware/panels/sonoff/).

### Smatek S9E

- **Nur unter `1.0.2`:** Wenn du die Stromversorgung beim Start 5-mal unterbrichst, startet die Wiederherstellung. **Unter `1.1.0` entfällt diese Möglichkeit.**
- **Prüfe vor dem Anschließen von USB-OTG die Art der Stromversorgung** – Netzspannung (`100–240 V`) oder PoE/Gleichspannung (`S9PE-NZ`).
- **Wenn ADB nicht antwortet:** Trenne das Panel vom Stromnetz und stelle über USB-OTG mit [`RKDevTool` unter Windows](#setting-up-rockchip-tools-rockchip-panels-only) ein vollständiges Werksimage (`.img`) wieder her. Frage beim Smatek-Support nach dem Image für dein genaues Modell.
- **Halte unter `1.1.0` mindestens 100 MB auf `/data` frei.** Bei weniger freiem Speicher kann `storage_detection.sh` die Daten auf `/data` löschen, wenn der Start nicht innerhalb von 180 Sekunden abgeschlossen ist.
- **Lösche niemals** `vendor_storage`, `security`, `trust` oder `baseparameter`.

Mehr dazu unter [Smatek S9E](/de/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T und SMT156

**Lösche oder formatiere die Partition `updatekey` niemals.**

1. Richte die [Rockchip-Werkzeuge](#setting-up-rockchip-tools-rockchip-panels-only) ein.
2. Wenn ADB noch antwortet, klicke in `RKDevTool` auf **Switch** oder führe `adb -s "$TARGET" reboot loader` aus.
3. Andernfalls halte die versenkte **Upgrade-Taste in der kleinen Öffnung** mit einer Büroklammer oder einem SIM-Auswurfwerkzeug gedrückt, während du USB-OTG am Computer anschließt. Lass sie los, sobald `RKDevTool` `Found One LOADER Device` oder `rkdeveloptool ld` `Loader` anzeigt.
4. Flashe unter Windows mit `RKDevTool` (`Upgrade Firmware`) das vollständige Werksimage (`.img`) deines Lieferanten für genau dieses Modell.

Mehr dazu unter [Electron WF2489T](/de/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Wenn ADB antwortet, kannst du [deine eigene Sicherung wiederherstellen](/de/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). Andernfalls ist kein Wiederherstellungsweg bekannt.

### Sunworld / Portworld YC-SM55P

- **Wenn ADB nicht antwortet:** Trenne die Stromversorgung und öffne die rückseitige Abdeckung. Halte den internen Schalter `RECOVERY` gedrückt, während du das Panel über USB-OTG mit Strom versorgst, um Loader/Recovery zu starten. Der Schalter `MASKROM` dient der Rockchip-Wiederherstellung auf niedriger Ebene.
- **32-Bit-APKs lassen sich nicht installieren.** Das ist normal, da Android 14 `V0.02` nur `arm64-v8a` unterstützt.

Mehr dazu unter [Sunworld YC-SM55P](/de/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Drücke nicht in die kleine vertiefte Öffnung.**
- **Für Android Recovery:** Halte die **physische Taste unten rechts** beim Einschalten über die **Wandmontageplatte** gedrückt.
- **Für den Rockchip-Loader-Modus:** Nimm das Panel von der Wandmontageplatte. Halte dieselbe Taste gedrückt, während du **ausschließlich die Stromversorgung über USB-C** anschließt. Verwende dann `RKDevTool` über USB-C-OTG oder [stelle deine eigene Sicherung wieder her](/de/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Lösche niemals `vendor_storage`.** Mische niemals `boot`-, `dtbo`- und `vbmeta`-Images verschiedener Hardwarerevisionen.
- **Bevor du einem Hersteller-Update zustimmst**, lies die [TPA10-Seite](/de/hardware/panels/tuya/tpa10/). Die Hersteller-Updates `2.9.604` und `3.x` ersetzen Build `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Shelly Wall Display-Serie

- **Wenn das Panel im Netzwerk ist:** Nutze Shellys Rücksetzfunktion auf dem Panel oder den lokalen HTTP-Aufruf `POST /rpc/Shelly.FactoryReset`.
- **Wenn ADB antwortet:** Deaktiviere oder entferne die fehlerhafte App und aktiviere `cloud.shelly.stargate` wieder.
- **Unter Firmware `2.8.6` und `2.8.7`:** Das Zurücksetzen auf Werkseinstellungen setzt `/system/priv-app` **nicht** auf `2.8.5` zurück. `Shelly.UninstallAllUpdates` wurde entfernt.
- Shelly veröffentlicht keine vollständigen offiziellen Rockchip- oder MediaTek-Werksimages zur Wiederherstellung.
- **V2 / X2i:** Auch wenn du beim Hochfahren fünfmal die Stromversorgung unterbrichst, startet **keine** Wiederherstellung.
- **Kopiere niemals** `security`- oder `trust`-Partitionen zwischen Geräten.

Mehr dazu unter [Shelly Wall Displays](/de/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Meta Portal-Serie

**Setze ein funktionierendes Meta Portal nur dann auf Werkseinstellungen zurück**, wenn du geprüft hast, dass Metas Anmeldeserver dein Konto noch aktivieren. Beim Zurücksetzen gehen die Einrichtungsdaten verloren und das Panel bleibt bei der Meta-Online-Anmeldung hängen.

Starte das Panel neu oder stelle es per ADB über USB-C wieder her (`Settings → Debug → ADB enabled`). Der Bootloader ist gesperrt, daher kannst du kein Image flashen.

Mehr dazu unter [Meta Portal](/de/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View und Amazon Echo Show (LineageOS)

Nur für Geräte, auf denen bereits LineageOS läuft.

1. Halte beim Einschalten **Lauter** (oder je nach Modell **Leiser**) gedrückt, um LineageOS Recovery zu starten.
2. Wähle **Update anwenden → Über ADB anwenden**.
3. Führe `adb -s "$TARGET" sideload lineage.zip` aus. Das repariert das System, ohne deine Daten zu löschen.

Mehr dazu unter [Lenovo ThinkSmart View](/de/hardware/panels/lenovo/thinksmart-view/) und [Amazon Echo Show](/de/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Rockchip-Werkzeuge einrichten (nur für Rockchip-Panels)

- **Windows**: Installiere Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`) und **starte Windows neu**. Öffne [`RKDevTool`](/de/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) und achte auf `Found One LOADER Device` oder `Found One MASKROM Device`.
- **Debian oder Ubuntu**: Führe `sudo apt install rkdeveloptool` aus.
- **macOS**: Kompiliere das Werkzeug wie unter [rkdeveloptool einrichten](/de/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) beschrieben.

Unter macOS und Linux gibt `rkdeveloptool ld` bei angeschlossenem Panel `Loader` oder `Maskrom` aus. Mit diesem Werkzeug kannst du kein vollständiges Werksimage installieren. Verwende dafür `RKDevTool` unter Windows.

Lies [Firmware sichern und wiederherstellen](/de/hardware/guides/firmware-backup-and-restore/), bevor du auch nur eine Partition beschreibst. Lösche niemals `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` oder `updatekey` und flashe diese Partitionen niemals von einem anderen Panel.

Wenn keiner dieser Wege funktioniert, lies [Ein defektes Panel ersetzen](/de/manage/replace-a-panel/).
