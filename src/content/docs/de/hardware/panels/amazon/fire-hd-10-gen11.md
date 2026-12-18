---
title: 'Amazon Fire HD 10 (11. Generation)'
description: 'Hardware-Fakten und Einrichtungsanleitung als Wandpanel für das Amazon Fire HD 10 (11. Generation, 2021, KFTRWI / trona) unter Fire OS 7.3.3.1, einschließlich Smart Suspend, Doze, Sperrbildschirm-Einschränkungen, Show-Modus, Positionierung des Hall-Sensors, Akkupflege und sicherer Zähmung von Herstellerpaketen.'
vendor: Amazon
model: 'Fire HD 10 (11. Gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 Zoll, 1200 × 1920'
support: Nicht getestet
root: 'Keiner unter Stock-Fire OS (gesperrter Bootloader, SELinux im Enforcing-Modus); USB-ADB genügt für die Einrichtung'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 unter Fire OS 7.3.3.1'
webview_can_reach: 'Auf com.amazon.webview.chromium festgelegt; Updates kommen nur über Amazon OTA oder Amazon Appstore (unterhalb der modernen Mindestanforderung von Home Assistant 2026.12 mit Chromium 132)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11. Gen.)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Ungetestet.** Alle Angaben auf dieser Seite stammen aus der statischen Analyse von Stock-Fire OS 7.3.3.1 (`PS7331.4494N`, Android 9 / API 28) sowie veröffentlichten Hardware-Spezifikationen; ein physisches Gerät lief bisher noch nicht auf unserem Prüfstand. In Panel Assistant 1.1 erkennt das mitgelieferte Profil `amazon-fire-hd-10-trona` automatisch das Modell `KFTRWI` auf dem Board `trona`. Es gilt nicht für das Fire HD 10 Plus der 11. Generation (`KFTRPWI`) oder andere Fire-Generationen.
:::

Das Amazon Fire HD 10 (11. Generation, 2021, Modell `KFTRWI`, Codename `trona`) ist ein 10,1-Zoll-Consumer-Tablet mit 1200×1920 Pixeln, MediaTek MT8183, 3 GB RAM, 32 GB internem eMMC-Speicher, Umgebungslichtsensor, Beschleunigungssensor, 6300-mAh-Akku, zwei Mikrofonen sowie Front- und Rückkamera. Anders als Fire-OS-Echo-Show-Geräte bietet Stock-Fire OS auf dem Fire HD 10 Entwickleroptionen und USB-Debugging, sodass sich Panel Assistant direkt per USB installieren lässt, ohne das Tablet zu entsperren oder neu zu flashen.

