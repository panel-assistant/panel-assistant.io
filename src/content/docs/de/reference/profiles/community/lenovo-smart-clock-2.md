---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Hinweise zu Hardware und Einrichtung des reinen Importprofils für Lenovo Smart Clock 2 (CD-24502F, Helios) mit vorinstalliertem Android 10 Go.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Dieses ausschließlich importierbare Community-Profil basiert auf einer statischen Analyse der Originalfirmware der Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`). Das Projekt liefert es weder mit noch wählt es automatisch aus oder validiert es auf Hardware. Panel Assistant enthält keine Werkzeuge zum Entsperren des Bootloaders, für BROM/EDL oder zum Flashen.
:::

Die Lenovo Smart Clock 2 (`LenovoCD-24502F`, Platine `Helios`) ist eine 4-Zoll-Tischuhr mit vorinstalliertem Android 10 Go (`QP1A.190711.020`, `ro.config.low_ram=true`), 1 GB RAM und reinem 32-Bit-Userspace (`armeabi-v7a`). Das Gerät hat außen keinen USB-Anschluss. USB-Daten werden über die Federkontakte des magnetischen Docks an der Rückseite geführt. Die Originalfirmware (`user/release-keys`) bietet kein `su`. Das Profil ist daher ausschließlich für einen vom Eigentümer eingerichteten Launcher- und Kioskbetrieb ohne Root vorgesehen.

|                          |                                                                                                                                                                        |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profil-Fingerabdruck     | Modell `lenovocd-24502f`                                                                                                                                               |
| SoC                      | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                       |
| Android                  | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                               |
| Userspace-ABI            | Ausschließlich 32-Bit-`armeabi-v7a` (`ro.product.cpu.abilist64` ist leer)                                                                                              |
| Display                  | 480×800 WVGA, 4,0 Zoll, `ro.sf.lcd_density=240`                                                                                                                        |
| RAM                      | 1 GB (`low_ram`)                                                                                                                                                       |
| Root                     | Keiner (`su_form: none`, `app_can_su: false`)                                                                                                                          |
| Sensoren                 | Android-Umgebungslicht und -Näherung mit zwei Sensorvarianten (`stk3x1x` / `ltr559`), plus Beschleunigungssensor für Antippen und Schlummerfunktion (`mc3416`/`da213`) |
| Physische Bedienelemente | Lauter, leiser und rückseitiger Active-Low-Schieber zur Mikrofonstummschaltung (`KEY_MICMUTE`, Tastencode 248)                                                         |
| Kamera / Relais / Funk   | Keine Frontkamera (`camera: false`), keine integrierten Relais und kein Zigbee- oder Thread-Funk                                                                       |
| Bildschirm ausschalten   | `brightness-zero` (konservative Voreinstellung; das vorinstallierte Android 10 Go unterstützt auch den regulären Android-Ruhezustand)                                  |

<a id="memory-webview-and-tls-trust"></a>

## Arbeitsspeicher, WebView und TLS-Vertrauensspeicher

Bei 1 GB RAM und den Speicherbeschränkungen von Android 10 Go kann das System Prozesse wegen Speichermangels beenden, etwa bei aufwendigen Home-Assistant-Dashboards oder gleichzeitiger Nutzung von WebView und Kamerastreaming. Halte Dashboards schlank, zum Beispiel mit einer Nachttischuhr oder kompakten Kachelkarten für den Bildschirm mit 480×800 Pixeln.

Alle APKs, Pakete des integrierten Renderers und nativen Hilfsprogramme müssen Binärdateien für `armeabi-v7a` enthalten, da 64-Bit-`arm64-v8a`-Binärdateien nicht ausgeführt werden können. Das mitgelieferte AOSP-`com.android.webview` für API 29 ist veraltet. Der System-Zertifikatsspeicher enthält `ISRG Root X1` (`6187b673.0`), und `ISRG Root X2` (`8794b4e3.0`) fehlt. Aktualisiere `com.android.webview` für `armeabi-v7a` (vermeide ältere Bromite-Builds mit Rückschritten beim Betrieb hinter einem Reverse-Proxy) oder nutze den integrierten Renderer für `armeabi-v7a`.

<a id="vendor-packages"></a>

## Herstellerpakete

Wenn der Eigentümer Panel Assistant als Launcher ausgewählt hat, lassen sich die folgenden mitgelieferten Pakete gefahrlos deaktivieren oder einschränken:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-Empfänger)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` und `AsseccoryOTA` (OTA-Updates für das Dock)

Lass `com.google.oem` aktiviert, solange nicht geprüft ist, dass das Zielgerät es nicht benötigt.

<a id="first-activation"></a>

## Erste Aktivierung

Befolge das [Verfahren im Community-Katalog](/de/reference/profiles/community/). Importiere `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` (in Panel Assistant 1.1), prüfe das Profil und aktiviere es, während jemand die Uhr sehen und berühren kann. Prüfe nach dem Neustart:

1. Bestätige auf der Seite **Profile**, dass `Unofficial Lenovo Smart Clock 2 (CD-24502F)` aktiv ist und das Profil nicht auf Generic zurückgesetzt wurde.
2. Prüfe das Dimmen, das Ausschalten des Bildschirms und das Aufwecken in der Panel-Oberfläche und in Home Assistant.
3. Prüfe, dass die Messwerte für Umgebungslicht und Näherung auf tatsächliche Änderungen reagieren. Teste die Lautstärketasten und den rückseitigen Schieber zur Mikrofonstummschaltung.
4. Teste das **Zurücksetzen**, bevor du dich unbeaufsichtigt auf das Profil verlässt.
