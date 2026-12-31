---
title: Tuya TPA10
description: Aktiviere ADB und ersetze das veraltete WebView auf dem Tuya TPA10, einem 10,1-Zoll-Wandpanel mit Rockchip rk3566. Prüfe, was mit welcher Firmware funktioniert.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 Zoll, 1920 × 1200
support: Vollständig
root: 'Firmwareabhängig. Die vollständige Hardwaresteuerung wurde mit dem Root-Helfer auf 2.6.8-beta.33 bestätigt. Laut Besitzern gibt es auf 3.6.023 keinen Root-Zugriff. Die App läuft dort auch ohne ihn.'
webview_ships_with: 'Chromium 83 auf dem getesteten Build 2.6.8-beta.33, 141.0.7390.111 auf 3.6.023 (Besitzerbericht)'
webview_can_reach: 'Chromium 156.0.8078.47 unter 2.6.8-beta.33 nach einem Austausch mit Root und einem Update mit demselben Signaturschlüssel bestätigt. Eine endgültige Obergrenze ist nicht bekannt.'
released: '2023-08 (geschätzt)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Tuyas Katalogbezeichnung'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Bezeichnung im Handel und FCC-Eintrag'
  - brand: Tuya
    name: 'T2E'
    note: 'Modellbezeichnung im Großhandel und auf Online-Marktplätzen'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'Handelsbezeichnung bei MOES, SKU CCP-TY10. Laut einem Besitzer steckt ein TPA10-M2E darin.'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Prüfe zuerst die Firmwareversion des Panels. Diese Schritte wurden auf einem [gerooteten](/de/hardware/guides/root-access/) Gerät mit Android 11 und `2.6.8-beta.33` getestet.

