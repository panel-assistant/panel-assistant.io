---
title: Shelly Wall Display (Originalmodell)
description: Hardwaredaten zum ursprünglichen Shelly Wall Display, einem 4-Zoll-Panel mit MT6580 und Android 7, Codename Stargate.
vendor: Shelly
model: Wall Display (Originalmodell)
soc: MT6580
android: '7.0'
screen: 4 Zoll, 480 × 480
support: Wird untersucht
root: Nicht nachgewiesen; userdebug-Basisbuild, unbestätigt
webview_ships_with: 'Werksversion nicht ermittelt'
webview_can_reach: 'Chromium 119.0.6045.194 über Shellys offizielles WebView-ZIP; höchste Hauptversion für Android 7'
released: '2023-09 (geschätzt)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (Originalmodell)
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Panel Assistant kann auf diesem Modell nicht installiert werden.** Android 7.0 liegt unter der Mindestversion Android 8.0. Ab Firmware 2.3.0 kannst du aber Shellys [integrierten Home Assistant-Browser](/de/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware) nutzen.

Kein Gerät dieses Modells wurde getestet. Firmware und Updates findest du auf der [Seite zur Wall Display-Familie](/de/hardware/panels/shelly/).

<a id="initial-debugging-access"></a>

## Erster Debugging-Zugang

Für dieses Modell ist kein Verfahren zum Aktivieren von USB-Debugging bestätigt. Auch Netzwerk-ADB auf TCP-Port 5555 ohne Computer ist nicht nachgewiesen.

Das [X2i-Verfahren](/de/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) ist nur am X2i bestätigt. Die gemeinsame Firmware beweist nicht, dass es hier funktioniert. Frage Shelly nach dem Verfahren für dein Modell und deine Firmware.

<a id="specification"></a>

## Technische Daten

|                          |                                                                                                                                                                                                                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modell                   | SAWD-0A1XX10EU1                                                                                                                                                                                                                                                                         |
| Firmware                 | Codename **Stargate**, Geräte-ID `k400_mt6580_32_n`, älterer **WallDisplay**-OTA-Zweig, gemeinsam mit dem [X2](/de/hardware/panels/shelly/wall-display-x2/)                                                                                                                             |
| SoC                      | MediaTek **MT6580**                                                                                                                                                                                                                                                                     |
| Bildschirm               | **Quadratisch, 480×480**, 4 Zoll                                                                                                                                                                                                                                                        |
| Android                  | 7.0                                                                                                                                                                                                                                                                                     |
| ABI                      | armeabi-v7a                                                                                                                                                                                                                                                                             |
| Audio                    | Ob das Gerät ein **Mikrofon** oder einen **Lautsprecher** hat, ist nicht geklärt                                                                                                                                                                                                        |
| Sensoren                 | Temperatur, Luftfeuchtigkeit und Umgebungslicht dokumentiert; Bereitstellung über die Android-API nicht verifiziert                                                                                                                                                                     |
| Relais                   | 1 Ausgang                                                                                                                                                                                                                                                                               |
| WebView (Browser-Engine) | Nicht im regulären OTA-Update enthalten. [Shellys separates ZIP](/de/hardware/panels/shelly/#webview) installiert `com.google.android.webview` **119.0.6045.194**, die neueste Version für Android 7                                                                                    |
| Root (Vollzugriff)       | Nicht nachgewiesen. Das OTA-Update deklariert einen `userdebug`-Basisbuild (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), daher könnte `adb root` funktionieren, **wenn** eine adb-Verbindung hergestellt werden kann. An einem Gerät ist dies jedoch nicht bestätigt. |
| Erschienen               | September 2023 (geschätzt); im selben Monat erstmals auf der IFA Berlin vorgestellt ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/))                                                           |

<a id="source"></a>

## Quelle

[Wissensdatenbank zum Shelly Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
