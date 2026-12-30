---
title: Shelly Wall Display X2
description: Hardwaredaten zum Shelly Wall Display X2, einem 6,9-Zoll-Panel mit SC7731E und Android 8.1, Codename Pegasus.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 Zoll, 1440 × 720
support: Ungetestet
root: Bei diesem Modell nicht nachgewiesen
webview_ships_with: 'Nicht nachgewiesen'
webview_can_reach: 'Nicht nachgewiesen — für dieses Modell ist kein Verfahren zur Aktualisierung des WebView-Anbieters verifiziert'
released: '2025-01 (geschätzt)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Kein Gerät dieses Modells wurde getestet.** Frage Shelly, wie du USB-Debugging für dein Modell und deine Firmware aktivierst. Sobald es aktiviert ist, nutze das [USB-Installationsprogramm](/de/install/install-over-usb/) mit einem USB-Datenkabel.

<a id="initial-debugging-access"></a>

## Erster Debugging-Zugang

Das [Verfahren zum Entsperren des X2i](/de/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) ist nur für das X2i bestätigt. Die Installation ohne Computer über Netzwerk-ADB auf TCP-Port 5555 ist beim X2 nicht nachgewiesen.

<a id="panel-profile"></a>

## Panel-Profil

Ab Version 1.0.10 der Panel-App hat das X2 ein eigenes Profil, das auf Shellys Firmware basiert und noch nicht an einem echten Panel bestätigt wurde. Die App wählt es anhand des unten aufgeführten Codenamens oder der Modellnummer aus. Ein Panel, das nur seinen Boardnamen `e500_7731e` meldet, erhält das gemeinsame ältere Shelly-Profil.

<a id="specifications"></a>

## Technische Daten

|                |                                                                                                                            |
| -------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Modellnummer   | SAWD-2A1XX10EU1                                                                                                            |
| Codename       | Pegasus                                                                                                                    |
| Geräte-ID      | e500_7731e_32u_o                                                                                                           |
| SoC            | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                   |
| Bildschirm     | **1440×720**, 6,9 Zoll                                                                                                     |
| Android        | 8.1                                                                                                                        |
| ABI            | armeabi-v7a                                                                                                                |
| Audio          | **Mikrofon** und **Lautsprecher** mit 0,8 W dokumentiert. Sprachfunktion ungetestet                                        |
| Sensoren       | Temperatur, Luftfeuchtigkeit, Umgebungslicht und Näherung dokumentiert. Ob Apps sie auslesen können, ist nicht verifiziert |
| Relais         | 1 Ausgang. Siehe [Relaissteuerung](/de/hardware/panels/shelly/#built-in-sensors-and-relay)                                 |
| Root           | Nicht nachgewiesen                                                                                                         |
| Firmware-Zweig | **WallDisplay** (älterer Zweig)                                                                                            |
| Erschienen     | Januar 2025 (geschätzt)                                                                                                    |

Firmware-Updates und Zugang findest du unter [Wall Display-Familie](/de/hardware/panels/shelly/).

<a id="source"></a>

## Quelle

- [Shelly-Wissensdatenbank zum X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Shellys Presseseite zur CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
