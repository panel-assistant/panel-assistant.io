---
title: Lenovo Smart Clock 2 (CD-24502F)
description: So testest du das Community-Profil für die Lenovo Smart Clock 2 (CD-24502F, Helios) mit vorinstalliertem Android 10 Go.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Verwende dieses Community-Profil auf einer Lenovo Smart Clock 2 (`LenovoCD-24502F`, Platine `Helios`), die du bereits selbst vorbereitet hast. Das Profil basiert auf der Originalfirmware `1.2.2`. Das Projekt hat es noch nicht auf einer echten Uhr getestet.

Panel Assistant enthält keine Werkzeuge zum Entsperren oder Flashen der Uhr. USB-Daten werden über die Kontakte des magnetischen Docks übertragen. Einen USB-Anschluss gibt es nicht. Die Uhr hat keinen Root-Zugriff, keine Frontkamera, keine Relais und keinen Zigbee- oder Thread-Funk.

<a id="first-activation"></a>

## Erste Aktivierung

1. Bleib in Reichweite der Uhr und befolge das [Verfahren im Community-Katalog](/de/reference/profiles/community/#trying-a-community-profile-safely), um `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` zu importieren, zu prüfen und zu aktivieren. Das Profil erfordert Panel Assistant 1.1. Im [Katalog](/de/reference/profiles/community/#catalogue) findest du einen Link zum Ordner mit der Datei.
2. Prüfe nach dem Neustart, ob auf der Seite „Profile“ `Unofficial Lenovo Smart Clock 2 (CD-24502F)` als aktiv angezeigt wird und nicht „Generisch“.
3. Prüfe das Dimmen, das Ausschalten des Bildschirms und das Aufwecken sowohl in der Panel-Oberfläche als auch in Home Assistant.
4. Prüfe, ob sich die Messwerte für Umgebungslicht und Näherung ändern. Teste dann die Lautstärketasten und den rückseitigen Schieber zur Mikrofonstummschaltung.
5. Übe den Wechsel zurück, bevor du die Uhr unbeaufsichtigt lässt. Wähle auf der Seite „Profile“ unter **Deine Panels** die Option **Automatisch**, prüfe, ob sich das Profil ändert, und wähle dann dieses Profil erneut aus.

Die Option **Zum letzten funktionierenden Profil zurückkehren** unter **Wiederherstellung** ist nicht verfügbar, solange ein Profil für die Uhr ausgewählt ist. Wähle stattdessen **Automatisch**.

<a id="webview-and-memory"></a>

## WebView und Arbeitsspeicher

Aktualisiere das System-WebView `com.android.webview` mit einem 32-Bit-Build für `armeabi-v7a`. Die vorinstallierte Version ist veraltet. Vermeide ältere Bromite-Builds, da bei ihnen erneut Probleme mit Reverse-Proxys auftreten.

Der integrierte Renderer verwendet dasselbe WebView und benötigt daher ebenfalls das Update. Das Projekt hat für diese Uhr bisher weder einen Build noch eine Installationsmethode bestätigt.

Halte Dashboards schlank, zum Beispiel mit einer Nachttischuhr oder kompakten Kachelkarten für den Bildschirm mit 480×800 Pixeln. Bei 1 GB RAM kann Android Apps schließen, wenn ein Dashboard aufwendig ist oder gleichzeitig mit einem Kamerastream läuft.

<a id="vendor-packages"></a>

## Herstellerpakete

Wenn du Panel Assistant als Launcher verwendest, kannst du die folgenden vorinstallierten Pakete gefahrlos deaktivieren:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-Empfänger)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) und `com.tonly.helios.ota` (`AsseccoryOTA`, OTA-Updates für das Dock)

Lass `com.google.oem` aktiviert, solange du nicht überprüft hast, dass deine Uhr es nicht verwendet.

<a id="hardware-and-software"></a>

## Hardware und Software

|                          |                                                                                                                                                                                  |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profil-Fingerabdruck     | Modell `lenovocd-24502f`                                                                                                                                                         |
| SoC                      | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                                 |
| Android                  | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                                         |
| Userspace-ABI            | Nur 32-Bit-`armeabi-v7a` (`ro.product.cpu.abilist64` ist leer). Apps für `arm64-v8a` können nicht ausgeführt werden                                                              |
| Display                  | 480×800 WVGA, 4,0 Zoll, `ro.sf.lcd_density=240`                                                                                                                                  |
| RAM                      | 1 GB (`low_ram`)                                                                                                                                                                 |
| Root                     | Keiner (`su_form: none`, `app_can_su: false`)                                                                                                                                    |
| Sensoren                 | Android-Sensoren für Umgebungslicht und Näherung aus zwei Quellen (`stk3x1x` / `ltr559`), dazu ein Beschleunigungssensor für Antippen und Schlummerfunktion (`mc3416` / `da213`) |
| Physische Bedienelemente | Lauter, leiser und rückseitiger Active-Low-Schieber zur Mikrofonstummschaltung (`KEY_MICMUTE`, Tastencode 248)                                                                   |
| Kamera / Relais / Funk   | Keine Frontkamera (`camera: false`), keine integrierten Relais und kein Zigbee- oder Thread-Funk                                                                                 |
| Bildschirm ausschalten   | Standardmäßig `brightness-zero` (das vorinstallierte Android 10 Go unterstützt auch den regulären Ruhezustand)                                                                   |

Der System-Zertifikatsspeicher enthält `ISRG Root X1` (`6187b673.0`), aber `ISRG Root X2` (`8794b4e3.0`) fehlt.