1. [Aktiviere bei diesem Build ADB über USB](#gaining-adb-and-root-access).
2. [Ersetze WebView](#webview-update-this-first), die Browser-Engine, die dein Dashboard darstellt. Die vorinstallierte Version ist zu alt für ein aktuelles Home Assistant-Dashboard.
3. [Installiere die Panel-App](/de/install/installing-ha-paneld/).

Auf Firmware `3.6.023` ist die WebView aktuell genug und du brauchst keinen Root-Zugriff. Das Panel lehnt jedoch die Installation von Apps über ADB ab. Ab 1.1.0-rc2 [installiert Panel Assistant die App über die Dateien-App des Panels](#install-on-firmware-36023) und zeigt dir, worauf du tippen musst.

Lies bei allen anderen Builds zuerst [Firmware und Root-Zugriff](#firmware-and-root-access). Möglicherweise fehlt der Root-Zugriff, den du für die WebView-Schritte brauchst.

Du möchtest das Panel nicht rooten? Prüfe vor dem Kauf oder der Installation, [was ohne Root funktioniert](#using-panel-assistant-without-root).

Das TPA10 wird auch als TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX und SmartOS Xinch verkauft. Seine FCC-ID lautet [2A789-TPA10](https://fccid.io/2A789-TPA10), geführt als „Control Panel MAX“. Die Paketnamen der Hersteller-Apps beginnen mit `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## ADB- und Root-Zugriff erhalten

Diese Schritte wurden unter `2.6.8-beta.33` überprüft. Du brauchst einen Computer mit [`adb`](/de/hardware/tools/) und ein USB-Kabel. Wenn das Panel von der Wandhalterung abgenommen ist, kannst du es über den USB-C-Anschluss mit Strom versorgen.

**1. Entwickleroptionen aktivieren.** Öffne in den Einstellungen _Info_ und tippe siebenmal auf die Build- oder Versionsnummer.

**2. Öffne Tuyas Diagnose-App** über die Entwickleroptionen (die Oberfläche ist nur auf Chinesisch verfügbar). Solange die App geöffnet ist, funktioniert ADB über USB ohne das ADB-Passwort des Panels.

**3. USB anschließen und Root prüfen.** Drücke nicht die versenkte Taste neben dem USB-C-Anschluss.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Brich hier ab, wenn der zweite Befehl nicht `uid=0` ausgibt.

**4. ADB auch nach einem Neustart aktiviert lassen.** Speichere das folgende Skript als `persist-adb.sh`.

Ersetze die Zeile mit `PASTE` durch den Inhalt von `~/.android/adbkey.pub` von jedem Computer, den du verwenden möchtest. Verwende eine Zeile pro Schlüssel.

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

Lass die Diagnose-App geöffnet und führe das Skript aus:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Über WLAN verbinden.** Sobald das Panel mit dem WLAN verbunden ist, führe auf einem dieser Computer `adb connect <panel-ip>:5555` aus.

Ein Zurücksetzen auf die Werkseinstellungen löscht diese Konfiguration. Führe das Skript danach erneut aus.

Die Anleitung der Community zum Ermitteln des Passworts für „ADB aktivieren“ [funktionierte auf dem getesteten Gerät nicht](https://github.com/seaky/nspanel_pro_tools_apk/issues/123).

:::danger
Wenn du die Herstellerpakete `com.smartos.xinch.*` zu früh deaktivierst, kannst du dich aus dem Panel aussperren. Deaktiviere sie erst ganz zum Schluss, wenn ADB zuverlässig funktioniert und du einen Ersatz für die Hardwaretasten hast. Die Panel-App bietet die Aktionen **Zurück** und **Dashboard** sowie Entitäten für die Tastenbeleuchtung und die LED.
:::

Wenn ADB noch funktioniert, kannst du mit `pm enable` [ein deaktiviertes Paket wieder aktivieren](/de/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="webview-update-this-first"></a>

## WebView: zuerst aktualisieren

Die vorinstallierte WebView auf `2.6.8-beta.33` ist **Chrome 83**. Mit diesen Schritten ersetzt du sie durch **LineageOS System WebView 150**. Dafür brauchst du Root-Zugriff. Ein Austausch ohne Root-Zugriff wurde bisher nicht bestätigt. Panel Assistant kann diesen ersten Austausch nicht für dich übernehmen. Auf Firmware `3.6.023` entfallen diese Schritte. Laut Besitzern ist dort WebView 141 vorinstalliert.

Ein einfaches `adb install -r` scheitert beim ersten Mal mit `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Ein Build von `com.google.android.webview` lässt sich installieren, wird aber nie ausgewählt.

[Sichere die Firmware](/de/hardware/guides/firmware-backup-and-restore/), bevor du beginnst.

**1. Lade WebView** auf deinen Computer herunter:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Verbindung herstellen und Root prüfen.** Lass dieses Terminal für alle Schritte geöffnet.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Deaktiviere Verity** einmalig, wenn das System des Panels noch nie verändert wurde.

Schließe zuerst das USB-Kabel an. `adb root` funktioniert über USB zuverlässiger als über das Netzwerk. Der folgende Befehl startet das Panel neu. Wiederhole danach Schritt 2.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Neues WebView auf das Panel kopieren und die alten Dateien sichern.** Fahre nur fort, wenn beide Sicherungen erfolgreich waren.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. WebView-Datei ersetzen.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Eintrag des alten WebView aus `packages.xml` entfernen.** Bearbeite die Datei nicht von Hand und brich ab, wenn das Skript einen Fehler meldet.

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. Datei zurückkopieren und das Panel neu starten.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Browser-Engine prüfen.** Öffne auf dem Panel eine beliebige Webseite, die deinen User-Agent anzeigt, und suche nach `Chrome/150.0.7871.63`.

Die WebView-Einstellungen von Android zeigen möglicherweise auch nach einem erfolgreichen Austausch noch `83.0.4103.120` an.

**Falls etwas schiefgeht**, kopiere die Sicherungen aus Schritt 4 an ihre ursprünglichen Speicherorte zurück und starte das Panel neu:

- `/data/local/tmp/webview.bak` nach `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` nach `/data/system/packages.xml`

Verwende dieselben Befehle `mount`, `chown`, `chmod` und `restorecon` wie in den Schritten 5 und 7. Wenn das Panel nicht reagiert, lies [Ein festgefahrenes Panel retten](/de/hardware/guides/rescue-a-stuck-panel/).

Spätere LineageOS-Versionen lassen sich mit `adb install -r` installieren. Das Update auf **156.0.8078.47** funktionierte beim getesteten Build. [Cromite 147](/de/hardware/tools/) ist eine Alternative, allerdings musst du Kamerastreams dann zum Starten antippen.

Bei mehreren Kamerakarten mit 720p-Livebild können einzelne Bilder ausfallen. Verwende Streams mit niedrigerer Auflösung oder weniger Karten mit automatischer Wiedergabe.

<a id="firmware-and-root-access"></a>

## Firmware und Root-Zugriff

Für dieses Panel wurden keine Firmware-Versionshinweise des Herstellers gefunden. Mit Ausnahme von `2.6.8-beta.33` beruhen die Angaben in dieser Tabelle auf Berichten von Besitzern.

| Firmware        | Root-Zugriff und WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33` | Getestet. `userdebug`-Build mit `su` in der Shell.                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `2.8.0beta9`    | [Ein Besitzer](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) betreibt damit ein gerootetes Panel. [Ein anderer](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) beschreibt eine `userdebug`-Firmware für das TPA10 mit `su`, die verhindert, dass Apps `su` verwenden.                                                                                                                                           |
| `2.9.604`       | [Das Hersteller-Update](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) entfernte `su`, deaktivierte `adb root` und stellte das ältere, vorinstallierte WebView wieder her. Die Ergebnisse mit Magisk fallen unterschiedlich aus. [Root wiederhergestellt](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346), [Root beim zweiten Start verloren](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`       | [Ein Besitzer eines TPA10-M3](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) berichtet, dass `su` fehlt, `adb disable-verity` abgelehnt wird und die WebView-Signaturen nicht übereinstimmen.                                                                                                                                                                                                                                                                        |
| Andere `3.x`    | [Ein Besitzer eines TPA10-M2A](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) berichtet, dass das ADB-Passwort funktionierte, aber keinen Root-Zugriff ermöglichte.                                                                                                                                                                                                                                                                                                  |
| `3.6.023`       | [Zwei Besitzer eines TPA10-M2E](https://github.com/panel-assistant/android/issues/249) berichten, dass es keinen Root-Zugriff gibt, WebView 141.0.7390.111 installiert ist und ADB-Installationen mit `SHELL Not Allowed` fehlschlagen. Die App [lässt sich über die Dateien-App installieren](#install-on-firmware-36023).                                                                                                                                                                              |

Wenn du auf Root oder ein ausgetauschtes WebView angewiesen bist, [überspringe das Hersteller-Update](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540), sofern du nicht bestätigen kannst, dass beides erhalten bleibt.

Lies vor einem Firmwarewechsel die [Hinweise zur Sicherung und Wiederherstellung des TPA10](/de/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Lösche niemals `vendor_storage` und kombiniere niemals `boot`-, `dtbo`- und `vbmeta`-Dateien verschiedener Hardwareversionen wie M2E und M3.

Ein Anbieter führt das TPA10-M2E und das TPA10-M2U als [kompatibel mit Gebäudesprechanlagen](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). Ein Besitzer berichtet, dass die mit seinem Panel gelieferte Videosprechanlage [nach einem Firmwarewechsel oder Zurücksetzen nicht mehr funktioniert](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Installation auf Firmware 3.6.023

Diese Firmware lehnt jede App-Installation über ADB mit der Fehlermeldung `SHELL Not Allowed` ab. Über die Dateien-App des Panels lassen sich Apps trotzdem ohne Root-Zugriff installieren. spsneo hat diesen Weg entdeckt und Jonnyboyraver hat damit Panel Assistant 1.0.11 installiert, jeweils auf dem eigenen TPA10-M2E ([android #249](https://github.com/panel-assistant/android/issues/249)). Wir haben das selbst noch nicht getestet.

[Die Anleitung von spsneo](https://diy.spsneo.com/tpa10-home-assistant/) zeigt, wie du ADB auf dieser Firmware aktivierst, und nennt auch das Passwort. Ab 1.1.0-rc2 kannst du nach der Aktivierung von ADB [wie gewohnt installieren](/de/install/installing-ha-paneld/). Folge dabei dem Hinweis zur Dateien-App.

Bei einer früheren Version oder wenn Panel Assistant die Dateien-App nicht öffnen kann, installiere die App manuell. Du brauchst einen Computer mit [`adb`](/de/hardware/tools/) und ein USB-Kabel.

1. Lade die `.apk` der Panel-App aus der [neuesten Version](https://github.com/panel-assistant/android/releases/latest) herunter und benenne sie in `panel-assistant.apk` um.
2. Wecke das Panel auf, kopiere die Datei darauf, erlaube der Dateien-App die Installation von Apps und öffne dann die Dateien-App:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. Tippe auf dem Panel auf **☰**, **TPA10**, **Download**, dann auf die Datei, auf **Installieren** und schließlich auf **Öffnen**. Verwende nicht die Verknüpfung **Downloads**. Dort passiert nichts, wenn du auf die Datei tippst. Falls **TPA10** fehlt, tippe auf **⋮** und dann auf **Internen Speicher anzeigen**.
4. Erteile der App die nötigen Berechtigungen, auch für die Installation eigener Updates:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. Erteile der App in den Android-Einstellungen des Panels die Berechtigung **Über anderen Apps einblenden**, damit der Bildschirm vollständig schwarz werden kann. Aktiviere für die Seitentasten den Bedienungshilfedienst der App.
6. Lösche zum Aufräumen die Kopie und entziehe der Dateien-App die Berechtigung wieder. Diesen Schritt haben wir selbst ergänzt. Er stammt nicht aus den Berichten der Besitzer:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Füge das Panel](/de/install/installing-ha-paneld/#over-the-network) in Home Assistant hinzu.

Für Updates sollte dann ein Tippen auf dem Panel genügen. Bisher hat noch niemand über ein Update auf dieser Firmware berichtet. Bitte [teile uns mit, wie es bei dir läuft](https://github.com/panel-assistant/android/issues/249).

Laut Jonnyboyraver funktionieren das Ein- und Ausschalten des Bildschirms, die Helligkeitsregelung, die vier Seitentasten, die Näherungserkennung, die Lichtmessung und Kamera-Schnappschüsse. Die App kann dort weder die LED noch die Tastenbeleuchtung steuern. Die Tuya-Firmware ändert beim Drücken einer Seitentaste weiterhin Helligkeit und Lautstärke. Nach einer vollständigen Trennung vom Stromnetz erschien das Dashboard von selbst wieder.

<a id="using-panel-assistant-without-root"></a>

### Panel Assistant ohne Root verwenden

Die Firmware muss die Installation von Apps erlauben oder sie wie bei [`3.6.023`](#install-on-firmware-36023) über die Dateien-App zulassen.

**Das Dashboard:** Die vorinstallierte WebView auf `2.6.8-beta.33` ist [zu alt für ein aktuelles Dashboard](/de/hardware/guides/home-assistant-frontend-floor/). Ein Austausch ohne Root-Zugriff wurde bisher nicht bestätigt. Laut Besitzern ist die WebView auf `3.6.023` aktuell genug. Die Tabelle deckt alles Weitere ab. Auf neueren Builds sind möglicherweise nicht alle unten aufgeführten Sensoren oder Berechtigungen verfügbar.

| Funktion                                                                 | Ohne Root                                                                                                        |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Näherung und Umgebungslicht                                              | Funktioniert                                                                                                     |
| Raumtemperatur und Raumluftfeuchtigkeit                                  | Funktioniert ab Version 1.1 der Panel-App                                                                        |
| Bildschirmhelligkeit                                                     | Erfordert die Berechtigung **Systemeinstellungen ändern**                                                        |
| Vier seitliche Tasten und Zurück                                         | Bedienungshilfen müssen aktiviert sein                                                                           |
| Kamera und Mikrofone                                                     | Erfordern Android-Berechtigungen                                                                                 |
| Bildschirm vollständig ausschalten                                       | Erfordert **Über anderen Apps einblenden** (Besitzerbericht zu `3.6.023`), sonst wird der Bildschirm nur gedimmt |
| RGB-LED und Tastenbeleuchtung                                            | Erfordern den Root-Hilfsdaemon                                                                                   |
| Ereignis des orangefarbenen Schalters (`KEYCODE_MUTE`) in Home Assistant | Erfordert den Root-Hilfsdaemon                                                                                   |

Der Root-Hilfsdaemon ist [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), ein kleiner Dienst, der als Root läuft.

## Hardware

| Bauteil                     | Details                                                                                                                                                                                                                                   |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Prozessor                   | Rockchip **rk3566**, 32-Bit-Apps (`armeabi-v7a`)                                                                                                                                                                                          |
| Display                     | 10,1 Zoll, **1920×1200** im Querformat, 56 Hz. Die Android-Anzeigedichte beträgt **240 dpi**, empfohlen sind 212                                                                                                                          |
| Audio                       | **Mikrofone** und **Lautsprecher**. Funktioniert aus kurzer Entfernung mit dem [Sprachassistenten](/de/manage/voice-assistant/). Fernfeldaufnahme und Spracherkennung bei laufender Musik wurden nicht überprüft                          |
| Funk                        | WLAN, Bluetooth und BLE. **Kein NFC, IR oder Mobilfunk.** Ein Besitzer berichtet von [Zigbee auf einem MOES TPA10-M2E](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). Panel Assistant nutzt es nicht |
| Kabelgebundenes Netzwerk    | Ethernet mit PoE über das Herstellerpaket `com.smartos.xinch.platform.ethernet`                                                                                                                                                           |
| Näherung                    | Evisionics **VI5300** mit Time-of-Flight-Technik                                                                                                                                                                                          |
| Temperatur und Feuchtigkeit | **CHT8305**                                                                                                                                                                                                                               |
| Umgebungslicht              | **CG5256**                                                                                                                                                                                                                                |
| Kamera                      | GalaxyCore **GC05A2 / GC5035**, 2592×1944, ohne Blitz oder Autofokus. H.264-Hardwareencoder, kein HEVC-Hardwareencoder                                                                                                                    |
| Veröffentlichung            | Etwa August 2023 (geschätzt), basierend auf der [FCC-Zulassung für die ID 2A789-TPA10](https://fccid.io/2A789-TPA10)                                                                                                                      |

## LED

Die vordere RGB-LED ist unter `/sys/class/leds/avs-pwm-led/` erreichbar. Verwende zum Schreiben `avsux_animation`. Wenn du `custom_animation` nach `avsux_select` schreibst, kann **das Panel neu starten**.

<a id="sensors"></a>

## Sensoren

Um die Eigenerwärmung des Panels auszugleichen, stelle in der erweiterten Ansicht unter „Konfiguration“ → „Sensoren“ den **Raumtemperaturversatz** ein.

Führe für den Näherungssensor die geführte Einrichtung auf dem Panel durch.

<a id="buttons"></a>

## Tasten

- **Vier seitliche Tasten:** Senden `F1` bis `F4`.
- **Orangefarbene Taste:** Ein Schalter, der die Mikrofone physisch stummschaltet.
- **Versenkte Taste:** Drücke sie nicht. Ihre Funktion ist nicht bestätigt. Verlasse dich daher bei der Wiederherstellung des Panels nicht auf sie.

<a id="camera"></a>

## Kamera

Die Kamera ist **standardmäßig ausgeschaltet**. Aktiviere unter Konfiguration auf der Kamerakarte die Option **Kamera**. Sie startet mit 720p, 15 fps und 2000 kbps.

Der H.264-Stream ist unter `rtsp://<panel>:8554/live` verfügbar. Er enthält auch den Raumton, wenn das Mikrofon verfügbar und der Zugriff darauf erlaubt ist.

Wenn die Kamera geöffnet wird, blinkt am oberen Bildschirmrand ein rotes Licht. Das Blinken verlangsamt sich auf etwa einmal pro Minute. Wenn du kein Licht siehst, bedeutet das also nicht, dass die Kamera geschlossen ist.

Bei ausgeschaltetem Bildschirm leuchtet stattdessen die RGB-LED rot. Kann die LED nicht aufleuchten, stoppt die Kamera.

Zeige die Kamera dieses Panels nicht auf seinem eigenen Dashboard an.
