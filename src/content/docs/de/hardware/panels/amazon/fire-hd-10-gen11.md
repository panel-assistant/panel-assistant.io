---
title: 'Amazon Fire HD 10 (11. Generation)'
description: 'So richten Sie das Amazon Fire HD 10 (11. Generation, 2021, KFTRWI / trona) unter Fire OS 7.3.3.1 als Wandpanel ein. Mit technischen Daten.'
vendor: Amazon
model: 'Fire HD 10 (11. Gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 Zoll, 1200 × 1920'
support: Nicht getestet
root: 'Kein Root-Zugriff unter unverändertem Fire OS (gesperrter Bootloader, SELinux im Enforcing-Modus). Für die Einrichtung genügt ADB über USB.'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 unter Fire OS 7.3.3.1'
webview_can_reach: 'Auf com.amazon.webview.chromium festgelegt. Updates nur über Amazon OTA oder den Amazon Appstore (unter der Mindestversion Chromium 132 für das moderne Frontend von Home Assistant 2026.12)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11. Gen.)'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Führen Sie diese Schritte aus, bevor Sie das Tablet montieren. **Nicht getestet:** Wir haben dieses Tablet bisher nicht in Betrieb genommen. Die Angaben stammen aus der Original-Firmware von Fire OS 7.3.3.1 und den veröffentlichten technischen Daten.

Panel Assistant 1.1 erkennt das Modell `KFTRWI` automatisch und verwendet das Profil `amazon-fire-hd-10-trona`. Dieses Profil gilt nicht für das Fire HD 10 Plus (`KFTRPWI`) oder andere Fire-Generationen.

<a id="set-up-the-tablet"></a>

## Tablet einrichten

<a id="1-install-panel-assistant-over-usb"></a>

### 1. Panel Assistant über USB installieren

1. Öffnen Sie **Einstellungen › Geräteoptionen › Über das Fire-Tablet** und tippen Sie siebenmal auf **Seriennummer**.
2. Öffnen Sie **Einstellungen › Geräteoptionen › Entwickleroptionen** und schalten Sie **ADB aktivieren** (USB-Debugging) ein.
3. Verbinden Sie das Tablet über ein USB-C-Datenkabel mit Ihrem Computer und bestätigen Sie die Debugging-Abfrage.
4. Installieren Sie Panel Assistant mit dem [USB-Installer](/de/install/install-over-usb/).

