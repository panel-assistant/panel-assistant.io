---
title: Smatek S9E
description: Hardwaredaten des Smatek S9E, eines 10,1-Zoll-Unterputzpanels mit Rockchip RK3566, zwei Netzspannungsrelais, vier LED-beleuchteten Tasten, Radar-Näherungssensor, Zigbee, Ethernet und RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 Zoll, 1920 × 1200
support: Von der Community getestet
root: Relais, Tasten-LEDs, Näherung (su aus Apps laut Bericht funktionsfähig)
webview: Chromium 83 in 2024-07; 131 in 2025-12
released: 'nicht vor 2021 (geschätzt, RK3566-SoC)'
sold_as_note: 'Zigbee-Version (Tuya) mit zwei Netzspannungsrelais, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Android-Version ohne Zigbee-Gateway: RS485, vier Tasten, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Wie S9E-NZ, Stromversorgung über Ethernet (PoE) oder DC 9-24 V statt Netzspannung'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
webview_ships_with: 'Chromium 83 mit Firmware 2024-07; 131 mit Firmware 2025-12'
webview_can_reach: 'Nicht festgestellt — Root und userdebug allein belegen keinen funktionierenden Ersatz'
---

Für die beiden hier dokumentierten Versionen wurden keine Firmware-Versionshinweise des Herstellers gefunden. Ihr Vergleich beruht auf diesen Images.

