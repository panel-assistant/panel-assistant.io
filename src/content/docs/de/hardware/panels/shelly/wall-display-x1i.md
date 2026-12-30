---
title: Shelly Wall Display X1i
description: Hardwaredaten zum Shelly Wall Display X1i, einem 4-Zoll-Panel mit RK3326-S und Android 11, Codename Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 Zoll, 720 × 720
support: Ungetestet
root: Bei diesem Modell nicht nachgewiesen
webview_ships_with: 'Nicht nachgewiesen'
webview_can_reach: 'Nicht nachgewiesen — für dieses Modell ist kein Verfahren zum Aktualisieren des WebView-Anbieters bestätigt'
released: '2026-07 (geschätzt)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Bei Firmware 2.8.5 oder älter bleiben]
**Aktualisiere noch nicht auf Firmware 2.8.6 oder neuer.**

Die Versionen 2.8.6 und 2.8.7 ersetzen Panel Assistant durch Shellys Startbildschirm. Das passiert jedes Mal, wenn Shellys Launcher ausgeführt wird oder die Startbildschirm-App wechselt. Außerdem entfällt die Option **Alle Updates deinstallieren**. Du kannst daher über Shellys Einstellungen nicht mehr zur vorherigen Version zurückkehren.

Siehe [Aktuelle Firmware und Kompatibilität](/de/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**Kein Gerät dieses Modells wurde getestet.**

<a id="initial-debugging-access"></a>

## Erster Debugging-Zugang

Wie sich USB-Debugging beim X1i aktivieren lässt, ist nicht bestätigt.

1. Frage Shelly, wie du USB-Debugging bei deinem Modell und deiner Firmware aktivierst. Das [Verfahren zum Entsperren des X2i](/de/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) ist nur für das X2i bestätigt.
2. Sobald USB-Debugging und eine USB-Datenverbindung funktionieren, nutze das [USB-Installationsprogramm](/de/install/install-over-usb/).

**Netzwerk-ADB auf TCP-Port 5555 ohne Computer: nicht nachgewiesen.**

<a id="what-to-expect"></a>

## Was du erwarten kannst

Ab Version 1.0.10 der Panel-App hat das X1i ein eigenes Profil, das auf dem des [X2i](/de/hardware/panels/shelly/wall-display-x2i/) basiert. Keine der folgenden Funktionen ist auf einem X1i bestätigt:

- Der Bildschirm lässt sich ohne Root vollständig ausschalten.
- Zurück und Home funktionieren. Eine Taste für die zuletzt verwendeten Apps gibt es nicht.
- Bis zu zwei Relais (Schaltausgänge) stehen zur Verfügung, wenn die App die Relaisdateien ohne Root lesen und schreiben kann. Nutze andernfalls die [Shelly-Integration von Home Assistant](/de/hardware/panels/shelly/#built-in-sensors-and-relay).

## Hardware

|                   |                                                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Firmware-Codename | **Cally**                                                                                                                                     |
| SoC               | Rockchip **RK3326-S**, Cortex-A35                                                                                                             |
| Bildschirm        | **720×720 quadratisch**, 4 Zoll                                                                                                               |
| Android           | 11                                                                                                                                            |
| ABI               | arm64-v8a                                                                                                                                     |
| Firmware-Zweig    | **WallDisplayV2**, mit integriertem AppStore                                                                                                  |
| Audio             | **Mikrofon** und 1-W-**Lautsprecher** dokumentiert, Sprachfunktionen nicht getestet                                                           |
| Sensoren          | Umgebungslicht- und Näherungssensor dokumentiert. Ob Apps sie auslesen können, ist nicht bestätigt. Kein Temperatur- oder Feuchtigkeitssensor |
| Relais            | Austauschbarer Sockel: standardmäßig 1 Ausgang, optionaler Sockel mit 2 Ausgängen                                                             |
| Root              | Nicht nachgewiesen                                                                                                                            |

<a id="source"></a>

## Quelle

[Shelly-Wissensdatenbank zum Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
