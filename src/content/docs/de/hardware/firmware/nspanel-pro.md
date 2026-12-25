---
title: Sonoff NSPanel Pro – Firmware auswählen und flashen
description: Welche Firmware sich für dein Sonoff NSPanel Pro als Home Assistant-Panel eignet und wie du sie flashst.
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Verwende nur [Firmware-Dateien](/de/hardware/firmware/builds/) für dein Modell. Das **86P** hat ein quadratisches Display mit 480×480 Pixeln, das **120P** ein Hochformatdisplay mit 750×1334 Pixeln.

Das quadratische [Gen2 86](/de/hardware/panels/sonoff/nspanel-pro-gen2-86/) mit zwei Relais ist ein anderes Modell und wird hier nicht behandelt. [Unterscheide die Modelle](/de/hardware/panels/sonoff/#variants-86p-and-120p), bevor du die Firmware herunterlädst.

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Firmware für ein Home Assistant-Panel auswählen

- **Späte 3.x-Versionen** eignen sich für ein reines Dashboard-Panel und behalten Web Shortcut bei. Für ein modernes Dashboard brauchst du eventuell ein [WebView-Update](/de/hardware/panels/sonoff/#webview-update-this-first).
- **4.0.12** ist die konservative Wahl für direkt installierte Apps. Um bei dieser Version zu bleiben, wähle auf dem Panel **Einstellungen → Über → Firmware-Updates blockieren**.
- **Neuere Builds** bringen zusätzliche Herstellerfunktionen. Lies dir die [gemeldeten Probleme](#what-changes-by-version) durch und teste den Build zunächst auf einem einzelnen Panel, das du wiederherstellen kannst. Hier wurde noch keine Version nach 4.4.0 geflasht.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Panel flashen (bis einschließlich 4.4.0 auf Hardware getestet)

Das Flashen funktioniert über das Netzwerk. Apps, Einstellungen, ADB und ein aktualisiertes WebView bleiben erhalten. So wurde ein 120P von 3.7.1 auf 4.0.12 und anschließend auf 4.4.0 aktualisiert.

Du brauchst einen Computer mit `adb` und ein [Panel mit Root-Zugriff](/de/hardware/panels/sonoff/#gaining-adb-and-root-access). Setze vor den folgenden Befehlen `DEV=<panel-ip>:5555` mit der Adresse deines Panels.

<a id="pick-your-files"></a>

### Dateien auswählen

Ein vollständiges ROM enthält die gesamte Firmware. Ein Diff aktualisiert eine ganz bestimmte Ausgangsversion auf eine bestimmte Zielversion.

- **Von 3.x oder einer frühen 4.0.x-Version:** Flashe zuerst das vollständige ROM für 4.0.12. Für einen neueren Build flashe anschließend das Diff von 4.0.12 auf diesen Build.
- **Auf einen anderen 3.x-Build:** Verwende Diffs. Für 3.x-Builds nach 3.0.0 wurde kein vollständiges ROM gefunden.
- **Ab 4.0.12:** Suche im [Build-Verzeichnis](/de/hardware/firmware/builds/) nach einem Diff von deiner installierten Version auf die Zielversion.
- **Reine App-Updates** haben kein ROM-Diff. Dazu gehören 4.5.3 für das 86P und 4.6.2 für beide Modelle.

<a id="flash"></a>

### Flashen

:::danger
Verwende niemals Firmware für das andere Modell. Führe niemals ein Downgrade von 3.5.0 oder höher auf eine Version unter 3.0.0 durch ([Warnung von seaky, einem Maintainer aus der Community](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Erstelle vor dem Flashen eine Sicherung.
:::

1. **Prüfe das Panel.** Führe die folgenden Befehle mit `adb -s $DEV shell` aus:

   - Die Ausgabe von `getprop ro.product.version` beginnt beim 120P mit `NSPanel120P`. Beim 86P beginnt sie mit `NSPanel86P` oder `s6_android`. Die Zahl dahinter ist nicht die Firmware-Version.
   - `getprop ro.build.display.id` zeigt die Firmware-Version an.
   - `getprop ro.crypto.state` muss `unsupported` zurückgeben.
   - `su` funktioniert.

2. **Sichere alle Partitionen außer `userdata`.** Sichere auch `STSN`, `keypart` und `smatek`. Sie enthalten die Identitätsdaten des Panels.

   - Führe auf dem Panel als root `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img` aus. Setze für `<p>` den Namen der Partition ein. Kopiere die Datei anschließend mit `adb pull`.
   - Prüfe, ob die Dateigröße mit der Ausgabe von `blockdev --getsize64` übereinstimmt.
   - Übertrage eine Partition nicht als Datenstrom über `adb exec-out` oder `adb shell ... dd`. Dadurch wird die Sicherung unbemerkt beschädigt.

3. **Kopiere die Firmware-ZIP-Datei auf das Panel.** Brich ab, wenn die Prüfsummen auf dem Panel und deinem Computer nicht übereinstimmen.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Spiele das Update ein:** Vergleiche die Ausgabe von `head` mit dem Kommentar zum Befehl, bevor du fortfährst.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   Das Panel startet neu und zeigt den Fortschritt an. Das Flashen eines vollständigen ROMs dauert etwa 5 Minuten, das eines Diffs etwa 13 Minuten. Anschließend startet das Panel von selbst neu.

5. **Stelle die Verbindung wieder her und prüfe die Version** mit `getprop ro.build.display.id`.

6. **Flashe bei Bedarf das Diff.** Wiederhole dazu die Schritte 3 bis 5. Diffs für Versionen nach 4.4.0 sind experimentell.

<a id="what-changes-by-version"></a>

## Änderungen nach Version

„Gemeldet“ bedeutet, dass Besitzer davon berichtet haben. Viele dieser Beobachtungen wurden hier nicht reproduziert. Ein Strich bedeutet, dass das Modell nicht angegeben wurde. Verwende die in eWeLink angezeigte Version.

Das [Änderungsprotokoll von Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) beschreibt die Herstellerfunktionen.

| Firmware                                                                                                                    | Modell    | Was dir auffallen könnte                                                                                                                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 und spätere 1.x-Versionen                                                                                             | 86P       | Gemeldet: Die vorinstallierte Shell bietet [weniger Befehle](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Prüfe deine Shell, bevor du dich auf Skripte oder Sicherungsanleitungen verlässt. ([Hinweise zu BusyBox](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))                                                               |
| Ab 1.10.0                                                                                                                   | 86P       | Gemeldet: [Eine Berührung weckt das Display auf](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Solange es ausgeschaltet ist, [empfangen Apps keine Touchgesten](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470).                                                                                                                     |
| Etwa 3.0.0 bis 3.4 (Berichte weichen voneinander ab)                                                                        | 86P       | Gemeldet: Der Näherungssensor liefert statt der unter 1.11.0 beobachteten abgestuften Messwerte [nur noch „nah“ oder „fern“](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                                                 |
| 3.5 bis 3.7                                                                                                                 | –         | Gemeldet: Ein [fehlgeschlagenes Update](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11) endete in einem Wiederherstellungsmenü, das zur Bedienung über die Lautstärke- und Einschalttasten aufforderte.                                                                                                                                                                                                             |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Ermöglicht die direkte Installation von Apps, unterstützt F-Droid und enthält Termux. Web Shortcut wird schrittweise eingestellt. Für ein Dashboard brauchst du daher eine installierte App.                                                                                                                                                                                                                                     |
| Frühe 4.x-Versionen                                                                                                         | –         | Gemeldet: Mit einer anderen Startbildschirm-App [blieb das Zigbee-Gateway offline](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958), bis die vorinstallierte App gestartet oder das [Startskript des Herstellers](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164) als root ausgeführt wurde. Panel Assistant verwendet dieses Skript.                       |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Gemeldet: zufällige Neustarts, Probleme beim Einschalten, Ausfall des Bildschirmschoners bei laufender Home Assistant Companion App, eine [schwebende Schaltfläche](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924), die sich nicht ausblenden lässt, und eine [Einblendung für den Touchtest](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16), die nach den Tests verschwindet. |
| 4.0.12                                                                                                                      | 86P, 120P | Das 86P liefert wieder [abgestufte Näherungswerte](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984). Gemeldet: Das 120P meldet weiterhin [nur „nah“ oder „fern“](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                                                           |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Fügt Matter Bridge hinzu und gibt Zigbee-Geräte über MQTT für Home Assistant frei. Gemeldet: Nach einem Neustart des Brokers bleiben Entitäten bis zu ihrer nächsten Änderung leer.                                                                                                                                                                                                                                              |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Fügt einen App-Umschalter, die Auswahl der Startbildschirm-App und Autostart hinzu. Gemeldet: Einfrieren, Neustarts und langsamerer Wiederaufbau des Zigbee-Netzwerks.                                                                                                                                                                                                                                                           |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Fügt über MQTT Entitäten für Display, Lautsprecher und Helligkeit hinzu. Gemeldet: Das Antippen ist umständlich und Konfigurationsänderungen setzen die Heizpläne zurück.                                                                                                                                                                                                                                                        |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Ermöglicht das Aufwecken bei Annäherung sowie Mikrofonaufnahmen und Lautsprecherwiedergabe über MQTT. Das 120P meldet weiterhin nur „nah“ oder „fern“. Gemeldet: Die Heizung schaltet beim Erreichen des Sollwerts nicht ab und der Näherungssensor verursacht ein Ticken. Das Ticken lässt sich eventuell durch Deaktivieren der Berührungstöne oder der Näherungserkennung abstellen.                                          |
| 4.5.1 und 4.5.2                                                                                                             | 86P, 120P | Gemeldet: Neustartschleifen etwa alle 10 bis 60 Minuten.                                                                                                                                                                                                                                                                                                                                                                         |
| 4.6.0                                                                                                                       | –         | Fügt ein lokales Webportal hinzu.                                                                                                                                                                                                                                                                                                                                                                                                |
| 4.7.0                                                                                                                       | –         | Gemeldet: Nach dem Update [verlieren untergeordnete Geräte die Verbindung](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789). Ein Neustart half bei einigen Geräten, aber nicht bei allen.                                                                                                                                                                                                                           |
| 4.8.0                                                                                                                       | –         | Keine Rückmeldungen gefunden. Stabilität unbekannt.                                                                                                                                                                                                                                                                                                                                                                              |

Wenn sich die Näherungserkennung nach einem Update anders verhält, starte in Panel Assistant die geführte Einrichtung der Näherungserkennung.

Für Ethernet über USB hat [ein Besitzer](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) zwei Adapter an einem 120P zum Laufen gebracht. Die Firmware-Version wurde nicht angegeben. An seinem 86P funktionierte ein Ugreen-Adapter weder mit 2.2 noch mit 3.5.

<a id="cdn-url-scheme"></a>

## URL-Schema des CDN

Das brauchst du nur, wenn du eine Downloadadresse selbst prüfen möchtest.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Modell   | SoC      | `<channel>`          | Dateiname des Diffs             |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` ist eine laufende Nummer für jeden Build und lässt sich nicht aus der Version ableiten. Alle Diffs mit derselben Zielversion haben denselben Index.

So prüfst du eine Adresse:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

Bei einem **403** kann der Build trotzdem unter einer anderen Adresse verfügbar sein.