:::note
Die Spezifikationen stammen von Smateks Produktseite. Die Steuerungswege stammen aus [seaky/nspanel_pro_tools_apk Issue 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), dem Home Assistant-Community-Thread und Besitzerberichten. Ein Besitzer hat mit Firmware 1.1.0 die Relais und Tasten-LEDs aus Home Assistant geschaltet ([Issue 93](https://github.com/panel-assistant/android/issues/93)). Das mitgelieferte S9E-Profil ist experimentell. Die Firmware-Images und Besitzerberichte bestätigen einzelne Wege auf der unten genannten Firmware; sie belegen keine vollständige Unterstützung aller S9E-Geräte.
:::

Ein 10,1-Zoll-RK3566-Unterputzpanel mit **1920×1200**, derselben SoC-Familie wie das TPA10, **zwei eingebauten Netzspannungsrelais**, vier LED-beleuchteten Tasten, einem Radar-Näherungssensor und **Zigbee, Ethernet und RS485**.

## Erster Debugging-Zugang

Beide untersuchten Original-Firmwarebuilds (`S9_Android_1.0.2` / `20240712` und `S9_Android_1.1.0` / `20251202`) enthalten unverändertes Android 11 (`Launcher3QuickStep` und Android-Standardeinstellungen ohne Kiosksperre des Herstellers) und aktivieren **Netzwerk-ADB auf TCP-Port 5555 automatisch bei jedem Start**. Verbinde das Panel mit WLAN oder Ethernet, lies seine IP-Adresse in den Android-Einstellungen ab und gib in Panel Assistant `<ip>:5555` ein.

Wenn du lieber USB verwendest, funktioniert auch der Standardweg unter Android 11. Öffne **Einstellungen → Über das Tablet → Build-Nummer** und tippe siebenmal darauf. Aktiviere dann unter **System → Entwickleroptionen → USB-Debugging** das Debugging. Verwende ein USB-Datenkabel und den [USB-Installer](/de/install/install-over-usb/). Root-Zugriff und der erste Debugging-Zugang sind getrennte Fragen. Wenn das Panel festhängt, siehe [Ein festhängendes Panel wiederherstellen](/de/hardware/guides/rescue-a-stuck-panel/).

## Auch verkauft als

Smatek S9E, Smatek S9, S9E-NZ (ohne Zigbee-Gateway), S9PE, S9PE-NZ (PoE-Variante), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 und S9_Android_1.1.0.

:::tip
Die **Relais schalten Netzspannungslasten** (Root-sysfs, von einem Besitzer unter Firmware 1.1.0 als funktionsfähig gemeldet). Das mitgelieferte [S9E-Profil](#buttons-f1-to-f4-keyevents-app-direct) erfasst die vier Tasten **F1 bis F4** über den Root-Helfer. Prüfe zuerst WebView: Die Firmware von 2024-07 enthält **Chromium 83**.
:::

|                  |                                                                                                                                                                                                                                                                                                                      |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC              | Rockchip **RK3566** (vier Cortex-A55-Kerne), dieselbe SoC-Familie wie das TPA10                                                                                                                                                                                                                                      |
| RAM und Speicher | **2 GB** RAM, **16 GB** eMMC                                                                                                                                                                                                                                                                                         |
| Display          | **10,1 Zoll**, **1920×1200** Multitouch                                                                                                                                                                                                                                                                              |
| Android          | 11                                                                                                                                                                                                                                                                                                                   |
| Verbindungen     | WLAN, Bluetooth, **Zigbee**, **RJ45-Ethernet**, **RS485** (auch eine PoE-Variante, das **S9PE**, ist erhältlich)                                                                                                                                                                                                     |
| Sensoren         | Näherungs-**Radar**, Umgebungs-**Licht**, **Temperatur und Feuchtigkeit**                                                                                                                                                                                                                                            |
| Eingaben         | **4 physische Tasten** mit einzelnen LEDs                                                                                                                                                                                                                                                                            |
| Relais           | **2 eingebaute Netzspannungsrelais**                                                                                                                                                                                                                                                                                 |
| Root             | Die Hersteller-App enthält einen Weg für Root-Befehle (`execRootCmd`). Ein Besitzer berichtet, dass `su` unter Firmware 1.1.0 aus der App-Sandbox funktionierte. Appseitiger Root-Zugriff und der Helfer-Weg sind auf anderer Firmware ungeprüft.                                                                    |
| Veröffentlichung | Nicht sicher datiert; die RK3566-SoC-Familie kam erst ungefähr 2021 auf den Markt, die beste gefundene zeitliche Untergrenze für dieses Panel ([Bericht zum RK3566-Datenblatt, CNX Software, Dezember 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)) |

:::danger
Die folgenden Steuerungsschnittstellen schreiben mit **Root-Rechten in sysfs**. Die Relais schalten **Netzspannungslasten**. Ein Besitzer meldet funktionierende Relais und Tasten-LEDs unter 1.1.0. Die Analyse der Werksimages bestätigt, dass 1.0.2 und 1.1.0 denselben Linux-4.19.232-Treiber `st_relay`/`st-relay-timer` in `boot.img` nutzen und U-Boot beim Einschalten den Relaiszustand aus `ralaysave` im `vendor_storage` wiederherstellt (`uboot.img`). Der Betrieb unter 1.0.2 ist am Gerät noch nicht verifiziert. Prüfe ihn auf deinem S9E, bevor du dich darauf verlässt.
:::

:::tip
Die ältere Firmware enthält **Chromium 83**. Die Firmware von 2025-12 enthält Chromium 131. Für dieses Modell wurde kein WebView-Austausch verifiziert. Root und ein userdebug-Build allein belegen keine Kompatibilität eines Ersatzes. Siehe [System-WebView aktualisieren](/de/hardware/guides/update-the-webview/).
:::

:::tip
Das S9E hat vier Funktionstasten an der Vorderseite. Eine Kombination aus Ein/Aus- und Lautstärketasten für die Wiederherstellung ist nicht dokumentiert. ADB über das Netzwerk auf TCP-Port 5555 ist unter 1.0.2 und 1.1.0 beim Start aktiv. **U-Boot 1.1.0 entfernt den Wiederherstellungsauslöser `smatekrepair`/`user_reboot_count` nach fünf unterbrochenen Startvorgängen**, der in U-Boot 1.0.2 noch vorhanden ist. In 1.1.0 kommt `storage_detection.sh` hinzu. Das Skript löst im Wiederherstellungsmodus das Löschen von `/data` aus, wenn der freie Speicher auf `/data` unter 100 MB fällt und der Start nicht innerhalb von 180 s abgeschlossen wird. Lies vor Arbeiten an Partitionen [Firmware sichern und wiederherstellen](/de/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
:::

## Firmwareversionen

Zwei Original-Images wurden analysiert. Es sind blockbasierte OTA-`.zip`-Dateien im AOSP-Format für dynamische Partitionen: Entpacke `.new.dat.br` mit `brotli -d`, das Super-Image mit `lpunpack` und durchsuche anschließend `build.prop` und die Init-`.rc`-Dateien mit `strings`. Beide melden `Build.MODEL` **`S9`** und `Build.DEVICE` **`rk3566_r`**, Android 11; der Hersteller-Buildcode steht in **`ro.product.version`**:

| Image                              | `ro.product.version` | Build                        | Relaisklasse          |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**Die sysfs-Klasse der Relais änderte sich zwischen den beiden dokumentierten Firmware-Images.** Das Image 1.0.2 verwendet `/sys/class/st_relay`, das Image 1.1.0 `/sys/class/strelay`. Letzteres erscheint auch in [einem Besitzerbericht](https://github.com/panel-assistant/android/issues/3). Die Panel-App prüft beide Klassennamen und verwendet den vom Panel angebotenen. Siehe [Relais](#relays-strelay-or-st_relay-class-root).
:::

Beide Images wurden vom Berichterstatter von Smatek weitergegeben: `S9_1920x1200_20240712_Android_US` (**1.0.2**) und `S9_1920x1200_20251202_Android_US` (**1.1.0**). Die ursprünglichen Smatek-Downloadlinks unter `docs.smatek.store:10001` sind nicht mehr erreichbar; frage Smatek-Support oder den Berichterstatter nach einer Kopie.

Beide Images haben eine Produktversion mit dem Präfix S9. Das mitgelieferte Profil verwendet dieses Präfix als eine seiner Zuordnungsregeln. Ein passendes Profil verifiziert nicht die Hardwarewege auf einer anderen Firmware.

<a id="relays-strelay-or-st_relay-class-root"></a>

## Relais: `strelay`- oder `st_relay`-Klasse (Root)

Die Panel-App stellt die beiden Netzspannungsrelais als `switch.<panel>_relay1` und `switch.<panel>_relay2` bereit, nur auf Panels mit der Relais-sysfs-Klasse.

:::note
**Der Klassenname hängt von der Firmware ab** (siehe [Firmwareversionen](#firmwareversionen)): `st_relay` im dokumentierten Image 1.0.2 und `strelay` im dokumentierten Image 1.1.0. Die Analyse der Werksimages bestätigt denselben Linux-4.19.232-Treiber `st_relay`/`st-relay-timer` in `boot.img` für beide Versionen. In beiden stellt U-Boot beim Einschalten den Relaiszustand aus `ralaysave` im `vendor_storage` wieder her (`uboot.img`). Die Panel-App prüft **beide** Namen. Der Betrieb unter 1.0.2 ist am Gerät noch nicht verifiziert.
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

<a id="tasten-keyevents-f1-bis-f4-direkt-an-die-app"></a>

## Tasten: `F1` bis `F4` über den Root-Helfer

Mit dem mitgelieferten experimentellen S9E-Profil in der Panel-App 1.0.8 und der Entwicklungsversion 1.1 liest der Root-Helfer die vier Tasten über evdev. Home Assistant erhält `KEYCODE_F1` bis `KEYCODE_F4` auf `event.<panel>_button`, mit einem entsprechenden `_RELEASED`-Ereignis beim Loslassen jeder Taste. Das Profil übernimmt die Tasten exklusiv, damit nicht jeder Tastendruck zusätzlich über die Android-Bedienungshilfe doppelt gemeldet wird.

## LED: GPIO-Hintergrundbeleuchtung pro Taste

Jede Taste hat eine LED unter `/sys/class/gpio/gpio<16+keycode>/value`, also GPIO **147 bis 150** für F1 bis F4. Jede ist monochrom und nur ein- oder ausgeschaltet. Die Panel-App stellt sie als `light.<panel>_button_led1` bis `light.<panel>_button_led4` bereit (über `su` geschaltet), gezählt ab `hardware.button_led_gpio_base` im Profil. Die LEDs liegen **nicht** unter `/sys/class/leds`, das auf dem S9E nur die SD-Karten-LED `mmc2::` enthält; es sind rohe GPIOs.

:::note
**Firmwareanalyse:** Die Init-Skripte exportieren **nur `gpio113`**. Die Tasten-LED-Pins **gpio147 bis gpio150 werden beim Booten nicht exportiert**; ihre Knoten `/sys/class/gpio/gpioNNN/value` existieren daher erst nach dem Export. Die Panel-App exportiert jeden Pin bei Bedarf und setzt ihn vor dem ersten Schreiben als Ausgang. Deshalb funktionieren die LEDs trotz des fehlenden Exports beim Booten.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
Die Firmware enthält außerdem eine **RGB-Status-LED** (`led_r`, `led_g`, `led_b`), einen **Vibrationsmotor** und **Ethernet-Aktivitäts-LEDs**. Die Panel-App stellt keine davon bereit.
:::

## Sensoren: Näherung kommt von GPIO 18, nicht aus `SensorManager`

:::caution
Ein Näherungssensor ist in `SensorManager` mit `Proximity=yes · Binary · 0/1 cm` registriert. Auf dem S9E des Berichtenden lieferte er keine Ereignisse, während der Lichtsensor funktionierte (etwa 46 lx). Der Berichtende bestätigte die Näherung über `gpio18`. [Folgebericht](https://github.com/panel-assistant/android/issues/5).
:::

Das S9E-Profil der App liest die Näherung aus GPIO 18 über den Root-Helfer.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

Das S9E-Profil deklariert `sensors.proximity_gpio: 18`. Der Root-Helfer hält den Wertdeskriptor geöffnet und streamt Änderungen sofort, wenn der Kernel GPIO-Flanken unterstützt. Andernfalls prüft er denselben Deskriptor zweimal pro Sekunde. Der Verlust des Deskriptors wird ausdrücklich gemeldet, sodass Home Assistant den Sensor als nicht verfügbar anzeigt, bis der wiederhergestellte Helferstream seinen aktuellen Wert liefert. Das Signal verwendet dieselbe geführte Einrichtung und gespeicherte Kalibrierung wie Android-Sensoren. Kalibrierte Anwesenheits- und Gestenausgaben werden nach erfolgreicher Einrichtung verfügbar. Ein Berichtender bestätigte für GPIO 18 **0 fern, 1 nah**, und die geführte Einrichtung misst die Endpunkte. Umgebungslicht verwendet `SensorManager`. Im mitgelieferten Profil verwenden Raumtemperatur und Luftfeuchtigkeit den direkten I²C-Sensorweg des Root-Helfers.

## Zugriffsmodell im Überblick

- **Relais:** `switch.<panel>_relay1` und `switch.<panel>_relay2` über die Relais-sysfs-Klasse (Root); sowohl `strelay` als auch `st_relay` werden geprüft.
- **Tasten:** `event.<panel>_button` mit `KEYCODE_F1` bis `KEYCODE_F4` und entsprechenden `_RELEASED`-Ereignissen über den Root-Helfer.
- **Tasten-LEDs:** `light.<panel>_button_led1` bis `light.<panel>_button_led4` über `su` (GPIO 147 bis 150, bei Bedarf exportiert).
- **Näherung:** ein kalibrierter `binary_sensor.<panel>_proximity` und ein normalisierter `sensor.<panel>_proximity_level` aus dem offengehaltenen `gpio18`-Ereignisstream des Root-Helfers.
- **Licht:** `sensor.<panel>_illuminance` über `SensorManager`, laut Bericht funktionsfähig.
- **Raumtemperatur und Luftfeuchtigkeit:** vom Root-Helfer über den im Profil festgelegten direkten I²C-Weg gelesen.
- **Bildschirm aus:** Das mitgelieferte Profil wählt `su-blpower`, um die Hintergrundbeleuchtung auszuschalten und Android interaktiv zu lassen. Die App versucht zuerst den Root-Helfer und kann appseitiges `su` verwenden, wenn der Helfer nicht antwortet.

## Quellen

- [Smatek-S9E-Bericht auf GitHub](https://github.com/panel-assistant/android/issues/3): `/diag` des Berichterstatters (Erkennungszeichenfolgen, `SensorManager`-Näherung), Umbenennung der Relaisklasse von `st_relay` zu `strelay` und die beiden Firmware-Images.
- Vom Berichterstatter geteilte Smatek-S9E-Originalfirmware: 1.0.2 (20240712) und 1.1.0 (20251202), die beiden analysierten Images. Die ursprünglichen Smatek-Downloadlinks (`docs.smatek.store:10001`) sind nicht mehr erreichbar.
- [seaky/nspanel_pro_tools_apk Issue 98, „Add Smatek S9E Support“](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): Steuerungspfade für Relais (`st_relay`), Tasten (Tastencodes 131 bis 134), Tasten-LEDs (GPIO 147 bis 150) und Näherung (GPIO 18).
- [Home Assistant-Community: „Smatek S9E Touch Panel“](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): WebView-Update, GPIO-18-Näherungsskripte, Integrationshinweise.
- [Smatek-S9E-Produktseite](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/) und [S9PE-NZ-PoE-Variante](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/): SoC, RAM und Speicher, Display, Sensoren, Verbindungen.
- [Smatek-S9E-Datenblatt (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): ein reiner Bildscan ohne extrahierbaren Text, aber das ursprüngliche Datenblatt.
