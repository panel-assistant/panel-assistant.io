---
title: Sonoff NSPanel Pro
description: Technische Daten zum ursprünglichen Sonoff NSPanel Pro 86P und 120P, einem Rockchip-PX30-Panel mit eingebautem Zigbee-Funkmodul.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Sonoff
panelIndex: true
sidebar:
  label: Übersicht
  order: 0
---

[Aktiviere adb](#gaining-adb-and-root-access) in der eWeLink-App auf deinem Smartphone und [installiere dann die Panel-App](/de/install/installing-ha-paneld/).

Diese Seite behandelt das **[86P](/de/hardware/panels/sonoff/nspanel-pro-86p/)** und das **[120P](/de/hardware/panels/sonoff/nspanel-pro-120p/)**, nicht das **[NSPanel Pro Gen2 86](/de/hardware/panels/sonoff/nspanel-pro-gen2-86/)** mit zwei Relais.

<a id="gaining-adb-and-root-access"></a>

## adb- und Root-Zugriff erhalten

:::caution
**Bei einem 120P löste die Stromversorgung über den USB-Anschluss ein Werksupdate aus, das die Apps und Einstellungen des Panels löschte.** Versuche es beim 120P zuerst über eWeLink. Verwende USB nur, wenn du bereit bist, das Panel neu einzurichten.
:::

Mit adb können ein Computer oder Home Assistant Apps auf dem Panel installieren. Es gibt **kein adb-Passwort**. [Installiere adb auf deinem Computer](/de/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb), bevor du einen Schritt mit einem `adb`-Befehl ausführst.

<a id="1-turn-on-adb"></a>

### 1. adb aktivieren

**Bei Firmware ab 1.3.2 oder wenn du deine Version nicht kennst:**

1. Verknüpfe das Panel mit deinem eWeLink-Konto.
2. Öffne in der **eWeLink-App** auf deinem Smartphone, nicht auf dem Panel, die _Geräteeinstellungen_ des Panels.
3. Tippe achtmal auf **Geräte-ID** oder so oft, bis der _Entwicklermodus_ erscheint.
4. Aktiviere dort adb.

Bei manchen Firmware-Versionen wird damit auch adb über das Netzwerk aktiviert. Dann kann das Gehäuse geschlossen bleiben.

Führe zur Prüfung `adb connect <panel-ip>:5555` auf deinem Computer aus. Die Adresse des Panels findest du in der Liste der verbundenen Geräte deines Routers.

Kommt die Verbindung zustande, überspringe die Befehle in Schritt 2. Andernfalls folge der USB-Anleitung für ältere Firmware. Beim 120P können diese Schritte die Apps und Einstellungen des Panels löschen.

**Ältere Firmware:** Verwende den USB-Anschluss im Gehäuse.

1. Schalte die Netzspannung am Sicherungsautomaten ab. Lass sie abgeschaltet, solange das Panel mit einem Computer verbunden ist.
2. Entferne beim 86P die Schrauben auf der Rückseite und löse den Touch-Stecker. Der Anschluss liegt hinter der rückseitigen Abdeckung und der Platine.
3. Schließe den Computer per USB an. Beim 120P kann das die Apps und Einstellungen des Panels löschen.

Auch beim 120P liegt der Anschluss im Gehäuse, aber Schritt 2 beschreibt nur das 86P.

**Nur wenn die eWeLink-App keinen Entwicklermodus anbietet** (für einige Firmware-Versionen ab 1.4 gemeldet), erzwinge einen Start im Wiederherstellungsmodus. **Dabei werden die Apps und Einstellungen des Panels gelöscht.** Außerdem wird die Firmware aus der Wiederherstellungspartition wiederhergestellt, oft die ältere Version, mit der das Panel ausgeliefert wurde.

1. Lade [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) auf deinen Computer herunter.
2. Schalte die Netzspannung am Sicherungsautomaten ab, öffne dann das Gehäuse und schließe einen Computer per USB an. Lass die Netzspannung abgeschaltet, solange der Computer angeschlossen ist.
3. Schalte das Panel während der Sonoff-Startanimation **fünfmal** aus und wieder ein. Verwende dafür bei geöffnetem Gehäuse niemals den Sicherungsautomaten.
4. Führe während des Starts im Wiederherstellungsmodus `adb install ultra-small-launcher.apk` aus.
5. Lege nach dem Neustart diesen Launcher (Startbildschirm-App) als Standard fest.
6. Tippe unter _Einstellungen, System, Über das Tablet, Build-Nummer_ siebenmal auf die Build-Nummer und aktiviere dann das USB-Debugging.

<a id="2-switch-to-network-adb"></a>

### 2. Zu adb über das Netzwerk wechseln

Führe diese Befehle auf dem Computer aus, solange adb über USB funktioniert:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Um eine eigene App zu installieren, führe `adb -s <panel-ip>:5555 install your-app.apk` aus.

### 3. Root

Root ist optional. Die Panel-App [lässt sich auch ohne Root installieren und nutzen](/de/hardware/guides/root-access/#what-root-is-for). Auf diesem Panel kann die App mit Root die Hintergrundbeleuchtung vollständig ausschalten.

Root bleibt dauerhaft erhalten, auch nach dem Zurücksetzen auf die Werkseinstellungen. Bei eWeLink registrierte Panels mit Root [verlieren außerdem dauerhaft einige Cloud-Funktionen](/de/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

Für den Root-Zugriff benötigt die Panel-App ein dauerhaft installiertes `su`. Dieses Programm gewährt Apps Root-Zugriff. Getestet wurde **SuperSU `su` 2.76**:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Deaktiviere die eWeLink-Apps (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) erst, wenn adb und `su` beide zuverlässig funktionieren. Du brauchst außerdem einen anderen Weg zum Startbildschirm und zurück, etwa die Navigationsaktionen der Panel-App. Bei Firmware 4.x kann das Zigbee-Gateway nach dem Deaktivieren von `com.eWeLinkControlPanel` ausgeschaltet bleiben, wenn der [Zigbee-Router-Schalter](#zigbee-gateway) nicht eingeschaltet ist.

Quellen: blakadders Anleitungen zum [Sideloading](https://blakadder.com/nspanel-pro-sideload/) und zu [versteckten Funktionen](https://blakadder.com/nspanel-pro-secrets/).

<a id="webview-update-this-first"></a>

## WebView: zuerst aktualisieren

Die System-WebView stellt dein Dashboard dar. Über Home Assistant gestartete Installationen und Panel-App-Updates können eine auf Kompatibilität geprüfte WebView installieren.

Bleibt dieses Update unvollständig, wähle in der Update-Reparatur des Panels **Erneut versuchen**. Die [manuelle Alternative](/de/hardware/guides/update-the-webview/#manual-fallback) ist ein Update per adb.

Auf einem 86P mit Firmware 3.5.1 war Chromium 107 (`107.0.5304.105`) vorinstalliert, zu alt für ein aktuelles Home Assistant-Dashboard. Nach einem adb-Update läuft darauf Chromium 138. Prüfe zuerst die installierte Version.

<a id="variants-86p-and-120p"></a>

## Varianten: 86P und 120P

|                              | 86P                                                           | 120P                                                                               |
| ---------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Display                      | **480×480** quadratisch, etwa 4 Zoll, 160 dpi, nur Hochformat | **750×1334** Hochformat, 240 dpi (auf 250 dpi überschrieben), Querformat verfügbar |
| Chip                         | Rockchip **PX30**                                             | Rockchip **RK3326-S**, gleiche Familie                                             |
| `ro.product.version`         | `NSPanel86P_x.y.z` oder `s6_android_x.y.z`                    | `NSPanel120P_x.y.z`                                                                |
| Vollständige Firmware-Images | Bis **3.0.0** sowie **4.0.12**                                | Nur **4.0.12**                                                                     |

Beide haben:

- Android 8.1 (API 27), arm64-v8a, 2 GB RAM und etwa 3,5 GB Speicherplatz unter `/data`
- Zigbee 3.0, WLAN und Bluetooth, aber kein NFC, IR, Ethernet oder Mobilfunk
- ein Mikrofon und einen Lautsprecher, die mit dem [Sprachassistenten](/de/manage/voice-assistant/) funktionieren

Beide melden als Modell `px30_evb`. Unterscheide sie anhand der Displaygröße oder führe `adb shell getprop ro.product.version` aus.

<a id="firmware-quirks-by-version"></a>

### Firmware-Besonderheiten nach Version

Wenn du auf Nummer sicher gehen willst, bleib bei beiden Modellen auf **4.0.12**. Teste jede neuere Version zuerst auf einem Panel. Das Flashen wurde nur bis einschließlich **4.4.0** an der Hardware getestet.

Die Tabelle verwendet die in der eWeLink-App angezeigten Versionsnummern, nicht `ro.product.version`.

| Firmware            | Änderungen                                                                                                                                                                                                                                       | Vorgehen                                                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Ab 1.4**          | Berichten zufolge wurde der Entwicklermodus entfernt. Besitzer melden jedoch, dass er unter 1.7.0 und 3.4.0 funktioniert. Auch die untersuchten 4.x-Versionen enthalten ihn noch.                                                                | [Versuche es zuerst mit der eWeLink-App](#gaining-adb-and-root-access). Die Alternative **löscht die Apps und Einstellungen des Panels**. |
| **4.0.0**           | Enthält den F-Droid-App-Store.                                                                                                                                                                                                                   | Prüfe, ob sowohl **APP** als auch **OS** die Version 4.0.0 oder neuer anzeigen.                                                           |
| **4.5.1 und 4.5.2** | Viele Besitzer beider Modelle berichten von Neustartschleifen im Abstand von etwa 10 bis 60 Minuten. Hier ließ sich das nicht reproduzieren.                                                                                                     | Verwende 4.0.12 oder teste eine neuere Version auf einem Panel.                                                                           |
| **4.5.3**           | Automatische Matter-Erkennung. Aktualisiert auf dem 120P die Systemfirmware, auf dem 86P nur die Apps.                                                                                                                                           | Keine Hinweise auf Neustartschleifen speziell bei dieser Version.                                                                         |
| **4.6.0**           | Lokales Webportal unter `nspanelpro.local`. Es umfasst den MQTT-Discovery-Export nach Home Assistant und die Matter Bridge, die beide [mit 4.1.0 eingeführt wurden](/de/hardware/firmware/nspanel-pro/).                                         | 4.6.2 ist ein reines App-Update.                                                                                                          |
| **4.7.0**           | Steuerung des BASIC-1GS-Schalters über den Bildschirm. [Besitzer berichten](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) von Verbindungsproblemen mit Untergeräten. Die Berichte sind ungeprüft.                                | Ein Neustart half einigen Besitzern, aber nicht allen.                                                                                    |
| **4.8.0**           | Bildschirmdrehung, mehr Zigbee-Geräte und Steuerung von Smart Security über Home Assistant. eWeLink-Mitarbeiter [beschrieben eine Option für automatische Updates](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240). | Die Stabilität ist unbekannt. Prüfe die Einstellung für automatische Updates, sonst könnte sich das Panel selbst aktualisieren.           |
| **4.9.x**           | `com.eWeLinkControlPanel` ergänzt ein BTHome-Bluetooth-Gateway.                                                                                                                                                                                  | Wenn auf dem Panel ein Bluetooth-Proxy läuft, deaktiviere diese App. Lies zuerst, [wann das sicher ist](#3-root).                         |

Versionshinweise findest du in [Sonoffs Änderungsprotokoll](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq), Downloads und Anleitungen zum Flashen unter [NSPanel Pro-Firmware](/de/hardware/firmware/nspanel-pro/). Lies vor einem Firmware-Wechsel [Firmware sichern und wiederherstellen](/de/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Verwende auf diesem Panel kein `rkdeveloptool`.

Verwende die Firmware für das genaue Modell. Tuya S6E und T6E haben andere Hardware. Die Kompatibilität mit ihnen ist nicht bestätigt. Seaky warnt, dass eine andere T6E-Variante [nach einem Sonoff-Update möglicherweise nicht mehr startet](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Berichte von Besitzern: [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) und [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

## Zigbee-Gateway

Mit installierter Panel-App kann das Panel als Zigbee-**Router** dein bestehendes ZHA- oder Zigbee2MQTT-Netzwerk erweitern. Dafür brauchst du Firmware **ab 2.2.0**, die Sonoffs eigene Zigbee-Gateway-Software enthält. Ohne diese Software erscheint der folgende Schalter nicht.

1. Erlaube in ZHA oder Zigbee2MQTT den Beitritt neuer Geräte.
2. Schalte `switch.<panel>_zigbee_router` ein.
3. Wähle bei Firmware 4.x zusätzlich im Tab „Konfiguration“ der Panel-App **Beitritt anfordern**. Der Schalter allein löst dort keine Netzwerksuche aus.

Das Panel erscheint dann als Router in ZHA oder Zigbee2MQTT. Ist es nach 15 Minuten noch nicht beigetreten, versuche es erneut oder schalte den Schalter aus. Wiederholte Beitrittsversuche können die CPU stark auslasten.

Bei Firmware 3.x und älter kann die Panel-App den Schalter ausschalten, wenn das Gateway nicht richtig funktioniert. Der Sensor `sensor.<panel>_zigbee_gateway_health` zeigt den Zustand des Gateways an. Bei einer unbekannten 4.x-Struktur meldet er `unknown`.

Die Panel-App unterstützt die Gateway-Struktur von 4.0.12. Für eine spätere 4.x-Version kann ein App-Update nötig sein. Community-Quellen: Fehlerberichte zu seakys Tools [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) und [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255).

Für dieses Panel ist kein Thread Border Router dokumentiert.

**Hohe CPU-Auslastung mit Original-Firmware 3.8.0:** Ein Besitzer [bestätigte einen Fehler im Zigbee-Watchdog des Herstellers](https://github.com/panel-assistant/android/issues/34) auf einem 120P. Der Fehler kann einen ganzen CPU-Kern auslasten und verhindern, dass Zigbee nach einem Ausfall wieder funktioniert. Ein Neustart hilft nur vorübergehend.

Bei Prüfungen der Community wurde der Fehler in 4.0.12 und 4.6.0 nicht gefunden. Die Panel-App kann dich warnen, wenn sie diesen Fehler erkennt. Lies vor einem Reparaturversuch [Leistung optimieren](/de/manage/performance/).

**Wechsel von NSPanelTools:** Entferne NSPanelTools, bevor du die Bildschirm- und Sensorsteuerung von Panel Assistant aktivierst. Ein von NSPanelTools in `/vendor` installiertes Gateway bleibt erhalten und kann von Panel Assistant genutzt werden.

Wenn du stattdessen einen vollwertigen Zigbee2MQTT- oder ZHA-Koordinator auf dem Panel betreiben möchtest, siehe [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Es ersetzt das Gateway des Herstellers.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Sensoren: Die App liest Licht und Nähe direkt aus

Die Panel-App liest Licht- und Näherungswerte ohne Root aus. Ein Beschleunigungssensor ist ebenfalls vorhanden, aber kein Temperatur- oder Luftfeuchtigkeitssensor.

Nutze die geführte Einrichtung des Näherungssensors, da die Messwerte je nach Gerät, Modell und Firmware variieren. Ein hoher Ruhewert ist normal.

- **Ältere Firmware:** abgestufte Messwerte.
- **Je nach Bericht ab etwa 3.0.0 bis 3.4 und bis vor 4.0.12:** meist nur nah oder fern. Ein Besitzer eines 86P erhielt unter 3.7.0 noch abgestufte Messwerte.
- **4.0.12:** auf dem 86P wieder abgestufte Messwerte, auf dem 120P weiterhin nur nah oder fern.

Quellen: Fehlerberichte zu seakys Tools [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) und [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262).

## LED

Es wurde keine steuerbare RGB-LED gefunden.

<a id="performance-expectations"></a>

## Welche Leistung du erwarten kannst

Unter den vollständig unterstützten Panels ist dieses Modell [das leistungsschwächste](/de/hardware/#performance-comparison). Große Dashboards mit vielen Karten, großen Bildern oder langen Verlaufsdiagrammen können ruckeln und neu laden. Beginne mit dem automatischen Dashboard-Entitätsfilter unter [Leistung optimieren](/de/manage/performance/).

<a id="also-sold-as"></a>

## Auch verkauft als

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