Der Dauerbetrieb (24/7) eines Fire-Tablets als Home-Assistant-Wandpanel erfordert das Umgehen mehrerer Fire-OS-Standardeinstellungen für Energieverwaltung, Sperrbildschirm und Launcher. Arbeiten Sie die Checkliste zur [Wandpanel-Einrichtung](#wall-panel-setup-on-fire-os-7331) unten ab, bevor Sie das Tablet an der Wand montieren.

## Hardware-Übersicht

|                       |                                                                                                                                                                                                           |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modell                | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, Paket `com.amazon.trona.android.os`)                                                                                                       |
| SoC                   | MediaTek **MT8183**, 8 Kerne (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                                                      |
| RAM                   | **3 GB** (ca. 2,86 GB nutzbar, kein Swap)                                                                                                                                                                 |
| Speicher              | **32 GB** eMMC (`24 GiB` `/data`, ext4 mit `noatime`, ohne `dirsync`, ohne `discard`); SELinux im Enforcing-Modus verweigert Zugriff auf eMMC-sysfs-Verschleißknoten, daher nutzt die Telemetrie `StatFs` |
| Display               | **1200×1920** natives Hochformat-IPS-LCD, 10,1 Zoll, 240 dpi Basisdichte, 60 Hz, automatische Drehung unterstützt; Helligkeit über `Settings.System` (`3`–`255`, Standard `77`)                           |
| Android               | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), produktiver `user`-Build, SELinux im Enforcing-Modus, `arm64-v8a` + `armeabi-v7a`                                                                  |
| WebView               | **Nur `com.amazon.webview.chromium`** (Chromium **120** unter `PS7331.4494N`); Google Play und AOSP `com.android.webview` lassen sich nicht auswählen                                                     |
| TLS-Wurzelzertifikate | 134 System-CAs einschließlich **ISRG Root X1** (`6187b673.0`); **ISRG Root X2** (`8794b4e3.0`) fehlt                                                                                                      |
| Sensoren              | **Umgebungslicht** (`TYPE_LIGHT`, MTK), **Beschleunigungssensor** (`TYPE_ACCELEROMETER`, MTK), **Hall-Magnetschalter für Hüllen**. **Kein Näherungssensor, Gyroskop oder Kompass**                        |
| Kameras               | **2 MP Frontkamera** (`Camera2 FULL`, 1600×1200, optionaler Kamerastream oder Bewegungserkennung zum Aufwecken) und **5 MP Rückkamera** (`Camera2 FULL`, 2592×1944, bei bündiger Wandmontage verdeckt)    |
| Audio                 | Zwei integrierte Mikrofone, Lautsprecher, 3,5-mm-Klinke, USB-C- und Bluetooth-Audio; **25 Medienlautstärkestufen** (`ro.config.media_vol_steps=25`) mit aktivierter sicherer Lautstärke                   |
| Akku                  | **6300 mAh** Li-Ion, ausgelesen über `BatteryManager` (Entitäten für Ladestand, Status, Temperatur, Zustand und externe Stromversorgung in Home Assistant)                                                |
| Funk                  | Dualband-WLAN (`wlan0`), Bluetooth / BLE; kabelgebundenes Ethernet über USB-C-OTG-Ethernet/PD-Splitter möglich                                                                                            |
| Anschlüsse            | **USB-C** (ADB, Laden, OTG, Flüssigkeitserkennung), microSD-Steckplatz, 3,5-mm-Audioanschluss                                                                                                             |
| Tasten                | Ein/Aus, Lauter, Leiser; kein Vibrationsmotor                                                                                                                                                             |
| Root                  | Keiner unter Stock-Fire OS (gesperrter Bootloader, `ro.adb.secure=1`, SELinux im Enforcing-Modus)                                                                                                         |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Wandpanel-Einrichtung unter Fire OS 7.3.3.1

### 1. USB-Debugging aktivieren und Panel Assistant installieren

1. Öffnen Sie **Settings › Device Options › About Fire Tablet** und tippen Sie siebenmal auf **Serial Number**, um die Entwickleroptionen freizuschalten.
2. Öffnen Sie **Settings › Device Options › Developer Options** und aktivieren Sie **Enable ADB** (USB-Debugging).
3. Verbinden Sie das Tablet über ein USB-C-Datenkabel mit Ihrem Computer, bestätigen Sie die Debugging-Abfrage auf dem Bildschirm und installieren Sie Panel Assistant mit dem [USB-Installer](/de/install/install-over-usb/).