Ein Neustart deaktiviert das Netzwerk-Debugging. Falls danach ein App-Update fehlschlägt, [verbinden Sie das Tablet erneut über USB](/de/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. Smart Suspend deaktivieren

Deaktivieren Sie **Einstellungen › Akku › Smart Suspend**. Diese Funktion trennt die WLAN-Verbindung im Leerlauf und über Nacht.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. Panel Assistant von der Akkuoptimierung ausnehmen

Andernfalls kann Fire OS das Tablet schnell in den Tiefschlaf versetzen. Ändern Sie die Einstellung in Fire OS oder führen Sie diesen Befehl über USB aus. [Installieren Sie dafür zuerst `adb` auf Ihrem Computer](/de/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. Sperrbildschirm und Werbung entfernen

1. Entfernen Sie die Spezialangebote (Werbung) über Ihr Amazon-Konto oder die Geräteeinstellungen.
2. Stellen Sie **Bildschirmsperre** auf **Keine**. Fire OS verhindert, dass andere Apps über dem Sperrbildschirm angezeigt werden.

Wenn Sie die Werbung nicht entfernen können, stellen Sie die niedrigste Helligkeit ein (`3` von `255`) und lassen Sie den Bildschirm eingeschaltet. Der [integrierte Renderer](/de/manage/built-in-renderer/#setting-it-up) hält ihn eingeschaltet, solange **Abdunkeln bei Inaktivität verhindern** aktiviert und **Automatischer Ruhezustand** deaktiviert ist. Das sind die Standardeinstellungen.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. Show-Modus, Alexa und Bildschirmschoner deaktivieren

Deaktivieren Sie in den Fire-OS-Einstellungen **Alexa-Freisprechfunktion**, **Show-Modus** und **Bildschirmschoner / Dreams**. Der Show-Modus und der Bildschirmschoner können Ihr Dashboard verdecken, wenn die Stromversorgung ein- oder ausgeschaltet wird.

<a id="6-limit-charging-to-80"></a>

### 6. Laden auf 80 % begrenzen

Bei dauerhaft 100 % Ladung bläht sich der Akku schneller auf. Unter unverändertem Fire OS kann Panel Assistant den Ladevorgang nicht begrenzen.

1. Schließen Sie das Ladegerät an eine über Home Assistant schaltbare Steckdose an.
2. Verwenden Sie in Panel Assistant 1.1 die Entität **Akkustand**, um die Steckdose bei **80 %** aus- und bei **20 %** wieder einzuschalten.
3. Behalten Sie bei einem geschlossenen Rahmen die Entität **Akkutemperatur** im Blick.

<a id="7-check-the-mount"></a>

### 7. Halterung prüfen

- Ein Magnet in der Nähe des Hüllensensors schaltet den Bildschirm aus. Verwenden Sie einen Rahmen ohne Magnete oder testen Sie deren Position bei eingeschaltetem Bildschirm.
- Halten Sie den USB-C-Anschluss trocken und gut belüftet. Feuchtigkeit im Anschluss kann den Ladevorgang unterbrechen.

<a id="return-to-the-dashboard-automatically"></a>

## Automatisch zum Dashboard zurückkehren

Verwenden Sie den [integrierten Renderer](/de/manage/built-in-renderer/#setting-it-up), der Ihr Home Assistant-Dashboard anzeigt. Auf der verlinkten Seite erfahren Sie, wie Sie sich anmelden, ein Dashboard auswählen und **Konfigurieren** öffnen.

Aktivieren Sie auf der Seite **Konfigurieren** in den erweiterten Einstellungen für **Verhalten** die **App-Überwachung**. Wenn eine andere App geöffnet bleibt, kehrt das Tablet nach etwa fünf Minuten zum Dashboard zurück.

**Android auf das Dashboard beschränken** erfordert Root-Zugriff. Unverändertes Fire OS gewährt diesen Zugriff nicht, daher funktioniert die Option hier nicht.

<a id="webview-and-https"></a>

## WebView und HTTPS

Installieren Sie `com.android.webview` oder `com.google.android.webview` niemals per Sideload. Android ignoriert beide Pakete und Panel Assistant lehnt sie ab. Updates kommen ausschließlich über Fire OS oder den Amazon Appstore.

Fire OS 7.3.3.1 enthält Chromium 120, das Home Assistant-Dashboards derzeit anzeigen kann. Diese Version liegt unter der [Mindestversion Chromium 132](/de/hardware/guides/home-assistant-frontend-floor/) für Home Assistant 2026.12. Daher liefert Home Assistant die langsamere Legacy-Version aus.

Ab 1.1.0-rc2 installiert Panel Assistant stattdessen [eine eigene Browser-Engine](/de/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated), sofern genügend Speicherplatz frei ist. Läuft auf dem Tablet noch die App-Version 1.0, erhält es die Browser-Engine ein Update später.

Wenn Sie HTTPS mit einem Zertifikat von Let's Encrypt verwenden, muss die Zertifikatskette zu **ISRG Root X1** führen. Fire OS 7.3.3.1 enthält **ISRG Root X2** nicht.

<a id="disable-amazon-apps-optional"></a>

## Amazon-Apps deaktivieren (optional)

Diese Befehle funktionieren über USB ab Fire OS 7.3.2.2. Um eine einzelne Änderung rückgängig zu machen, führen Sie `adb shell pm enable <package>` aus.

In Windows PowerShell funktioniert der folgende Befehlsblock nicht. Führen Sie stattdessen für jeden Paketnamen einmal `.\adb.exe shell pm disable-user --user 0 <package>` aus.

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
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

Lassen Sie folgende Pakete aktiviert:

- **Für das Tablet erforderlich:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Für WebView-Updates über den Appstore erforderlich:** `com.amazon.venezia`
- **Durch Fire OS geschützt:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Der Versuch, diese Pakete zu deaktivieren, schlägt fehl.

## Hardware

|            |                                                                                                                                                                                   |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modell     | `KFTRWI`, Codename `trona`                                                                                                                                                        |
| Prozessor  | MediaTek **MT8183**, 8 Kerne (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` und `armeabi-v7a`                                                                                        |
| Speicher   | **3 GB** RAM, **32 GB** eMMC-Speicher (24 GiB für Apps und Daten), microSD-Steckplatz                                                                                             |
| Display    | 10,1-Zoll-IPS-LCD, **1200×1920** im Hochformat, 240 dpi, 60 Hz. Montage im Hoch- oder Querformat möglich                                                                          |
| Helligkeit | Android-Einstellung, `3` bis `255`, Standardwert `77`                                                                                                                             |
| Android    | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                                              |
| Sensoren   | Umgebungslichtsensor, Beschleunigungssensor, Hall-Magnetschalter für die Hülle. **Kein Näherungssensor, Gyroskop oder Kompass**. Aufwecken per Berührung oder über Home Assistant |
| Kameras    | 2 MP vorne (optionaler Stream, standardmäßig aus, keine Bewegungserkennung), 5 MP hinten, bei bündiger Montage verdeckt                                                           |
| Audio      | Zwei Mikrofone, Lautsprecher, 3,5-mm-Klinke, Audio über USB-C und Bluetooth, 25 Lautstärkestufen                                                                                  |
| Akku       | 6300 mAh, Lithium-Ionen                                                                                                                                                           |
| Netzwerk   | Dualband-WLAN, Bluetooth / BLE. Kabelgebundenes Ethernet über einen USB-C-Splitter für Ethernet und Stromversorgung möglich                                                       |
| Tasten     | Ein/Aus, Lauter, Leiser. Kein Vibrationsmotor                                                                                                                                     |
| Root       | Kein Root-Zugriff unter unverändertem Fire OS (gesperrter Bootloader, SELinux im Enforcing-Modus)                                                                                 |
