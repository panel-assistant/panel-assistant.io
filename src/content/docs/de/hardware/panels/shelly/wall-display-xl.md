---
title: Shelly Wall Display XL
description: Hardwaredaten zum Shelly Wall Display XL, einem 10,1-Zoll-Panel mit RK3566 und Android 11, Codename Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 Zoll
support: Ungetestet
root: Bei diesem Modell nicht nachgewiesen
webview_ships_with: 'Google WebView 131.0.6778.105 auf der Firmware des meldenden Besitzers'
webview_can_reach: 'Nicht nachgewiesen – Signaturgeber der installierten Version und Updateverfahren sind noch ungeprüft'
released: '2025-09 (geschätzt)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Bei Firmware 2.8.5 oder älter bleiben]
**Aktualisiere noch nicht auf Firmware 2.8.6 oder höher.** Die Versionen 2.8.6 und 2.8.7 ersetzen deinen gewählten Startbildschirm durch den von Shelly. Das passiert jedes Mal, wenn die Shelly-App läuft oder die Startbildschirm-App wechselt.

Du kannst das Update über Shellys Einstellungsmenü nicht rückgängig machen, weil die Option **Alle Updates deinstallieren** entfällt. Siehe den [Firmwarehinweis](/de/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Panel Assistant installieren

<a id="initial-debugging-access"></a>

### Erster Debugging-Zugang

Für die Installation brauchst du USB-Debugging. Für das XL ist noch kein Verfahren zum Aktivieren bestätigt. Auch Netzwerk-ADB auf TCP-Port 5555 ohne Computer ist nicht nachgewiesen.

1. Frage Shelly, wie du USB-Debugging für dein Modell und deine Firmware aktivierst. Das [Verfahren für das X2i](/de/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode), ein kleineres Shelly-Panel, ist nur für dieses Modell bestätigt.
2. Sobald USB-Debugging über eine USB-Datenverbindung funktioniert, nutze das [USB-Installationsprogramm](/de/install/install-over-usb/).

<a id="what-to-expect"></a>

## Was dich erwartet

Bisher hat niemand Tastenaktionen, das Aufwecken bei Annäherung oder das Schalten des Relais an einem XL bestätigt.

- **Tasten und Aufwecken bei Annäherung:** Die Panel-App unterstützt beides ab Version 1.0.1. Dafür braucht sie den [Bedienungshilfedienst](/de/install/installing-ha-paneld/#on-the-panel), den sie beim Start aktiviert.
- **Relais (der eingebaute Schalter):** Erfordert die Panel-App 1.1. Die App bietet das Relais nur an, wenn sie die Relaisdatei ohne Root lesen und beschreiben kann. Solange das Panel über USB mit Strom versorgt wird, hat das Relais keine Funktion.
- **Bildschirm:** Laut den [Ergebnissen zum X2i](/de/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) lässt sich der Bildschirm ohne Root vollständig ausschalten. Das X2i hat Tasten für Zurück und Home, aber keine für die Übersicht der letzten Apps. Beim XL ist beides ungeprüft.
- **Neustart:** Ob sich das Panel über Panel Assistant ohne Root oder einen Hilfsdienst mit erweiterten Rechten neu starten lässt, ist nicht nachgewiesen.
- **Shellys integrierter Home Assistant-Browser:** Mit dem Home Assistant-Frontend 2025.12 und einer Vorabversion von 2026.1 gab es [Darstellungsprobleme](https://github.com/home-assistant/frontend/issues/28755). Eine App mit dem System-WebView stellte alles korrekt dar.

<a id="specifications"></a>

## Technische Daten

[Shelly-Wissensdatenbank](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|                |                                                                                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC            | Rockchip **RK3566**, Cortex-A55                                                                                                                        |
| Bildschirm     | 10,1 Zoll, 1280×800                                                                                                                                    |
| Android        | 11                                                                                                                                                     |
| ABI            | arm64-v8a                                                                                                                                              |
| WebView        | Google WebView 131.0.6778.105 auf der gemeldeten Firmware                                                                                              |
| Firmware-Zweig | **WallDisplayV2** mit integriertem AppStore                                                                                                            |
| Audio          | **Vier Mikrofone** und zwei **Lautsprecher** mit je 2 W dokumentiert, kein Sprachtest protokolliert                                                    |
| Sensoren       | Lichtsensor und Näherungssensor zum Aufwecken                                                                                                          |
| Relais         | 1 Ausgang                                                                                                                                              |
| Root           | Nicht nachgewiesen                                                                                                                                     |
| Erschienen     | [Markteinführung in Europa um den 10. September 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Von Besitzern gemeldete Hardware

Die Angaben stammen aus [Diagnosedaten und Eingabeaufzeichnungen eines Besitzers](https://github.com/panel-assistant/android/issues/165). Das Panel meldet sich als **Shelly Blake**.

| Eingabegerät   | Gemeldete Ereignisse | Gesicherte Erkenntnisse                                    |
| -------------- | -------------------- | ---------------------------------------------------------- |
| `adc-keys`     | `KEY_F1`–`KEY_F4`    | Vier Tasten an der Vorderseite, von oben nach unten        |
| `rk805 pwrkey` | `KEY_F10`            | Ein-/Aus-Taste für den Bildschirm                          |
| `gpio_keys`    | `KEY_F5`, `KEY_F6`   | Bewegungsereignisse, vermutlich F5 für nah und F6 für fern |

- **Lichtsensor:** Liefert Messwerte ohne Berechtigung.
- **Näherungssensor:** Aufgeführt, keine Berechtigung erforderlich. Kalibrierte Messwerte und das Aufweckverhalten sind nicht nachgewiesen.
- **Datei mit Rohwerten des Näherungssensors:** `/sys/class/st_psensor/psensor_value` war nicht vorhanden.
- **Relaisdatei:** `/sys/class/strelay/relay1`, mit invertierter Logik (`0` schaltet das Relais ein).
