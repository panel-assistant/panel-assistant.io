---
title: Smatek S9E
description: Verbinde ein Smatek S9E, ein 10,1-Zoll-Unterputzpanel mit Rockchip RK3566, zwei Netzspannungsrelais, vier beleuchteten Tasten, Zigbee, Ethernet und RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 Zoll, 1920 × 1200
support: Von der Community getestet
root: Relais, Tasten-LEDs, Näherung (su aus der App laut Bericht funktionsfähig)
webview_ships_with: 'Chromium 83 mit Firmware 2024-07; 131 mit Firmware 2025-12'
webview_can_reach: 'Nicht festgestellt — Root und userdebug allein belegen keinen funktionierenden Ersatz'
released: 'nicht vor 2021 (geschätzt, RK3566 SoC)'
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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Erster Debugging-Zugang

1. Verbinde das Panel mit WLAN oder Ethernet.
2. Lies seine IP-Adresse in den Android-Einstellungen ab.
3. Wähle in [Panel Assistant](/de/install/installing-ha-paneld/#over-the-network) **Panel im Netzwerk hinzufügen** und gib die Adresse ohne Port ein.

Die Firmwareversionen 1.0.2 und 1.1.0 starten ADB über das Netzwerk bei jedem Start automatisch auf TCP-Port 5555. Panel Assistant probiert diesen Port selbstständig aus.

Wenn die Verbindung über das Netzwerk fehlschlägt, versuche es über USB. Dieser Weg ist an einem echten S9E noch nicht bestätigt. Die Position des USB-Anschlusses ist nicht dokumentiert.

1. Öffne **Einstellungen → Über das Tablet** und tippe siebenmal auf **Build-Nummer**.
2. Aktiviere **System → Entwickleroptionen → USB-Debugging**.
3. Trenne das Panel vom Stromnetz, bevor du einen Computer anschließt. Ob USB allein das Panel mit Strom versorgt, ist nicht dokumentiert.
4. Schließe ein USB-Datenkabel an und folge den Anweisungen des [USB-Installers](/de/install/install-over-usb/).

Wenn das Panel nicht mehr reagiert, siehe [Ein festhängendes Panel wiederherstellen](/de/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works-in-home-assistant"></a>

## Was in Home Assistant funktioniert

Ein Besitzer hat mit Firmware 1.1.0 die Relais und Tasten-LEDs über Home Assistant geschaltet. Ein Besitzer berichtet außerdem, dass der Lichtsensor und das Rohsignal des Näherungssensors funktionieren.

Das S9E-Profil der App ist experimentell. Die Unterstützung ist nicht für jedes S9E oder jede Firmwareversion bestätigt.

Die Relais schalten **Verbraucher mit Netzspannung**. Teste sie auf deinem eigenen S9E, bevor du dich auf sie verlässt. An einem echten Panel mit Firmware 1.0.2 sind sie noch ungeprüft.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Funktion                            | In Home Assistant                                                                             |
| ----------------------------------- | --------------------------------------------------------------------------------------------- |
| Relais                              | `switch.<panel>_relay_1` und `_relay_2`                                                       |
| Tasten F1 bis F4                    | `event.<panel>_button`: `KEYCODE_F1` bis `KEYCODE_F4`, jeweils mit einem `_RELEASED`-Ereignis |
| Tasten-LEDs                         | `light.<panel>_button_led_1` bis `_button_led_4`, ein oder aus                                |
| Näherung                            | `binary_sensor.<panel>_proximity` und `sensor.<panel>_proximity_level`                        |
| Licht                               | `sensor.<panel>_illuminance`                                                                  |
| Raumtemperatur und Luftfeuchtigkeit | `sensor.<panel>_room_temperature` und `_room_humidity`, vom Root-Helfer ausgelesen            |
| Bildschirm aus                      | Hintergrundbeleuchtung aus, Android bleibt aktiv                                              |

- Alle hier aufgeführten Funktionen außer dem Lichtsensor nutzen Root-Zugriff.
- Die Tasten benötigen die Panel-App ab Version 1.0.0.
- Für die Näherungserkennung musst du zuerst die [geführte Einrichtung](/de/manage/adaptive-proximity/#guided-setup) durchführen.
- Die App stellt die RGB-Status-LED, den Vibrationsmotor und die Ethernet-Aktivitäts-LEDs nicht bereit.

## Hardware

|                  |                                                                                                       |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| SoC              | Rockchip **RK3566** (vier Cortex-A55-Kerne)                                                           |
| RAM und Speicher | **2 GB** RAM, **16 GB** eMMC                                                                          |
| Display          | **10,1 Zoll**, **1920×1200** Multitouch                                                               |
| Android          | 11                                                                                                    |
| Verbindungen     | WLAN, Bluetooth, **Zigbee**, **RJ45-Ethernet**, **RS485**                                             |
| Sensoren         | **Radar** für Näherungserkennung, **Umgebungslicht**, **Temperatur und Luftfeuchtigkeit**             |
| Audio            | **Vier Mikrofone** und zwei **Lautsprecher** mit je 2 W. Ein Sprachtest ist nicht dokumentiert.       |
| Root             | Laut einem Besitzer funktioniert `su` aus der App mit Firmware 1.1.0. Mit anderer Firmware ungeprüft. |

Die Spezifikationen stammen von Smateks Produktseite.

<a id="dashboard-looks-broken"></a>

## Dashboard wird fehlerhaft angezeigt

Prüfe die WebView, die das Dashboard darstellt. Firmware 1.0.2 enthält Chromium 83, Firmware 1.1.0 enthält Chromium 131. Für dieses Modell wurde kein WebView-Austausch verifiziert. Siehe [System-WebView aktualisieren](/de/hardware/guides/update-the-webview/).

<a id="also-sold-as"></a>

## Auch verkauft als

Smatek S9, S9E-NZ (ohne Zigbee-Gateway), S9PE und S9PE-NZ (PoE). Android meldet für `Build.MODEL` den Wert `S9` und für `Build.DEVICE` den Wert `rk3566_r`.

<a id="firmware-versions"></a>

## Firmwareversionen

Für diese beiden Versionen wurden keine Firmware-Versionshinweise des Herstellers gefunden. Um deine Version zu ermitteln, führe `adb shell getprop ro.product.version` aus.

| Image                              | `ro.product.version` | Build                        | Relaisklasse          |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Beide Images enthalten denselben Relaistreiber und eine Funktion, die beim Einschalten den Relaiszustand wiederherstellt. Beides wurde an einem echten Panel mit Firmware 1.0.2 noch nicht getestet. Die App prüft beide Relaisklassennamen.

Die ursprünglichen Smatek-Downloadlinks funktionieren nicht mehr. Frage den Smatek-Support oder [den Besitzer, der die Images geteilt hat](https://github.com/panel-assistant/android/issues/3), nach einer Kopie.

:::caution
Firmware 1.1.0 kann die Daten auf dem Panel löschen. Sie löscht `/data`, wenn dort weniger als 100 MB frei sind und der Start nicht innerhalb von 180 Sekunden abgeschlossen ist.
:::

Firmware 1.0.2 löst nach fünf unterbrochenen Startvorgängen die Wiederherstellung aus. In 1.1.0 wurde dieser Auslöser entfernt. Für keine der beiden Versionen ist eine Kombination aus Ein/Aus- und Lautstärketasten für die Wiederherstellung dokumentiert. Lies vor Arbeiten an Partitionen [Firmware sichern und wiederherstellen](/de/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

<a id="sources"></a>

## Quellen

- [Smatek-S9E-Bericht auf GitHub](https://github.com/panel-assistant/android/issues/3): die beiden Firmware-Images.
- [Funktionierende Relais und Tasten-LEDs mit Firmware 1.1.0](https://github.com/panel-assistant/android/issues/93) und [Näherungserkennung über GPIO 18](https://github.com/panel-assistant/android/issues/5): Besitzerberichte.
- [seaky/nspanel_pro_tools_apk Issue 98, „Unterstützung für Smatek S9E hinzufügen“](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): Steuerungspfade.
- [Home Assistant-Community: „Smatek S9E Touch Panel“](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Smatek-S9E-Produktseite](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ mit Netzstromversorgung](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ mit PoE](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek-S9E-Datenblatt (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