Da Stock-Fire OS ohne Root läuft und Netzwerk-ADB bei jedem Neustart zurücksetzt, müssen Sie das Tablet voraussichtlich erneut per USB verbinden, falls ein Neustart das Netzwerk-Debugging vor einem App-Update beendet (siehe [ein Panel, das sich nicht aktualisieren lässt](/de/manage/updates-and-recovery/#ein-panel-das-sich-nicht-aktualisieren-lässt)).

### 2. Fire OS Smart Suspend deaktivieren (verhindert nächtliche WLAN-Abschaltung)

Fire OS aktiviert **Smart Suspend** standardmäßig (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, vordefinierter Nachtzeitplan). Bleibt dies eingeschaltet, trennt das Tablet im Leerlauf und über Nacht das WLAN, sodass das Panel in Home Assistant offline geht.

Deaktivieren Sie Smart Suspend unter **Settings › Battery › Smart Suspend**. Sofern über ADB zulässig, können Sie zusätzlich `smartsuspend_enabled=0` und `smartsuspend_auto_wifi_enabled=0` bestätigen oder das Tablet am Netzstrom wach halten.

### 3. Panel Assistant von Doze ausnehmen (Fire OS Smart Idle)

Fire OS setzt `config_AmazonSmartIdle_bypass_motion=true`, wodurch ein stationär an der Wand montiertes Tablet schnell in Deep Doze wechseln kann, selbst wenn die Bewegungssensoren keine Bewegung melden. Nehmen Sie Panel Assistant in den Fire-OS-Einstellungen von der Akkuoptimierung aus oder fügen Sie die App per USB-ADB zur Doze-Whitelist hinzu:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Sperrbildschirm-Overlay-Beschränkung und Special-Offers-Werbung

Fire OS setzt `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true` und verhindert damit, dass Drittanbieter-Apps über dem Sperrbildschirm angezeigt werden (`FLAG_SHOW_WHEN_LOCKED`). Werbefinanzierte Fire-Tablets führen außerdem Special Offers (`com.amazon.kindle.kso`) aus, was Werbung auf dem Sperrbildschirm einblendet und sich ab Fire OS 7.3.2.2 nicht mit `pm disable-user` deaktivieren lässt.

Für ein zuverlässiges Aufwachen direkt ins Dashboard verwenden Sie einen werbefreien Sperrbildschirm (entfernen Sie Special Offers über Ihr Amazon-Konto oder die Geräteeinstellungen) und stellen Sie **Screen Lock** auf **None**. Wenn Sie die Sperrbildschirm-Werbung nicht entfernen können, halten Sie das Display am Netzstrom wach und dimmen Sie es auf die minimale Helligkeit von Panel Assistant (`3` auf der Skala von `3`–`255` in `Settings.System`), statt Android in den Keyguard schlafen zu lassen.

### 5. Show-Modus, Alexa Hands-Free und Bildschirmschoner (Dreams) deaktivieren

Fire OS aktiviert standardmäßig den Bildschirmschoner / Dreams beim Andocken oder bei Stromwechseln (`config_dreamsActivatedOnDockByDefault=true`), und der Show-Modus (`com.amazon.alexa.multimodal.gemini`) kann beim Aus- und Wiedereinschalten der Stromversorgung den Vordergrundfokus von Home Assistant wegziehen. Deaktivieren Sie **Alexa Hands-Free**, **Show Mode** und **Screen Saver / Dreams** in den Fire-OS-Einstellungen und schalten Sie optional `com.amazon.alexa.multimodal.gemini` anhand der Liste zur [sicheren Zähmung von Hersteller-Apps](#safe-rootless-vendor-app-taming-fire-os-7322) unten ab.

### 6. Magnethalterungen nahe dem Hall-Sensor und USB-C-Ports in Feuchträumen meiden

Das Fire HD 10 verfügt über einen Magnet-Hüllen-**Hall-Sensor** mit `config_lidControlsSleep=true`. Eine magnetische Wandhalterung in der Nähe des Hall-Sensors versetzt das Display sofort in den Ruhezustand und arbeitet gegen Wachhalte-Einstellungen. Testen Sie Magnetpositionen bei eingeschaltetem Bildschirm vor der endgültigen Montage oder verwenden Sie einen nicht-magnetischen Wandrahmen.

Fire OS aktiviert außerdem die **USB-C-Flüssigkeitserkennung** (`com.amazon.feature.liquiddetection`), die das Laden über USB-C unterbrechen kann, wenn Feuchtigkeit im Anschluss erkannt wird. Achten Sie bei der Montage in feuchten Badezimmern oder Küchen darauf, den USB-C-Anschluss trocken und gut belüftet zu halten.

### 7. Den 6300-mAh-Akku mit einer schaltbaren Steckdose schützen (20–80 %)

Stock-Fire OS bietet keine Root-sysfs-Steuerung für Ladelimits; ein dauerhaft bei 100 % angeschlossenes Tablet mit 6300-mAh-Li-Ion-Akku beschleunigt daher das Aufblähen des Akkus. In Panel Assistant 1.1 deklariert das Profil `amazon-fire-hd-10-trona` den echten Akku und stellt die Entitäten **Akkustand**, **Akkustatus**, **Akkutemperatur**, **Akkuzustand** und **Externe Stromversorgung** in Home Assistant bereit.

Betreiben Sie das Ladegerät des Tablets über eine Home-Assistant-Schaltsteckdose und automatisieren Sie das Abschalten des Ladevorgangs bei **80 %** sowie das Wiedereinschalten bei **20 %**. Behalten Sie die Akkutemperatur-Entität in geschlossenen Wandrahmen im Blick.

## Display, Audio, Sensoren, WebView und HTTPS

- **Helligkeit (`3`–`255`, `Settings.System`):** Das Tablet stellt keinen `/sys/class/backlight`-Knoten bereit. Die Helligkeit läuft über Androids `Settings.System.SCREEN_BRIGHTNESS` mit Hardware-Untergrenze `3` (Standard `77`), weshalb das Profil `min_brightness: 3` und `backlight.route: setting` setzt.
- **Medienlautstärke (25 Stufen):** Fire OS konfiguriert `ro.config.media_vol_steps=25` statt der 15 Stufen von AOSP, bei aktiver sicherer Medienlautstärke. Panel Assistant fragt `AudioManager.getStreamMaxVolume()` dynamisch ab, sodass Home-Assistant-Lautstärkeprozente sauber auf alle 25 Stufen abgebildet werden.
- **Sensoren und optionale Frontkamera:** Der Umgebungslichtsensor (`TYPE_LIGHT`) unterstützt adaptive Helligkeit und Lux-Meldungen an Home Assistant, und der Beschleunigungssensor ermöglicht Hoch- oder Querformatmontage. Es gibt **keinen Hardware-Näherungssensor**, kein Gyroskop, kein Magnetometer und keinen Vibrationsmotor; nutzen Sie Touch, externe Home-Assistant-Präsenzauslöser oder die optionale 2-MP-Frontkamera (`Camera2 FULL`, in der Konfiguration standardmäßig deaktiviert), wenn Sie kamerabasierte Ansicht oder Bewegungsauslöser wünschen.
- **Speichertelemetrie:** `/data` (`24 GiB`, ext4 ohne `dirsync` oder `discard`) birgt ein geringeres Flash-Verschleißrisiko als 8-GB-`dirsync`-Wandpanels. Da SELinux im Enforcing-Modus normalen Apps das Lesen von `/sys/block/mmcblk0/device/{life_time,pre_eol_info}` verweigert, fällt Panel Assistant sauber auf `StatFs("/data")` für freien und gesamten Speicherplatz zurück, ohne wiederholte Fehlerprotokolle zu erzeugen. Beachten Sie, dass `/cache` (`519 MiB`) durch zwischengespeicherte Fire-OS-OTA-Images nahezu zu 98 % gefüllt sein kann; das ist bei Stock-Firmware normal.
- **WebView (nur `com.amazon.webview.chromium`) und Let's-Encrypt-TLS:** `config_webview_packages.xml` erlaubt **ausschließlich `com.amazon.webview.chromium`**. Versuchen Sie niemals, `com.android.webview` oder `com.google.android.webview` per Sideload zu installieren — Android ignoriert sie, und Panel Assistant lehnt sie unter diesem Profil ab. Fire OS `7.3.3.1` liefert Chromium **120** aus, womit Home-Assistant-Dashboards derzeit dargestellt werden, das jedoch unterhalb der [modernen Frontend-Mindestanforderung](/de/hardware/guides/home-assistant-frontend-floor/) von Home Assistant (Chromium 132 in 2026.12) liegt; daher liefert Home Assistant den Legacy-Build aus, sofern Amazon keine neuere WebView über OTA oder den Amazon Appstore bereitstellt. Liefern Sie für HTTPS-Reverse-Proxys ein reguläres, über **ISRG Root X1** verkettetes Zertifikat aus (`6187b673.0` ist vorhanden); **ISRG Root X2** (`8794b4e3.0`) fehlt im CA-Speicher von Fire OS 7.3.3.1.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Sichere Zähmung von Hersteller-Apps ohne Root (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 und neuer (einschließlich 7.3.3.1) erzwingen `LauncherHijackPreventer` und `ControlProtectedPackagesCallback` in `system_server`. Der Versuch, `pm disable-user --user 0` auf Amazons geschützte Pakete anzuwenden, schlägt absichtlich fehl. Das Fire-HD-10-Profil von Panel Assistant schließt alle geschützten Pakete aus seinen Zähmungs-Voreinstellungen aus, damit die Einrichtung nie auf unnötige Fehler stößt.

- **Unter Fire OS 7.3.2.2+ geschützt (nicht versuchen zu deaktivieren):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Verwenden Sie den Wachhalte-Kioskmodus, Bildschirm-Fixierung (Screen Pinning), Vordergrund-Wiederherstellung per Bedienungshilfen oder Device-Owner-Bereitstellung (nach einem frischen Werksreset vor der Anmeldung bei einem Amazon-Konto), statt zu versuchen, den Fire Launcher zu deaktivieren.
- **Aktiviert lassen (erforderlich für OS-, WebView- und UI-Stabilität):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Letzte Apps/Übersicht), `com.amazon.platform` und `com.amazon.venezia` (wenn Sie den Amazon Appstore für Updates von `com.amazon.webview.chromium` nutzen).
- **Für dedizierten Wand-Dashboard-Betrieb sicher über USB-ADB deaktivierbar (umkehrbar mit `pm enable <pkg>`):**
  - _Empfohlen (Show-Modus, Alexa, Retail Demo und Telemetrie):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Optional (Medien-, Browser-, Kinder- und Office-Apps für Endverbraucher):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```
